import React from 'react';
import { useProfile } from '../contexts/ProfileContext';
import Button from './Button';

const SparkleIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M12 3l1.5 6.5L20 11l-6.5 1.5L12 19l-1.5-6.5L4 11l6.5-1.5L12 3z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const MountainLandscape = () => (
  <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex items-end">
    {/* Glow behind the mountains */}
    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-purple-600/20 blur-[100px] rounded-full pointer-events-none" />
    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-cyan-500/20 blur-[80px] rounded-full pointer-events-none" />
    
    {/* SVG Mountains */}
    <svg 
      className="w-full h-[200px] md:h-[300px] object-cover" 
      viewBox="0 0 1440 320" 
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="mountain-back" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1e1b4b" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#05060B" stopOpacity="1" />
        </linearGradient>
        <linearGradient id="mountain-mid" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#171729" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#05060B" stopOpacity="1" />
        </linearGradient>
      </defs>
      {/* Background layer */}
      <path fill="url(#mountain-back)" d="M0,256L48,229.3C96,203,192,149,288,149.3C384,149,480,203,576,213.3C672,224,768,192,864,181.3C960,171,1056,181,1152,192C1248,203,1344,213,1392,218.7L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" />
      {/* Middle layer */}
      <path fill="url(#mountain-mid)" d="M0,288L60,266.7C120,245,240,203,360,208C480,213,600,267,720,272C840,277,960,235,1080,218.7C1200,203,1320,213,1380,218.7L1440,224L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z" />
      {/* Foreground layer to blend with the footer perfectly */}
      <path fill="#05060B" d="M0,320L120,298.7C240,277,480,235,720,229.3C960,224,1200,256,1320,272L1440,288L1440,320L1320,320C1200,320,960,320,720,320C480,320,240,320,120,320L0,320Z" />
    </svg>
  </div>
);

export default function FinalCTASection() {
  const { openOnboarding } = useProfile();

  return (
    <>
      <section className="relative py-32 overflow-hidden bg-transparent min-h-[600px] flex flex-col justify-center">
        <MountainLandscape />
        
        <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
          
          {/* Glowing Sparkle Icon */}
          <div className="mb-8 relative group cursor-pointer">
            <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-xl transition-all duration-500 group-hover:bg-blue-500/30 group-hover:scale-150 pointer-events-none" />
            <div className="w-16 h-16 rounded-full border border-white/10 glass-panel flex items-center justify-center relative z-10 transition-transform duration-300 group-hover:-translate-y-1">
              <SparkleIcon className="w-8 h-8 text-blue-400" />
            </div>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            Ready to Trade Smarter?
          </h2>
          
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
            Build your profile in less than 2 minutes and let LBES handle the analysis so you can focus on execution.
          </p>

          <Button variant="primary" className="text-base group px-8 py-4 mb-6" onClick={openOnboarding}>
            Build My Trading Profile
            <svg 
              width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
              className="ml-2 transform group-hover:translate-x-1 transition-transform duration-200"
            >
              <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Button>

          <p className="text-sm text-gray-500 font-medium">
            Free to start. No credit card required.
          </p>

        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-[#05060B] py-8 z-20">        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7.5V16.5L12 22L22 16.5V7.5L12 2Z" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 22V12" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 12L2 7.5" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 12L22 7.5" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-sm font-bold text-white tracking-tight">LBES</span>
            <span className="text-sm text-gray-500 ml-2">© 2026 LBES. All rights reserved.</span>
          </div>
          
          <div className="flex items-center gap-6 text-sm font-medium text-gray-400">
            <a href="#" className="hover:text-white transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors duration-200">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors duration-200">Support</a>
            <a href="#" className="hover:text-white transition-colors duration-200">Contact</a>
          </div>
        </div>
      </footer>
    </>
  );
}
