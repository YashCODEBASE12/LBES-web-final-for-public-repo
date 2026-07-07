import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  TrendingUp, 
  ListOrdered, 
  BarChart2, 
  BookOpen, 
  Calendar, 
  FileText, 
  Cpu, 
  Bell, 
  Target, 
  Settings,
  ChevronRight
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { label: 'Overview', icon: LayoutDashboard, id: 'overview' },
  { label: 'Performance', icon: TrendingUp, id: 'performance', active: true },
  { label: 'Trades', icon: ListOrdered, id: 'trades' },
  { label: 'Analytics', icon: BarChart2, id: 'analytics' },
  { label: 'Journal', icon: BookOpen, id: 'journal' },
  { label: 'Calendar', icon: Calendar, id: 'calendar' },
  { label: 'Reports', icon: FileText, id: 'reports' },
  { label: 'AI Review', icon: Cpu, id: 'ai' },
  { label: 'Alerts', icon: Bell, id: 'alerts', badge: 3 },
  { label: 'Goals', icon: Target, id: 'goals' },
  { label: 'Settings', icon: Settings, id: 'settings' },
];

import { useProfile } from '../../contexts/ProfileContext';

export default function Sidebar() {
  const location = useLocation();
  const { profile, subscription } = useProfile();
  
  // Using query params or just a simple state to demonstrate active tab inside performance route
  const query = new URLSearchParams(location.search);
  const activeItem = location.pathname === '/settings' ? 'settings' : (query.get('tab') || 'performance');

  // Get initials from user's actual name
  const name = profile?.name || 'Trader';
  const initials = name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  const planName = subscription?.tier || 'Free Plan';

  return (
    <aside className="w-[240px] flex-shrink-0 flex flex-col bg-[#06080C] border-r border-white/[0.06] h-screen sticky top-0">
      <div className="flex items-center gap-2 p-6">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L2 7.5V16.5L12 22L22 16.5V7.5L12 2Z" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 22V12" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 12L2 7.5" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 12L22 7.5" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span className="text-xl font-bold tracking-tight text-white">LBES</span>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-2 custom-scrollbar">
        <nav className="flex flex-col gap-1">
          {navItems.map((item) => (
            <Link
              key={item.id}
              to={item.id === 'settings' ? '/settings' : `/performance?tab=${item.id}`}
              className={cn(
                "group relative flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                activeItem === item.id 
                  ? "text-emerald-400 bg-white/[0.04]" 
                  : "text-slate-400 hover:text-white hover:bg-white/[0.02]"
              )}
            >
              {activeItem === item.id && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-emerald-500 rounded-r-full" />
              )}
              
              <div className="flex items-center gap-3">
                <item.icon className={cn(
                  "w-4 h-4 transition-colors",
                  activeItem === item.id ? "text-emerald-500" : "text-slate-500 group-hover:text-slate-300"
                )} />
                <span>{item.label}</span>
              </div>

              {item.badge && (
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                  {item.badge}
                </span>
              )}
            </Link>
          ))}
        </nav>
      </div>

      <div className="p-4 border-t border-white/[0.06]">
        <div className="mb-4 p-4 rounded-xl bg-gradient-to-br from-white/[0.04] to-transparent border border-white/[0.04]">
          <div className="text-xs font-semibold text-white mb-1">Upgrade to Pro</div>
          <p className="text-[11px] text-slate-400 mb-3">Unlock advanced AI insights & unlimited trades.</p>
          <Link to="/lab" className="block w-full py-2 bg-emerald-500 hover:bg-emerald-400 text-[#06080C] text-xs font-bold rounded-lg transition-transform hover:scale-[1.02] text-center">
            Upgrade Now
          </Link>
        </div>

        <Link to="/settings" className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-white/[0.02] transition-colors text-left group">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-emerald-500 to-blue-500 p-[2px] shrink-0">
            <div className="w-full h-full rounded-full bg-[#0C1118] border border-white/10 overflow-hidden flex items-center justify-center text-xs font-bold text-white">
              {profile?.avatar_url ? (
                <img src={profile.avatar_url} alt={name} className="w-full h-full object-cover" />
              ) : initials}
            </div>
          </div>
          <div className="flex-1 overflow-hidden">
            <div className="text-sm font-semibold text-white truncate group-hover:text-emerald-400 transition-colors capitalize">{name}</div>
            <div className="text-[11px] text-slate-400 truncate">{planName}</div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" />
        </Link>
      </div>
    </aside>
  );
}
