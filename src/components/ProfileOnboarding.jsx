import React, { useState } from 'react';
import { useProfile } from '../contexts/ProfileContext';
import TraderTypeCard from './TraderTypeCard';
import PersonalTraderForm from './PersonalTraderForm';
import FundedTraderForm from './FundedTraderForm';
import FounderForm from './FounderForm';
import StudentForm from './StudentForm';
import ProfileSummaryPanel from './ProfileSummaryPanel';

const TraderIcons = {
  personal: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="currentColor"/>
    </svg>
  ),
  funded: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15h4v-6h-4v6zm6-10H8v2h8V7z" fill="currentColor"/>
    </svg>
  ),
  founder: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  ),
  student: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 11L3 14.46V19c0 2.52 3.97 4.5 9 4.5s9-1.98 9-4.5v-4.54L12 11zm0-8L3 7v3l9 5 9-5V7l-9-4z" fill="currentColor"/>
    </svg>
  ),
};

export default function ProfileOnboarding() {
  const {
    isOnboardingOpen,
    currentStep,
    tempProfile,
    updateTempProfile,
    saveProfile,
    closeOnboarding,
    setCurrentStep,
  } = useProfile();

  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formProfile, setFormProfile] = useState(tempProfile);

  const handleTraderTypeSelect = (type) => {
    updateTempProfile({ traderType: type });
    setFormProfile({ ...tempProfile, traderType: type });
  };

  const handleFormChange = (updates) => {
    setFormProfile(prev => ({ ...prev, ...updates }));
  };

  const handleContinue = () => {
    if (!tempProfile.traderType) return;
    setCurrentStep(2);
  };

  const handleSaveProfile = async () => {
    setIsLoading(true);
    try {
      await saveProfile(formProfile, { showSuccessTransition: true });
      setShowSuccess(true);
    } catch (error) {
      console.error('Error saving profile:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOnboardingOpen) return null;

  const isValidStep1 = tempProfile.traderType;
  const isValidStep2 = formProfile.traderType && Object.keys(formProfile).length > 1;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 z-40 transition-opacity duration-300"
        onClick={closeOnboarding}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="w-full max-w-7xl max-h-[90vh] rounded-2xl border border-white/10 bg-gradient-to-br from-[#0f1420] to-[#080a15] overflow-hidden shadow-2xl flex flex-col">
          
          {/* Header */}
          <div className="flex items-center justify-between px-8 py-6 border-b border-white/10">
            <div>
              <h2 className="text-2xl font-bold text-white tracking-tight">
                {currentStep === 1 ? 'Build Your Trading Profile' : 'Configure Your Settings'}
              </h2>
              <p className="text-sm text-gray-400 mt-1">
                {currentStep === 1 
                  ? 'Choose your trader type to get started'
                  : 'Customize your profile to match your trading goals'}
              </p>
            </div>
            <button
              onClick={closeOnboarding}
              className="flex-shrink-0 w-10 h-10 rounded-lg hover:bg-white/10 flex items-center justify-center transition-colors duration-200 text-gray-400 hover:text-white"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto flex will-change-transform">
            {/* Main Content Area */}
            <div className="flex-1 p-8">
              {currentStep === 1 ? (
                <Step1 
                  selectedType={tempProfile.traderType}
                  onSelect={handleTraderTypeSelect}
                />
              ) : (
                <Step2
                  profile={formProfile}
                  onChange={handleFormChange}
                  traderType={tempProfile.traderType}
                />
              )}
            </div>

            {/* Right Panel */}
            <div className="border-l border-white/10">
              <ProfileSummaryPanel 
                profile={formProfile}
                traderType={tempProfile.traderType}
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between px-8 py-6 border-t border-white/10 bg-white/[0.02]">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-gray-400">
                Step {currentStep} of 2
              </span>
              {currentStep === 2 && (
                <button
                  onClick={() => setCurrentStep(1)}
                  className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors duration-200 font-medium"
                >
                  ← Back
                </button>
              )}
            </div>

            {!showSuccess ? (
              <button
                onClick={currentStep === 1 ? handleContinue : handleSaveProfile}
                disabled={currentStep === 1 ? !isValidStep1 : (!isValidStep2 || isLoading)}
                className="px-6 py-3 rounded-lg font-semibold transition-all duration-300 
                  bg-gradient-to-r from-purple-500 to-cyan-500 text-white
                  hover:shadow-[0_0_20px_rgba(6,182,212,0.5)] hover:-translate-y-0.5
                  disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none disabled:hover:translate-y-0
                  flex items-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                    Saving...
                  </>
                ) : currentStep === 1 ? (
                  <>
                    Continue
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </>
                ) : (
                  <>
                    Save Profile
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </>
                )}
              </button>
            ) : (
              <div className="flex items-center gap-2 px-6 py-3 rounded-lg bg-green-500/20 border border-green-500/50">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-green-400 animate-scale-in">
                  <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="text-sm font-semibold text-green-400">Profile Saved!</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

function Step1({ selectedType, onSelect }) {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div>
        <h3 className="text-xl font-bold text-white mb-2">Choose Your Trader Type</h3>
        <p className="text-gray-400">This helps LBES personalize the analysis for your specific trading style and goals.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TraderTypeCard
          title="Personal Trader"
          description="Trade your own capital with your own rules and risk management."
          icon={TraderIcons.personal}
          isSelected={selectedType === 'personal'}
          onClick={() => onSelect('personal')}
        />
        <TraderTypeCard
          title="Funded Trader"
          description="Trade under funded account rules with daily loss protection and strict drawdown limits."
          icon={TraderIcons.funded}
          isSelected={selectedType === 'funded'}
          onClick={() => onSelect('funded')}
        />
        <TraderTypeCard
          title="Founder"
          description="Designed for entrepreneurs who trade alongside building businesses. Capital preservation focused."
          icon={TraderIcons.founder}
          isSelected={selectedType === 'founder'}
          onClick={() => onSelect('founder')}
        />
        <TraderTypeCard
          title="Student"
          description="Small account, learning structured execution and building disciplined trading habits."
          icon={TraderIcons.student}
          isSelected={selectedType === 'student'}
          onClick={() => onSelect('student')}
        />
      </div>
    </div>
  );
}

function Step2({ profile, onChange, traderType }) {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div>
        <h3 className="text-xl font-bold text-white mb-2">
          {traderType === 'personal' && 'Personal Trader Settings'}
          {traderType === 'funded' && 'Funded Account Settings'}
          {traderType === 'founder' && 'Founder Settings'}
          {traderType === 'student' && 'Student Settings'}
        </h3>
        <p className="text-gray-400">Fill in your preferences. Everything can be updated later.</p>
      </div>

      {traderType === 'personal' && (
        <PersonalTraderForm profile={profile} onChange={onChange} />
      )}
      {traderType === 'funded' && (
        <FundedTraderForm profile={profile} onChange={onChange} />
      )}
      {traderType === 'founder' && (
        <FounderForm profile={profile} onChange={onChange} />
      )}
      {traderType === 'student' && (
        <StudentForm profile={profile} onChange={onChange} />
      )}
    </div>
  );
}
