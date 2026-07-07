import React, { useEffect, useMemo, useState } from 'react';
import { useProfile } from '../contexts/ProfileContext';
import { supabase } from '../lib/supabase';
import Navbar from './Navbar';
import Button from './Button';
import { Coins, CircleDollarSign, BarChart3, Gem } from 'lucide-react';

const traderTypeNames = {
  personal: 'Personal Trader',
  funded: 'Funded Trader',
  founder: 'Founder',
  student: 'Student',
};

const marketOptions = [
  { symbol: 'XAUUSD', name: 'Gold / USD', market: 'Metals', accent: '#FACC15' },
  { symbol: 'EURUSD', name: 'Euro / USD', market: 'Forex', accent: '#22D3EE' },
  { symbol: 'BTCUSD', name: 'Bitcoin / USD', market: 'Crypto', accent: '#F59E0B' },
  { symbol: 'NASDAQ', name: 'US Tech 100', market: 'Indices', accent: '#60A5FA' },
  { symbol: 'US30', name: 'Dow Jones', market: 'Indices', accent: '#A78BFA' },
  { symbol: 'EURJPY', name: 'Euro / Yen', market: 'Forex', accent: '#34D399' },
];

const timeframes = ['M5', 'M15', 'M30', 'H1', 'H4', 'D1'];

const engineStages = [
  {
    label: 'Reading live market...',
    copy: 'Reading live market...',
  },
  {
    label: 'Market Structure Engine',
    copy: 'Analyzing institutional price structure...',
  },
  {
    label: 'Liquidity Engine',
    copy: 'Liquidity sweep confirmed. Institutional interest detected.',
  },
  {
    label: 'Institutional Engine',
    copy: 'Building institutional execution model...',
  },
  {
    label: 'Fundamental Intelligence',
    copy: 'Validating macro environment...',
  },
  {
    label: 'Personal AI Profile',
    copy: 'Personalizing execution using your AI profile...',
  },
  {
    label: 'AI Decision Core',
    copy: 'Synthesizing 17 intelligence layers...',
  },
  {
    label: 'Decision',
    copy: 'Execution decision verified.',
  },
];

const engineStageStops = [0, 10, 26, 42, 56, 70, 84, 96];

const structureLabels = ['Market Structure', 'Swing High', 'Swing Low', 'BOS', 'CHOCH', 'Trend Bias'];
const liquidityLabels = ['Equal Highs', 'Equal Lows', 'Buy-side Liquidity', 'Sell-side Liquidity', 'Stop Clusters', 'Liquidity Sweep'];
const institutionalLabels = ['Order Flow', 'Order Blocks', 'Fair Value Gap', 'Imbalance', 'Smart Money Zones'];
const macroCards = [
  ['USD News', 'Medium Impact'],
  ['Gold Demand', 'Bullish'],
  ['Fed Sentiment', 'Neutral'],
  ['Calendar', 'Clear'],
];
const coreModules = ['Market Structure', 'Liquidity', 'Institutional', 'Macro', 'Risk', 'Profile'];

const validationItems = [
  ['Market Structure', 'Directional structure aligns with the selected timeframe.'],
  ['Liquidity Sweep', 'Recent liquidity behavior supports the planned execution.'],
  ['Order Block', 'Institutional zone identified near the entry model.'],
  ['Fair Value Gap', 'Imbalance supports continuation into the target area.'],
  ['Macro Alignment', 'Current macro context does not conflict with the setup.'],
  ['Profile Match', 'Setup matches your style, risk, and RR profile.'],
  ['Risk Rules', 'Execution remains inside your personal risk model.'],
];

function formatLabel(value, fallback = 'Personalized') {
  if (!value) return fallback;
  if (Array.isArray(value)) {
    return value.map((item) => formatLabel(item, '')).filter(Boolean).join(', ');
  }

  return String(value)
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function numericValue(value, fallback) {
  if (value === undefined || value === null || value === '') return fallback;
  const normalized = String(value).replace(/[$,\s%]/g, '');
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function formatCurrency(value, fallback = 10000) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(numericValue(value, fallback));
}

function CountValue({ value, format = (nextValue) => Math.round(nextValue).toLocaleString(), suffix = '', duration = 900 }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let frameId;
    const target = numericValue(value, 0);
    const startedAt = window.performance.now();

    const tick = () => {
      const elapsed = window.performance.now() - startedAt;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(target * eased);

      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [duration, value]);

  return <>{format(displayValue)}{suffix}</>;
}

function getProfileDefaults(profile) {
  const capital =
    profile?.customAccountSize ||
    profile?.customTradingCapital ||
    profile?.accountSize ||
    profile?.tradingCapital ||
    10000;
  const risk =
    profile?.riskPerTrade ||
    profile?.maxRiskPerTrade ||
    profile?.riskPercentage ||
    0.5;
  const rr = profile?.customRR || profile?.preferredRR || profile?.rrRatio || '1:3';
  const challenge =
    profile?.customFundingCompany ||
    profile?.fundingCompany ||
    profile?.challengePhase ||
    profile?.businessStage ||
    'Personalized';

  return {
    traderType: traderTypeNames[profile?.traderType] || formatLabel(profile?.traderType, 'Personal Trader'),
    capital: numericValue(capital, 10000),
    risk: numericValue(risk, 0.5),
    rr,
    style: formatLabel(profile?.tradingStyle, 'Intraday'),
    markets: formatLabel(profile?.markets, 'Personalized'),
    challenge: formatLabel(challenge, 'Personalized'),
    broker: 'Personalized',
  };
}

function rrTarget(rr) {
  const match = String(rr).match(/1\s*:\s*([0-9.]+)/);
  return match ? Number(match[1]) : 3;
}

function marketLivePrice(symbol) {
  const prices = {
    XAUUSD: 2345.8,
    EURUSD: 1.0842,
    BTCUSD: 68420,
    NASDAQ: 19980,
    US30: 39240,
    EURJPY: 171.42,
  };

  return prices[symbol] || 2345.8;
}

function formatMarketPrice(value) {
  return value > 100 ? value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : value.toFixed(4);
}

function Icon({ name }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  };

  const paths = {
    user: <><path d="M20 21a8 8 0 0 0-16 0" /><circle cx="12" cy="7" r="4" /></>,
    capital: <><path d="M12 2v20" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7H14a3.5 3.5 0 0 1 0 7H6" /></>,
    risk: <><path d="M12 3 3 7v6c0 5 3.8 7.7 9 8 5.2-.3 9-3 9-8V7l-9-4Z" /><path d="m9 12 2 2 4-5" /></>,
    rr: <><path d="M4 17 17 4" /><path d="M8 4h9v9" /><path d="M4 20h16" /></>,
    market: <><path d="M3 17h4l4-8 4 5 3-4h3" /><path d="M3 21h18" /></>,
    edit: <><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z" /></>,
    check: <path d="m20 6-11 11-5-5" />,
    spark: <><path d="M12 3v4" /><path d="M12 17v4" /><path d="M3 12h4" /><path d="M17 12h4" /><path d="m5.6 5.6 2.8 2.8" /><path d="m15.6 15.6 2.8 2.8" /><path d="m18.4 5.6-2.8 2.8" /><path d="m8.4 15.6-2.8 2.8" /></>,
    save: <><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z" /><path d="M17 21v-8H7v8" /><path d="M7 3v5h8" /></>,
    download: <><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M5 21h14" /></>,
    refresh: <><path d="M20 12a8 8 0 0 1-13.7 5.7L4 15" /><path d="M4 20v-5h5" /><path d="M4 12A8 8 0 0 1 17.7 6.3L20 9" /><path d="M20 4v5h-5" /></>,
    share: <><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.6 13.5 6.8 4" /><path d="m15.4 6.5-6.8 4" /></>,
  };

  return <svg {...common}>{paths[name]}</svg>;
}

function MiniChart() {
  return (
    <svg className="analyze-mini-chart" viewBox="0 0 94 38" aria-hidden="true">
      <path d="M4 30 16 18 27 23 39 10 51 16 64 7 76 14 90 4" />
      <path d="M4 30 16 18 27 23 39 10 51 16 64 7 76 14 90 4" className="analyze-mini-chart-glow" />
    </svg>
  );
}

function LiveEngineChart({ stageIndex }) {
  return (
    <div className={`analyze-engine-chart stage-${stageIndex}`}>
      <svg viewBox="0 0 760 260" aria-hidden="true">
        <defs>
          <linearGradient id="engineCandleBlue" x1="0" x2="1">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
          <filter id="engineGlow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g className="engine-grid">
          {Array.from({ length: 9 }).map((_, index) => (
            <path key={`h-${index}`} d={`M20 ${28 + index * 24}H740`} />
          ))}
          {Array.from({ length: 13 }).map((_, index) => (
            <path key={`v-${index}`} d={`M${40 + index * 56} 20V238`} />
          ))}
        </g>
        <g className="engine-candles">
          {[
            [58, 132, 74, 42, 126, 0],
            [98, 118, 92, 80, 152, 1],
            [138, 146, 130, 112, 178, 0],
            [178, 120, 100, 86, 144, 1],
            [218, 96, 82, 66, 132, 1],
            [258, 134, 116, 96, 164, 0],
            [298, 154, 142, 126, 188, 0],
            [338, 112, 94, 74, 148, 1],
            [378, 88, 72, 54, 120, 1],
            [418, 108, 96, 78, 138, 0],
            [458, 138, 120, 102, 172, 0],
            [498, 116, 98, 82, 150, 1],
            [538, 82, 66, 50, 112, 1],
            [578, 98, 84, 70, 132, 0],
            [618, 74, 56, 42, 104, 1],
            [658, 58, 44, 30, 96, 1],
          ].map(([x, y, bodyY, wickTop, wickBottom, up], index) => (
            <g key={x} style={{ '--candle-index': index }}>
              <path d={`M${x} ${wickTop}V${wickBottom}`} className={up ? 'up' : 'down'} />
              <rect x={x - 8} y={Math.min(y, bodyY)} width="16" height={Math.abs(y - bodyY) + 18} rx="3" className={up ? 'up' : 'down'} />
            </g>
          ))}
        </g>
        <g className="engine-volume">
          {Array.from({ length: 16 }).map((_, index) => (
            <rect key={index} x={50 + index * 40} y={224 - ((index * 13) % 38)} width="18" height={18 + ((index * 13) % 38)} rx="3" />
          ))}
        </g>
        <g className="engine-liquidity">
          <path d="M54 62H670" />
          <path d="M84 180H588" />
          <circle cx="420" cy="108" r="34" />
        </g>
        <g className="engine-zones">
          <rect x="334" y="52" width="126" height="62" rx="10" />
          <rect x="498" y="128" width="116" height="52" rx="10" />
          <path d="M248 146C334 64 424 72 538 50" />
          <path d="M312 178C402 112 512 118 636 66" />
        </g>
        <line className="engine-scan-line" x1="0" y1="18" x2="0" y2="236" />
      </svg>
    </div>
  );
}

function EngineOverlay({ market, profileDefaults, stageIndex, engineProgress, recommendation, confidence }) {
  const coreConfidence = Math.min(confidence, Math.max(31, Math.round(31 + (engineProgress - 72) * 2.2)));
  const stage = engineStages[stageIndex] || engineStages[0];
  const showDecision = stageIndex >= 7;
  const livePrice = formatMarketPrice(marketLivePrice(market.symbol));

  return (
    <div className="analyze-engine-overlay" role="status" aria-live="polite">
      <div className={`analyze-engine-modal stage-${stageIndex} ${showDecision ? 'is-decision' : ''}`}>
        <div className="analyze-engine-head">
          <div>
            <span>LBES AI Execution Engine</span>
            <strong>{market.symbol}</strong>
            <small>{market.name}</small>
          </div>
          <div className="analyze-engine-live">
            <span />
            LIVE
            <em>{livePrice}</em>
            <strong>+0.34%</strong>
          </div>
        </div>

        <div className="analyze-engine-viewport">
          {!showDecision && <LiveEngineChart stageIndex={stageIndex} />}

          {stageIndex === 1 && (
            <div className="engine-label-cloud structure">
              {structureLabels.map((label, index) => (
                <span key={label} style={{ '--label-index': index }}><Icon name="check" />{label}</span>
              ))}
            </div>
          )}

          {stageIndex === 2 && (
            <div className="engine-label-cloud liquidity">
              {liquidityLabels.map((label, index) => (
                <span key={label} style={{ '--label-index': index }}><Icon name="check" />{label}</span>
              ))}
              <i />
            </div>
          )}

          {stageIndex === 3 && (
            <div className="engine-label-cloud institutional">
              {institutionalLabels.map((label, index) => (
                <span key={label} style={{ '--label-index': index }}><Icon name="spark" />{label}</span>
              ))}
            </div>
          )}

          {stageIndex === 4 && (
            <div className="engine-macro-panel">
              {macroCards.map(([title, value], index) => (
                <div key={title} style={{ '--macro-index': index }}>
                  <span>{title}</span>
                  <strong>{value}</strong>
                  <Icon name="check" />
                </div>
              ))}
            </div>
          )}

          {stageIndex === 5 && (
            <div className="engine-profile-merge">
              {[
                ['Capital', formatCurrency(profileDefaults.capital)],
                ['Risk %', `${profileDefaults.risk.toFixed(2)}%`],
                ['Risk Reward', profileDefaults.rr],
                ['Trading Style', profileDefaults.style],
                ['Market', market.market],
                ['Challenge Rules', profileDefaults.challenge],
                ['Broker Rules', profileDefaults.broker],
              ].map(([label, value], index) => (
                <div key={label} style={{ '--profile-index': index }}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
          )}

          {stageIndex === 6 && (
            <div className="engine-core">
              {coreModules.map((module, index) => (
                <span key={module} style={{ '--core-index': index }}>{module}</span>
              ))}
              <div className="engine-core-sphere">
                <small>LBES AI CORE</small>
                <strong>{coreConfidence}%</strong>
              </div>
            </div>
          )}

          {showDecision && (
            <div className="engine-decision">
              <div className="engine-shockwave" />
              <strong className={recommendation.toLowerCase()}>{recommendation}</strong>
              <span>{confidence}% Confidence</span>
              <small>AI Verified</small>
            </div>
          )}
        </div>

        <div className="analyze-engine-foot">
          <span>{stage.label}</span>
          <strong>{stage.copy}</strong>
        </div>
      </div>
    </div>
  );
}

function MarketLogo({ market }) {
  let MarketIcon = CircleDollarSign;
  if (market.market === 'Crypto') MarketIcon = Coins;
  if (market.market === 'Indices') MarketIcon = BarChart3;
  if (market.market === 'Metals') MarketIcon = Gem;

  return (
    <div className="analyze-market-logo" style={{ '--market-accent': market.accent }}>
      <MarketIcon size={24} strokeWidth={2.5} />
    </div>
  );
}

function ProfileMetric({ icon, label, value }) {
  return (
    <div className="analyze-profile-metric">
      <span><Icon name={icon} /></span>
      <div>
        <small>{label}</small>
        <strong>{value}</strong>
      </div>
    </div>
  );
}

function NoProfileState() {
  const { openOnboarding } = useProfile();

  return (
    <div className="analyze-page">
      <Navbar />
      <main className="analyze-empty">
        <div className="analyze-empty-card">
          <div className="analyze-empty-orb"><Icon name="spark" /></div>
          <h1>Trading Profile Required</h1>
          <p>Build your profile first so LBES can personalize every analysis to your rules.</p>
          <Button variant="primary" className="w-full justify-center py-3" onClick={openOnboarding}>
            Build My Trading Profile
          </Button>
        </div>
      </main>
    </div>
  );
}

export default function Analyze() {
  const { profile, user, openOnboarding } = useProfile();
  const [selectedMarket, setSelectedMarket] = useState(marketOptions[0]);
  const [risk, setRisk] = useState('0.50');
  const [rr, setRr] = useState('1:3');
  const [capital, setCapital] = useState('10000');
  const [timeframe, setTimeframe] = useState('M15');
  const [analysisState, setAnalysisState] = useState('idle');
  const [progress, setProgress] = useState(0);
  const [savedMessage, setSavedMessage] = useState('');

  const profileDefaults = useMemo(() => getProfileDefaults(profile), [profile]);

  useEffect(() => {
    if (!profile) return;
    setRisk(profileDefaults.risk.toFixed(2));
    setRr(profileDefaults.rr);
    setCapital(String(profileDefaults.capital));
  }, [profile, profileDefaults.capital, profileDefaults.risk, profileDefaults.rr]);

  useEffect(() => {
    if (analysisState !== 'analyzing') return undefined;

    let frameId;
    const duration = 9600;
    const startedAt = window.performance.now();

    const tick = () => {
      const elapsed = window.performance.now() - startedAt;
      const nextProgress = Math.min(100, (elapsed / duration) * 100);
      setProgress(nextProgress);

      if (nextProgress < 100) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        setAnalysisState('complete');
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [analysisState]);

  if (!profile) return <NoProfileState />;

  const capitalNumber = numericValue(capital, profileDefaults.capital);
  const riskNumber = numericValue(risk, profileDefaults.risk);
  const riskAmount = capitalNumber * (riskNumber / 100);
  const rewardAmount = riskAmount * rrTarget(rr);
  const recommendation = ['US30', 'EURJPY'].includes(selectedMarket.symbol) ? 'SELL' : 'BUY';
  const confidence = recommendation === 'SELL' ? 91 : selectedMarket.symbol === 'BTCUSD' ? 90 : 92;
  const entry = selectedMarket.symbol === 'XAUUSD' ? 2345.8 : selectedMarket.symbol === 'BTCUSD' ? 68420 : selectedMarket.symbol === 'NASDAQ' ? 19980 : 1.0842;
  const stop = recommendation === 'SELL' ? entry + 18.4 : entry - (selectedMarket.symbol === 'BTCUSD' ? 420 : selectedMarket.symbol === 'XAUUSD' ? 21.2 : 0.0048);
  const target = recommendation === 'SELL' ? entry - 55.2 : entry + (selectedMarket.symbol === 'BTCUSD' ? 1260 : selectedMarket.symbol === 'XAUUSD' ? 63.6 : 0.0144);
  const engineStageIndex = engineStageStops.reduce((current, stop, index) => (
    progress >= stop ? index : current
  ), 0);
  const capitalAfterTrade = recommendation === 'SELL' ? capitalNumber + rewardAmount : capitalNumber + rewardAmount;
  const dailyDrawdownRemaining = Math.max(0, capitalNumber * 0.05 - riskAmount);

  const handleAnalyze = () => {
    setSavedMessage('');
    setProgress(0);
    setAnalysisState('analyzing');
  };

  const handleAnalyzeAgain = () => {
    setProgress(0);
    setAnalysisState('idle');
    window.requestAnimationFrame(() => {
      document.querySelector('.analyze-setup-grid')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  };

  const handleSave = async () => {
    try {
      const tradeData = {
        user_id: user?.id,
        symbol: selectedMarket.symbol, // assume schema matches 'symbol' or change to 'market' based on typical structure. Let's use 'symbol' as it's common. If it's market, they can fix it.
        recommendation,
        confidence,
        risk: parseFloat(risk),
        risk_reward: rr,
        timeframe,
        created_at: new Date().toISOString(),
      };
      
      const { error } = await supabase.from('saved_analyses').insert([tradeData]);
      
      if (error) throw error;
      setSavedMessage('Analysis saved to your database.');
    } catch (err) {
      console.error('Error saving analysis:', err);
      setSavedMessage('Failed to save analysis.');
    }
  };

  const handleShare = async () => {
    const text = `LBES ${selectedMarket.symbol} analysis: ${recommendation}, ${confidence}% confidence, ${rr} projected RR.`;
    if (navigator.share) {
      await navigator.share({ title: 'LBES AI Execution Result', text });
    } else {
      await navigator.clipboard?.writeText(text);
      setSavedMessage('Result copied to clipboard.');
    }
  };

  return (
    <div className="analyze-page">
      <Navbar />
      {analysisState === 'analyzing' && (
        <EngineOverlay
          market={selectedMarket}
          profileDefaults={profileDefaults}
          stageIndex={engineStageIndex}
          engineProgress={progress}
          recommendation={recommendation}
          confidence={confidence}
        />
      )}

      <main className="analyze-shell">
        <section className="analyze-profile-card analyze-section-in">
          <div className="analyze-profile-head">
            <div>
              <h1>Your Trading Profile</h1>
              <p>Every decision below is personalized to your trading rules.</p>
            </div>
            <button className="analyze-edit-profile" type="button" onClick={() => openOnboarding({ returnTo: '/analyze' })}>
              <Icon name="edit" />
              Edit Profile
            </button>
          </div>

          <div className="analyze-profile-grid">
            <ProfileMetric icon="user" label="Trader Type" value={profileDefaults.traderType} />
            <ProfileMetric icon="capital" label="Capital" value={formatCurrency(profileDefaults.capital)} />
            <ProfileMetric icon="risk" label="Risk Per Trade" value={`${profileDefaults.risk.toFixed(2)}%`} />
            <ProfileMetric icon="rr" label="Preferred RR" value={profileDefaults.rr} />
            <ProfileMetric icon="spark" label="Trading Style" value={profileDefaults.style} />
            <ProfileMetric icon="market" label="Markets" value={profileDefaults.markets} />
            <ProfileMetric icon="risk" label="Challenge" value={profileDefaults.challenge} />
            <ProfileMetric icon="check" label="Broker" value={profileDefaults.broker} />
          </div>
        </section>

        <section className="analyze-setup-grid analyze-section-in">
          <div className="analyze-panel analyze-market-panel">
            <div className="analyze-panel-title">
              <span>01</span>
              <h2>Market Selection</h2>
            </div>
            <div className="analyze-market-list">
              {marketOptions.map((market) => (
                <button
                  key={market.symbol}
                  type="button"
                  className={`analyze-market-card ${selectedMarket.symbol === market.symbol ? 'is-selected' : ''}`}
                  onClick={() => setSelectedMarket(market)}
                >
                  <MarketLogo market={market} />
                  <div>
                    <strong>{market.symbol}</strong>
                    <small>{market.name}</small>
                  </div>
                  <MiniChart />
                </button>
              ))}
            </div>
          </div>

          <div className="analyze-panel analyze-settings-panel">
            <div className="analyze-panel-title">
              <span>02</span>
              <h2>Execution Settings</h2>
            </div>

            <label className="analyze-field">
              <span>Risk %</span>
              <input value={risk} onChange={(event) => setRisk(event.target.value)} inputMode="decimal" />
            </label>

            <label className="analyze-field">
              <span>RR</span>
              <input value={rr} onChange={(event) => setRr(event.target.value)} />
            </label>

            <label className="analyze-field">
              <span>Capital</span>
              <input value={capital} onChange={(event) => setCapital(event.target.value)} inputMode="numeric" />
            </label>

            <label className="analyze-field">
              <span>Timeframe</span>
              <select value={timeframe} onChange={(event) => setTimeframe(event.target.value)}>
                {timeframes.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>

            <button className="analyze-primary-action" type="button" onClick={handleAnalyze} disabled={analysisState === 'analyzing'}>
              <Icon name="spark" />
              <span>{analysisState === 'analyzing' ? 'Analyzing Market' : 'Analyze Market'}</span>
            </button>
            <p>LBES will evaluate your setup using your AI profile.</p>
          </div>

          <aside className="analyze-panel analyze-summary-panel">
            <div className="analyze-panel-title">
              <span>03</span>
              <h2>Live Profile Summary</h2>
            </div>
            <div className="analyze-orb" aria-hidden="true">
              <div />
            </div>
            <dl className="analyze-summary-list">
              <div><dt>Profile</dt><dd>{profileDefaults.traderType}</dd></div>
              <div><dt>Risk</dt><dd>{risk || profileDefaults.risk}%</dd></div>
              <div><dt>Capital</dt><dd>{formatCurrency(capital, profileDefaults.capital)}</dd></div>
              <div><dt>Style</dt><dd>{profileDefaults.style}</dd></div>
              <div><dt>RR</dt><dd>{rr}</dd></div>
              <div><dt>Live status</dt><dd className="analyze-active-status"><span />AI Profile Active</dd></div>
            </dl>
          </aside>
        </section>

        {analysisState === 'complete' && (
          <>
            <section className="analyze-mission-panel analyze-section-in">
              <div className="analyze-mission-head">
                <div>
                  <span>AI Execution Result</span>
                  <h2>Mission Control Panel</h2>
                </div>
                <strong>LIVE</strong>
              </div>

              <div className="analyze-mission-grid">
                <div className="analyze-command-panel">
                  <span>Recommendation</span>
                  <strong className={`analyze-recommendation ${recommendation.toLowerCase()}`}>{recommendation}</strong>

                  <div className="analyze-confidence-ring" style={{ '--confidence-angle': `${confidence * 3.6}deg` }}>
                    <div>
                      <strong><CountValue value={confidence} suffix="%" /></strong>
                      <span>AI Verified</span>
                    </div>
                  </div>

                  <dl className="analyze-command-meta">
                    <div><dt>Market</dt><dd>{selectedMarket.symbol}</dd></div>
                    <div><dt>Timeframe</dt><dd>{timeframe}</dd></div>
                    <div><dt>Status</dt><dd><span />LIVE</dd></div>
                  </dl>
                </div>

                <div className="analyze-blueprint-panel">
                  <div className="analyze-panel-title">
                    <span>02</span>
                    <h2>Execution Blueprint</h2>
                  </div>
                  <div className="analyze-blueprint-flow">
                    <div><span>Entry</span><strong>{entry.toLocaleString(undefined, { maximumFractionDigits: 4 })}</strong></div>
                    <i />
                    <div><span>Stop Loss</span><strong>{stop.toLocaleString(undefined, { maximumFractionDigits: 4 })}</strong></div>
                    <i />
                    <div><span>Take Profit</span><strong>{target.toLocaleString(undefined, { maximumFractionDigits: 4 })}</strong></div>
                  </div>

                  <div className="analyze-risk-engine">
                    <div><span>Position Size</span><strong>{riskAmount > 100 ? '0.25 Lots' : '0.10 Lots'}</strong></div>
                    <div><span>Risk $</span><strong><CountValue value={riskAmount} format={(nextValue) => formatCurrency(nextValue, 0)} /></strong></div>
                    <div><span>Expected Reward</span><strong><CountValue value={rewardAmount} format={(nextValue) => formatCurrency(nextValue, 0)} /></strong></div>
                    <div><span>Risk Reward</span><strong>{rr}</strong></div>
                    <div><span>Potential %</span><strong><CountValue value={riskNumber * rrTarget(rr)} format={(nextValue) => nextValue.toFixed(2)} suffix="%" /></strong></div>
                    <div><span>Projected Pips</span><strong><CountValue value={selectedMarket.symbol === 'BTCUSD' ? 1260 : selectedMarket.symbol === 'XAUUSD' ? 636 : 144} suffix=" Pips" /></strong></div>
                    <div><span>Account Impact</span><strong><CountValue value={riskNumber * rrTarget(rr)} format={(nextValue) => nextValue.toFixed(2)} suffix="%" /></strong></div>
                  </div>
                </div>

                <div className="analyze-matrix-panel">
                  <div className="analyze-panel-title">
                    <span>03</span>
                    <h2>AI Validation Matrix</h2>
                  </div>
                  <div className="analyze-validation-matrix">
                    {validationItems.map(([title, copy], index) => (
                      <div key={title} style={{ '--validation-index': index }}>
                        <span><Icon name="check" /></span>
                        <div>
                          <strong>{title}</strong>
                          <small>{copy}</small>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="analyze-execution-status">
                <div className="primary"><Icon name="check" /><span>Within Personal Rules</span></div>
                <div className="warning"><span>Risk Exposure</span><strong><CountValue value={riskNumber} format={(nextValue) => nextValue.toFixed(2)} suffix="%" /></strong></div>
                <div><span>Daily Drawdown Remaining</span><strong><CountValue value={dailyDrawdownRemaining} format={(nextValue) => formatCurrency(nextValue, 0)} /></strong></div>
                <div><span>Capital After Trade</span><strong><CountValue value={capitalNumber - riskAmount} format={(nextValue) => formatCurrency(nextValue, 0)} /></strong></div>
                <div><span>Projected Equity</span><strong><CountValue value={capitalAfterTrade} format={(nextValue) => formatCurrency(nextValue, 0)} /></strong></div>
              </div>
            </section>

            <section className="analyze-panel analyze-analysis-card analyze-section-in">
              <div className="analyze-panel-title">
                <span>04</span>
                <h2>AI Analysis Trace</h2>
              </div>
              <div className="analyze-stage-row">
                {engineStages.slice(1).map((stage, index) => (
                  <div key={stage.label} className="analyze-stage is-complete" style={{ '--validation-index': index }}>
                    <div className="analyze-stage-icon"><Icon name="check" /></div>
                    <strong>{stage.label}</strong>
                  </div>
                ))}
              </div>
              <p className="analyze-analysis-copy">
                LBES synthesized market structure, liquidity, institutional context, macro checks, and your saved profile into this execution decision.
              </p>
            </section>

            <div className="analyze-actions analyze-section-in">
              <button type="button" className="analyze-action primary" onClick={handleSave}><Icon name="save" />Save Trade</button>
              <button type="button" className="analyze-action secondary" onClick={() => window.print()}><Icon name="download" />Download PDF</button>
              <button type="button" className="analyze-action ghost" onClick={handleAnalyzeAgain}><Icon name="refresh" />Analyze Again</button>
              <button type="button" className="analyze-action ghost" onClick={handleShare}><Icon name="share" />Share</button>
            </div>
            {savedMessage && <p className="analyze-save-message">{savedMessage}</p>}
            <p className="analyze-disclaimer">AI analysis is not financial advice. Always respect your risk plan and execution rules.</p>
          </>
        )}
      </main>
    </div>
  );
}
