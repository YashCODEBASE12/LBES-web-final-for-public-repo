import React from 'react';

export default function WhoUsesCard({ title, description, icon: Icon, colorClass }) {
  const colorMap = {
    purple: { text: 'text-purple-500', glow: 'drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]', hoverBorder: 'hover:border-purple-500/50' },
    cyan: { text: 'text-cyan-500', glow: 'drop-shadow-[0_0_15px_rgba(6,182,212,0.5)]', hoverBorder: 'hover:border-cyan-500/50' },
    blue: { text: 'text-blue-500', glow: 'drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]', hoverBorder: 'hover:border-blue-500/50' },
    pink: { text: 'text-fuchsia-500', glow: 'drop-shadow-[0_0_15px_rgba(232,121,249,0.5)]', hoverBorder: 'hover:border-fuchsia-500/50' },
  };

  const style = colorMap[colorClass] || colorMap.purple;

  return (
    <div className={`glass-panel flex flex-col items-center p-8 rounded-2xl transition-all duration-180 hover:-translate-y-1 hover:bg-white/5 border border-white/5 ${style.hoverBorder} group h-full`}>
      <div className={`mb-6 transition-transform duration-180 group-hover:scale-110 ${style.text} ${style.glow}`}>
        <Icon className="w-12 h-12" strokeWidth={1.5} />
      </div>
      
      <h3 className="text-xl font-bold text-white mb-3 text-center">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed text-center">
        {description}
      </p>
    </div>
  );
}
