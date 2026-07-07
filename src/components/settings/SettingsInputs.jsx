import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronDown } from 'lucide-react';

export const PremiumSwitch = ({ checked, onChange, label, description }) => (
  <div className="flex items-center justify-between py-3">
    <div className="flex flex-col pr-4">
      {label && <span className="text-sm font-medium text-slate-200">{label}</span>}
      {description && <span className="text-xs text-slate-500 mt-0.5 leading-relaxed">{description}</span>}
    </div>
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:ring-offset-2 focus:ring-offset-[#0C1118] ${
        checked ? 'bg-emerald-500' : 'bg-slate-700/50'
      }`}
    >
      <motion.span
        layout
        className="pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out"
        animate={{ x: checked ? 20 : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      />
    </button>
  </div>
);

export const PremiumInput = ({ label, description, icon: Icon, value, onChange, placeholder, type = 'text' }) => (
  <div className="py-3 flex flex-col gap-2">
    <div className="flex flex-col">
      {label && <label className="text-sm font-medium text-slate-200">{label}</label>}
      {description && <span className="text-xs text-slate-500 mt-0.5">{description}</span>}
    </div>
    <div className="relative group">
      {Icon && (
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Icon className="h-4 w-4 text-slate-500 group-focus-within:text-emerald-500 transition-colors" />
        </div>
      )}
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`block w-full rounded-xl border border-white/5 bg-[#0A0E14] py-2.5 text-sm text-white placeholder-slate-500 transition-all focus:border-emerald-500/50 focus:bg-[#0C1118] focus:outline-none focus:ring-2 focus:ring-emerald-500/20 ${
          Icon ? 'pl-10 pr-4' : 'px-4'
        }`}
      />
      <div className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-emerald-500/0 via-emerald-500/0 to-emerald-500/0 opacity-0 blur transition-all duration-300 group-focus-within:from-emerald-500/10 group-focus-within:via-emerald-500/5 group-focus-within:to-transparent group-focus-within:opacity-100" />
    </div>
  </div>
);

export const PremiumSelect = ({ label, description, value, onChange, options }) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectedOption = options.find(o => o.value === value);

  return (
    <div className="py-3 flex flex-col gap-2 relative">
      <div className="flex flex-col">
        {label && <label className="text-sm font-medium text-slate-200">{label}</label>}
        {description && <span className="text-xs text-slate-500 mt-0.5">{description}</span>}
      </div>
      
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="relative w-full flex items-center justify-between rounded-xl border border-white/5 bg-[#0A0E14] px-4 py-2.5 text-left text-sm text-white transition-all hover:bg-white/[0.02] focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
        >
          <span className="block truncate">{selectedOption?.label || 'Select...'}</span>
          <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.ul
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
              className="absolute z-50 mt-2 max-h-60 w-full overflow-auto rounded-xl border border-white/10 bg-[#0C1118] py-1 shadow-2xl shadow-black/50 backdrop-blur-xl custom-scrollbar focus:outline-none"
            >
              {options.map((option) => (
                <li
                  key={option.value}
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`relative cursor-pointer select-none py-2.5 pl-10 pr-4 text-sm transition-colors hover:bg-white/5 ${
                    value === option.value ? 'text-emerald-400 font-medium bg-emerald-500/5' : 'text-slate-300'
                  }`}
                >
                  <span className="block truncate">{option.label}</span>
                  {value === option.value && (
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-emerald-400">
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </span>
                  )}
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
      
      {isOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
      )}
    </div>
  );
};
