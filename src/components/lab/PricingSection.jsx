import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check, ArrowRight, Zap, ShieldCheck, TrendingUp, BarChart2, Users, Lock } from 'lucide-react';
import CheckoutAgreementModal from './CheckoutAgreementModal';
import { supabase } from '../../lib/supabase';
import { useProfile } from '../../contexts/ProfileContext';
import { useRazorpayCheckout } from '../../hooks/useRazorpayCheckout';
import { useNavigate } from 'react-router-dom';
import PaymentSuccessModal from './PaymentSuccessModal';

const containerIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

const cardIn = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.2, 0.8, 0.2, 1] } },
};

const benefitIn = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

const psychologyItems = [
  { icon: <ShieldCheck size={17} />, title: 'Less Emotional Trading', desc: 'Every trade follows your rules.' },
  { icon: <Lock size={17} />, title: 'Better Risk Control', desc: 'Protect capital before chasing profits.' },
  { icon: <Zap size={17} />, title: 'Faster Decisions', desc: 'Stop second-guessing every setup.' },
  { icon: <TrendingUp size={17} />, title: 'Continuous Improvement', desc: 'Every analysis teaches the AI how you trade.' },
  { icon: <BarChart2 size={17} />, title: 'Founder Pricing', desc: 'Join early. Keep your price while subscribed.' },
  { icon: <Users size={17} />, title: 'Shape the Product', desc: 'Your feedback influences what ships next.' },
];

function FeatureItem({ text }) {
  return (
    <li className="fp-feature-item">
      <Check size={14} className="fp-check" />
      <span>{text}</span>
    </li>
  );
}

function ExplorerCard() {
  return (
    <motion.article
      className="fp-card fp-card-explorer"
      variants={cardIn}
      whileHover={{ y: -6, transition: { type: 'spring', stiffness: 280, damping: 22 } }}
    >
      <div className="fp-card-blueprint" aria-hidden="true" />
      <div className="fp-card-inner">
        <p className="fp-tier-label">Explorer</p>
        <strong className="fp-price">FREE</strong>
        <p className="fp-tagline">For traders who want to experience LBES.</p>
        <ul className="fp-features">
          {['1 AI analysis every day', 'BTC', 'XAUUSD', 'Basic execution confidence', 'Community updates', 'Public roadmap'].map(f => (
            <FeatureItem key={f} text={f} />
          ))}
        </ul>
        <button type="button" className="fp-btn fp-btn-outline">
          Start Free
        </button>
      </div>
    </motion.article>
  );
}

function ProCard({ onCheckout, isProcessing }) {
  return (
    <motion.article
      className="fp-card fp-card-pro"
      variants={cardIn}
      whileHover={{ y: -8, transition: { type: 'spring', stiffness: 280, damping: 22 } }}
    >
      <div className="fp-card-blueprint" aria-hidden="true" />
      <div className="fp-pro-glow" aria-hidden="true" />
      <div className="fp-card-inner">
        <div className="fp-recommended-badge">Recommended</div>
        <p className="fp-tier-label">Founding Pro</p>
        <strong className="fp-price">$29<span className="fp-price-per">/month</span></strong>
        <p className="fp-tagline fp-tagline-pro">One bad trade costs more.<br />Build your execution system instead.</p>
        <ul className="fp-features">
          {[
            '5 AI analyses every day',
            'Unlimited saved analyses',
            'Trade history',
            'Personal trading profile',
            'AI execution journal',
            'Priority feature access',
            'Every V0.x update included',
            'Founding pricing locked while subscribed',
          ].map(f => <FeatureItem key={f} text={f} />)}
        </ul>
        <p className="fp-bottom-note">One disciplined trade can pay for an entire year.</p>
        <button
          type="button"
          className="fp-btn fp-btn-gradient"
          onClick={() => onCheckout('Founding Pro')}
          disabled={isProcessing}
        >
          {isProcessing ? 'Processing…' : 'Become a Founding Member'}
          {!isProcessing && <ArrowRight size={15} />}
        </button>
      </div>
    </motion.article>
  );
}

function ProfessionalCard({ onCheckout, isProcessing }) {
  return (
    <motion.article
      className="fp-card fp-card-professional"
      variants={cardIn}
      whileHover={{ y: -6, transition: { type: 'spring', stiffness: 280, damping: 22 } }}
    >
      <div className="fp-card-blueprint" aria-hidden="true" />
      <div className="fp-pro-purple-glow" aria-hidden="true" />
      <div className="fp-card-inner">
        <p className="fp-tier-label">Professional</p>
        <strong className="fp-price">$99<span className="fp-price-per">/month</span></strong>
        <p className="fp-tagline">Built for serious traders building a long-term edge.</p>
        <p className="fp-includes-note">Includes everything in Pro <strong>PLUS</strong></p>
        <ul className="fp-features">
          {[
            'Unlimited analyses',
            'MT5 integration (when released)',
            'Automation beta',
            'AI Research Lab',
            'Strategy Builder',
            'AI Strategy Translator',
            'Backtesting',
            'Direct founder feedback',
            'Priority support',
            'Early access to every major release',
          ].map(f => <FeatureItem key={f} text={f} />)}
        </ul>
        <button
          type="button"
          className="fp-btn fp-btn-gradient fp-btn-purple"
          onClick={() => onCheckout('Professional Access')}
          disabled={isProcessing}
        >
          {isProcessing ? 'Processing…' : 'Reserve Professional Access'}
          {!isProcessing && <ArrowRight size={15} />}
        </button>
      </div>
    </motion.article>
  );
}

function ProgressBar() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const steps = [
    { label: 'V0.1', sublabel: 'Live Now', pct: '100%', active: true },
    { label: 'V0.2', sublabel: 'In Development', pct: '68%', active: false },
    { label: 'V0.3', sublabel: 'Research', pct: '38%', active: false },
    { label: 'V1.0', sublabel: 'Vision', pct: '16%', active: false },
  ];
  return (
    <div className="fp-progress-bar-wrap" ref={ref}>
      <div className="fp-progress-track-outer">
        <motion.div
          className="fp-progress-track-fill"
          initial={{ width: '0%' }}
          animate={{ width: inView ? '32%' : '0%' }}
          transition={{ duration: 1.4, ease: [0.2, 0.8, 0.2, 1], delay: 0.3 }}
        />
      </div>
      <div className="fp-progress-steps">
        {steps.map((s) => (
          <div key={s.label} className={`fp-progress-step ${s.active ? 'is-active' : ''}`}>
            <span className="fp-step-dot" />
            <strong>{s.label}</strong>
            <small>{s.sublabel}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PricingSection() {
  const { user, subscription } = useProfile();
  const [modalOpen, setModalOpen] = React.useState(false);
  const [selectedTier, setSelectedTier] = React.useState('');
  const [agreementError, setAgreementError] = React.useState(null);

  const navigate = useNavigate();

  // Razorpay checkout hook — manages SDK load, order creation, and verification
  const { startCheckout, isProcessing, error: paymentError, paymentSuccessTier } = useRazorpayCheckout();

  const handleCheckoutClick = (tierName) => {
    if (!user) {
      navigate('/auth');
      return;
    }
    setSelectedTier(tierName);
    setModalOpen(true);
  };

  const handleProceed = async () => {
    setModalOpen(false);
    setAgreementError(null);

    if (!user) {
      console.warn('User not logged in — cannot save legal agreements.');
      return;
    }

    try {
      // 1. Save legal agreements record
      await supabase.from('legal_agreements').insert([{
        user_id: user.id,
        privacy_policy: true,
        terms_conditions: true,
        ai_disclaimer: true,
        risk_disclosure: true,
        founder_access_policy: true,
        agreed_at: new Date().toISOString(),
        tier: selectedTier,
      }]);

      // 2. Mark subscription as pending_payment before opening checkout
      const tierMap = {
        'Founding Pro': 'pro',
        'Professional Access': 'professional',
      };
      const planName = tierMap[selectedTier] || 'free';

      if (subscription?.id) {
        await supabase
          .from('subscriptions')
          .update({ plan: planName, status: 'pending_payment', updated_at: new Date().toISOString() })
          .eq('id', subscription.id);
      } else {
        await supabase.from('subscriptions').insert([{
          user_id: user.id,
          plan: planName,
          status: 'pending_payment',
        }]);
      }

      // 3. Open Razorpay Standard Checkout modal.
      //    startCheckout handles: load SDK → create order → verify → navigate.
      await startCheckout(selectedTier);
    } catch (err) {
      console.error('Error in checkout flow:', err);
      setAgreementError(err.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <section className="lab-section lab-pricing-founding-section" id="founding-access">
      
      <CheckoutAgreementModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        onProceed={handleProceed}
        tierName={selectedTier}
      />
      
      <PaymentSuccessModal 
        isOpen={!!paymentSuccessTier} 
        tierName={paymentSuccessTier} 
      />

      {/* Payment error banner */}
      {(paymentError || agreementError) && (
        <div className="fp-payment-error" role="alert">
          ⚠ {paymentError || agreementError}
        </div>
      )}

      <motion.div
        className="lab-section-head fp-head"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <span>Founding Access</span>


        <div className="fp-badge-row">
          <span className="fp-limited-badge">
            <span className="fp-badge-dot" />
            Limited Founding Members
          </span>

        </div>
      </motion.div>

      {/* ICP Line — Trader mindset hook */}
      <motion.div
        className="fp-icp-line"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.55, ease: 'easeOut', delay: 0.1 }}
      >
        <span className="fp-icp-quote">
          The price of LBES is less than one bad trade.
        </span>
      </motion.div>

      {/* Pricing Cards */}
      <motion.div
        className="fp-cards-grid"
        variants={containerIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <ExplorerCard />
        <ProCard onCheckout={handleCheckoutClick} isProcessing={isProcessing} />
        <ProfessionalCard onCheckout={handleCheckoutClick} isProcessing={isProcessing} />
      </motion.div>

      {/* Psychology Grid — What You're Actually Buying */}
      <motion.div
        className="fp-psychology-section"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      >
        <p className="fp-psychology-label">What You're Actually Buying</p>
        <motion.div
          className="fp-psychology-grid"
          variants={containerIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {psychologyItems.map((item) => (
            <motion.div key={item.title} className="fp-psychology-item" variants={benefitIn}>
              <span className="fp-psych-icon">{item.icon}</span>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Social Proof */}
      <motion.div
        className="fp-social-proof"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <p>Trusted by traders building disciplined execution.</p>
        <p>Updated in public. Built in public. Growing every week.</p>
      </motion.div>

      {/* Final Dark Bar */}
      <motion.div
        className="fp-final-bar"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="fp-final-bar-blueprint" aria-hidden="true" />
        <div className="fp-final-bar-content">
          <div className="fp-final-bar-copy">
            <p className="fp-final-tagline">Every subscription helps build</p>
            <div className="fp-version-chips">
              {['Version 0.2', 'Version 0.3', 'Version 1'].map((v) => (
                <span key={v} className="fp-version-chip">{v}</span>
              ))}
            </div>
            <p className="fp-final-sub">
              You're not only getting access.<br />
              You're helping build the product you'll eventually use.
            </p>
          </div>
          <ProgressBar />
          <div className="fp-final-actions">
            <button type="button" className="fp-btn fp-btn-gradient fp-btn-lg">
              Join Founding Access
              <ArrowRight size={17} />
            </button>
            <a href="#roadmap" className="lab-outline-cta">View Full Roadmap</a>
          </div>
          <p className="fp-microcopy">
            Cancel anytime. Founder pricing stays active while your subscription remains active.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
