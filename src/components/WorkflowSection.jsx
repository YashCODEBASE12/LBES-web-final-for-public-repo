import React from 'react';
import SectionTitle from './SectionTitle';

const technicalLayers = [
  'Market Structure',
  'Liquidity Sweep',
  'Order Flow',
  'Smart Money',
  'Fair Value Gap',
  'Order Block',
  'Market Structure Shift',
  'Volume',
  'Volatility',
  'Session',
  'Confluence',
  'Risk Validation',
];

const macroLayers = ['News', 'Economic Calendar', 'Sentiment', 'Intermarket'];

const profileRows = [
  ['Funded Trader', ''],
  ['Capital', '$10,000'],
  ['Risk', '0.5%'],
  ['R:R', '1:3'],
  ['Style', 'Intraday'],
];

const chartCandles = [
  { x: 20, h: 34, y: 35, up: true },
  { x: 38, h: 46, y: 25, up: true },
  { x: 56, h: 30, y: 44, up: false },
  { x: 74, h: 54, y: 18, up: true },
  { x: 92, h: 38, y: 33, up: false },
  { x: 110, h: 50, y: 20, up: true },
  { x: 128, h: 42, y: 27, up: true },
  { x: 146, h: 32, y: 42, up: false },
];

const StageShell = ({ className = '', label, tooltip, children }) => (
  <div className={`execution-stage ${className}`} tabIndex="0" data-tooltip={tooltip} aria-label={tooltip}>
    {label && <span className="execution-stage-label">{label}</span>}
    {children}
  </div>
);

const CheckIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M13.2 4.4 6.6 11 3 7.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const LiveMarketStage = () => (
  <StageShell className="execution-market" tooltip="Live price feed.">
    <div className="execution-live-badge">
      <span />
      LIVE MARKET
    </div>
    <div className="execution-mini-chart">
      <svg viewBox="0 0 170 92" fill="none" preserveAspectRatio="none" aria-hidden="true">
        <path className="execution-chart-line" d="M8 64 C28 42 34 30 52 44 C70 58 78 24 96 34 C114 46 122 18 140 24 C152 28 160 18 166 14" />
        {chartCandles.map((candle, index) => (
          <g key={candle.x} className="execution-candle" style={{ '--candle-index': index }}>
            <line x1={candle.x} y1={candle.y - 8} x2={candle.x} y2={candle.y + candle.h + 8} />
            <rect x={candle.x - 4} y={candle.y} width="8" height={candle.h} rx="2" className={candle.up ? 'is-up' : 'is-down'} />
          </g>
        ))}
      </svg>
      <div className="execution-volume-bars" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, index) => (
          <span key={index} style={{ '--bar-index': index, '--bar-height': `${10 + (index % 5) * 4}px` }} />
        ))}
      </div>
    </div>
  </StageShell>
);

const TechnicalStage = () => (
  <StageShell className="execution-panel execution-technical" label="Technical Engine" tooltip="12 institutional validation layers.">
    <div className="execution-panel-head">
      <strong>12 Technical Engines</strong>
      <span>12 / 12 Complete</span>
    </div>
    <div className="execution-layer-grid">
      {technicalLayers.map((layer, index) => (
        <div key={layer} className="execution-layer-row" style={{ '--layer-index': index }}>
          <CheckIcon />
          <span>{layer}</span>
        </div>
      ))}
    </div>
  </StageShell>
);

const FundamentalStage = () => (
  <StageShell className="execution-panel execution-fundamental" label="Fundamental Engine" tooltip="Macro and sentiment confirmation.">
    <div className="execution-panel-head">
      <strong>4 Macro Layers</strong>
      <span>4 / 4 Complete</span>
    </div>
    <div className="execution-macro-list">
      {macroLayers.map((layer, index) => (
        <div key={layer} className="execution-layer-row" style={{ '--macro-index': index }}>
          <CheckIcon />
          <span>{layer}</span>
        </div>
      ))}
    </div>
  </StageShell>
);

const ProfileStage = () => (
  <StageShell className="execution-panel execution-profile" label="Personal Trading Profile" tooltip="Your capital and trading rules.">
    <div className="execution-profile-title">Funded Trader</div>
    <div className="execution-profile-grid">
      {profileRows.slice(1).map(([label, value], index) => (
        <div key={label} style={{ '--profile-index': index }}>
          <span>{label}</span>
          <strong>{value}</strong>
        </div>
      ))}
    </div>
  </StageShell>
);

const CoreStage = () => (
  <StageShell className="execution-core-stage" tooltip="Combines all intelligence into one execution.">
    <div className="execution-core-ring">
      <svg viewBox="0 0 140 140" aria-hidden="true">
        <circle cx="70" cy="70" r="58" />
        <circle className="execution-core-progress" cx="70" cy="70" r="58" />
      </svg>
      <div className="execution-core-copy">
        <strong>LBES</strong>
        <span>AI EXECUTION ENGINE</span>
        <em>88%</em>
      </div>
    </div>
  </StageShell>
);

const DecisionStage = () => (
  <StageShell className="execution-decision" tooltip="Final recommendation.">
    <span>BUY</span>
    <strong>Confidence 88%</strong>
    <em>Entry Ready</em>
    <p>Generated from:</p>
    <ul>
      <li>12 Technical Layers</li>
      <li>4 Macro Layers</li>
      <li>Personal Profile</li>
    </ul>
  </StageShell>
);

const ExecutionLine = () => (
  <svg className="execution-line" viewBox="0 0 220 1540" preserveAspectRatio="none" aria-hidden="true">
    <path className="execution-line-base" d="M110 10 V1530" />
    <path className="execution-line-glow" d="M110 10 V1530" />
  </svg>
);

export default function WorkflowSection() {
  return (
    <section className="execution-section relative py-32 md:py-48 bg-transparent mt-12 overflow-hidden">
      <div className="execution-grid-bg" aria-hidden="true" />
      <div className="execution-node execution-node-one" aria-hidden="true" />
      <div className="execution-node execution-node-two" aria-hidden="true" />

      <div className="container mx-auto px-6 lg:px-8 relative z-10 max-w-[1200px]">
        <SectionTitle
          title="How LBES Works"
          className="mb-16"
        />

        <div className="execution-engine" aria-label="LBES execution engine workflow">
          <ExecutionLine />
          <LiveMarketStage />
          <TechnicalStage />
          <FundamentalStage />
          <ProfileStage />
          <CoreStage />
          <DecisionStage />
        </div>

        <div className="execution-copy text-center">
          <h3>Every execution is built from institutional market data, macro confirmation and your personal trading rules.</h3>
          <p>12 Technical Engines &bull; 4 Macro Layers &bull; Your Trading Profile &bull; One AI Decision</p>
        </div>
      </div>
    </section>
  );
}



