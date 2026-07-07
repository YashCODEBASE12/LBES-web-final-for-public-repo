import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfile } from '../contexts/ProfileContext';

const traderTypeNames = {
  personal: 'Personal Trader',
  funded: 'Funded Trader',
  founder: 'Founder',
  student: 'Student',
};

const pipelineItems = [
  'Trading Profile',
  'Risk Rules',
  'Market Preferences',
  'Personal AI Configuration',
];

const particles = Array.from({ length: 18 }, (_, index) => index);
const osParticles = Array.from({ length: 10 }, (_, index) => index);
const progressCheckpoints = [
  [0, 0],
  [520, 18],
  [920, 37],
  [1320, 61],
  [1740, 82],
  [2300, 100],
];
const transitionTimeline = {
  card: 900,
  content: 1360,
  progress: 2200,
  headline: 4800,
  subtitle: 5160,
  status: 5480,
  exit: 6480,
  redirect: 6780,
};
const statusSteps = [
  { at: 0, text: 'Reading Profile...' },
  { at: 18, text: 'Loading Risk Engine...' },
  { at: 37, text: 'Calibrating AI...' },
  { at: 61, text: 'Building Execution Model...' },
  { at: 82, text: 'Synchronizing Strategy...' },
  { at: 96, text: 'Final Validation...' },
  { at: 100, text: 'AI Ready.' },
];

function LBESLogo() {
  return (
    <svg width="42" height="42" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M12 2L2 7.5V16.5L12 22L22 16.5V7.5L12 2Z" stroke="#22D3EE" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 22V12" stroke="#8B5CF6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 12L2 7.5" stroke="#22D3EE" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 12L22 7.5" stroke="#22D3EE" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 10.5L12 12.5L8 10.5" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function formatCurrency(value) {
  if (!value) return '$10,000';
  const normalized = String(value).replace(/[$,\s]/g, '');
  const numericValue = Number(normalized);

  if (!Number.isNaN(numericValue) && normalized !== '') {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(numericValue);
  }

  return String(value).startsWith('$') ? String(value) : `$${value}`;
}

function formatLabel(value, fallback) {
  if (!value) return fallback;
  return String(value)
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function getProfileSummary(profile) {
  const capital =
    profile?.customAccountSize ||
    profile?.customTradingCapital ||
    profile?.accountSize ||
    profile?.tradingCapital;
  const risk = profile?.riskPerTrade || profile?.maxRiskPerTrade || profile?.riskPercentage || '0.5';

  return {
    type: traderTypeNames[profile?.traderType] || formatLabel(profile?.traderType, 'Founder'),
    capital: formatCurrency(capital),
    risk: `${risk}%`,
    style: formatLabel(profile?.tradingStyle, 'Intraday'),
  };
}

export default function ProfileSuccessTransition() {
  const { successTransitionProfile, finishSuccessTransition } = useProfile();
  const navigate = useNavigate();
  const [isExiting, setIsExiting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState(0);

  const summary = useMemo(
    () => getProfileSummary(successTransitionProfile),
    [successTransitionProfile],
  );

  const statusText = useMemo(() => {
    return statusSteps.reduce((current, step) => (
      progress >= step.at ? step.text : current
    ), statusSteps[0].text);
  }, [progress]);

  useEffect(() => {
    if (!successTransitionProfile) return undefined;

    setIsExiting(false);
    setProgress(0);
    setStage(0);

    let frameId;
    const progressStartDelay = transitionTimeline.progress;
    const progressStart = window.performance.now() + progressStartDelay;

    const easeOutCubic = (value) => 1 - Math.pow(1 - value, 3);

    const updateProgress = () => {
      const elapsed = window.performance.now() - progressStart;

      if (elapsed < 0) {
        frameId = window.requestAnimationFrame(updateProgress);
        return;
      }

      let nextProgress = 100;

      for (let index = 0; index < progressCheckpoints.length - 1; index += 1) {
        const [fromTime, fromValue] = progressCheckpoints[index];
        const [toTime, toValue] = progressCheckpoints[index + 1];

        if (elapsed <= toTime) {
          const segmentProgress = Math.max(0, Math.min(1, (elapsed - fromTime) / (toTime - fromTime)));
          nextProgress = fromValue + ((toValue - fromValue) * easeOutCubic(segmentProgress));
          break;
        }
      }

      setProgress(Math.round(nextProgress));

      if (elapsed < progressCheckpoints[progressCheckpoints.length - 1][0]) {
        frameId = window.requestAnimationFrame(updateProgress);
      } else {
        setProgress(100);
      }
    };

    frameId = window.requestAnimationFrame(updateProgress);

    const stageTimers = [
      [transitionTimeline.card, 1],
      [transitionTimeline.content, 2],
      [transitionTimeline.progress, 3],
      [transitionTimeline.headline, 4],
      [transitionTimeline.subtitle, 5],
      [transitionTimeline.status, 6],
    ].map(([delay, nextStage]) => window.setTimeout(() => {
      setStage(nextStage);
    }, delay));

    const fadeTimer = window.setTimeout(() => {
      setIsExiting(true);
    }, transitionTimeline.exit);

    const redirectTimer = window.setTimeout(() => {
      finishSuccessTransition();
      navigate('/analyze');
    }, transitionTimeline.redirect);

    return () => {
      window.cancelAnimationFrame(frameId);
      stageTimers.forEach((timer) => window.clearTimeout(timer));
      window.clearTimeout(fadeTimer);
      window.clearTimeout(redirectTimer);
    };
  }, [finishSuccessTransition, successTransitionProfile]);

  if (!successTransitionProfile) return null;

  const stageClasses = [
    stage >= 1 ? 'has-card' : '',
    stage >= 2 ? 'has-content' : '',
    stage >= 3 ? 'has-progress' : '',
    stage >= 4 ? 'has-headline' : '',
    stage >= 5 ? 'has-subtitle' : '',
    stage >= 6 ? 'has-status' : '',
  ].filter(Boolean).join(' ');

  return (
    <div className={`profile-success-transition ${stageClasses} ${progress >= 100 ? 'is-complete' : ''} ${isExiting ? 'is-exiting' : ''}`} aria-live="polite">
      <div className="profile-success-bg" />
      <div className="profile-success-particles" aria-hidden="true">
        {particles.map((particle) => (
          <span key={particle} style={{ '--particle-index': particle }} />
        ))}
      </div>

      <div className="profile-success-content">
        <div className="profile-success-logo-stage" aria-hidden="true">
          <div className="profile-success-logo-orb">
            <LBESLogo />
          </div>
          <svg className="profile-success-ring" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="53" />
          </svg>
        </div>

        <div className="profile-success-ready-copy">
          <h2>Your Trading Profile Is Ready</h2>
          <p>LBES has configured your personal trading operating system.</p>
        </div>

        <div className="profile-success-pipeline" aria-label="Profile setup pipeline">
          {pipelineItems.map((item, index) => (
            <React.Fragment key={item}>
              <div className="profile-success-pipeline-card" style={{ '--pipeline-index': index }}>
                <span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <strong>{item}</strong>
              </div>
              {index < pipelineItems.length - 1 && (
                <div className="profile-success-connector" style={{ '--pipeline-index': index }} />
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="profile-success-os-card">
          <div className="profile-success-scan-line" aria-hidden="true" />
          <div className="profile-success-card-particles" aria-hidden="true">
            {osParticles.map((particle) => (
              <span key={particle} style={{ '--os-particle-index': particle }} />
            ))}
          </div>

          <div className="profile-success-os-head">
            <span>LBES AI EXECUTION OS</span>
            <strong>ACTIVE</strong>
          </div>

          <div className="profile-success-os-grid">
            <div style={{ '--field-index': 0 }}>
              <span>Profile</span>
              <strong>{summary.type}</strong>
            </div>
            <div style={{ '--field-index': 1 }}>
              <span>Capital</span>
              <strong>{summary.capital}</strong>
            </div>
            <div style={{ '--field-index': 2 }}>
              <span>Risk</span>
              <strong>{summary.risk}</strong>
            </div>
            <div style={{ '--field-index': 3 }}>
              <span>Style</span>
              <strong>{summary.style}</strong>
            </div>
          </div>

          <div className="profile-success-progress" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <circle className="profile-success-progress-track" cx="60" cy="60" r="48" />
              <circle
                className="profile-success-progress-fill"
                cx="60"
                cy="60"
                r="48"
                style={{ strokeDashoffset: 302 - ((302 * progress) / 100) }}
              />
            </svg>
            <div className="profile-success-progress-copy">
              <span>{progress}%</span>
              <strong>AI READY</strong>
            </div>
          </div>

          <div className="profile-success-status" key={statusText}>
            {statusText}
          </div>
        </div>

        <div className="profile-success-final-copy">
          <h1>Your AI Trading OS Is Ready</h1>
          <p>Every analysis will now be personalized using your trading profile, risk rules, and execution preferences.</p>
          <div className="profile-success-loading">
            Opening Analyze Workspace<span />
          </div>
        </div>
      </div>
    </div>
  );
}
