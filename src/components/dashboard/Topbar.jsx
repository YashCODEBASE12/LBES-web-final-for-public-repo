import React, { useState, useRef } from 'react';
import { Search, Bell, Cpu, Calendar, Download, RefreshCw, ArrowLeft } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useProfile } from '../../contexts/ProfileContext';
import GlobalSearchModal from './GlobalSearchModal';
import DatePickerModal from './DatePickerModal';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export default function Topbar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const datePickerBtnRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { subscription } = useProfile();
  
  const isPro = subscription?.plan === 'pro' || subscription?.plan === 'professional';

  const handleBack = () => {
    if (location.pathname === '/settings') {
      navigate('/performance');
    } else {
      navigate('/analyze');
    }
  };

  // Determine text based on location
  const backText = location.pathname === '/settings' ? 'Back to Performance' : 'Back to Analyze';

  // Cmd+K to open search
  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <GlobalSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <header className="h-20 flex-shrink-0 flex items-center justify-between px-8 bg-[#05060B]/70 backdrop-blur-xl border-b border-white/[0.06] sticky top-0 z-40">
      
      {/* Left side: Back Button & Search */}
      <div className="flex-1 flex items-center gap-6 max-w-xl">
        {/* Back Button */}
        <button 
          onClick={handleBack}
          className="group flex items-center gap-2 text-slate-400 hover:text-emerald-400 text-sm font-medium transition-all duration-300 px-3 py-2 rounded-xl hover:bg-emerald-500/10 cursor-pointer border border-transparent hover:border-emerald-500/20 shadow-[0_0_0_0_rgba(16,185,129,0)] hover:shadow-[0_0_15px_0_rgba(16,185,129,0.15)] flex-shrink-0"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          {backText}
        </button>

        {/* Search */}
        <div className="relative group flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-500 group-focus-within:text-emerald-500 transition-colors" />
          </div>
          <input
            type="text"
            onClick={() => setIsSearchOpen(true)}
            readOnly
            className="block w-full pl-10 pr-12 py-2.5 bg-[#0C1118] border border-white/5 rounded-xl text-sm text-white placeholder-slate-500 cursor-pointer hover:bg-white/[0.02] transition-colors focus:outline-none"
            placeholder="Search trades, notes, setups, symbols..."
          />
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <span className="text-[10px] font-semibold text-slate-500 border border-white/10 rounded px-1.5 py-0.5 bg-white/5">⌘K</span>
          </div>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4">
        
        {/* Date Range */}
        <div className="relative">
          <button 
            ref={datePickerBtnRef}
            onClick={() => setIsDatePickerOpen(!isDatePickerOpen)}
            className="hidden lg:flex items-center gap-2 px-3 py-2 bg-[#0C1118] border border-white/5 rounded-xl hover:bg-white/[0.02] transition-colors"
          >
            <Calendar className="w-4 h-4 text-slate-400" />
            <span className="text-sm font-medium text-slate-300">Today</span>
          </button>
          <DatePickerModal isOpen={isDatePickerOpen} onClose={() => setIsDatePickerOpen(false)} anchorRef={datePickerBtnRef} />
        </div>

        {/* AI Status */}
        <div className="flex items-center gap-2 px-3 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400">
          <div className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </div>
          <Cpu className="w-4 h-4" />
          <span className="text-xs font-bold uppercase tracking-wider">AI Active</span>
        </div>

        {/* Pro Badge */}
        {isPro && (
          <div className="hidden sm:flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-amber-500/10 to-amber-600/10 border border-amber-500/30 rounded-xl shadow-[0_0_15px_rgba(245,158,11,0.15)] relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
              {subscription.tier === 'Professional Access' ? 'Professional' : 'Founding Pro'}
            </span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button className="p-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors relative">
            <Bell className="w-4 h-4" />
            <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
          </button>
          
          <button className="p-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors">
            <RefreshCw className="w-4 h-4" />
          </button>
          
          <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-[#06080C] font-bold text-sm rounded-xl transition-transform hover:scale-[1.02]">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>

        {/* Profile Avatar Mobile (Desktop is in sidebar) */}
        <Link to="/settings" className="md:hidden w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-500 to-blue-500 p-[2px]">
          <div className="w-full h-full rounded-full bg-[#0C1118] border border-white/10 overflow-hidden flex items-center justify-center text-sm font-bold text-white">
            YT
          </div>
        </Link>

      </div>
      </header>
    </>
  );
}
