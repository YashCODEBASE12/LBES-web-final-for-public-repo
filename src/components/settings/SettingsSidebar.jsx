import React from 'react';
import { motion } from 'framer-motion';
import { Target, ShieldAlert, Lock, Palette, Database, LifeBuoy, FileText, LogOut } from 'lucide-react';

const SETTINGS_SECTIONS = [
  { id: 'trading', label: 'Trading Profile', icon: Target },
  { id: 'risk', label: 'Risk Engine', icon: ShieldAlert },
  { id: 'security', label: 'Security', icon: Lock },
  { id: 'personalization', label: 'Personalization', icon: Palette },
  { id: 'legal', label: 'Legal & Privacy', icon: FileText },
  { id: 'support', label: 'Support', icon: LifeBuoy },
  { id: 'signout', label: 'Sign Out', icon: LogOut },
];

const SettingsSidebar = ({ activeSection, onNavigate }) => {
  return (
    <div className="w-full lg:w-64 flex-shrink-0 lg:sticky lg:top-28 lg:self-start lg:max-h-[calc(100vh-140px)] custom-scrollbar overflow-y-auto mb-8 lg:mb-0">
      <nav className="flex flex-row lg:flex-col gap-2 p-1 overflow-x-auto lg:overflow-visible">
        {SETTINGS_SECTIONS.map((section) => {
          const isActive = activeSection === section.id;
          const Icon = section.icon;
          
          return (
            <button
              key={section.id}
              onClick={() => onNavigate(section.id)}
              className={`relative flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors w-full flex-shrink-0 lg:flex-shrink text-left ${
                isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.02]'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-white/5 rounded-xl border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.03)]"
                  initial={false}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
              
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-1/2 bg-emerald-500 rounded-r-full hidden lg:block"
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
              
              {isActive && (
                <motion.div
                  layoutId="activeIndicatorMobile"
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 h-1 w-1/2 bg-emerald-500 rounded-t-full lg:hidden"
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}

              <span className="relative z-10 flex items-center gap-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : ''}`} />
                {section.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default SettingsSidebar;
