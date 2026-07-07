import React from 'react';
import LegalLayout from './LegalLayout';

export default function SecurityPolicy() {
  const toc = [
    { id: 'infrastructure', label: '1. Secure Infrastructure' },
    { id: 'data-protection', label: '2. Data Protection' },
    { id: 'future-integrations', label: '3. Future Integrations' },
  ];

  return (
    <LegalLayout 
      title="Security Policy"
      lastUpdated="October 24, 2024"
      readTime="3 min"
      toc={toc}
    >
      <h2 id="infrastructure" className="text-2xl mt-8 mb-4 border-b border-white/10 pb-2">1. Secure Infrastructure</h2>
      <p className="mb-4 text-slate-400 leading-relaxed">
        LBES is built around security. We use modern security practices to protect your information, including secure authentication, encrypted connections (HTTPS/TLS), and protected cloud infrastructure.
      </p>

      <h2 id="data-protection" className="text-2xl mt-12 mb-4 border-b border-white/10 pb-2">2. Data Protection</h2>
      <p className="mb-4 text-slate-400 leading-relaxed">
        Your trading profile belongs to you. We isolate user workspaces to ensure that your trading parameters and saved analyses are private and inaccessible to other users.
      </p>

      <h2 id="future-integrations" className="text-2xl mt-12 mb-4 border-b border-white/10 pb-2">3. Future Integrations</h2>
      <p className="mb-4 text-slate-400 leading-relaxed">
        As outlined in our roadmap, future features such as:
      </p>
      <ul className="list-disc pl-5 mb-6 text-slate-400 space-y-2">
        <li>Broker integrations (e.g., MT5)</li>
        <li>Trading automation</li>
        <li>Strategy Builder</li>
        <li>AI Chat</li>
      </ul>
      <p className="mb-4 text-slate-400 leading-relaxed">
        will <strong>only be enabled with your explicit permission</strong>. We will never connect to external brokers or execute automated trades without direct authorization and secure API key management.
      </p>
    </LegalLayout>
  );
}
