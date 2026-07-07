import React from 'react';

export default function Badge({ children, className = '' }) {
  return (
    <div className={`inline-flex items-center px-3 py-1 rounded-full bg-blue-900/30 border border-blue-500/30 text-xs font-semibold tracking-wider text-blue-400 uppercase ${className}`}>
      {children}
    </div>
  );
}
