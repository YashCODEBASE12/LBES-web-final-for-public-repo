import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { useProfile } from '../../contexts/ProfileContext';
import { useDashboardData } from '../../hooks/useDashboardData';
import KPICards from './KPICards';
import EquityCurve from './EquityCurve';
import AIPerformancePanel from './AIPerformancePanel';
import TradingActivityTable from './TradingActivityTable';
import DeepAnalytics from './DeepAnalytics';

export default function PerformanceDashboard() {
  const navigate = useNavigate();
  const { profile } = useProfile();
  const { trades, insights, isLoading } = useDashboardData();

  const userName = profile?.name || 'Trader';

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-500" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 pb-20 animate-in fade-in duration-500">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-[32px] md:text-[40px] font-bold text-white tracking-tight leading-tight mb-2 flex items-center gap-3">
            Good Evening, <span className="text-emerald-400">{userName}</span>
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="inline-block relative -top-1 drop-shadow-[0_0_12px_rgba(6,182,212,0.5)]">
              <rect x="4" y="20" width="4" height="8" rx="1" fill="#4ade80" />
              <rect x="11" y="14" width="4" height="14" rx="1" fill="#06b6d4" />
              <rect x="18" y="8" width="4" height="20" rx="1" fill="#8b5cf6" />
              <rect x="25" y="16" width="4" height="12" rx="1" fill="#3b82f6" />
              <path d="M2 24L11 16L17 19L28 6" stroke="url(#trend-gradient)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M23 6H28V11" stroke="url(#trend-gradient)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <defs>
                <linearGradient id="trend-gradient" x1="2" y1="24" x2="28" y2="6" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#4ade80" />
                  <stop offset="0.5" stopColor="#06b6d4" />
                  <stop offset="1" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
            </svg>
          </h1>
          <p className="text-slate-400 text-sm md:text-[15px] max-w-2xl">
            Everything about your trading lives here. Your AI continuously tracks performance, psychology and execution quality.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <KPICards trades={trades} />

      {/* Main Grid: Equity Curve & AI Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-12">
        <div className="lg:col-span-8 flex">
          <EquityCurve trades={trades} />
        </div>
        <div className="lg:col-span-4 flex">
          <AIPerformancePanel insights={insights} />
        </div>
      </div>

      {/* Trading Activity Table */}
      <TradingActivityTable trades={trades} />

      {/* Deep Analytics Grid */}
      <DeepAnalytics trades={trades} />
    </div>
  );
}
