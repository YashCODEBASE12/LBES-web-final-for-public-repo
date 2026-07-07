import React from 'react';
import LegalLayout from './LegalLayout';

export default function PrivacyPolicy() {
  const toc = [
    { id: 'introduction', label: '1. Introduction' },
    { id: 'data-collection', label: '2. Information We Collect' },
    { id: 'data-usage', label: '3. How We Use Your Data' },
    { id: 'data-sharing', label: '4. Data Sharing & Disclosure' },
    { id: 'user-controls', label: '5. Your Controls & Choices' },
    { id: 'contact', label: '6. Contact Us' },
  ];

  return (
    <LegalLayout 
      title="Privacy Policy"
      lastUpdated="October 24, 2024"
      readTime="5 min"
      toc={toc}
    >
      <h2 id="introduction" className="text-2xl mt-8 mb-4 border-b border-white/10 pb-2">1. Introduction</h2>
      <p className="mb-4 text-slate-400 leading-relaxed">
        At LBES, your privacy comes first. We only collect the information strictly necessary to personalize your trading experience and deliver our AI-assisted execution support. This Privacy Policy outlines what data we collect, how it is used, and the control you have over your personal information.
      </p>

      <h2 id="data-collection" className="text-2xl mt-12 mb-4 border-b border-white/10 pb-2">2. Information We Collect</h2>
      <p className="mb-4 text-slate-400 leading-relaxed">
        We collect the following categories of information to provide and improve the LBES service:
      </p>
      <ul className="list-disc pl-5 mb-6 text-slate-400 space-y-2">
        <li><strong>Account Information:</strong> Name, email address, and authentication credentials.</li>
        <li><strong>Trading Profile:</strong> Risk tolerance, preferred pairs, capital allocation rules, and strategy parameters.</li>
        <li><strong>Saved Analyses & Journal:</strong> Market structures you mark up, your AI execution journal, and notes.</li>
        <li><strong>Device & Usage Analytics:</strong> IP address, browser type, and interactions with the LBES platform to improve performance.</li>
        <li><strong>Subscription Status:</strong> Payment history and current tier access (processed securely via Stripe).</li>
      </ul>

      <h2 id="data-usage" className="text-2xl mt-12 mb-4 border-b border-white/10 pb-2">3. How We Use Your Data</h2>
      <p className="mb-4 text-slate-400 leading-relaxed">
        Your data is used exclusively to:
      </p>
      <ul className="list-disc pl-5 mb-6 text-slate-400 space-y-2">
        <li>Provide, maintain, and improve the AI execution engine.</li>
        <li>Personalize your trading dashboard based on your Trading Profile.</li>
        <li>Process transactions and manage your Founder Access subscription.</li>
        <li>Send important administrative notices and product updates.</li>
      </ul>

      <h2 id="data-sharing" className="text-2xl mt-12 mb-4 border-b border-white/10 pb-2">4. Data Sharing & Disclosure</h2>
      <p className="mb-4 text-slate-400 leading-relaxed">
        <strong>What We Never Do:</strong>
      </p>
      <ul className="list-disc pl-5 mb-6 text-slate-400 space-y-2">
        <li>We <strong>never</strong> sell your personal data.</li>
        <li>We <strong>never</strong> share your trading history publicly.</li>
        <li>We <strong>never</strong> access your broker accounts without explicit authorization.</li>
        <li>We <strong>never</strong> use your data for third-party advertising.</li>
      </ul>
      <p className="mb-4 text-slate-400 leading-relaxed">
        We may share data only with essential service providers (e.g., payment processors, secure cloud hosting) strictly bound by confidentiality agreements, or if required by law.
      </p>

      <h2 id="user-controls" className="text-2xl mt-12 mb-4 border-b border-white/10 pb-2">5. Your Controls & Choices</h2>
      <p className="mb-4 text-slate-400 leading-relaxed">
        You retain full ownership and control over your data. At any time, you can:
      </p>
      <ul className="list-disc pl-5 mb-6 text-slate-400 space-y-2">
        <li>Update or correct your Trading Profile via the Settings dashboard.</li>
        <li>Request deletion of your account and all associated data.</li>
        <li>Export your saved analyses and journal entries (feature coming soon).</li>
      </ul>

      <h2 id="contact" className="text-2xl mt-12 mb-4 border-b border-white/10 pb-2">6. Contact Us</h2>
      <p className="mb-4 text-slate-400 leading-relaxed">
        If you have questions about this Privacy Policy or wish to exercise your data rights, please contact our support team at <a href="mailto:privacy@lbes.app">privacy@lbes.app</a>.
      </p>
    </LegalLayout>
  );
}
