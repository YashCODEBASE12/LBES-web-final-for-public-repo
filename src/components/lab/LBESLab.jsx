import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Check, Cpu, MessageCircle, Play, ShieldCheck } from 'lucide-react';
import Navbar from '../Navbar';
import Button from '../Button';
import Badge from '../Badge';
import PricingSection from './PricingSection';
import './LBESLab.css';

const LBESLabModal = lazy(() => import('./LBESLabModal'));

const roadmapVersions = [
  {
    version: 'Version 0.1',
    status: 'LIVE',
    title: 'AI Execution OS',
    summary: 'The first execution intelligence system built around your personal trading profile.',
    capabilities: [
      'BTC',
      'XAUUSD',
      'Input Pair',
      'Input Capital',
      'Input Risk Reward',
      'BUY',
      'SELL',
      'WAIT',
      'Confidence Score',
      'Entry',
      'Stop Loss',
      'Take Profit',
      'Trade Reason',
      'Invalidation',
    ],
    progress: 100,
    release: 'Available now',
    detailSummary: 'The live LBES execution engine gives traders a structured AI decision before they enter a trade.',
    details: {
      overview: 'Version 0.1 is the live execution layer of LBES. It turns market inputs into a clear trade decision workflow.',
      problem: 'Traders often enter trades without a consistent validation process. Risk, entry, target and invalidation are decided too late.',
      solution: 'LBES creates one execution screen for pair, capital, risk reward, direction, confidence and trade reasoning.',
      how: 'You enter the pair, capital and risk reward. The system returns BUY, SELL or WAIT with entry, stop loss, take profit and invalidation.',
      receive: 'BTC and XAUUSD analysis, confidence score, trade reason, entry levels, stop loss and take profit planning.',
      releaseGoal: 'Deliver a reliable first execution assistant that makes every trade easier to validate before action.',
      future: 'This foundation expands into saved analyses, profiles, automation and deeper market coverage.',
      final: 'Version 0.1 turns trade ideas into structured AI execution decisions.',
    },
  },
  {
    version: 'Version 0.2',
    status: 'IN DEVELOPMENT',
    title: 'Multi-Market Expansion',
    summary: 'Expand execution intelligence across major financial markets.',
    capabilities: ['50+ Trading Pairs', 'Saved Analyses', 'Trade History', 'Personal Profiles'],
    progress: 68,
    release: 'Private beta target',
    detailSummary: 'Version 0.2 expands LBES from a focused execution engine into a multi-market trading workspace.',
    details: {
      overview: 'Version 0.2 adds broader market coverage and persistent trader context. LBES starts remembering the work you do.',
      problem: 'A trader needs more than one-off analysis. They need history, saved decisions and profile context across markets.',
      solution: 'LBES expands to 50+ trading pairs with saved analyses, trade history and personal profiles.',
      how: 'Analyses are stored, connected to your profile and made easier to review when you return to the platform.',
      receive: 'More markets, saved analysis records, trade history and a profile system that supports future intelligence layers.',
      releaseGoal: 'Give active traders a broader workspace without making execution slower or more complex.',
      future: 'The saved data becomes the foundation for coaching, automation and personalized performance intelligence.',
      final: 'Version 0.2 makes LBES useful across more markets and more trading sessions.',
    },
  },
  {
    version: 'Version 0.3',
    status: 'RESEARCH',
    title: 'Execution Automation',
    summary: 'Reduce manual work while maintaining complete trader control.',
    capabilities: ['MT5 Integration', 'Auto Execution', 'Risk Automation'],
    progress: 38,
    release: 'Research preview',
    detailSummary: 'Version 0.3 researches controlled automation for traders who want speed without losing oversight.',
    details: {
      overview: 'Version 0.3 explores how LBES can connect execution intelligence with real trade execution workflows.',
      problem: 'Manual execution creates delay, sizing mistakes and inconsistent risk handling during fast market conditions.',
      solution: 'LBES studies MT5 integration, auto execution and risk automation while keeping the trader in control.',
      how: 'The system prepares execution details, validates risk and can pass structured instructions into connected platforms.',
      receive: 'MT5 integration research, automated execution planning and risk automation workflows for controlled testing.',
      releaseGoal: 'Reduce repetitive execution work without turning LBES into a black-box trading bot.',
      future: 'Automation becomes one layer inside a larger operating system for professional trading decisions.',
      final: 'Version 0.3 reduces manual execution friction while preserving trader control.',
    },
  },
  {
    version: 'Version 1.0',
    status: 'VISION',
    title: 'LBES AI Research Lab',
    summary: 'A complete personal AI operating system for professional traders.',
    capabilities: ['Strategy Builder', 'AI Strategy Translator', 'Backtest Engine', 'Performance Report', 'Deploy Strategy'],
    progress: 16,
    release: 'Long-term vision',
    detailSummary: 'Version 1.0 is the complete LBES research vision: strategy, testing, reporting and deployment in one AI OS.',
    details: {
      overview: 'Version 1.0 is the full LBES AI Research Lab. It helps traders build, test, understand and deploy strategies.',
      problem: 'Most traders cannot easily turn an idea into a tested system. Strategy work is scattered across tools.',
      solution: 'LBES brings strategy building, AI translation, backtesting, reports and deployment into one operating system.',
      how: 'You describe or build a strategy, translate it into logic, test it, review performance and prepare deployment.',
      receive: 'Strategy Builder, AI Strategy Translator, Backtest Engine, Performance Report and Deploy Strategy modules.',
      releaseGoal: 'Create a personal AI research environment for serious traders and builders.',
      future: 'The Lab becomes the command center for execution, research, automation and performance intelligence.',
      final: 'Version 1.0 turns LBES into a personal AI operating system for professional traders.',
    },
  },
];

const progressPhases = ['Research', 'Prototype', 'Internal Testing', 'Private Beta', 'Public Beta', 'Stable Release'];



const communityLinks = [
  {
    name: 'X',
    description: 'Product updates, roadmap progress, design decisions, and development threads.',
    cta: 'Follow on X',
    href: 'https://x.com/yash0to1',
    icon: 'x',
  },
  {
    name: 'YouTube',
    description: 'Live building sessions, real-money testing, feature walkthroughs, and product updates.',
    cta: 'Watch on YouTube',
    href: 'https://www.youtube.com/@ZerotoSaaS',
    icon: 'youtube',
  },
  {
    name: 'WhatsApp',
    description: 'Join traders already following development, announcements, and private beta updates.',
    cta: 'Join WhatsApp Channel',
    href: 'https://whatsapp.com/channel/0029VbASdkj90x2rc9CPHM27',
    icon: 'whatsapp',
    badge: '25+ Early Members',
  },
];

const formulas = [
  'GBM: dS = mu*S*dt + sigma*S*dW',
  'Wave: d2u/dt2 = c^2*del2u',
  'Heat: du/dt = alpha*del2u',
  'VaR95 = muP - 1.65*sigmaP',
  'Kelly f* = (bp - q) / b',
];

const coreModules = [
  { label: 'Journal', angle: -90, x: 260, y: 84 },
  { label: 'Macro', angle: -30, x: 412, y: 172 },
  { label: 'Profile', angle: 30, x: 412, y: 348 },
  { label: 'Signal', angle: 90, x: 260, y: 436 },
  { label: 'Liquidity', angle: 150, x: 108, y: 348 },
  { label: 'Risk', angle: 210, x: 108, y: 172 },
];

const containerIn = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1], staggerChildren: 0.08 },
  },
};

const itemIn = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.2, 0.8, 0.2, 1] } },
};

function CountUp({ value, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;

    let frameId;
    const start = performance.now();
    const duration = 900;

    const update = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(value * eased));

      if (progress < 1) {
        frameId = requestAnimationFrame(update);
      }
    };

    frameId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frameId);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

function LabBackground() {
  return (
    <div className="lab-background" aria-hidden="true">
      <div className="lab-blueprint-grid" />
      <div className="lab-blueprint-vignette" />
      <div className="lab-equation-field">
        {formulas.map((formula, index) => (
          <span key={formula} style={{ '--formula-index': index }}>
            {formula}
          </span>
        ))}
      </div>
      <svg className="lab-diagram-field" viewBox="0 0 1440 900" preserveAspectRatio="none">
        <path d="M120 680 C260 560 418 628 562 496 C740 332 884 466 1018 318 C1136 188 1278 204 1370 132" />
        <path d="M180 196 H388 V338 H628 V248 H874 V382 H1128" />
      </svg>
      <div className="lab-color-wash lab-color-wash-blue" />
      <div className="lab-color-wash lab-color-wash-purple" />
    </div>
  );
}

function LabIntro({ active }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="lab-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: 'easeInOut' } }}
        >
          <motion.div className="lab-intro-dark" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }} />

          <motion.div
            className="lab-intro-equations"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.75, 0.55] }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <span>risk = capital x profile</span>
            <span>liquidity + macro + execution</span>
            <span>AI(confidence) {'->'} decision</span>
          </motion.div>

          <motion.div
            className="lab-intro-grid"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.7, ease: 'easeOut' }}
          />

          <svg className="lab-intro-rocket" viewBox="0 0 260 360" aria-hidden="true">
            <motion.path
              className="lab-rocket-line"
              d="M130 34 C168 78 186 136 174 220 L130 274 L86 220 C74 136 92 78 130 34Z"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ delay: 1.4, duration: 0.55, ease: 'easeInOut' }}
            />
            <motion.path className="lab-rocket-line" d="M88 220 L48 278 L98 258" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ delay: 1.52, duration: 0.35 }} />
            <motion.path className="lab-rocket-line" d="M172 220 L212 278 L162 258" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ delay: 1.52, duration: 0.35 }} />
            <motion.circle cx="130" cy="122" r="24" fill="none" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ delay: 1.62, duration: 0.35 }} className="lab-rocket-line" />
            <motion.g initial={{ opacity: 0, y: 20 }} animate={{ opacity: [0, 1, 0], y: [16, 66, -180] }} transition={{ delay: 1.8, duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}>
              <path className="lab-rocket-trail" d="M110 278 C112 318 122 342 130 358 C138 342 148 318 150 278" />
            </motion.g>
          </svg>

          <motion.div className="lab-intro-mark" initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ delay: 2.8, duration: 0.45, ease: 'easeOut' }}>
            <span>LBES</span>
            <strong>LAB</strong>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function getCorePath(node) {
  const center = { x: 260, y: 260 };
  const dx = center.x - node.x;
  const dy = center.y - node.y;
  const controlX = node.x + dx * 0.48 + Math.cos((node.angle + 90) * Math.PI / 180) * 18;
  const controlY = node.y + dy * 0.48 + Math.sin((node.angle + 90) * Math.PI / 180) * 18;
  return `M ${node.x} ${node.y} Q ${controlX.toFixed(1)} ${controlY.toFixed(1)} ${center.x} ${center.y}`;
}

function AICore() {
  const [hoveredModule, setHoveredModule] = useState(null);

  return (
    <motion.div
      className={`lab-ai-core ${hoveredModule ? 'is-hovering' : ''}`}
      initial={{ opacity: 0, x: 36 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 3.25, duration: 0.8, ease: 'easeOut' }}
      aria-hidden="true"
    >
      <div className="lab-core-depth" />
      <div className="lab-core-particles">
        {Array.from({ length: 14 }).map((_, index) => (
          <span key={index} style={{ '--particle-index': index }} />
        ))}
      </div>

      <svg className="lab-core-lines" viewBox="0 0 520 520">
        <defs>
          <linearGradient id="labLineGradient" x1="0" x2="1" y1="0" y2="1">
            <stop stopColor="#5FD8FF" />
            <stop offset="0.55" stopColor="#4F7CFF" />
            <stop offset="1" stopColor="#8B6CFF" />
          </linearGradient>
          <filter id="labLineGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle className="lab-core-orbit-guide" cx="260" cy="260" r="176" />
        {coreModules.map((node, index) => (
          <g key={node.label} className={hoveredModule === node.label ? 'is-active' : ''}>
            <path className="lab-core-connection" d={getCorePath(node)} />
            <motion.circle
              className="lab-core-flow"
              cx={node.x}
              cy={node.y}
              r="2.7"
              animate={{ cx: [node.x, 260], cy: [node.y, 260], opacity: [0, hoveredModule === node.label ? 0.95 : 0.46, 0] }}
              transition={{ duration: hoveredModule === node.label ? 1.15 : 3.8, repeat: Infinity, delay: index * 0.38, ease: 'easeInOut' }}
            />
          </g>
        ))}
      </svg>

      <motion.div className="lab-core-orb" animate={{ scale: [1, 1.025, 1] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
        <span className="lab-core-ring" />
        <span className="lab-core-ring lab-core-ring-offset" />
        <Cpu size={38} />
        <strong>AI CORE</strong>
        <small>Decision Engine</small>
      </motion.div>

      {coreModules.map((node, index) => (
        <div
          className="lab-core-module-shell"
          key={node.label}
          style={{ left: `${(node.x / 520) * 100}%`, top: `${(node.y / 520) * 100}%` }}
          onMouseEnter={() => setHoveredModule(node.label)}
          onMouseLeave={() => setHoveredModule(null)}
        >
          <motion.div
            className={`lab-core-node ${hoveredModule === node.label ? 'is-active' : ''}`}
            animate={{ y: [0, index % 2 === 0 ? -3 : 3, 0] }}
            transition={{ duration: 5.2 + index * 0.22, repeat: Infinity, delay: index * 0.34, ease: 'easeInOut' }}
            whileHover={{ y: -3, transition: { duration: 0.2 } }}
          >
            {node.label}
          </motion.div>
        </div>
      ))}
    </motion.div>
  );
}

function RoadmapCard({ item, index, activeIndex, onActive, onOpen }) {
  const active = index === activeIndex;
  const past = index < activeIndex;

  return (
    <motion.article
      className={`lab-version-card ${active ? 'is-active' : ''} ${past ? 'is-past' : ''}`}
      onViewportEnter={() => onActive(index)}
      viewport={{ amount: 0.52, margin: '-18% 0px -24% 0px' }}
      whileHover={{ y: -6, transition: { type: 'spring', stiffness: 280, damping: 22 } }}
    >
      <div className="lab-card-blueprint" aria-hidden="true" />
      <motion.div className="lab-version-badge" initial={false} animate={{ opacity: active ? 1 : 0.72, y: active ? 0 : 5 }} transition={{ duration: 0.35 }}>
        {item.version}
      </motion.div>
      <div className="lab-card-head">
        <span className={`lab-status lab-status-${item.status.toLowerCase().replaceAll(' ', '-')}`}>{item.status}</span>
        <span className="lab-release">{item.release}</span>
      </div>
      <motion.h3 initial={false} animate={{ opacity: active ? 1 : 0.76, y: active ? 0 : 8 }} transition={{ duration: 0.35 }}>
        {item.title}
      </motion.h3>
      <motion.p initial={false} animate={{ opacity: active ? 1 : 0.68, y: active ? 0 : 10 }} transition={{ duration: 0.35, delay: active ? 0.08 : 0 }}>
        {item.summary}
      </motion.p>

      <motion.ul
        initial={false}
        animate={active ? 'visible' : 'hidden'}
        variants={{
          visible: { transition: { staggerChildren: 0.08, delayChildren: 0.12 } },
          hidden: { transition: { staggerChildren: 0.02 } },
        }}
      >
        {item.capabilities.map((capability) => (
          <motion.li key={capability} variants={{ visible: { opacity: 1, x: 0 }, hidden: { opacity: 0.45, x: -8 } }} transition={{ duration: 0.32 }}>
            <Check size={15} />
            {capability}
          </motion.li>
        ))}
      </motion.ul>

      <div className="lab-card-progress">
        <div>
          <span>Progress</span>
          <strong>{item.progress}%</strong>
        </div>
        <div className="lab-progress-track">
          <motion.i initial={false} animate={{ width: `${active ? item.progress : Math.max(item.progress - 12, 8)}%` }} transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }} />
        </div>
      </div>

      <motion.button type="button" className="lab-details-button" onClick={() => onOpen(item)} initial={false} animate={{ opacity: active ? 1 : 0.62, y: active ? 0 : 8 }} transition={{ delay: active ? Math.min(item.capabilities.length, 6) * 0.08 + 0.18 : 0, duration: 0.35 }}>
        View Details
        <ArrowRight size={15} />
      </motion.button>
    </motion.article>
  );
}

function RoadmapTimeline({ activeIndex, setActiveIndex, onOpen }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start center', 'end center'] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  return (
    <section className="lab-section lab-roadmap-section" ref={sectionRef}>
      <motion.div className="lab-section-head" variants={containerIn} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }}>
        <motion.span variants={itemIn}>Roadmap Timeline</motion.span>
        <motion.h2 variants={itemIn}>From live execution to AI research lab.</motion.h2>
        <motion.p variants={itemIn}>Every version is built to make trading decisions clearer, faster and more personal.</motion.p>
      </motion.div>

      <div className="lab-roadmap">
        <div className="lab-roadmap-spine" aria-hidden="true">
          <motion.i style={{ scaleY: lineScale }} />
        </div>
        {roadmapVersions.map((item, index) => (
          <RoadmapCard key={item.version} item={item} index={index} activeIndex={activeIndex} onActive={setActiveIndex} onOpen={onOpen} />
        ))}
      </div>
    </section>
  );
}

function RoadmapProgress() {
  return (
    <section className="lab-section lab-progress-section">
      <motion.div className="lab-lifecycle" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }}>
        <motion.div className="lab-lifecycle-line" variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1, transition: { duration: 1.1, ease: 'easeOut' } } }} />
        {progressPhases.map((phase, index) => (
          <motion.div key={phase} className="lab-lifecycle-step" variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { delay: index * 0.09, duration: 0.45 } } }}>
            <span>{index + 1}</span>
            <strong>{phase}</strong>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}



function CommunityIcon({ type }) {
  if (type === 'x') {
    return <span className="lab-community-x">X</span>;
  }

  if (type === 'youtube') {
    return <Play size={22} fill="currentColor" />;
  }

  return <MessageCircle size={22} />;
}

function CommunitySection() {
  return (
    <section className="lab-section lab-community-section">
      <motion.div className="lab-section-head" variants={containerIn} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }}>
        <motion.span variants={itemIn}>Live Development</motion.span>
        <motion.h2 variants={itemIn}>Follow Development Live</motion.h2>
        <motion.p variants={itemIn}>Every meaningful update, live test, and product decision is shared publicly.</motion.p>
      </motion.div>

      <div className="lab-community-grid">
        {communityLinks.map((link, index) => (
          <motion.article key={link.name} className="lab-community-card" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ delay: index * 0.1, duration: 0.5, ease: 'easeOut' }} whileHover={{ scale: 1.02, y: -4, transition: { duration: 0.2 } }}>
            <motion.div className="lab-community-icon" initial={{ scale: 0.9, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.12 + index * 0.08, duration: 0.34, ease: 'easeOut' }}>
              <CommunityIcon type={link.icon} />
            </motion.div>
            <div className="lab-community-head">
              <h3>{link.name}</h3>
              {link.badge && <span>{link.badge}</span>}
            </div>
            <p>{link.description}</p>
            <a href={link.href} target="_blank" rel="noreferrer" className="lab-community-button">
              {link.cta}
              <ArrowRight size={15} />
            </a>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default function LBESLab() {
  const [showIntro, setShowIntro] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedVersion, setSelectedVersion] = useState(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowIntro(false), 3400);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="lab-page">
      <LabBackground />
      <Navbar />
      <LabIntro active={showIntro} />

      <main className="lab-main" aria-hidden={showIntro ? 'true' : undefined}>
        <section className="lab-hero">
          <motion.div className="lab-hero-copy" initial={{ opacity: 0, y: 28 }} animate={{ opacity: showIntro ? 0 : 1, y: showIntro ? 28 : 0 }} transition={{ delay: 0.1, duration: 0.7, ease: 'easeOut' }}>
            <motion.h1 className="lab-hero-title" initial={{ opacity: 0, y: 16 }} animate={{ opacity: showIntro ? 0 : 1, y: showIntro ? 16 : 0 }} transition={{ delay: 3.42, duration: 0.62, ease: 'easeOut' }}>
              LBES Research Lab
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: showIntro ? 0 : 1, y: showIntro ? 16 : 0 }} transition={{ delay: 3.62, duration: 0.55, ease: 'easeOut' }}>
              The future of execution intelligence is built here. Explore every upcoming version before it ships.
            </motion.p>

            <div className="lab-hero-actions">
              <Button 
                href="https://whatsapp.com/channel/0029VbASdkj90x2rc9CPHM27" 
                target="_blank" 
                rel="noreferrer" 
                className="lab-primary-cta"
              >
                Join the Lab
                <ArrowRight size={17} />
              </Button>
              <a href="#roadmap" className="lab-secondary-link">Explore roadmap</a>
            </div>

            <div className="lab-hero-metrics">
              <div>
                <strong><CountUp value={4} /></strong>
                <span>Versions mapped</span>
              </div>
              <div>
                <strong><CountUp value={6} /></strong>
                <span>Research phases</span>
              </div>
              <div>
                <strong><CountUp value={1} suffix=".0" /></strong>
                <span>Trading AI OS vision</span>
              </div>
            </div>
          </motion.div>

          <AICore />
        </section>

        <div id="roadmap">
          <RoadmapTimeline activeIndex={activeIndex} setActiveIndex={setActiveIndex} onOpen={setSelectedVersion} />
        </div>
        <RoadmapProgress />
        <PricingSection />
        <CommunitySection />
      </main>

      <AnimatePresence>
        {selectedVersion && (
          <Suspense fallback={<div className="lab-modal-loading">Loading research brief...</div>}>
            <LBESLabModal version={selectedVersion} onClose={() => setSelectedVersion(null)} />
          </Suspense>
        )}
      </AnimatePresence>
    </div>
  );
}




