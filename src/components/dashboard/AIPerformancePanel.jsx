import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const CircularProgress = ({ value, label, color, delay }) => {
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-16 h-16 flex items-center justify-center">
        {/* Background track */}
        <svg className="absolute inset-0 w-full h-full transform -rotate-90">
          <circle
            cx="32"
            cy="32"
            r={radius}
            stroke="currentColor"
            strokeWidth="4"
            fill="transparent"
            className="text-white/[0.04]"
          />
          {/* Animated progress */}
          <motion.circle
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, delay, ease: "easeOut" }}
            cx="32"
            cy="32"
            r={radius}
            stroke="currentColor"
            strokeWidth="4"
            fill="transparent"
            strokeDasharray={circumference}
            strokeLinecap="round"
            className={color}
          />
        </svg>
        <span className="text-sm font-bold text-white relative z-10">{value}</span>
      </div>
      <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">{label}</span>
    </div>
  );
};

export default function AIPerformancePanel({ insights = [] }) {
  const displayInsights = insights.length > 0 ? insights : [
    {
      id: 1,
      type: 'strength',
      title: "Today's Strength",
      description: "Excellent patience waiting for the 15m order block. You avoided 3 suboptimal setups before taking the A+ trade on BTC."
    },
    {
      id: 2,
      type: 'weakness',
      title: "Area to Improve",
      description: "You closed your winner 20% too early. The AI identified a structural hold that supported leaving the runner."
    }
  ];

  return (
    <div className="w-full bg-[#0C1118] border border-white/[0.04] rounded-[18px] p-6 pb-8 flex flex-col relative overflow-hidden group"
      style={{
        boxShadow: '0 4px 20px -10px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.02)'
      }}
    >
      {/* Background ambient glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[60px] pointer-events-none group-hover:bg-emerald-500/10 transition-colors duration-700" />
      
      <div className="flex justify-between items-start mb-6 relative z-10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Cpu className="w-4 h-4 text-emerald-500" />
            <h2 className="text-[15px] font-semibold text-slate-300">AI Performance Review</h2>
          </div>
          <p className="text-xs text-slate-500">Continuously analyzing your execution.</p>
        </div>
        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 border border-emerald-500/20">
          <span className="text-xl font-bold text-emerald-400">A+</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2 mb-8 relative z-10">
        <CircularProgress value={94} label="Execution" color="text-emerald-500" delay={0.2} />
        <CircularProgress value={88} label="Psychology" color="text-emerald-500" delay={0.4} />
        <CircularProgress value={96} label="Risk" color="text-emerald-500" delay={0.6} />
        <CircularProgress value={82} label="Discipline" color="text-blue-500" delay={0.8} />
      </div>

      <div className="flex-1 flex flex-col gap-3 relative z-10">
        {displayInsights.slice(0, 2).map((insight) => (
          <div key={insight.id || insight.title} className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] flex gap-3">
            {insight.type === 'strength' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
            )}
            <div>
              <h4 className="text-sm font-semibold text-white mb-1">{insight.title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                {insight.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-auto pt-6 relative z-10 w-full">
        <button className="w-full flex items-center justify-between p-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 transition-all group/btn">
          <span className="text-sm font-semibold text-emerald-400">View Deep Dive Analysis</span>
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}
