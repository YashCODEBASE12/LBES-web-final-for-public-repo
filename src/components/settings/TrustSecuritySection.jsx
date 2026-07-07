import React from 'react';
import { motion } from 'framer-motion';
import { Target, ShieldCheck, Zap, Lock } from 'lucide-react';

const TrustCard = ({ icon: Icon, title, desc, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ delay, duration: 0.5, ease: "easeOut" }}
    whileHover={{ y: -5 }}
    className="relative group p-6 sm:p-8 rounded-3xl bg-[#0C1118]/40 border border-white/5 backdrop-blur-md overflow-hidden"
  >
    {/* Hover Glow */}
    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-transparent to-transparent group-hover:from-emerald-500/5 transition-colors duration-500" />
    
    <div className="relative z-10 flex flex-col items-start gap-4">
      <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/10 group-hover:border-emerald-500/30 group-hover:bg-emerald-500/10 transition-colors duration-300">
        <Icon className="w-6 h-6 text-slate-300 group-hover:text-emerald-400 transition-colors" />
      </div>
      <div>
        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">{title}</h3>
        <p className="text-sm text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">{desc}</p>
      </div>
    </div>
  </motion.div>
);

const TrustSecuritySection = () => {
  return (
    <div className="w-full mt-16 pt-16 border-t border-white/5 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-4">
          Why Your Profile Matters
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
          LBES is not just a charting tool. It is an execution operating system. 
          Your profile parameters form the core logic that the AI uses to evaluate, validate, and protect your capital.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <TrustCard 
          icon={Target}
          delay={0.1}
          title="Execution Intelligence"
          desc="The AI validates every setup against your specific R:R and timeframe preferences before you enter a trade."
        />
        <TrustCard 
          icon={ShieldCheck}
          delay={0.2}
          title="Risk Protection"
          desc="Daily loss limits and max drawdown rules are enforced strictly at the engine level to prevent blown accounts."
        />
        <TrustCard 
          icon={Zap}
          delay={0.3}
          title="Adaptive Personalization"
          desc="Every recommendation and score adapts dynamically to your unique trading DNA and changing performance."
        />
        <TrustCard 
          icon={Lock}
          delay={0.4}
          title="End-to-End Privacy"
          desc="Your trading data, journal, and profile settings are encrypted. We never sell your data to third parties."
        />
      </div>
    </div>
  );
};

export default TrustSecuritySection;
