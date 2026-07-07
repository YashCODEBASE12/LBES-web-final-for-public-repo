import React, { useState } from 'react';
import Topbar from '../dashboard/Topbar';
import SettingsHero from './SettingsHero';
import ProfileIdentityCard from './ProfileIdentityCard';
import SettingsSidebar from './SettingsSidebar';
import SettingsWorkspace from './SettingsWorkspace';
import AIIntelligencePanel from './AIIntelligencePanel';
import TrustSecuritySection from './TrustSecuritySection';

const SettingsLayout = () => {
  const [activeSection, setActiveSection] = useState('trading');

  const scrollToSection = (id) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      // Smooth scroll with offset for sticky headers
      const y = element.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#05060B] overflow-x-hidden text-slate-300 font-sans selection:bg-emerald-500/30">
      <Topbar />
      
      <main className="flex-1 relative">
        {/* Subtle noise texture over the settings content for premium feel */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.015]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}></div>
        
        <div className="relative z-10 w-full max-w-[1600px] mx-auto p-4 sm:p-6 lg:p-8">
          <SettingsHero />
          
          <ProfileIdentityCard />
          
          <div className="flex flex-col lg:flex-row gap-8 items-start relative">
            <SettingsSidebar 
              activeSection={activeSection} 
              onNavigate={scrollToSection} 
            />
            
            <SettingsWorkspace />
            
            <AIIntelligencePanel />
          </div>

          <TrustSecuritySection />
        </div>
      </main>
    </div>
  );
};

export default SettingsLayout;
