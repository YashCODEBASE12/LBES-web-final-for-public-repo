import React from 'react';

export default function SectionTitle({ title, subtitle, className = '' }) {
  return (
    <div className={`text-center flex flex-col items-center ${className}`}>
      <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-gray-400 text-sm md:text-base max-w-2xl text-center">
          {subtitle}
        </p>
      )}
    </div>
  );
}
