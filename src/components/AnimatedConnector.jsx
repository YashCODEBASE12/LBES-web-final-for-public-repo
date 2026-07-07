import React from 'react';

export default function AnimatedConnector({ isActive, isComplete }) {
  return (
    <div className={`workflow-connector hidden md:flex items-center justify-center flex-1 min-w-[30px] max-w-[60px] relative h-px mx-2 mt-8 ${isActive ? 'is-active' : ''} ${isComplete ? 'is-complete' : ''}`} aria-hidden="true">
      <div className="workflow-connector-base" />
      <div className="workflow-connector-fill" />
      <div className="workflow-connector-pulse" />
    </div>
  );
}
