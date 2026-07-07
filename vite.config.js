import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import crypto from 'crypto'
import { createClient } from '@supabase/supabase-js'

// ── Local API plugin ──────────────────────────────────────────────────────
// Handles /api/payment/* routes directly inside Vite's dev server
// so you can run `npm run dev` without needing vercel dev.
// On production (Vercel), the actual /api files in the api/ folder are used.
const localApiPlugin = () => {
  const env = loadEnv('', process.cwd(), '');
  Object.assign(process.env, env);

  // Tier config (must match api/payment/create-order.js)
  const TIER_CONFIG = {
    'Founding Pro':        { amount: 249900, currency: 'INR', plan: 'pro' },
    'Professional Access': { amount: 829900, currency: 'INR', plan: 'professional' },
  };

  // Helper: read JSON body from request
  const readBody = (req) => new Promise((resolve) => {
    let data = '';
    req.on('data', chunk => { data += chunk; });
    req.on('end', () => {
      try { resolve(JSON.parse(data)); }
      catch { resolve({}); }
    });
  });

  // In-memory rate limit for local dev
  const rateLimit = new Map();

  return {
    name: 'local-api-plugin',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        // Only apply CORS and Rate Limiting to /api routes
        if (req.url.startsWith('/api/')) {
          // Set CORS dynamically
          const origin = req.headers.origin;
          if (origin && (origin.startsWith('http://localhost:') || ['https://lbes-web.vercel.app', 'https://lbes.app'].includes(origin))) {
            res.setHeader('Access-Control-Allow-Origin', origin);
          }
          res.setHeader('Access-Control-Allow-Credentials', 'true');
          res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
          res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

          // Rate Limiting Logic (10 requests per minute per IP)
          const ip = req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown';
          const now = Date.now();
          const windowStart = now - 60000;
          
          const requestTimestamps = (rateLimit.get(ip) || []).filter(timestamp => timestamp > windowStart);
          
          if (requestTimestamps.length >= 10) {
            res.statusCode = 429;
            res.setHeader('Content-Type', 'application/json');
            return res.end(JSON.stringify({ error: 'Too many requests, please try again later.' }));
          }
          
          requestTimestamps.push(now);
          rateLimit.set(ip, requestTimestamps);

          if (req.method === 'OPTIONS') {
            res.statusCode = 200;
            return res.end();
          }
        }

        if (req.url === '/api/payment/create-order' && req.method === 'POST') {
          const body = await readBody(req);
          const { tierName, userId } = body;

          if (!tierName || !TIER_CONFIG[tierName]) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            return res.end(JSON.stringify({ error: `Invalid tier: "${tierName}"` }));
          }

          // ── Authentication Guard (Zero Trust) ───────────────────────────
          const authHeader = req.headers.authorization;
          if (!authHeader || !authHeader.startsWith('Bearer ')) {
            res.statusCode = 401;
            res.setHeader('Content-Type', 'application/json');
            return res.end(JSON.stringify({ error: 'Missing or invalid authorization header' }));
          }
          const token = authHeader.split(' ')[1];
          
          const supabaseUrl = process.env.VITE_SUPABASE_URL;
          const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;
          const supabase = createClient(supabaseUrl, supabaseAnonKey, { auth: { persistSession: false } });
          const { data: { user }, error: authError } = await supabase.auth.getUser(token);
          
          if (authError || !user) {
            res.statusCode = 401;
            res.setHeader('Content-Type', 'application/json');
            return res.end(JSON.stringify({ error: 'Unauthorized — invalid token' }));
          }
          if (user.id !== userId) {
            res.statusCode = 403;
            res.setHeader('Content-Type', 'application/json');
            return res.end(JSON.stringify({ error: 'Forbidden — cannot pay for another user' }));
          }

          const { amount, currency, plan } = TIER_CONFIG[tierName];
          const keyId = process.env.RAZORPAY_KEY_ID || process.env.VITE_RAZORPAY_KEY_ID;
          const keySecret = process.env.RAZORPAY_KEY_SECRET;

          if (!keyId || !keySecret) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            return res.end(JSON.stringify({ error: 'Razorpay keys not configured in .env' }));
          }

          try {
            // Call Razorpay Orders API directly via fetch
            const auth = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
            const rzRes = await fetch('https://api.razorpay.com/v1/orders', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Basic ${auth}`,
              },
              body: JSON.stringify({
                amount,
                currency,
                receipt: `lbes_${userId.slice(0, 8)}_${Date.now()}`,
                notes: { userId, tierName, plan, source: 'lbes-web' },
              }),
            });

            if (!rzRes.ok) {
              const errBody = await rzRes.text();
              console.error('Razorpay API error:', rzRes.status, errBody);
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              return res.end(JSON.stringify({ error: 'Failed to create order' }));
            }

            const order = await rzRes.json();
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            return res.end(JSON.stringify({
              orderId: order.id,
              amount: order.amount,
              currency: order.currency,
              keyId,
            }));
          } catch (err) {
            console.error('Create order error:', err);
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            return res.end(JSON.stringify({ error: err.message }));
          }
        }

        // ── POST /api/payment/verify ────────────────────────────────────────
        if (req.url === '/api/payment/verify' && req.method === 'POST') {
          const body = await readBody(req);
          const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;

          if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            return res.end(JSON.stringify({ error: 'Missing payment fields' }));
          }

          const keyId = process.env.RAZORPAY_KEY_ID || process.env.VITE_RAZORPAY_KEY_ID;
          const keySecret = process.env.RAZORPAY_KEY_SECRET;
          
          // Verify Signature
          const expectedSig = crypto
            .createHmac('sha256', keySecret)
            .update(`${razorpay_order_id}|${razorpay_payment_id}`)
            .digest('hex');

          if (expectedSig !== razorpay_signature) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            return res.end(JSON.stringify({ error: 'Invalid payment signature' }));
          }

          // ── Authentication Guard (Zero Trust) ───────────────────────────
          const authHeader = req.headers.authorization;
          if (!authHeader || !authHeader.startsWith('Bearer ')) {
            res.statusCode = 401;
            res.setHeader('Content-Type', 'application/json');
            return res.end(JSON.stringify({ error: 'Missing or invalid authorization header' }));
          }
          const token = authHeader.split(' ')[1];
          const supabaseUrl = process.env.VITE_SUPABASE_URL;
          const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;
          const supabase = createClient(supabaseUrl, supabaseAnonKey, { auth: { persistSession: false } });
          const { data: { user }, error: authError } = await supabase.auth.getUser(token);
          
          if (authError || !user) {
            res.statusCode = 401;
            res.setHeader('Content-Type', 'application/json');
            return res.end(JSON.stringify({ error: 'Unauthorized — invalid token' }));
          }

          // ── Fetch Secure Order from Razorpay ──────────────────────────────
          try {
            const auth = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
            const rzRes = await fetch(`https://api.razorpay.com/v1/orders/${razorpay_order_id}`, {
              headers: { 'Authorization': `Basic ${auth}` },
            });
            if (!rzRes.ok) throw new Error('Failed to fetch order from Razorpay');
            
            const secureOrder = await rzRes.json();
            const { userId, tierName } = secureOrder.notes || {};
            
            if (!userId || !tierName) {
              res.statusCode = 400;
              res.setHeader('Content-Type', 'application/json');
              return res.end(JSON.stringify({ error: 'Order is missing required metadata notes' }));
            }
            if (user.id !== userId) {
              res.statusCode = 403;
              res.setHeader('Content-Type', 'application/json');
              return res.end(JSON.stringify({ error: 'Forbidden — payment metadata mismatch' }));
            }
          } catch (err) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            return res.end(JSON.stringify({ error: 'Failed to securely fetch order details' }));
          }

          // Signature valid & auth valid & order notes valid — return success
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          return res.end(JSON.stringify({
            success: true,
            paymentId: razorpay_payment_id,
            orderId: razorpay_order_id,
          }));
        }

        next();
      });
    }
  };
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    localApiPlugin(),
  ],
})
