import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

const ProfileContext = createContext();

export const ProfileProvider = ({ children }) => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [preferences, setPreferences] = useState(null);
  const [subscription, setSubscription] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [successTransitionProfile, setSuccessTransitionProfile] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [returnTo, setReturnTo] = useState(null);
  const [tempProfile, setTempProfile] = useState({
    traderType: null,
  });

  useEffect(() => {
    // Check active sessions and sets the user
    supabase.auth.getSession().then(({ data: { session }, error }) => {
      if (error) {
        console.error('Error fetching session:', error);
        setIsLoading(false);
        return;
      }
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchUserData(session.user.id);
      } else {
        setIsLoading(false);
      }
    }).catch(error => {
      console.error('Session fetch exception:', error);
      setIsLoading(false);
    });

    // Listen for changes on auth state (sign in, sign out, etc.)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        await fetchUserData(session.user.id);
      } else {
        setProfile(null);
        setPreferences(null);
        setSubscription(null);
        setIsLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchUserData = async (userId, retryCount = 0) => {
    if (retryCount > 2) {
      console.error('Max retries reached in fetchUserData. Breaking infinite loop.');
      setIsLoading(false);
      return;
    }

    try {
      // 1. Fetch Profile
      const { data: profileData, error: profileError } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', userId)
        .single();
      
      // If profile doesn't exist, we must create the initial records
      if (profileError && profileError.code === 'PGRST116') {
        await initializeNewUser(userId, retryCount);
        return;
      }

      setProfile(profileData);

      // 2. Fetch Preferences
      const { data: prefData } = await supabase
        .from('user_preferences')
        .select('*')
        .eq('id', userId)
        .single();
      setPreferences(prefData);

      // 3. Fetch Subscription
      const { data: subData } = await supabase
        .from('subscriptions')
        .select('*')
        .eq('user_id', userId)
        .single();
      setSubscription(subData);

    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const initializeNewUser = async (userId, retryCount = 0) => {
    try {
      const { data: userData } = await supabase.auth.getUser();
      const email = userData?.user?.email || '';
      const name = userData?.user?.user_metadata?.full_name || email.split('@')[0] || 'Trader';

      // Insert into users
      await supabase.from('users').upsert({ id: userId, email, name });

      // Insert into user_profiles — if this fails (profile already exists),
      // do NOT open onboarding again. This prevents re-triggering on token refresh.
      const newProfile = { id: userId, name };
      const { error: profileInsertErr } = await supabase.from('user_profiles').insert(newProfile);
      if (profileInsertErr) {
        // Profile row already exists (duplicate key or RLS). Reload existing data silently.
        console.log('Profile already exists, reloading data...');
        await fetchUserData(userId, retryCount + 1);
        return;
      }
      setProfile(newProfile);

      // Insert into user_preferences
      const newPrefs = { id: userId, theme: 'dark' };
      await supabase.from('user_preferences').insert(newPrefs);
      setPreferences(newPrefs);

      // Insert into subscriptions
      const newSub = { user_id: userId, tier: 'Free', status: 'active' };
      await supabase.from('subscriptions').insert(newSub);
      setSubscription(newSub);

      // Only open onboarding for truly new users (profile was just created)
      openOnboarding();
    } catch (error) {
      console.error('Error initializing new user:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // openOnboarding now accepts an optional { returnTo } so callers
  // (e.g. Analyze page edit button) can specify where to navigate after save.
  const openOnboarding = (options = {}) => {
    setReturnTo(options.returnTo || null);
    setIsOnboardingOpen(true);
    setCurrentStep(1);
    setTempProfile({ traderType: null });
  };

  const closeOnboarding = () => {
    setIsOnboardingOpen(false);
    setCurrentStep(1);
    setTempProfile({ traderType: null });
    setReturnTo(null);
  };

  const updateTempProfile = (updates) => {
    setTempProfile(prev => ({ ...prev, ...updates }));
  };

  const resetOnboarding = () => {
    setIsOnboardingOpen(false);
    setCurrentStep(1);
    setTempProfile({ traderType: null });
    setReturnTo(null);
  };

  const saveProfile = async (profileData, options = {}) => {
    // Capture returnTo BEFORE resetting (resetOnboarding clears it)
    const savedReturnTo = returnTo;

    const fullProfile = {
      ...profile,
      ...tempProfile,
      ...profileData,
      updated_at: new Date().toISOString(),
    };

    if (user) {
      const { error } = await supabase
        .from('user_profiles')
        .update(fullProfile)
        .eq('id', user.id);
      
      if (error) {
        console.error('Error saving profile to Supabase:', error);
      }
    }

    setProfile(fullProfile);
    resetOnboarding();

    if (options.showSuccessTransition) {
      setSuccessTransitionProfile(fullProfile);
    }

    // Navigate back to wherever the edit was triggered from
    if (savedReturnTo) {
      navigate(savedReturnTo);
    }

    return fullProfile;
  };

  const savePreferences = async (prefData) => {
    const fullPrefs = {
      ...preferences,
      ...prefData,
    };

    if (user) {
      const { error } = await supabase
        .from('user_preferences')
        .update(fullPrefs)
        .eq('id', user.id);
      
      if (error) {
        console.error('Error saving preferences to Supabase:', error);
      }
    }

    setPreferences(fullPrefs);
    return fullPrefs;
  };

  const updateSubscriptionLocally = (tierName) => {
    const TIER_PLAN_MAP = {
      'Founding Pro': 'pro',
      'Professional Access': 'professional',
    };
    const plan = TIER_PLAN_MAP[tierName] || 'pro';
    
    setSubscription(prev => ({
      ...prev,
      plan,
      tier: tierName,
      status: 'active'
    }));
  };

  const clearProfile = async () => {
    await supabase.auth.signOut();
    setProfile(null);
    setPreferences(null);
    setSubscription(null);
    setUser(null);
  };

  const finishSuccessTransition = () => {
    setSuccessTransitionProfile(null);
  };

  return (
    <ProfileContext.Provider 
      value={{
        user,
        profile,
        preferences,
        subscription,
        isLoading,
        successTransitionProfile,
        isOnboardingOpen,
        currentStep,
        tempProfile,
        openOnboarding,
        closeOnboarding,
        updateTempProfile,
        saveProfile,
        savePreferences,
        updateSubscriptionLocally,
        clearProfile,
        finishSuccessTransition,
        setCurrentStep,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = () => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used within ProfileProvider');
  }
  return context;
};
