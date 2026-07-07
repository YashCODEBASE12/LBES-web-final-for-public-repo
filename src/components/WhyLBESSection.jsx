import React, { useEffect, useState } from 'react';
import SectionTitle from './SectionTitle';
import WhyLBESCard from './WhyLBESCard';

const genericChips = [
  'Same Indicators',
  'Same News',
  'Same Chart',
  'Same Signals',
  'Same Strategy',
  'Same Result',
];

const traderOutputs = [
  {
    trader: 'Funded Trader',
    capital: '$100,000',
    risk: '0.25%',
    decision: 'WAIT',
    tone: 'wait',
  },
  {
    trader: 'Personal Trader',
    capital: '$5,000',
    risk: '1%',
    decision: 'BUY',
    tone: 'buy',
  },
  {
    trader: 'Swing Trader',
    capital: '$25,000',
    risk: '0.75%',
    decision: 'BUY',
    tone: 'buy',
  },
  {
    trader: 'Scalper',
    capital: '$15,000',
    risk: '0.30%',
    decision: 'SELL',
    tone: 'sell',
  },
];

const pillars = [
  {
    title: 'Personalized',
    text: 'Every execution adapts to your profile.',
    type: 'user',
  },
  {
    title: 'Institutional',
    text: '17 Intelligence Layers working together.',
    type: 'bank',
  },
  {
    title: 'Risk First',
    text: 'Protect capital before looking for profit.',
    type: 'shield',
  },
  {
    title: 'Repeatable',
    text: 'Build a consistent execution process.',
    type: 'loop',
  },
];

const PersonalOutputCard = () => {
  const [profileIndex, setProfileIndex] = useState(0);
  const profile = traderOutputs[profileIndex];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const interval = window.setInterval(() => {
      setProfileIndex((current) => (current + 1) % traderOutputs.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="why-compare-output-card" key={profile.trader}>
      <div className="why-output-header">
        <span>{profile.trader}</span>
        <strong className={`is-${profile.tone}`}>{profile.decision}</strong>
      </div>
      <div className="why-output-grid">
        <div>
          <span>Capital</span>
          <strong>{profile.capital}</strong>
        </div>
        <div>
          <span>Risk</span>
          <strong>{profile.risk}</strong>
        </div>
        <div>
          <span>Decision</span>
          <strong className={`is-${profile.tone}`}>{profile.decision}</strong>
        </div>
      </div>
    </div>
  );
};

const ComparisonCard = () => (
  <div className="why-compare-card glass-panel">
    <div className="why-compare-badge">LBES AI CORE</div>
    <h3>
      <span>One Market.</span>
      <span className="why-gradient-text">Different Decisions.</span>
    </h3>
    <p>Institutional intelligence, personalized for your trading style.</p>

    <div className="why-compare-grid" aria-label="Traditional tools compared with LBES personalized outputs">
      <div className="why-generic-side">
        <span className="why-side-label">Generic Tools</span>
        <h4>Traditional Trading Tools</h4>
        <div className="why-generic-chips">
          {genericChips.map((chip) => (
            <span key={chip}>{chip}</span>
          ))}
        </div>
      </div>

      <div className="why-compare-arrow" aria-hidden="true">
        <span />
      </div>

      <div className="why-lbes-side">
        <span className="why-side-label">LBES</span>
        <h4>LBES Personal AI OS</h4>
        <PersonalOutputCard />
      </div>
    </div>
  </div>
);

export default function WhyLBESSection() {
  return (
    <section className="why-compare-section relative py-24 md:py-32 bg-transparent overflow-hidden">
      <div className="why-compare-particles" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, index) => (
          <span key={index} style={{ '--particle-index': index }} />
        ))}
      </div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10 max-w-[1200px]">
        <SectionTitle
          title="Why LBES"
          subtitle="Most trading tools give everyone the same information. LBES builds every execution around your own trading profile."
          className="mb-16"
        />

        <ComparisonCard />

        <div className="why-pillar-grid">
          {pillars.map((pillar) => (
            <WhyLBESCard
              key={pillar.title}
              title={pillar.title}
              description={pillar.text}
              type={pillar.type}
            />
          ))}
        </div>

        <p className="why-compare-end-text">
          <span>The market is the same for everyone.</span>
          <span>The execution should never be.</span>
        </p>
      </div>
    </section>
  );
}
