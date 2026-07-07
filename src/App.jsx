import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ProfileProvider, useProfile } from './contexts/ProfileContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkflowSection from './components/WorkflowSection';
import WhyLBESSection from './components/WhyLBESSection';
import WhoUsesSection from './components/WhoUsesSection';
import FinalCTASection from './components/FinalCTASection';
import ProfileOnboarding from './components/ProfileOnboarding';
import ProfileSuccessTransition from './components/ProfileSuccessTransition';
import ScrollToTop from './components/ScrollToTop';
import Analyze from './components/Analyze';
import DashboardLayout from './components/dashboard/DashboardLayout';
import PerformanceDashboard from './components/dashboard/PerformanceDashboard';
import SettingsLayout from './components/settings/SettingsLayout';
import LBESLab from './components/lab/LBESLab';
import PrivacyPolicy from './components/legal/PrivacyPolicy';
import TermsAndConditions from './components/legal/TermsAndConditions';
import RefundPolicy from './components/legal/RefundPolicy';
import AIDisclaimer from './components/legal/AIDisclaimer';
import SecurityPolicy from './components/legal/SecurityPolicy';
import FounderAccessPolicy from './components/legal/FounderAccessPolicy';
import AuthPage from './components/auth/AuthPage';

// ── Protected Route Wrapper ──
const ProtectedRoute = ({ children }) => {
  const { user, isLoading } = useProfile();
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#05060B] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-emerald-500/30 border-t-emerald-400 rounded-full animate-spin" />
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/auth" replace />;
  }
  
  return children;
};

const GlobalBackground = () => (
  <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden bg-[#05060B]">
    <div className="absolute top-0 left-0 w-full h-[800px] bg-[radial-gradient(ellipse_at_top_left,rgba(79,70,229,0.12),transparent_70%)]" />
    <div className="absolute top-1/3 right-0 w-[800px] h-[800px] bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.08),transparent_60%)] transform translate-x-1/3" />
    <div className="absolute bottom-1/4 left-0 w-[1000px] h-[600px] bg-[radial-gradient(ellipse_at_left,rgba(6,182,212,0.06),transparent_60%)] transform -translate-x-1/4" />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] animate-pulse-glow" />
    <div className="absolute inset-0 bg-grid-pattern opacity-40" />
    <div className="absolute inset-0 noise-overlay mix-blend-overlay" />
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(5,6,11,0.6)_100%)]" />
  </div>
);

// LandingPage is clean — no onboarding logic needed here anymore.
// ProfileOnboarding/ProfileSuccessTransition are mounted globally in App.
function LandingPage() {
  return (
    <>
      <GlobalBackground />
      <Navbar />
      <main className="relative z-0">
        <Hero />
        <WorkflowSection />
        <WhyLBESSection />
        <WhoUsesSection />
        <FinalCTASection />
      </main>
    </>
  );
}

function AnalyzePage() {
  return (
    <>
      <GlobalBackground />
      <Analyze />
    </>
  );
}

function App() {
  return (
    <ProfileProvider>
      {/* 
        ProfileOnboarding and ProfileSuccessTransition are rendered GLOBALLY here,
        outside <Routes>. This means their state (isOnboardingOpen) is never lost
        when the user navigates between pages — the modal persists correctly.
      */}
      <ProfileOnboarding />
      <ProfileSuccessTransition />
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/analyze" element={
          <ProtectedRoute>
            <AnalyzePage />
          </ProtectedRoute>
        } />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/performance" element={
          <ProtectedRoute>
            <DashboardLayout>
              <PerformanceDashboard />
            </DashboardLayout>
          </ProtectedRoute>
        } />
        <Route path="/settings" element={
          <ProtectedRoute>
            <SettingsLayout />
          </ProtectedRoute>
        } />
        <Route path="/lab" element={<LBESLab />} />
        <Route path="/legal/privacy" element={<PrivacyPolicy />} />
        <Route path="/legal/terms" element={<TermsAndConditions />} />
        <Route path="/legal/refund" element={<RefundPolicy />} />
        <Route path="/legal/ai-disclaimer" element={<AIDisclaimer />} />
        <Route path="/legal/security" element={<SecurityPolicy />} />
        <Route path="/legal/founder-access" element={<FounderAccessPolicy />} />
      </Routes>
    </ProfileProvider>
  );
}

export default App;
