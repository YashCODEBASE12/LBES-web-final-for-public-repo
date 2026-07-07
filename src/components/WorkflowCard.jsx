import React from 'react';

const CheckIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M13.2 4.4 6.6 11 3 7.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function WorkflowCard({ title, icon: Icon, type, isActive, isComplete, isSoftActive, aiProgress = 0 }) {
  const isProfile = type === 'profile';
  const isAI = type === 'ai';
  const isTrade = type === 'trade';
  const showProfile = isProfile && isActive;
  const showAI = isAI && isActive;
  const showBuy = isAI && isComplete;

  return (
    <div className="workflow-card relative group flex flex-col items-center flex-1 max-w-[120px] mx-auto w-full">
      {/* Card Container */}
      <div
        className={`workflow-card-surface workflow-type-${type} glass-panel w-16 h-16 md:w-20 md:h-20 flex items-center justify-center rounded-2xl mb-4 transition-all duration-200 group-hover:-translate-y-1 relative ${isActive ? 'is-active' : ''} ${isSoftActive ? 'is-soft-active' : ''} ${isComplete ? 'is-complete' : ''} ${showProfile ? 'is-profile-open' : ''} ${showAI ? 'is-ai-open' : ''} ${isTrade && isComplete ? 'is-trade-complete' : ''}`}
      >
        {/* Border Glow for active/hover state */}
        <div className="workflow-hover-glow absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none" />

        {/* Animated Active Glow */}
        <div className="workflow-active-glow absolute inset-0 rounded-2xl pointer-events-none" />

        <div className={`workflow-card-icon relative z-10 transition-colors duration-200 ${showProfile || showAI ? 'is-hidden' : ''}`}>
          <Icon className="w-7 h-7 md:w-8 md:h-8" strokeWidth={1.5} />
        </div>

        {isComplete && (
          <span className="workflow-check" aria-hidden="true">
            <CheckIcon />
          </span>
        )}

        {showProfile && (
          <div className="workflow-profile-readout" aria-hidden="true">
            <strong>Funded Trader</strong>
            <span>$10,000</span>
            <span>1:3 RR</span>
            <span>Intraday</span>
          </div>
        )}

        {(showAI || showBuy) && (
          <div className="workflow-ai-readout" aria-hidden="true">
            <strong className={showBuy ? 'is-buy' : ''}>{showBuy ? 'BUY' : 'Analyzing...'}</strong>
            <div className="workflow-ai-bar">
              <i style={{ transform: `scaleX(${Math.max(aiProgress, showBuy ? 88 : 0) / 100})` }} />
            </div>
            <span>{showBuy ? 'Confidence 88%' : `${aiProgress}%`}</span>
          </div>
        )}
      </div>

      {/* Title */}
      <span className={`workflow-card-title text-xs md:text-sm font-medium text-center transition-colors duration-200 ${isActive || isComplete ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'}`}>
        {title}
      </span>
    </div>
  );
}

