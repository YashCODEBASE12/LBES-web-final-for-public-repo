import React from 'react';

export default function FloatingCard({ children, className = '', style = {}, animationDelay = '0s' }) {
  return (
    <div 
      className={`glass-panel absolute rounded-2xl border p-4 shadow-2xl flex items-center gap-3 animate-float-slow drop-shadow-[0_0_15px_rgba(255,255,255,0.05)] ${className}`}
      style={{ ...style, animationDelay }}
    >
      {children}
    </div>
  );
}

export function SimpleCard({ title, colorClass, borderClass, ...props }) {
  return (
    <FloatingCard className={`border-${borderClass}/40 hover:border-${borderClass}/80 transition-colors duration-300 backdrop-blur-2xl bg-[#080A15]/60`} {...props}>
      <div className={`w-2.5 h-2.5 rounded-full ${colorClass} drop-shadow-[0_0_8px_currentColor]`} />
      <span className="text-sm font-semibold text-gray-200 tracking-wide">{title}</span>
    </FloatingCard>
  );
}

export function AIExecutionCard({ ...props }) {
  return (
    <FloatingCard className="flex-col items-start gap-4 p-6 border-cyan-500/40 hover:border-cyan-400/60 shadow-[0_0_40px_rgba(6,182,212,0.2)] min-w-[260px] bg-[#080A15]/70 backdrop-blur-3xl" {...props}>
      <div className="flex justify-between items-center w-full mb-1">
        <span className="text-lg font-bold text-white tracking-wide">AI Execution</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-80">
          <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="#06b6d4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <div className="flex items-center justify-between w-full mt-2">
        <span className="text-sm text-gray-300 max-w-[140px] leading-[1.4] font-medium">High Probability<br />Opportunity Detected</span>
        <div className="w-10 h-10 rounded-full bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center text-cyan-400 shadow-[inset_0_0_15px_rgba(6,182,212,0.4),0_0_20px_rgba(6,182,212,0.3)]">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
    </FloatingCard>
  );
}
