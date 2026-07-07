import { createClient } from '@supabase/supabase-js';
import fs from 'fs';

// Load env
const envContent = fs.readFileSync('.env', 'utf8');
envContent.split('\n').forEach(line => {
  const match = line.match(/^([^#][^=]*)=(.*)$/);
  if (match) process.env[match[1].trim()] = match[2].trim();
});

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function inspect() {
  // Auth first
  const { data: authData, error: authErr } = await supabase.auth.signInWithPassword({
    email: 'yashtyagi7456@gmail.com',
    password: 'YaSH414$'
  });
  if (authErr) { console.error('Auth failed:', authErr.message); return; }
  console.log('Authenticated as:', authData.user.id);

  // 1. Check which tables exist by querying each one
  const tables = [
    'profiles', 'subscriptions', 'payment_events', 'user_preferences',
    'preferences', 'legal_agreements', 'saved_analyses', 'broker_connections',
    'trading_profiles', 'users'
  ];

  console.log('\n=== TABLE EXISTENCE CHECK ===');
  for (const table of tables) {
    const { data, error } = await supabase.from(table).select('*').limit(1);
    if (error) {
      console.log(`${table}: ❌ NOT FOUND (${error.message})`);
    } else {
      console.log(`${table}: ✅ EXISTS (${data.length} rows returned, columns: ${data.length > 0 ? Object.keys(data[0]).join(', ') : 'empty table'})`);
    }
  }

  // 2. Check subscriptions columns specifically
  console.log('\n=== SUBSCRIPTIONS SCHEMA CHECK ===');
  const { data: subData, error: subErr } = await supabase.from('subscriptions').select('*').limit(1);
  if (subErr) {
    console.log('subscriptions table error:', subErr.message);
  } else {
    if (subData.length > 0) {
      console.log('Columns found:', Object.keys(subData[0]).join(', '));
    } else {
      console.log('Table exists but is empty. Attempting column probe...');
      // Try inserting a dummy to see schema errors
      const testCols = ['id', 'user_id', 'plan', 'status', 'payment_id', 'order_id', 'created_at', 'updated_at',
                         'razorpay_order_id', 'razorpay_payment_id', 'current_period_start', 'tier'];
      for (const col of testCols) {
        const { error: colErr } = await supabase.from('subscriptions').select(col).limit(0);
        if (colErr) {
          console.log(`  Column "${col}": ❌ MISSING`);
        } else {
          console.log(`  Column "${col}": ✅ EXISTS`);
        }
      }
    }
  }

  // 3. Check payment_events columns
  console.log('\n=== PAYMENT_EVENTS SCHEMA CHECK ===');
  const { data: peData, error: peErr } = await supabase.from('payment_events').select('*').limit(1);
  if (peErr) {
    console.log('payment_events table error:', peErr.message);
  } else {
    if (peData.length > 0) {
      console.log('Columns found:', Object.keys(peData[0]).join(', '));
    } else {
      console.log('Table exists but is empty. Probing columns...');
      const testCols = ['id', 'user_id', 'razorpay_order_id', 'razorpay_payment_id', 'razorpay_signature',
                         'amount', 'currency', 'status', 'tier', 'plan', 'created_at'];
      for (const col of testCols) {
        const { error: colErr } = await supabase.from('payment_events').select(col).limit(0);
        if (colErr) {
          console.log(`  Column "${col}": ❌ MISSING`);
        } else {
          console.log(`  Column "${col}": ✅ EXISTS`);
        }
      }
    }
  }

  // 4. Check user_preferences columns
  console.log('\n=== USER_PREFERENCES SCHEMA CHECK ===');
  const { data: upData, error: upErr } = await supabase.from('user_preferences').select('*').limit(1);
  if (upErr) {
    console.log('user_preferences table error:', upErr.message);
  } else {
    if (upData.length > 0) {
      console.log('Columns found:', Object.keys(upData[0]).join(', '));
    } else {
      console.log('Table exists but is empty.');
    }
  }

  // 5. Check RLS status by attempting cross-user reads
  console.log('\n=== RLS ENFORCEMENT CHECK ===');
  const fakeUserId = '00000000-0000-0000-0000-000000000001';
  
  for (const table of ['subscriptions', 'user_preferences', 'payment_events']) {
    const { data, error } = await supabase.from(table).select('*').eq('user_id', fakeUserId);
    if (error) {
      console.log(`${table} RLS: ✅ BLOCKED (${error.message})`);
    } else if (data && data.length === 0) {
      console.log(`${table} RLS: ✅ SECURE (0 rows for fake user)`);
    } else {
      console.log(`${table} RLS: ❌ VULNERABLE (returned ${data.length} rows)`);
    }
  }

  // 6. Check Supabase storage buckets
  console.log('\n=== STORAGE BUCKETS CHECK ===');
  const { data: buckets, error: bucketErr } = await supabase.storage.listBuckets();
  if (bucketErr) {
    console.log('Storage error:', bucketErr.message);
  } else {
    for (const b of buckets) {
      console.log(`Bucket "${b.name}": public=${b.public}, file_size_limit=${b.file_size_limit}, allowed_mime_types=${JSON.stringify(b.allowed_mime_types)}`);
    }
  }

  await supabase.auth.signOut();
}

inspect().catch(console.error);
