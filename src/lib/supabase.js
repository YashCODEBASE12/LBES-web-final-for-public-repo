import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const notConfiguredError = { message: 'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env' };

const createQueryBuilder = (result = { data: [], error: null }) => {
  const builder = {
    select: () => builder,
    eq: () => builder,
    order: () => builder,
    limit: () => builder,
    single: () => Promise.resolve({ data: null, error: { code: 'PGRST116' } }),
    insert: () => Promise.resolve({ error: notConfiguredError }),
    upsert: () => Promise.resolve({ error: notConfiguredError }),
    update: () => ({
      eq: () => Promise.resolve({ error: notConfiguredError }),
    }),
    then: (onFulfilled, onRejected) => Promise.resolve(result).then(onFulfilled, onRejected),
  };
  return builder;
};

const createMockSupabase = () => {
  const mockSubscription = { unsubscribe: () => {} };

  return {
    auth: {
      getSession: () => Promise.resolve({ data: { session: null }, error: null }),
      getUser: () => Promise.resolve({ data: { user: null }, error: null }),
      onAuthStateChange: (callback) => {
        callback('INITIAL_SESSION', null);
        return { data: { subscription: mockSubscription } };
      },
      signInWithPassword: () => Promise.resolve({ error: notConfiguredError }),
      signUp: () => Promise.resolve({ error: notConfiguredError }),
      resetPasswordForEmail: () => Promise.resolve({ error: notConfiguredError }),
      signOut: () => Promise.resolve({ error: null }),
    },
    from: () => createQueryBuilder(),
    storage: {
      from: () => ({
        remove: () => Promise.resolve({ error: notConfiguredError }),
        upload: () => Promise.resolve({ error: notConfiguredError }),
        getPublicUrl: () => ({ data: { publicUrl: '' } }),
      }),
    },
  };
};

const isConfigured = Boolean(supabaseUrl && supabaseAnonKey);

if (!isConfigured) {
  console.warn('Missing Supabase environment variables — running in offline/demo mode');
}

export const supabase = isConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : createMockSupabase();

export const isSupabaseConfigured = isConfigured;
