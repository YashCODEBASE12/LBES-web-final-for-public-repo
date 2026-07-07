import React from 'react';

export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const baseStyle = "inline-flex items-center justify-center font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#05060B] focus:ring-primary";
  
  const variants = {
    primary: "bg-[linear-gradient(90deg,#8B5CF6_0%,#3B82F6_50%,#06B6D4_100%)] text-white hover:opacity-95 shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_10px_30px_rgba(59,130,246,0.5)] hover:-translate-y-1 px-6 py-3 rounded-xl border border-white/10",
    secondary: "bg-white/5 text-white hover:bg-white/10 border border-white/10 px-6 py-3 rounded-xl",
    text: "text-gray-300 hover:text-white px-4 py-2",
  };

  if (props.href) {
    return (
      <a 
        className={`${baseStyle} ${variants[variant]} ${className}`}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button 
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
