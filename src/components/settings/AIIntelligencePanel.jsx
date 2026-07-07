import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Zap, Target, TrendingUp, AlertCircle } from 'lucide-react';

const DNAStat = ({ label, value, color }) => (
  <div className="flex items-center justify-between mb-3 group">
    <div className="flex items-center gap-2">
      <div className={`w-1.5 h-1.5 rounded-full ${color}`} />
      <span className="text-xs text-slate-300 font-medium">{label}</span>
    </div>
    <div className="flex items-center gap-3">
      <div className="w-24 h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`h-full rounded-full ${color.replace('bg-', 'bg-').replace('text-', 'bg-')}`}
        />
      </div>
      <span className="text-xs font-bold text-white w-6 text-right">{value}</span>
    </div>
  </div>
);

const RecommendationCard = ({ title, desc, delay, type }) => {
  const isWarning = type === 'warning';
  
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.4 }}
      className={`p-3 rounded-xl border ${isWarning ? 'bg-amber-500/5 border-amber-500/10' : 'bg-emerald-500/5 border-emerald-500/10'} backdrop-blur-sm`}
    >
      <div className="flex gap-3">
        <div className="mt-0.5 flex-shrink-0">
          {isWarning ? <AlertCircle className="w-4 h-4 text-amber-500" /> : <TrendingUp className="w-4 h-4 text-emerald-500" />}
        </div>
        <div>
          <h4 className={`text-sm font-semibold mb-1 ${isWarning ? 'text-amber-400' : 'text-emerald-400'}`}>{title}</h4>
          <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
        </div>
      </div>
    </motion.div>
  );
};

const AIIntelligencePanel = () => {
  return (
    <div className="w-full lg:w-80 flex-shrink-0 flex flex-col gap-6">
      
      {/* AI Confidence Engine */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="p-6 rounded-3xl bg-gradient-to-b from-emerald-500/10 to-transparent border border-emerald-500/20 relative overflow-hidden group"
      >
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
          <Brain className="w-24 h-24 text-emerald-500" />
        </div>
        
        <div className="relative z-10 flex items-center justify-between mb-4">
          <span className="text-sm font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-2">
            <Zap className="w-4 h-4" />
            AI Confidence
          </span>
          <div className="flex items-center gap-1.5 px-2 py-1 bg-emerald-500/20 rounded text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Live
          </div>
        </div>
        
        <div className="flex items-end gap-2 mb-2">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-6xl font-black text-white leading-none tracking-tighter"
          >
            96
          </motion.span>
          <span className="text-lg font-bold text-emerald-500 mb-1">/100</span>
        </div>
        
        <p className="text-xs text-slate-400">
          Your profile is highly calibrated. The AI has maximum confidence in validating your setups.
        </p>
      </motion.div>

      {/* Personal Trading DNA */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="p-6 rounded-2xl bg-[#0C1118]/80 border border-white/5 backdrop-blur-xl"
      >
        <div className="flex items-center gap-2 mb-6">
          <Target className="w-4 h-4 text-blue-400" />
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Trading DNA</h3>
        </div>
        
        <DNAStat label="Execution" value={92} color="bg-emerald-500" />
        <DNAStat label="Risk Mgt" value={88} color="bg-blue-500" />
        <DNAStat label="Discipline" value={95} color="bg-purple-500" />
        <DNAStat label="Psychology" value={84} color="bg-amber-500" />
        <DNAStat label="Confidence" value={81} color="bg-cyan-500" />
      </motion.div>

      {/* AI Recommendations */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="flex flex-col gap-3"
      >
        <div className="flex items-center gap-2 px-2 mb-1">
          <Brain className="w-4 h-4 text-purple-400" />
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">AI Recommendations</h3>
        </div>
        
        <RecommendationCard 
          delay={0.5}
          title="Increase Minimum R:R"
          desc="Based on your win rate (42%), increasing target R:R to 1:3 will improve long-term EV."
        />
        <RecommendationCard 
          delay={0.6}
          type="warning"
          title="London Session Overtrading"
          desc="You take 3x more trades in London session but NY session has a 20% higher win rate."
        />
        <RecommendationCard 
          delay={0.7}
          title="Risk Sizing Optimal"
          desc="Your 1% risk per trade perfectly aligns with your current drawdown limits."
        />
      </motion.div>

    </div>
  );
};

export default AIIntelligencePanel;
