import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfile } from '../contexts/ProfileContext';
import Badge from './Badge';
import Button from './Button';

const decisionCandles = [
  { x: 42, open: 238, close: 204, high: 260, low: 188, tone: 'up' },
  { x: 76, open: 210, close: 156, high: 232, low: 134, tone: 'up' },
  { x: 110, open: 158, close: 196, high: 138, low: 220, tone: 'down' },
  { x: 144, open: 196, close: 232, high: 172, low: 254, tone: 'down' },
  { x: 178, open: 230, close: 192, high: 248, low: 168, tone: 'up' },
  { x: 212, open: 184, close: 138, high: 206, low: 116, tone: 'up' },
  { x: 246, open: 142, close: 178, high: 122, low: 204, tone: 'down' },
  { x: 280, open: 178, close: 226, high: 154, low: 248, tone: 'down' },
  { x: 314, open: 220, close: 188, high: 238, low: 168, tone: 'up' },
  { x: 348, open: 188, close: 132, high: 210, low: 106, tone: 'up' },
  { x: 382, open: 138, close: 176, high: 112, low: 206, tone: 'down' },
  { x: 416, open: 176, close: 218, high: 156, low: 246, tone: 'down' },
  { x: 450, open: 218, close: 166, high: 242, low: 142, tone: 'up' },
  { x: 484, open: 164, close: 122, high: 184, low: 96, tone: 'up' },
  { x: 518, open: 128, close: 176, high: 104, low: 204, tone: 'down' },
  { x: 552, open: 174, close: 132, high: 204, low: 108, tone: 'up' },
  { x: 586, open: 130, close: 84, high: 154, low: 58, tone: 'up' },
];

const decisionSteps = [
  { confidence: 0, duration: 900 },
  { confidence: 12, duration: 800 },
  { confidence: 28, duration: 850 },
  { confidence: 41, duration: 850 },
  { confidence: 52, duration: 750 },
  { confidence: 63, duration: 850 },
  { confidence: 71, duration: 800 },
  { confidence: 84, duration: 1050 },
  { confidence: 84, duration: 900 },
  { confidence: 88, duration: 2100 },
];

const validations = [
  { label: 'Market Structure', step: 1 },
  { label: 'Liquidity', step: 2 },
  { label: 'Order Flow', step: 3 },
  { label: 'Volatility', step: 4 },
  { label: 'Macro', step: 5 },
  { label: 'Profile', step: 7 },
];

const volumeBars = [26, 38, 31, 44, 58, 42, 35, 50, 68, 46, 39, 56, 72, 48, 64, 54, 78];

const CheckIcon = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M13.2 4.4 6.6 11 3 7.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const EngineBadge = ({ children, active }) => (
  <div className={`decision-badge ${active ? 'is-active' : ''}`}>
    <CheckIcon className="decision-badge-icon" />
    <span>{children}</span>
  </div>
);

const AIDecisionEngine = () => {
  const [step, setStep] = useState(0);
  const confidence = decisionSteps[step].confidence;

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setStep((current) => (current + 1) % decisionSteps.length);
    }, decisionSteps[step].duration);

    return () => window.clearTimeout(timeout);
  }, [step]);

  return (
    <div className={`hero-visual ai-engine-visual decision-step-${step}`} aria-hidden="true">
      <div className="ai-engine-glow ai-engine-glow-purple" />
      <div className="ai-engine-glow ai-engine-glow-cyan" />

      <div className="ai-engine-panel">
        <div className="ai-engine-live">
          <span className="ai-engine-live-dot" />
          <span>LIVE MARKET</span>
        </div>

        <div className="ai-engine-confidence" style={{ '--confidence': confidence }}>
          <span>Confidence</span>
          <strong>{confidence}%</strong>
        </div>

        <svg className="ai-engine-chart" viewBox="0 0 640 360" fill="none" preserveAspectRatio="none">
          <defs>
            <linearGradient id="decisionUp" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#00D4FF" />
              <stop offset="1" stopColor="#2775FF" />
            </linearGradient>
            <linearGradient id="decisionDown" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#A855F7" />
              <stop offset="1" stopColor="#7C5CFF" />
            </linearGradient>
            <filter id="decisionCandleGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <g className="ai-engine-grid" stroke="rgba(255,255,255,0.08)" strokeWidth="1">
            {Array.from({ length: 7 }).map((_, index) => (
              <line key={`v-${index}`} x1={70 + index * 82} y1="28" x2={70 + index * 82} y2="314" />
            ))}
            {Array.from({ length: 5 }).map((_, index) => (
              <line key={`h-${index}`} x1="28" y1={54 + index * 58} x2="612" y2={54 + index * 58} />
            ))}
          </g>

          <path className="ai-engine-path" d="M30 238 C78 204 88 132 134 162 C190 198 198 112 248 148 C304 188 314 226 356 160 C408 80 438 206 482 152 C526 98 542 182 586 84" />

          <g className="structure-layer">
            <path d="M75 132 H138" stroke="#00D4FF" strokeWidth="1.5" strokeDasharray="5 7" />
            <path d="M340 106 H408" stroke="#00D4FF" strokeWidth="1.5" strokeDasharray="5 7" />
            <text x="88" y="122" fill="#9DEBFF" fontSize="11" fontWeight="700">Swing High</text>
            <text x="360" y="96" fill="#9DEBFF" fontSize="11" fontWeight="700">BOS</text>
          </g>

          <g className="liquidity-layer">
            <rect x="496" y="52" width="112" height="36" rx="18" fill="rgba(0,212,255,0.08)" stroke="rgba(0,212,255,0.4)" />
            <path d="M512 86 C536 120 566 116 594 86" stroke="#00D4FF" strokeWidth="2" strokeLinecap="round" />
            <text x="518" y="75" fill="#B8F3FF" fontSize="12" fontWeight="800">Liquidity Pool</text>
          </g>

          {decisionCandles.map(({ x, open, close, high, low, tone }, index) => {
            const top = Math.min(open, close);
            const height = Math.max(Math.abs(close - open), 10);
            const color = tone === 'up' ? 'url(#decisionUp)' : 'url(#decisionDown)';
            const stroke = tone === 'up' ? '#00D4FF' : '#8B5CF6';
            const className = `decision-candle candle-${index} ${index >= 13 ? 'displacement-candle' : ''}`;

            return (
              <g key={x} className={className} style={{ '--candle-delay': index * 90 }} filter="url(#decisionCandleGlow)">
                <line x1={x} y1={Math.min(high, low)} x2={x} y2={Math.max(high, low)} stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
                <rect x={x - 6} y={top} width="12" height={height} rx="3" fill={color} stroke={stroke} strokeWidth="0.9" />
              </g>
            );
          })}
        </svg>

        <div className="ai-engine-volume">
          {volumeBars.map((height, index) => (
            <span key={index} style={{ '--bar-height': `${height}%`, '--bar-index': index }} />
          ))}
        </div>

        <div className="ai-engine-badges">
          <EngineBadge active={step >= 1}>Market Structure</EngineBadge>
          <EngineBadge active={step >= 2}>Liquidity Sweep</EngineBadge>
          <EngineBadge active={step >= 3}>Institutional Order Flow</EngineBadge>
          <EngineBadge active={step >= 4}>Volatility</EngineBadge>
        </div>

        <div className={`macro-card ${step >= 5 ? 'is-visible' : ''}`}>
          <span>USD News</span>
          <strong>Low Risk</strong>
          <p>Macro Aligned</p>
          <CheckIcon className="macro-check" />
        </div>

        <div className={`sentiment-card ${step >= 6 ? 'is-visible' : ''}`}>
          <span>Market Sentiment</span>
          <strong>Risk On</strong>
          <p>Fear &amp; Greed</p>
        </div>

        <div className={`profile-card ${step >= 7 ? 'is-visible' : ''}`}>
          <span>Trader Type</span>
          <strong>Funded Trader</strong>
          <dl>
            <div><dt>Capital</dt><dd>$10,000</dd></div>
            <div><dt>Risk Per Trade</dt><dd>0.5%</dd></div>
            <div><dt>Preferred RR</dt><dd>1:3</dd></div>
            <div><dt>Style</dt><dd>Intraday</dd></div>
          </dl>
        </div>

        <div className={`validation-stack ${step >= 8 ? 'is-visible' : ''}`}>
          {validations.map((item) => (
            <div key={item.label} className={step >= item.step ? 'is-valid' : ''}>
              <span>{item.label}</span>
              <CheckIcon />
            </div>
          ))}
        </div>

        <svg className={`ai-engine-lines ${step >= 8 ? 'is-visible' : ''}`} viewBox="0 0 640 420" preserveAspectRatio="none">
          <path d="M110 104 C220 126 290 164 350 210" />
          <path d="M530 104 C452 132 396 168 350 210" />
          <path d="M112 336 C226 306 292 262 350 210" />
          <path d="M528 332 C448 298 398 256 350 210" />
        </svg>

        <div className={`final-decision-card ${step >= 9 ? 'is-visible' : ''}`}>
          <span>LBES AI EXECUTION</span>
          <strong>BUY</strong>
          <div className="final-confidence">
            <p>Confidence <b>88%</b></p>
            <i />
          </div>
          <em>Entry Ready</em>
          <small>High Probability</small>
        </div>
      </div>
    </div>
  );
};

const ENGINEERING_FORMULAS = [
  'E = mc²',
  'ΣPnL',
  'R:R = TP / SL',
  'WinRate = Wins / Trades',
  'EV = (P(win) × Reward) − (P(loss) × Risk)',
  'Confidence = AI Score',
  'Position Size = Risk ÷ Stop',
  'f(x) = Market Structure',
  '∇ Execution Quality',
  'Probability(x)',
  'Risk(x)',
  'Liquidity(t)'
];

const CALCULATION_STRINGS = [
  'AI SCORE...',
  'Analyzing...',
  'BTCUSD',
  'EURUSD',
  'Risk Matrix',
  'Macro Sync',
  'Order Flow',
  'Liquidity',
  'Execution',
  'Signal'
];

const HeroBackgroundDetail = () => {
  const [pulseIndex, setPulseIndex] = useState(-1);
  const [formulas, setFormulas] = useState([]);
  const [strings, setStrings] = useState([]);
  const [particles, setParticles] = useState([]);
  const [waveActive, setWaveActive] = useState(false);

  useEffect(() => {
    // Generate initial randomized items, keeping them off the center hero content
    // and randomly distributing them around.
    const generateItems = (source, count) => {
      const shuffled = [...source].sort(() => 0.5 - Math.random());
      return shuffled.slice(0, count).map((text, i) => {
        // avoid center area where text and graphic are (approx x: 20-80%, y: 20-80%)
        const isLeft = Math.random() > 0.5;
        const left = isLeft ? `${5 + Math.random() * 20}%` : `${75 + Math.random() * 20}%`;
        const top = `${10 + Math.random() * 80}%`;

        return {
          id: `${text}-${i}-${Math.random()}`,
          text,
          top,
          left,
          delay: `${Math.random() * 10}s`,
          duration: `${12 + Math.random() * 6}s`,
        };
      });
    };

    setFormulas(generateItems(ENGINEERING_FORMULAS, 10));
    setStrings(generateItems(CALCULATION_STRINGS, 6));

    const newParticles = Array.from({ length: 40 }).map((_, i) => ({
      id: `p-${i}`,
      left: `${Math.random() * 100}%`,
      bottom: `${-10 - Math.random() * 20}%`,
      delay: `${Math.random() * 20}s`,
      duration: `${15 + Math.random() * 15}s`,
    }));
    setParticles(newParticles);
  }, []);

  useEffect(() => {
    // Calculation pulse every 8-12 seconds
    const pulseInterval = setInterval(() => {
      setPulseIndex((prev) => {
        // We need access to the current length but we know it's 10
        const index = Math.floor(Math.random() * 10);
        return index;
      });
      
      // Clear pulse after 1s
      setTimeout(() => setPulseIndex(-1), 1000);
    }, 10000);

    // Background wave every 15-20 seconds
    const waveInterval = setInterval(() => {
      setWaveActive(true);
      setTimeout(() => setWaveActive(false), 8000);
    }, 18000);

    return () => {
      clearInterval(pulseInterval);
      clearInterval(waveInterval);
    };
  }, []);

  return (
    <>
      <div className="hero-bg-blueprint" />
      <div className="hero-bg-coordinates" />

      {/* Blueprint Connection Network */}
      <svg className={`hero-bg-network ${pulseIndex !== -1 ? 'network-pulse-active' : ''}`} viewBox="0 0 1440 920" preserveAspectRatio="none" aria-hidden="true">
        <path d="M100 200 L300 150 L500 350 L800 250 L1100 400 L1300 200" />
        <path d="M200 600 L450 750 L750 550 L1000 650 L1250 450 L1400 700" />
        <path d="M300 150 L450 750" strokeDasharray="4 8" />
        <path d="M800 250 L750 550" strokeDasharray="4 8" />
        <path d="M1100 400 L1250 450" strokeDasharray="4 8" />
        <circle cx="300" cy="150" r="2" />
        <circle cx="450" cy="750" r="2" />
        <circle cx="750" cy="550" r="2" />
        <circle cx="800" cy="250" r="2" />
        <circle cx="1100" cy="400" r="2" />
        <circle cx="1250" cy="450" r="2" />
      </svg>

      {/* Soft wave motion */}
      <div className={`hero-bg-wave ${waveActive ? 'is-active' : ''}`} />

      {/* Engineering Formula Layer */}
      <div className="hero-layer-formulas" aria-hidden="true">
        {formulas.map((item, index) => (
          <div
            key={item.id}
            className={`research-formula ${pulseIndex === index ? 'is-pulsing' : ''}`}
            style={{
              top: item.top,
              left: item.left,
              '--delay': item.delay,
              '--duration': item.duration,
            }}
          >
            {item.text}
          </div>
        ))}
      </div>

      {/* Data Calculation Layer */}
      <div className="hero-layer-data" aria-hidden="true">
        {strings.map((item) => (
          <div
            key={item.id}
            className="research-data-string"
            style={{
              top: item.top,
              left: item.left,
              '--delay': item.delay,
              '--duration': item.duration,
            }}
          >
            {item.text}
          </div>
        ))}
      </div>

      {/* Particle Layer */}
      <div className="hero-layer-particles" aria-hidden="true">
        {particles.map((p) => (
          <span
            key={p.id}
            className="research-particle"
            style={{
              left: p.left,
              bottom: p.bottom,
              '--delay': p.delay,
              '--duration': p.duration,
            }}
          />
        ))}
      </div>
    </>
  );
};

export default function Hero() {
  const navigate = useNavigate();
  const { user } = useProfile();

  return (
    <section className="hero-section relative h-[920px] min-h-[920px] overflow-hidden pt-20">
      <div className="hero-background" aria-hidden="true">
        <div className="hero-bg-base" />
        <div className="hero-bg-purple" />
        <div className="hero-bg-blue" />
        <div className="hero-bg-ambient hero-bg-ambient-one" />
        <div className="hero-bg-ambient hero-bg-ambient-two" />
        <HeroBackgroundDetail />
        <div className="hero-bg-grid" />
        <div className="hero-bg-noise" />
        <div className="hero-bg-vignette" />
      </div>

      <div className="relative z-10 mx-auto flex h-full max-w-[1400px] items-center px-6 sm:px-8">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[45%_55%]">
          <div className="flex max-w-[650px] flex-col justify-center">
            <Badge className="mb-8 self-start border-white/10 bg-white/[0.055] text-gray-300 shadow-[0_0_36px_rgba(139,92,246,0.12)] backdrop-blur-xl">
              AI EXECUTION OS FOR TRADERS
            </Badge>

            <h1 className="hero-headline mb-8 text-[58px] font-[900] leading-[0.91] sm:text-[70px] lg:text-[84px]">
              <span className="hero-headline-white">Trade Less</span><br />
              <span className="hero-headline-gradient">Execute Better</span>
            </h1>

            <p className="mb-12 max-w-[620px] text-[22px] leading-[1.55] text-[#C7CBD8]">
              LBES combines market structure, liquidity, macro events and your trading profile to deliver only high-quality execution opportunities.
            </p>

            <div className="cta-row flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-6">
              {user ? (
                <Button 
                  variant="primary" 
                  onClick={() => navigate('/performance')}
                  className="hero-cta group rounded-[20px] px-7 py-4 text-base font-bold"
                >
                  Go to Dashboard
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="ml-3 transition-transform duration-200 group-hover:translate-x-1"
                  >
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Button>
              ) : (
                <Button 
                  variant="primary" 
                  onClick={() => navigate('/auth')}
                  className="hero-cta group rounded-[20px] px-7 py-4 text-base font-bold"
                >
                  Build My Trading Profile
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="ml-3 transition-transform duration-200 group-hover:translate-x-1"
                  >
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Button>
              )}

              <button
                onClick={() => {
                  navigate('/lab');
                  setTimeout(() => {
                    const el = document.getElementById('roadmap');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }, 150);
                }}
                className="text-base font-bold text-white bg-white/5 hover:bg-white/10 px-7 py-4 rounded-[20px] transition-colors shadow-[0_0_20px_rgba(255,255,255,0.02)]"
              >
                Explore Roadmap
              </button>
            </div>
          </div>

          <div className="relative h-[520px] sm:h-[620px] lg:h-[700px]">
            <AIDecisionEngine />
          </div>
        </div>
      </div>
    </section>
  );
}

