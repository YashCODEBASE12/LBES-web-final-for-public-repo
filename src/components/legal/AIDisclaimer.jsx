import React from 'react';
import LegalLayout from './LegalLayout';

export default function AIDisclaimer() {
  const toc = [
    { id: 'decision-support', label: '1. Decision Support Only' },
    { id: 'ai-limitations', label: '2. AI Limitations' },
    { id: 'user-control', label: '3. User Control' },
  ];

  return (
    <LegalLayout 
      title="AI Disclaimer"
      lastUpdated="October 24, 2024"
      readTime="3 min"
      toc={toc}
    >
      <h2 id="decision-support" className="text-2xl mt-8 mb-4 border-b border-white/10 pb-2">1. Decision Support Only</h2>
      <p className="mb-4 text-slate-400 leading-relaxed">
        LBES utilizes artificial intelligence to aggregate technical, macro, and profile data to generate execution scores and structural analysis. <strong>LBES is a decision support tool, not a financial advisor.</strong> We do not provide financial, investment, or trading advice.
      </p>

      <h2 id="ai-limitations" className="text-2xl mt-12 mb-4 border-b border-white/10 pb-2">2. AI Limitations</h2>
      <p className="mb-4 text-slate-400 leading-relaxed">
        You acknowledge that:
      </p>
      <ul className="list-disc pl-5 mb-6 text-slate-400 space-y-2">
        <li>AI models can hallucinate, misinterpret market structures, or produce incorrect confidence scores.</li>
        <li>Market conditions change rapidly, and AI analysis may lag behind real-time price action or news events.</li>
        <li>Past performance or successful AI predictions do not guarantee future results.</li>
      </ul>

      <h2 id="user-control" className="text-2xl mt-12 mb-4 border-b border-white/10 pb-2">3. User Control</h2>
      <p className="mb-4 text-slate-400 leading-relaxed">
        Every trading decision remains yours. You are responsible for verifying all AI-generated analysis against live charts and your own risk parameters before entering any trade.
      </p>
    </LegalLayout>
  );
}
