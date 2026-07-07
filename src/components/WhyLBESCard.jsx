import React from 'react';

const icons = {
  user: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" strokeLinecap="round" />
    </svg>
  ),
  bank: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M3 9l9-5 9 5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 10h14" strokeLinecap="round" />
      <path d="M7 10v8M12 10v8M17 10v8" strokeLinecap="round" />
      <path d="M4 18h16M3 21h18" strokeLinecap="round" />
    </svg>
  ),
  shield: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  loop: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M17 2l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 11V9a3 3 0 0 1 3-3h15" strokeLinecap="round" />
      <path d="M7 22l-4-4 4-4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 13v2a3 3 0 0 1-3 3H3" strokeLinecap="round" />
    </svg>
  ),
};

export default function WhyLBESCard({ title, description, type }) {
  const Icon = icons[type] || icons.user;

  return (
    <div className="why-pillar-card glass-panel">
      <div className="why-pillar-icon">
        <Icon className="w-6 h-6" strokeWidth={1.6} />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
