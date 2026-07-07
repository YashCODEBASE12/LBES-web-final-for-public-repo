import React from 'react';
import LegalLayout from './LegalLayout';

export default function FounderAccessPolicy() {
  const toc = [
    { id: 'funding', label: '1. Funding Development' },
    { id: 'roadmap', label: '2. Current Roadmap' },
    { id: 'changes', label: '3. Roadmap Changes' },
  ];

  return (
    <LegalLayout 
      title="Founder Access Policy"
      lastUpdated="October 24, 2024"
      readTime="3 min"
      toc={toc}
    >
      <h2 id="funding" className="text-2xl mt-8 mb-4 border-b border-white/10 pb-2">1. Funding Development</h2>
      <p className="mb-4 text-slate-400 leading-relaxed">
        Building LBES together requires resources. Founder subscriptions help fund the next versions of LBES while giving early members exclusive access and locked-in founder pricing.
      </p>

      <h2 id="roadmap" className="text-2xl mt-12 mb-4 border-b border-white/10 pb-2">2. Current Roadmap</h2>
      <p className="mb-4 text-slate-400 leading-relaxed">
        Our indicative roadmap outlines the vision for LBES:
      </p>
      <ul className="list-disc pl-5 mb-6 text-slate-400 space-y-2">
        <li><strong>V0.1:</strong> Core execution analysis, market structure breakdown, and initial dashboard.</li>
        <li><strong>V0.2:</strong> Enhanced AI modeling, deeper macro layers, and performance tracking.</li>
        <li><strong>V0.3:</strong> Strategy builder and early automation testing.</li>
        <li><strong>Version 1:</strong> Full MT5 integration, complete AI execution operating system.</li>
      </ul>

      <h2 id="changes" className="text-2xl mt-12 mb-4 border-b border-white/10 pb-2">3. Roadmap Changes</h2>
      <p className="mb-4 text-slate-400 leading-relaxed">
        Roadmap features may evolve as development continues. We actively adapt our development based on user feedback and technical realities. By subscribing, you acknowledge that you are purchasing access to the current version, with the expectation of future updates as outlined, but without a binding guarantee on specific release dates.
      </p>
    </LegalLayout>
  );
}
