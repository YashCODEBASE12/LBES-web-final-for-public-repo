import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Save, RefreshCw, LogOut } from 'lucide-react';

const SettingsHero = () => {
  return (
    <div className="relative w-full overflow-hidden rounded-3xl bg-[#080B11] border border-white/5 mb-8">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Dark blueprint gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0C121D] to-[#05060B]" />
        
        {/* Blueprint Grid */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(255,255,255,1) 1px, transparent 1px),
                              linear-gradient(to bottom, rgba(255,255,255,1) 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}
        />
        
        {/* Mathematical lines */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.05]" viewBox="0 0 1000 300" preserveAspectRatio="none">
          <path d="M0 150 Q 250 50, 500 150 T 1000 150" fill="none" stroke="currentColor" strokeWidth="1" className="text-emerald-500" />
          <path d="M0 200 Q 300 280, 600 200 T 1000 200" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-blue-500" strokeDasharray="4 4" />
        </svg>

        {/* Small animated glowing particles */}
        <motion.div 
          animate={{ opacity: [0.1, 0.4, 0.1], scale: [1, 1.2, 1] }} 
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl"
        />
        <motion.div 
          animate={{ opacity: [0.1, 0.3, 0.1], scale: [1, 1.5, 1] }} 
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-0 right-1/3 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 p-8 sm:p-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="flex flex-col">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-2"
          >
            Settings
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 text-lg max-w-md"
          >
            Configure your Personal Trading Operating System.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap items-center gap-4"
        >
          {/* AI Active Badge */}
          <div className="flex items-center gap-2 px-3 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400">
            <div className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </div>
            <Cpu className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">AI Active</span>
          </div>

          {/* Last Sync */}
          <div className="flex items-center gap-2 px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-slate-300">
            <RefreshCw className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-medium">Synced just now</span>
          </div>

          {/* Save Button */}
          <button className="flex items-center gap-2 px-6 py-2.5 bg-white hover:bg-slate-200 text-[#05060B] font-bold rounded-xl transition-transform hover:scale-[1.02] shadow-[0_0_20px_rgba(255,255,255,0.1)]">
            <Save className="w-4 h-4" />
            Save Changes
          </button>

          {/* Log Out Button */}
          <button
            onClick={() => {
              const el = document.getElementById('signout');
              if (el) {
                const y = el.getBoundingClientRect().top + window.scrollY - 120;
                window.scrollTo({ top: y, behavior: 'smooth' });
              }
            }}
            className="flex items-center gap-2 px-5 py-2.5 bg-red-500/10 hover:bg-red-500/20 border border-red-400/25 hover:border-red-400/50 text-red-400 hover:text-red-300 font-semibold rounded-xl transition-all duration-200 hover:scale-[1.02] shadow-[0_0_16px_rgba(239,68,68,0.08)] hover:shadow-[0_0_20px_rgba(239,68,68,0.18)]"
          >
            <LogOut className="w-4 h-4" />
            Log Out
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default SettingsHero;
