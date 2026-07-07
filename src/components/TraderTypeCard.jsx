import React from 'react';

export default function TraderTypeCard({
  title,
  description,
  isSelected,
  onClick,
  icon,
  gradient = 'from-purple-500/20 to-blue-500/20',
}) {
  return (
    <button
      onClick={onClick}
      className={`relative p-6 rounded-2xl transition-all duration-300 cursor-pointer group w-full
        ${isSelected 
          ? 'scale-[1.02] border-2 border-transparent bg-gradient-to-br from-purple-500/30 to-cyan-500/30 shadow-[0_0_40px_rgba(59,130,246,0.4)]' 
          : 'scale-100 border border-white/10 bg-gradient-to-br bg-white/5 hover:bg-white/10 shadow-lg hover:shadow-2xl hover:border-white/20'
        }
      `}
    >
      {/* Gradient border animation for selected */}
      {isSelected && (
        <div className="absolute inset-0 rounded-2xl pointer-events-none opacity-70">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 flex items-start gap-4">
        {/* Icon area */}
        <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300
          ${isSelected 
            ? 'bg-gradient-to-br from-purple-400/40 to-cyan-400/40 text-cyan-300 shadow-[0_0_20px_rgba(6,182,212,0.3)]' 
            : 'bg-white/10 text-gray-300 group-hover:bg-white/20 group-hover:text-white'
          }
        `}>
          {icon}
        </div>

        {/* Text content */}
        <div className="flex-grow text-left">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-white tracking-wide">{title}</h3>
            {isSelected && (
              <div className="ml-auto flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-purple-400 to-cyan-400 flex items-center justify-center animate-scale-in">
                <svg className="w-4 h-4 text-white" viewBox="0 0 16 16" fill="none">
                  <path d="M13.2 4.4 6.6 11 3 7.4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            )}
          </div>
          <p className="text-sm text-gray-300 mt-2 leading-relaxed">{description}</p>
        </div>
      </div>

      {/* Subtle glow on hover */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500/0 via-blue-500/0 to-cyan-500/0 group-hover:from-purple-500/5 group-hover:via-blue-500/5 group-hover:to-cyan-500/5 rounded-2xl blur transition-all duration-300 pointer-events-none" />
    </button>
  );
}
