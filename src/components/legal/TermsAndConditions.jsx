import React from 'react';
import LegalLayout from './LegalLayout';

export default function TermsAndConditions() {
  const toc = [
    { id: 'acceptance', label: '1. Acceptance of Terms' },
    { id: 'service-desc', label: '2. Service Description' },
    { id: 'user-resp', label: '3. User Responsibilities' },
    { id: 'risk', label: '4. Trading Risk Acknowledgment' },
    { id: 'founder-access', label: '5. Founder Access Subscriptions' },
    { id: 'liability', label: '6. Limitation of Liability' },
  ];

  return (
    <LegalLayout 
      title="Terms & Conditions"
      lastUpdated="October 24, 2024"
      readTime="6 min"
      toc={toc}
    >
      <h2 id="acceptance" className="text-2xl mt-8 mb-4 border-b border-white/10 pb-2">1. Acceptance of Terms</h2>
      <p className="mb-4 text-slate-400 leading-relaxed">
        By accessing or using the LBES platform, you agree to be bound by these Terms & Conditions. If you do not agree to these terms, you may not use the service.
      </p>

      <h2 id="service-desc" className="text-2xl mt-12 mb-4 border-b border-white/10 pb-2">2. Service Description</h2>
      <p className="mb-4 text-slate-400 leading-relaxed">
        LBES provides an AI-assisted execution operating system designed to help improve execution quality through technical and macro analysis. <strong>LBES does not place trades, act as a broker, or guarantee profits.</strong> We provide decision support tools based on historical data and user-defined rules.
      </p>

      <h2 id="user-resp" className="text-2xl mt-12 mb-4 border-b border-white/10 pb-2">3. User Responsibilities</h2>
      <p className="mb-4 text-slate-400 leading-relaxed">
        As a user, you agree to:
      </p>
      <ul className="list-disc pl-5 mb-6 text-slate-400 space-y-2">
        <li>Maintain the confidentiality of your account credentials.</li>
        <li>Provide accurate information for your Trading Profile.</li>
        <li>Not use the platform for any illegal activities or market manipulation.</li>
        <li>Understand that you remain entirely responsible for your own trading decisions.</li>
      </ul>

      <h2 id="risk" className="text-2xl mt-12 mb-4 border-b border-white/10 pb-2">4. Trading Risk Acknowledgment</h2>
      <p className="mb-4 text-slate-400 leading-relaxed">
        Trading in financial markets involves significant risk and may not be suitable for all investors. You acknowledge that:
      </p>
      <ul className="list-disc pl-5 mb-6 text-slate-400 space-y-2">
        <li>Past performance is not indicative of future results.</li>
        <li>AI analysis can be flawed, delayed, or incorrect.</li>
        <li>You are solely responsible for verifying market conditions before executing any trade.</li>
      </ul>

      <h2 id="founder-access" className="text-2xl mt-12 mb-4 border-b border-white/10 pb-2">5. Founder Access Subscriptions</h2>
      <p className="mb-4 text-slate-400 leading-relaxed">
        Founder Access subscriptions provide early access to LBES development and help fund future features. Roadmap items (such as broker integrations, automation beta, and MT5 support) are indicative and subject to change based on development realities.
      </p>

      <h2 id="liability" className="text-2xl mt-12 mb-4 border-b border-white/10 pb-2">6. Limitation of Liability</h2>
      <p className="mb-4 text-slate-400 leading-relaxed">
        To the maximum extent permitted by law, LBES shall not be liable for any direct, indirect, incidental, or consequential damages, including but not lost profits, resulting from the use or inability to use the service, or any reliance on the AI execution engine output.
      </p>
    </LegalLayout>
  );
}
