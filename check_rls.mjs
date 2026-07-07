import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import crypto from 'crypto';

const envContent = fs.readFileSync('.env', 'utf8');
envContent.split('\n').forEach(line => {
  const match = line.match(/^([^=]+)=(.*)$/);
  if (match) process.env[match[1].trim()] = match[2].trim();
});

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function runCheck() {
  const { data: authData } = await supabase.auth.signInWithPassword({
    email: 'yashtyagi7456@gmail.com', password: 'YaSH414$'
  });
  const randomUUID = crypto.randomUUID();

  console.log("Checking RLS on user_preferences...");
  const { data: prefs, error: prefErr } = await supabase.from('user_preferences').select('*').eq('id', randomUUID);
  console.log("user_preferences read:", prefErr ? "Error: " + prefErr.message : (prefs.length ? "VULNERABLE (Returned Data)" : "SECURE (No data returned)"));

  const { error: prefUpdateErr } = await supabase.from('user_preferences').update({ theme: 'dark' }).eq('id', randomUUID);
  console.log("user_preferences update:", prefUpdateErr ? "Error: " + prefUpdateErr.message : "SECURE (No error, but 0 rows affected due to RLS)");

  console.log("Checking RLS on subscriptions...");
  const { data: subs, error: subErr } = await supabase.from('subscriptions').select('*').eq('user_id', randomUUID);
  console.log("subscriptions read:", subErr ? "Error: " + subErr.message : (subs.length ? "VULNERABLE" : "SECURE"));

  const { error: subUpdateErr } = await supabase.from('subscriptions').update({ plan: 'hacked' }).eq('user_id', randomUUID);
  console.log("subscriptions update:", subUpdateErr ? "Error: " + subUpdateErr.message : "SECURE");
}
runCheck().catch(console.error);
