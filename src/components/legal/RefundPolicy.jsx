import React from 'react';
import LegalLayout from './LegalLayout';

export default function RefundPolicy() {
  const toc = [
    { id: 'early-access', label: '1. Founder Access Policy' },
    { id: 'eligibility', label: '2. Refund Eligibility' },
    { id: 'process', label: '3. Request Process' },
  ];

  return (
    <LegalLayout 
      title="Refund Policy"
      lastUpdated="October 24, 2024"
      readTime="3 min"
      toc={toc}
    >
      <h2 id="early-access" className="text-2xl mt-8 mb-4 border-b border-white/10 pb-2">1. Founder Access Policy</h2>
      <p className="mb-4 text-slate-400 leading-relaxed">
        Current subscriptions provide early access to LBES development. By purchasing a Founder Access or Professional tier, you acknowledge that you are supporting a product actively in development. Roadmap features may be incomplete or subject to change.
      </p>

      <h2 id="eligibility" className="text-2xl mt-12 mb-4 border-b border-white/10 pb-2">2. Refund Eligibility</h2>
      <p className="mb-4 text-slate-400 leading-relaxed">
        Because LBES provides access to proprietary AI engines and market data immediately upon subscription, standard subscriptions are generally non-refundable. However, we review requests on a case-by-case basis under the following conditions:
      </p>
      <ul className="list-disc pl-5 mb-6 text-slate-400 space-y-2">
        <li>The service cannot be delivered as described due to prolonged technical failure.</li>
        <li>Billing errors or duplicate charges.</li>
        <li>Statutory refund rights applicable in your jurisdiction.</li>
      </ul>

      <h2 id="process" className="text-2xl mt-12 mb-4 border-b border-white/10 pb-2">3. Request Process</h2>
      <p className="mb-4 text-slate-400 leading-relaxed">
        To request a refund review, please contact support@lbes.app with your account email, receipt, and the reason for the request. Reviews typically take 3-5 business days.
      </p>
    </LegalLayout>
  );
}
