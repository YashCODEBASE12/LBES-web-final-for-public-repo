import crypto from 'crypto';
import { createClient } from '@supabase/supabase-js';
import Razorpay from 'razorpay';

// Server-side Supabase client using Service Role Key (bypasses RLS for trusted writes)
function getSupabaseAdmin() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error('Missing Supabase admin credentials');
  }

  return createClient(url, key, {
    auth: { persistSession: false },
  });
}

const TIER_PLAN_MAP = {
  'Founding Pro': 'pro',
  'Professional Access': 'professional',
};

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '1mb',
    },
  },
};

const ALLOWED_ORIGINS = ['http://localhost:5173', 'https://lbes-web.vercel.app', 'https://lbes.app'];

// Simple in-memory rate limiting (Note: For multi-region Vercel, use @upstash/ratelimit)
const rateLimit = new Map();

export default async function handler(req, res) {
  const origin = req.headers.origin;
  if (ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  } else {
    res.setHeader('Access-Control-Allow-Origin', 'https://lbes.app'); // fallback
  }
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  // Rate Limiting Logic (10 requests per minute per IP)
  const ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress || 'unknown';
  const now = Date.now();
  const windowStart = now - 60000;

  const requestTimestamps = (rateLimit.get(ip) || []).filter(timestamp => timestamp > windowStart);

  if (requestTimestamps.length >= 10) {
    return res.status(429).json({ error: 'Too many requests, please try again later.' });
  }

  requestTimestamps.push(now);
  rateLimit.set(ip, requestTimestamps);

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    // We extract these but we MUST NOT trust them for database updates!
    userId: untrusted_userId,
    tierName: untrusted_tierName,
  } = req.body;

  // ── 1. Validate required fields ─────────────────────────────────────────
  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return res.status(400).json({ error: 'Missing required payment fields' });
  }

  if (!process.env.RAZORPAY_KEY_SECRET) {
    console.error('Missing RAZORPAY_KEY_SECRET');
    return res.status(500).json({ error: 'Payment service not configured' });
  }

  // ── 2. Verify HMAC-SHA256 signature ─────────────────────────────────────
  // Razorpay spec: sign = HMAC_SHA256(key_secret, orderId + "|" + paymentId)
  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex');

  if (expectedSignature !== razorpay_signature) {
    console.error('Signature mismatch — rejecting payment', {
      razorpay_order_id,
      razorpay_payment_id,
    });
    return res.status(400).json({ error: 'Signature verification failed' });
  }

  // ── 3. Authenticate User (Zero Trust Guard) ──────────────────────────────
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing or invalid authorization header' });
  }
  const token = authHeader.split(' ')[1];
  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return res.status(500).json({ error: 'Server configuration error (Auth)' });
  }

  const supabaseAuth = createClient(supabaseUrl, supabaseAnonKey, {
    auth: { persistSession: false },
  });

  const { data: { user }, error: authError } = await supabaseAuth.auth.getUser(token);
  if (authError || !user) {
    return res.status(401).json({ error: 'Unauthorized — invalid token' });
  }

  // ── 4. Fetch Order securely from Razorpay (Zero Trust Guard) ─────────────
  // This prevents attackers from tampering with tierName or userId in req.body
  const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID || process.env.VITE_RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });

  let secureOrder;
  try {
    secureOrder = await razorpay.orders.fetch(razorpay_order_id);
  } catch (err) {
    console.error('Failed to fetch Razorpay order:', err);
    return res.status(500).json({ error: 'Failed to securely fetch order details' });
  }

  const { userId, tierName, plan } = secureOrder.notes || {};
  const amount = secureOrder.amount;

  if (!userId || !tierName) {
    return res.status(400).json({ error: 'Order is missing required metadata notes' });
  }

  // Ensure they are paying for their own account
  if (user.id !== userId) {
    return res.status(403).json({ error: 'Forbidden — payment metadata mismatch' });
  }

  // ── 5. Duplicate payment guard ───────────────────────────────────────────
  let supabase;
  try {
    supabase = getSupabaseAdmin();
  } catch (err) {
    console.error(err.message);
    return res.status(500).json({ error: 'Server configuration error' });
  }

  const { data: existingPayment } = await supabase
    .from('payment_events')
    .select('id')
    .eq('razorpay_payment_id', razorpay_payment_id)
    .maybeSingle();

  if (existingPayment) {
    // Idempotent — already processed, return success
    return res.status(200).json({ success: true, message: 'Already processed' });
  }

  const isoNow = new Date().toISOString();

  try {
    // ── 4. Upsert subscription ──────────────────────────────────────────────
    const { data: existingSub } = await supabase
      .from('subscriptions')
      .select('id')
      .eq('user_id', userId)
      .maybeSingle();

    if (existingSub) {
      const { error: updateErr } = await supabase
        .from('subscriptions')
        .update({
          plan,
          status: 'active',
          razorpay_order_id,
          razorpay_payment_id,
          current_period_start: isoNow,
          updated_at: isoNow,
        })
        .eq('user_id', userId);

      if (updateErr) throw updateErr;
    } else {
      const { error: insertErr } = await supabase
        .from('subscriptions')
        .insert([{
          user_id: userId,
          plan,
          status: 'active',
          razorpay_order_id,
          razorpay_payment_id,
          current_period_start: isoNow,
          created_at: isoNow,
        }]);

      if (insertErr) throw insertErr;
    }

    // ── 5. Insert payment_events row ────────────────────────────────────────
    const { error: eventErr } = await supabase
      .from('payment_events')
      .insert([{
        user_id: userId,
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature,
        amount: amount ?? null,
        currency: 'INR',
        status: 'captured',
        tier: tierName,
        plan,
        created_at: isoNow,
      }]);

    if (eventErr) {
      // Non-fatal: log but don't block — subscription is already updated
      console.error('payment_events insert failed (non-fatal):', eventErr);
    }

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error('DB update failed after verified payment:', err);
    // At this point signature is valid and payment is real.
    // Log for manual reconciliation.
    return res.status(500).json({
      error: 'Payment verified but database update failed. Contact support with your payment ID.',
      paymentId: razorpay_payment_id,
    });
  }
}
