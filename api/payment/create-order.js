import Razorpay from 'razorpay';
import { createClient } from '@supabase/supabase-js';

// Tier → amount map. Amounts in paise (INR × 100).
// Founding Pro  = ₹2,499/month
// Professional  = ₹8,299/month
const TIER_CONFIG = {
  'Founding Pro': {
    amount: 249900,
    currency: 'INR',
    plan: 'pro',
  },
  'Professional Access': {
    amount: 829900,
    currency: 'INR',
    plan: 'professional',
  },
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

  // Validate env vars
  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    console.error('Missing Razorpay environment variables');
    return res.status(500).json({ error: 'Payment service not configured' });
  }

  const { tierName, userId } = req.body;

  if (!tierName || !TIER_CONFIG[tierName]) {
    return res.status(400).json({ error: `Invalid tier: "${tierName}"` });
  }

  // ── Authentication Guard ────────────────────────────────────────────────
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing or invalid authorization header' });
  }
  
  const token = authHeader.split(' ')[1];
  
  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;
  
  if (!supabaseUrl || !supabaseAnonKey) {
    console.error('Missing Supabase public credentials for auth verification');
    return res.status(500).json({ error: 'Server configuration error' });
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: { persistSession: false },
  });

  const { data: { user }, error: authError } = await supabase.auth.getUser(token);

  if (authError || !user) {
    return res.status(401).json({ error: 'Unauthorized — invalid token' });
  }

  // The userId they are paying for must match their own authenticated ID
  if (user.id !== userId) {
    return res.status(403).json({ error: 'Forbidden — cannot pay for another user' });
  }

  const { amount, currency, plan } = TIER_CONFIG[tierName];

  const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });

  try {
    const order = await razorpay.orders.create({
      amount,
      currency,
      receipt: `lbes_${userId.slice(0, 8)}_${Date.now()}`,
      notes: {
        userId,
        tierName,
        plan,
        source: 'lbes-web',
      },
    });

    return res.status(200).json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch (err) {
    console.error('Razorpay create-order error:', err);
    return res.status(500).json({ error: 'Failed to create payment order. Please try again.' });
  }
}
