import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useProfile } from '../contexts/ProfileContext';

export function useDashboardData() {
  const { user } = useProfile();
  const [trades, setTrades] = useState([]);
  const [insights, setInsights] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      setIsLoading(true);
      try {
        const [tradesResult, insightsResult] = await Promise.all([
          supabase.from('trades').select('*').order('created_at', { ascending: false }),
          supabase.from('ai_insights').select('*').order('created_at', { ascending: false }).limit(5)
        ]);

        if (tradesResult.error) throw tradesResult.error;
        if (insightsResult.error) throw insightsResult.error;

        setTrades(tradesResult.data || []);
        setInsights(insightsResult.data || []);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
        setError(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [user]);

  return { trades, insights, isLoading, error };
}
