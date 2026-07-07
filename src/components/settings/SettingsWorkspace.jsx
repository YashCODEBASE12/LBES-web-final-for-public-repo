import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PremiumSwitch, PremiumInput, PremiumSelect } from './SettingsInputs';
import { User, Shield, CreditCard, Clock, Activity, Fingerprint, FileText, Check, Download, LifeBuoy, Mail, LogOut, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useProfile } from '../../contexts/ProfileContext';
import { supabase } from '../../lib/supabase';
const ModuleCard = ({ id, title, description, children, icon: Icon }) => (
  <motion.div
    id={id}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    className="w-full rounded-2xl bg-[#0C1118]/60 backdrop-blur-md border border-white/5 hover:border-white/10 hover:shadow-[0_8px_30px_rgba(255,255,255,0.02)] transition-all duration-300 mb-8 overflow-hidden group"
  >
    <div className="p-6 sm:p-8 border-b border-white/5 bg-white/[0.01]">
      <div className="flex items-center gap-3 mb-2">
        {Icon && (
          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:scale-110 transition-transform">
            <Icon className="w-5 h-5" />
          </div>
        )}
        <h3 className="text-xl font-bold text-white tracking-tight">{title}</h3>
      </div>
      <p className="text-sm text-slate-400 max-w-xl">{description}</p>
    </div>
    <div className="p-6 sm:p-8 flex flex-col gap-4">
      {children}
    </div>
  </motion.div>
);

const SettingsWorkspace = () => {
  const { profile, preferences, saveProfile, savePreferences } = useProfile();

  const handleProfileChange = (key, value) => {
    saveProfile({ [key]: value });
  };

  const handlePreferenceChange = (key, value) => {
    savePreferences({ [key]: value });
  };

  return (
    <div className="flex-1 max-w-3xl">
      <ModuleCard 
        id="trading"
        title="Trading Profile" 
        description="Configure your core trading parameters. The AI uses this to calculate optimal position sizes and validate setups against your personal rules."
        icon={User}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
          <PremiumSelect
            label="Trader Type"
            value={profile?.traderType || 'funded'}
            options={[
              { label: 'Funded Trader', value: 'funded' },
              { label: 'Personal Account', value: 'personal' }
            ]}
            onChange={(val) => handleProfileChange('traderType', val)}
          />
          <PremiumSelect
            label="Capital Base"
            value={profile?.capital || '10k'}
            options={[
              { label: '$10,000', value: '10k' },
              { label: '$25,000', value: '25k' },
              { label: '$50,000', value: '50k' },
              { label: '$100,000', value: '100k' }
            ]}
            onChange={(val) => handleProfileChange('capital', val)}
          />
          <PremiumSelect
            label="Preferred Risk:Reward"
            value={profile?.riskReward || '1:3'}
            options={[
              { label: '1:2', value: '1:2' },
              { label: '1:3', value: '1:3' },
              { label: '1:4', value: '1:4' }
            ]}
            onChange={(val) => handleProfileChange('riskReward', val)}
          />
          <PremiumSelect
            label="Execution Style"
            value={profile?.executionStyle || 'intraday'}
            options={[
              { label: 'Scalping', value: 'scalping' },
              { label: 'Intraday', value: 'intraday' },
              { label: 'Swing', value: 'swing' }
            ]}
            onChange={(val) => handleProfileChange('executionStyle', val)}
          />
        </div>
      </ModuleCard>

      <ModuleCard 
        id="risk"
        title="Risk Engine" 
        description="Hard limits that protect your capital. The AI will warn you if a setup violates these constraints before execution."
        icon={Shield}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
          <PremiumInput
            label="Max Risk Per Trade (%)"
            value={profile?.maxRiskPerTrade || "1.0"}
            onChange={(e) => handleProfileChange('maxRiskPerTrade', e.target.value)}
            icon={Activity}
          />
          <PremiumInput
            label="Daily Loss Limit (%)"
            value={profile?.dailyLossLimit || "5.0"}
            onChange={(e) => handleProfileChange('dailyLossLimit', e.target.value)}
            icon={Shield}
          />
          <PremiumInput
            label="Max Drawdown (%)"
            value={profile?.maxDrawdown || "10.0"}
            onChange={(e) => handleProfileChange('maxDrawdown', e.target.value)}
            icon={Clock}
          />
        </div>
      </ModuleCard>

      <ModuleCard 
        id="security"
        title="Security & Access" 
        description="Manage your account security, two-factor authentication, and active sessions."
        icon={Fingerprint}
      >
        <PremiumSwitch 
          label="Two-Factor Authentication (2FA)"
          description="Require a code from your authenticator app when logging in."
          checked={preferences?.twoFactorAuth || false}
          onChange={(checked) => handlePreferenceChange('twoFactorAuth', checked)}
        />
        <PremiumSwitch 
          label="Strict IP Binding"
          description="Only allow logins from recognized IP addresses and devices."
          checked={preferences?.strictIpBinding || false}
          onChange={(checked) => handlePreferenceChange('strictIpBinding', checked)}
        />
        <div className="pt-4 border-t border-white/5 mt-4">
          <button className="text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors">
            Manage Active Sessions &rarr;
          </button>
        </div>
      </ModuleCard>

      <ModuleCard 
        id="personalization"
        title="Personalization" 
        description="Customize the appearance, sounds, and notifications of your Trading OS."
        icon={CreditCard}
      >
        <PremiumSwitch 
          label="Sound Effects"
          description="Play sounds for order execution, alerts, and system notifications."
          checked={preferences?.soundEffects !== false}
          onChange={(checked) => handlePreferenceChange('soundEffects', checked)}
        />
        <PremiumSwitch 
          label="Reduced Motion"
          description="Minimize UI animations for a simpler, faster experience."
          checked={preferences?.reducedMotion || false}
          onChange={(checked) => handlePreferenceChange('reducedMotion', checked)}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 mt-4">
          <PremiumSelect
            label="Theme Accent"
            value={preferences?.themeAccent || 'emerald'}
            options={[
              { label: 'Emerald Green', value: 'emerald' },
              { label: 'Cyber Blue', value: 'blue' },
              { label: 'Deep Purple', value: 'purple' }
            ]}
            onChange={(val) => handlePreferenceChange('themeAccent', val)}
          />
        </div>
      </ModuleCard>

      <ModuleCard 
        id="legal"
        title="Legal & Privacy" 
        description="Review our policies, terms, and commitments to your security and privacy."
        icon={FileText}
      >
        <div className="flex flex-col gap-6">
          
          {/* 1. Privacy Policy */}
          <div className="p-6 rounded-xl border border-white/5 bg-white/[0.02] flex flex-col gap-4">
            <div>
              <h4 className="text-xl font-bold text-white mb-2">Privacy Policy</h4>
              <p className="text-sm font-semibold text-emerald-400 mb-2">Your Privacy Comes First</p>
              <p className="text-sm text-slate-400">LBES only collects the information required to personalize your trading experience and deliver AI-assisted execution support.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 my-2">
              <div>
                <strong className="block text-xs text-slate-300 uppercase tracking-wider mb-2">What We Collect</strong>
                <ul className="text-sm text-slate-400 space-y-1 list-disc pl-4">
                  <li>Account information</li>
                  <li>Trading profile</li>
                  <li>Saved analyses</li>
                  <li>Trading journal</li>
                  <li>Device & usage analytics</li>
                  <li>Subscription status</li>
                </ul>
              </div>
              <div>
                <strong className="block text-xs text-slate-300 uppercase tracking-wider mb-2">What We Never Do</strong>
                <ul className="text-sm text-slate-400 space-y-1">
                  <li className="flex gap-2"><Check size={14} className="text-emerald-400 shrink-0 mt-0.5" /> Never sell your personal data</li>
                  <li className="flex gap-2"><Check size={14} className="text-emerald-400 shrink-0 mt-0.5" /> Never share your trading history publicly</li>
                  <li className="flex gap-2"><Check size={14} className="text-emerald-400 shrink-0 mt-0.5" /> Never access broker accounts without your permission</li>
                  <li className="flex gap-2"><Check size={14} className="text-emerald-400 shrink-0 mt-0.5" /> Never use your data for advertising</li>
                </ul>
              </div>
              <div>
                <strong className="block text-xs text-slate-300 uppercase tracking-wider mb-2">Your Controls</strong>
                <ul className="text-sm text-slate-400 space-y-1">
                  <li className="flex gap-2"><Check size={14} className="text-emerald-400 shrink-0 mt-0.5" /> Update your profile</li>
                  <li className="flex gap-2"><Check size={14} className="text-emerald-400 shrink-0 mt-0.5" /> Delete your account</li>
                  <li className="flex gap-2"><Check size={14} className="text-emerald-400 shrink-0 mt-0.5" /> Export data (when available)</li>
                </ul>
              </div>
            </div>
            <div className="flex items-center gap-3 pt-4 border-t border-white/5 mt-2">
              <Link to="/legal/privacy" className="px-4 py-2 rounded-lg bg-cyan-500/10 text-cyan-400 text-sm font-semibold hover:bg-cyan-500/20 transition-colors">Read Full Privacy Policy</Link>
              <button className="px-4 py-2 rounded-lg bg-white/5 text-slate-300 text-sm font-medium hover:bg-white/10 transition-colors flex items-center gap-2" onClick={() => window.print()}><Download size={14} /> Download PDF</button>
            </div>
          </div>

          {/* 2. Terms & Conditions */}
          <div className="p-6 rounded-xl border border-white/5 bg-white/[0.02] flex flex-col gap-4">
            <div>
              <h4 className="text-xl font-bold text-white mb-2">Terms & Conditions</h4>
              <p className="text-sm font-semibold text-emerald-400 mb-2">Before You Use LBES</p>
              <p className="text-sm text-slate-400">LBES helps improve execution quality. It does not place trades or guarantee profits.</p>
            </div>
            <div className="my-2">
              <strong className="block text-xs text-slate-300 uppercase tracking-wider mb-2">Key Points</strong>
              <ul className="text-sm text-slate-400 space-y-1">
                <li className="flex gap-2"><Check size={14} className="text-cyan-400 shrink-0 mt-0.5" /> AI assists decisions</li>
                <li className="flex gap-2"><Check size={14} className="text-cyan-400 shrink-0 mt-0.5" /> You control every trade</li>
                <li className="flex gap-2"><Check size={14} className="text-cyan-400 shrink-0 mt-0.5" /> Trading involves risk</li>
                <li className="flex gap-2"><Check size={14} className="text-cyan-400 shrink-0 mt-0.5" /> Founder subscriptions fund product development</li>
              </ul>
            </div>
            <div className="flex items-center gap-3 pt-4 border-t border-white/5 mt-2">
              <Link to="/legal/terms" className="px-4 py-2 rounded-lg bg-cyan-500/10 text-cyan-400 text-sm font-semibold hover:bg-cyan-500/20 transition-colors">Read Full Terms</Link>
              <button className="px-4 py-2 rounded-lg bg-white/5 text-slate-300 text-sm font-medium hover:bg-white/10 transition-colors flex items-center gap-2" onClick={() => window.print()}><Download size={14} /> Download PDF</button>
            </div>
          </div>

          {/* 3. Refund Policy */}
          <div className="p-6 rounded-xl border border-white/5 bg-white/[0.02] flex flex-col gap-4">
            <div>
              <h4 className="text-xl font-bold text-white mb-2">Refund Policy</h4>
              <p className="text-sm font-semibold text-emerald-400 mb-2">Founder Access Policy</p>
              <p className="text-sm text-slate-400">Current subscriptions provide early access to LBES development. If a purchased service cannot be delivered as described, refund requests will be reviewed under our Refund Policy and applicable law.</p>
            </div>
            <div className="my-2">
              <strong className="block text-xs text-slate-300 uppercase tracking-wider mb-2">Key Points</strong>
              <ul className="text-sm text-slate-400 space-y-1">
                <li className="flex gap-2"><Check size={14} className="text-cyan-400 shrink-0 mt-0.5" /> Founder Access</li>
                <li className="flex gap-2"><Check size={14} className="text-cyan-400 shrink-0 mt-0.5" /> Early Support</li>
                <li className="flex gap-2"><Check size={14} className="text-cyan-400 shrink-0 mt-0.5" /> Service Delivery</li>
                <li className="flex gap-2"><Check size={14} className="text-cyan-400 shrink-0 mt-0.5" /> Refund Review Process</li>
              </ul>
            </div>
            <div className="flex items-center gap-3 pt-4 border-t border-white/5 mt-2">
              <Link to="/legal/refund" className="px-4 py-2 rounded-lg bg-cyan-500/10 text-cyan-400 text-sm font-semibold hover:bg-cyan-500/20 transition-colors">Read Refund Policy</Link>
              <button className="px-4 py-2 rounded-lg bg-white/5 text-slate-300 text-sm font-medium hover:bg-white/10 transition-colors flex items-center gap-2" onClick={() => window.print()}><Download size={14} /> Download PDF</button>
            </div>
          </div>

          {/* 4. AI Disclaimer */}
          <div className="p-6 rounded-xl border border-white/5 bg-white/[0.02] flex flex-col gap-4">
            <div>
              <h4 className="text-xl font-bold text-white mb-2">AI Disclaimer</h4>
              <p className="text-sm font-semibold text-emerald-400 mb-2">AI Assists. You Decide.</p>
              <p className="text-sm text-slate-400">LBES helps improve execution quality. Every trading decision remains yours.</p>
            </div>
            <div className="my-2">
              <strong className="block text-xs text-amber-400 uppercase tracking-wider mb-2">Important</strong>
              <ul className="text-sm text-slate-400 space-y-1">
                <li className="flex gap-2"><Check size={14} className="text-cyan-400 shrink-0 mt-0.5" /> AI can make mistakes.</li>
                <li className="flex gap-2"><Check size={14} className="text-cyan-400 shrink-0 mt-0.5" /> Always verify before trading.</li>
                <li className="flex gap-2"><Check size={14} className="text-cyan-400 shrink-0 mt-0.5" /> Past performance never guarantees future results.</li>
              </ul>
            </div>
            <div className="flex items-center gap-3 pt-4 border-t border-white/5 mt-2">
              <Link to="/legal/ai-disclaimer" className="px-4 py-2 rounded-lg bg-cyan-500/10 text-cyan-400 text-sm font-semibold hover:bg-cyan-500/20 transition-colors">Read AI Disclaimer</Link>
              <button className="px-4 py-2 rounded-lg bg-white/5 text-slate-300 text-sm font-medium hover:bg-white/10 transition-colors flex items-center gap-2" onClick={() => window.print()}><Download size={14} /> Download PDF</button>
            </div>
          </div>

          {/* 5. Security */}
          <div className="p-6 rounded-xl border border-white/5 bg-white/[0.02] flex flex-col gap-4">
            <div>
              <h4 className="text-xl font-bold text-white mb-2">Security</h4>
              <p className="text-sm font-semibold text-emerald-400 mb-2">Built Around Security</p>
              <p className="text-sm text-slate-400">Your trading profile belongs to you. We use modern security practices to protect your information.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-2">
              <div>
                <strong className="block text-xs text-slate-300 uppercase tracking-wider mb-2">Today</strong>
                <ul className="text-sm text-slate-400 space-y-1">
                  <li className="flex gap-2"><Check size={14} className="text-emerald-400 shrink-0 mt-0.5" /> Secure authentication</li>
                  <li className="flex gap-2"><Check size={14} className="text-emerald-400 shrink-0 mt-0.5" /> Encrypted connections</li>
                  <li className="flex gap-2"><Check size={14} className="text-emerald-400 shrink-0 mt-0.5" /> Protected infrastructure</li>
                  <li className="flex gap-2"><Check size={14} className="text-emerald-400 shrink-0 mt-0.5" /> Private user workspace</li>
                </ul>
              </div>
              <div>
                <strong className="block text-xs text-slate-300 uppercase tracking-wider mb-2">Future</strong>
                <p className="text-sm text-slate-400 mb-2">Broker integrations, Trading automation, Strategy Builder, and AI Chat.</p>
                <p className="text-sm font-medium text-cyan-400">Will only be enabled with your permission.</p>
              </div>
            </div>
            <div className="flex items-center gap-3 pt-4 border-t border-white/5 mt-2">
              <Link to="/legal/security" className="px-4 py-2 rounded-lg bg-cyan-500/10 text-cyan-400 text-sm font-semibold hover:bg-cyan-500/20 transition-colors">Read Security Policy</Link>
              <button className="px-4 py-2 rounded-lg bg-white/5 text-slate-300 text-sm font-medium hover:bg-white/10 transition-colors flex items-center gap-2" onClick={() => window.print()}><Download size={14} /> Download PDF</button>
            </div>
          </div>

          {/* 6. Founder Access */}
          <div className="p-6 rounded-xl border border-white/5 bg-white/[0.02] flex flex-col gap-4">
            <div>
              <h4 className="text-xl font-bold text-white mb-2">Founder Access</h4>
              <p className="text-sm font-semibold text-emerald-400 mb-2">Building LBES Together</p>
              <p className="text-sm text-slate-400">Founder subscriptions help fund the next versions of LBES while giving members early access and founder pricing.</p>
            </div>
            <div className="my-2">
              <strong className="block text-xs text-slate-300 uppercase tracking-wider mb-2">Current Roadmap</strong>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-2 py-1 rounded bg-white/5 text-xs text-slate-300 font-medium">V0.1</span>
                <span className="px-2 py-1 rounded bg-white/5 text-xs text-slate-300 font-medium">V0.2</span>
                <span className="px-2 py-1 rounded bg-white/5 text-xs text-slate-300 font-medium">V0.3</span>
                <span className="px-2 py-1 rounded bg-white/5 text-xs text-slate-300 font-medium">Version 1</span>
              </div>
              <strong className="block text-xs text-amber-400 uppercase tracking-wider mb-2">Important</strong>
              <p className="text-sm text-slate-400">Roadmap features may evolve as development continues.</p>
            </div>
            <div className="flex items-center gap-3 pt-4 border-t border-white/5 mt-2">
              <Link to="/legal/founder-access" className="px-4 py-2 rounded-lg bg-cyan-500/10 text-cyan-400 text-sm font-semibold hover:bg-cyan-500/20 transition-colors">Read Founder Policy</Link>
              <button className="px-4 py-2 rounded-lg bg-white/5 text-slate-300 text-sm font-medium hover:bg-white/10 transition-colors flex items-center gap-2" onClick={() => window.print()}><Download size={14} /> Download PDF</button>
            </div>
          </div>

        </div>
      </ModuleCard>

      <ModuleCard 
        id="support"
        title="Support" 
        description="Need help? Contact our support team for assistance with your account or the LBES platform."
        icon={LifeBuoy}
      >
        <div className="p-6 rounded-xl border border-white/5 bg-white/[0.02] flex flex-col items-center justify-center text-center gap-4">
          <div className="w-12 h-12 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-2">
            <Mail size={24} />
          </div>
          <div>
            <h4 className="text-lg font-bold text-white mb-1">Email Support</h4>
            <p className="text-sm text-slate-400 max-w-sm mx-auto mb-2">Our team is available to help you with any issues or questions you might have.</p>
            <p className="text-sm font-medium text-cyan-400 bg-cyan-500/10 inline-block px-3 py-1.5 rounded-lg select-all">lbes.support@gmail.com</p>
          </div>
          <a 
            href="mailto:lbes.support@gmail.com"
            className="mt-4 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold text-sm shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all"
          >
            Open Email Client
          </a>
        </div>
      </ModuleCard>

      <SignOutSection />
    </div>
  );
};

function SignOutSection() {
  const { user } = useProfile();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | loading | error | success
  const [errMsg, setErrMsg] = useState('');

  const handleLogout = async (e) => {
    e.preventDefault();
    if (!password) { setStatus('error'); setErrMsg('Please enter your password.'); return; }
    setStatus('loading');
    setErrMsg('');
    // Verify password by re-signing in
    const { error } = await supabase.auth.signInWithPassword({
      email: user?.email,
      password,
    });
    if (error) {
      setStatus('error');
      setErrMsg('Incorrect password. Please try again.');
      return;
    }
    setStatus('success');
    await supabase.auth.signOut();
    navigate('/', { replace: true });
  };

  return (
    <ModuleCard
      id="signout"
      title="Sign Out"
      description="Confirm your identity before signing out. This keeps your account secure."
      icon={LogOut}
    >
      <form onSubmit={handleLogout} className="flex flex-col gap-4 max-w-sm">
        <div>
          <p className="text-sm text-slate-400 mb-1">Signing out as</p>
          <p className="text-sm font-semibold text-white">{user?.email}</p>
        </div>
        <div className="relative">
          <label className="block text-xs font-medium text-slate-400 mb-1.5">Current Password</label>
          <div className="relative">
            <input
              type={showPw ? 'text' : 'password'}
              value={password}
              onChange={e => { setPassword(e.target.value); setStatus('idle'); setErrMsg(''); }}
              placeholder="Enter your password"
              className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 pr-10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-red-400/60 transition-colors"
            />
            <button type="button" onClick={() => setShowPw(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors">
              {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>
        {status === 'error' && (
          <div className="flex items-center gap-2 text-sm text-red-400 bg-red-500/10 px-4 py-2.5 rounded-xl border border-red-400/20">
            <AlertCircle size={14} />
            {errMsg}
          </div>
        )}
        <button
          type="submit"
          disabled={status === 'loading'}
          className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-red-500/10 border border-red-400/20 text-red-400 font-semibold text-sm hover:bg-red-500/20 hover:border-red-400/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <LogOut size={15} />
          {status === 'loading' ? 'Verifying…' : 'Sign Out'}
        </button>
      </form>
    </ModuleCard>
  );
}

export default SettingsWorkspace;
