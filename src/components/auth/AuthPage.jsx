import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Lock, MailX, Cpu, CheckCircle2, ArrowLeft, Loader2, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useProfile } from '../../contexts/ProfileContext';
import './AuthPage.css';

// ── Validation Helpers ──
const validateEmail = (email) => {
  if (!email) return 'Email is required';
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!re.test(email)) return 'Please enter a valid email address';
  return null;
};
const validatePassword = (password) => {
  if (!password) return 'Password is required';
  if (password.length < 8) return 'Password must be at least 8 characters';
  return null;
};

export default function AuthPage() {
  const navigate = useNavigate();
  const { user } = useProfile();
  
  // ── UI State ──
  // 'signin' | 'signup' | 'forgot' | 'verify'
  const [view, setView] = useState('signin');
  const [hoveredModule, setHoveredModule] = useState(null);
  
  // ── Form State ──
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // ── Legal State ──
  const [agreements, setAgreements] = useState({
    privacy: false,
    terms: false,
    refund: false,
    ai: false,
  });

  // ── Error State ──
  const [errors, setErrors] = useState({});
  const [globalError, setGlobalError] = useState(null);
  const [globalSuccess, setGlobalSuccess] = useState(null);

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      navigate('/performance');
    }
  }, [user, navigate]);

  // Clear errors when view changes
  useEffect(() => {
    setErrors({});
    setGlobalError(null);
    setGlobalSuccess(null);
    setPassword('');
    setConfirmPassword('');
  }, [view]);

  // ── Core Modules Animation Nodes ──
  const coreModules = [
    { label: 'Risk', x: 260, y: 84 },
    { label: 'Journal', x: 412, y: 172 },
    { label: 'Macro', x: 412, y: 348 },
    { label: 'Liquidity', x: 260, y: 436 },
    { label: 'Profile', x: 108, y: 348 },
    { label: 'Signal', x: 108, y: 172 },
  ];
  const getCorePath = (node) => `M 260 260 L ${node.x} ${node.y}`;

  // ── Handlers ──
  const handleSignUp = async (e) => {
    e.preventDefault();
    setErrors({});
    setGlobalError(null);

    const newErrors = {};
    if (!name.trim()) newErrors.name = 'Full name is required';
    const emailError = validateEmail(email);
    if (emailError) newErrors.email = emailError;
    const passError = validatePassword(password);
    if (passError) newErrors.password = passError;
    if (password !== confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    
    if (!agreements.privacy || !agreements.terms || !agreements.refund || !agreements.ai) {
      newErrors.agreements = 'Please accept all legal policies to continue';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
          },
          emailRedirectTo: `${window.location.origin}/auth`,
        }
      });

      if (error) throw error;
      
      // Success! Show verify screen
      setView('verify');
    } catch (err) {
      console.error('Sign up error:', err);
      setGlobalError(err.message || 'Failed to create account. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    setErrors({});
    setGlobalError(null);

    const newErrors = {};
    const emailError = validateEmail(email);
    if (emailError) newErrors.email = emailError;
    if (!password) newErrors.password = 'Password is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        if (error.message.includes('Invalid login credentials')) {
          throw new Error('Incorrect email or password');
        }
        if (error.message.includes('Email not confirmed')) {
          setView('verify');
          return;
        }
        throw error;
      }
      
      // onAuthStateChange in ProfileContext will handle navigation to /performance
    } catch (err) {
      console.error('Sign in error:', err);
      setGlobalError(err.message || 'Failed to sign in. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setErrors({});
    setGlobalError(null);
    setGlobalSuccess(null);

    const emailError = validateEmail(email);
    if (emailError) {
      setErrors({ email: emailError });
      return;
    }

    setIsSubmitting(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth?reset=true`,
      });

      if (error) throw error;
      
      setGlobalSuccess('Password reset link has been sent to your email.');
      setEmail('');
    } catch (err) {
      console.error('Forgot password error:', err);
      setGlobalError(err.message || 'Failed to send reset link. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ── Render Helpers ──
  const toggleAgreement = (key) => {
    setAgreements(prev => ({ ...prev, [key]: !prev[key] }));
    if (errors.agreements) {
      setErrors(prev => ({ ...prev, agreements: null }));
    }
  };

  return (
    <div className="auth-page">
      {/* Background Ambience */}
      <div className="auth-bg-glow-1" />
      <div className="auth-bg-glow-2" />
      <div className="auth-bg-glow-3" />
      <div className="auth-sweep" />
      
      {/* LEFT PANEL */}
      <div className="auth-left">
        <div className="auth-left-inner mx-auto w-full max-w-md">
          <div className="auth-logo-wrap">
            <Link to="/">
              <img src="/lbes-logo.svg" alt="LBES" className="auth-logo-img" />
            </Link>
            <span className="auth-logo-badge">Execution OS</span>
          </div>
          
          <h1 className="auth-left-headline">
            Trade Less.<br />
            <span>Execute Better.</span>
          </h1>
          
          <p className="auth-left-desc">
            Build your personal execution system. Every decision, journal, profile, and analysis stays connected in one place.
          </p>
          
          <div className="auth-trust-list">
            <div className="auth-trust-item">
              <div className="auth-trust-icon"><ShieldCheck size={12} /></div>
              Secure Authentication
            </div>
            <div className="auth-trust-item">
              <div className="auth-trust-icon"><Lock size={12} /></div>
              Private Trading Data
            </div>
            <div className="auth-trust-item">
              <div className="auth-trust-icon"><Cpu size={12} /></div>
              Built for Disciplined Traders
            </div>
          </div>

          <div className="auth-ai-core-wrap">
            <div className="auth-ai-core-svg-wrap">
              <svg className="w-full h-full absolute inset-0 opacity-40" viewBox="0 0 520 520">
                <circle cx="260" cy="260" r="176" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" className="text-white/20 animate-[spin_60s_linear_infinite]" />
                {coreModules.map((node, index) => (
                  <g key={node.label}>
                    <path d={getCorePath(node)} fill="none" stroke="url(#lineGradient)" strokeWidth="1.5" className="opacity-50" />
                    <motion.circle
                      cx={node.x}
                      cy={node.y}
                      r="3"
                      fill="#4ade80"
                      animate={{ cx: [node.x, 260], cy: [node.y, 260], opacity: [0, hoveredModule === node.label ? 1 : 0.5, 0] }}
                      transition={{ duration: hoveredModule === node.label ? 1.5 : 4, repeat: Infinity, delay: index * 0.4, ease: 'easeInOut' }}
                    />
                  </g>
                ))}
                <defs>
                  <linearGradient id="lineGradient" x1="0" x2="1" y1="0" y2="1">
                    <stop stopColor="#4ade80" />
                    <stop offset="1" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
              </svg>

              <div className="auth-ai-core-center">
                <Cpu size={24} className="mb-1" />
                AI CORE
              </div>

              {coreModules.map((node, index) => (
                <div
                  key={node.label}
                  className="auth-module-node"
                  style={{ left: `${(node.x / 520) * 100}%`, top: `${(node.y / 520) * 100}%` }}
                  onMouseEnter={() => setHoveredModule(node.label)}
                  onMouseLeave={() => setHoveredModule(null)}
                >
                  <div className="auth-module-pill" style={{
                    backgroundColor: hoveredModule === node.label ? 'rgba(16,185,129,0.2)' : undefined,
                    borderColor: hoveredModule === node.label ? 'rgba(16,185,129,0.5)' : undefined,
                    color: hoveredModule === node.label ? '#6ee7b7' : undefined,
                  }}>
                    {node.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="auth-right">
        <div className="auth-card">
          
          <img src="/lbes-logo.svg" alt="LBES" className="auth-card-logo mx-auto" />
          
          {/* Verify Email View */}
          {view === 'verify' && (
            <div className="auth-verify-screen">
              <div className="auth-verify-icon">
                <CheckCircle2 size={32} />
              </div>
              <h2 className="auth-verify-title">Verify Your Email</h2>
              <p className="auth-verify-desc">
                We've sent a verification link to your email. Verify your email before signing in.
              </p>
              
              <div className="auth-verify-email-hint">
                {email || 'your email'}
              </div>
              
              <div className="auth-verify-actions">
                <a href={`mailto:${email}`} className="auth-btn-primary" style={{textDecoration: 'none'}}>
                  Open Email
                </a>
                <button type="button" className="auth-btn-secondary" onClick={() => setView('signin')}>
                  Back to Sign In
                </button>
              </div>
            </div>
          )}

          {/* Forgot Password View */}
          {view === 'forgot' && (
            <div className="auth-forgot-screen">
              <button type="button" className="auth-back-btn" onClick={() => setView('signin')}>
                <ArrowLeft size={14} /> Back
              </button>
              
              <h2 className="auth-forgot-title">Reset Password</h2>
              <p className="auth-forgot-desc">
                Enter your email and we'll send you a link to reset your password.
              </p>

              {globalError && <div className="auth-global-error"><AlertCircle size={16} /> {globalError}</div>}
              {globalSuccess && <div className="auth-global-success"><CheckCircle2 size={16} /> {globalSuccess}</div>}

              <form className="auth-form" onSubmit={handleForgotPassword}>
                <div className="auth-field">
                  <label className="auth-field-label">Email Address</label>
                  <div className="auth-field-wrap">
                    <input 
                      type="email" 
                      className={`auth-field-input ${errors.email ? 'has-error' : ''}`}
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); setErrors({...errors, email: null}); }}
                    />
                    <div className="auth-field-icon"><MailX size={16} /></div>
                  </div>
                  {errors.email && <div className="auth-field-error">{errors.email}</div>}
                </div>
                
                <button type="submit" className="auth-btn-primary" disabled={isSubmitting}>
                  {isSubmitting ? <div className="auth-spinner" /> : 'Send Reset Link'}
                </button>
              </form>
            </div>
          )}

          {/* Sign In / Sign Up View */}
          {(view === 'signin' || view === 'signup') && (
            <>
              <h2 className="auth-card-title">Welcome to LBES</h2>
              <p className="auth-card-subtitle">
                Sign in to continue building your execution system.
              </p>

              {/* Tabs */}
              <div className="auth-tabs">
                <button 
                  className={`auth-tab-btn ${view === 'signin' ? 'active' : ''}`}
                  onClick={() => setView('signin')}
                >
                  Sign In
                </button>
                <button 
                  className={`auth-tab-btn ${view === 'signup' ? 'active' : ''}`}
                  onClick={() => setView('signup')}
                >
                  Sign Up
                </button>
                <div 
                  className="auth-tab-slider" 
                  style={{ left: view === 'signin' ? '4px' : 'calc(50%)' }} 
                />
              </div>

              {globalError && <div className="auth-global-error"><AlertCircle size={16} /> {globalError}</div>}

              {/* Form Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={view}
                  initial={{ opacity: 0, x: view === 'signin' ? -10 : 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: view === 'signin' ? 10 : -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <form className="auth-form" onSubmit={view === 'signin' ? handleSignIn : handleSignUp}>
                    
                    {view === 'signup' && (
                      <div className="auth-field">
                        <label className="auth-field-label">Full Name</label>
                        <div className="auth-field-wrap">
                          <input 
                            type="text" 
                            className={`auth-field-input ${errors.name ? 'has-error' : ''}`}
                            placeholder="John Doe"
                            value={name}
                            onChange={(e) => { setName(e.target.value); setErrors({...errors, name: null}); }}
                          />
                        </div>
                        {errors.name && <div className="auth-field-error">{errors.name}</div>}
                      </div>
                    )}

                    <div className="auth-field">
                      <label className="auth-field-label">Email Address</label>
                      <div className="auth-field-wrap">
                        <input 
                          type="email" 
                          className={`auth-field-input ${errors.email ? 'has-error' : ''}`}
                          placeholder="you@example.com"
                          value={email}
                          onChange={(e) => { setEmail(e.target.value); setErrors({...errors, email: null}); }}
                        />
                        <div className="auth-field-icon"><MailX size={16} /></div>
                      </div>
                      {errors.email && <div className="auth-field-error">{errors.email}</div>}
                    </div>

                    <div className="auth-field">
                      <label className="auth-field-label">Password</label>
                      <div className="auth-field-wrap">
                        <input 
                          type={showPassword ? "text" : "password"} 
                          className={`auth-field-input ${errors.password ? 'has-error' : ''}`}
                          placeholder="••••••••"
                          value={password}
                          onChange={(e) => { setPassword(e.target.value); setErrors({...errors, password: null}); }}
                        />
                        <button type="button" className="auth-field-toggle" onClick={() => setShowPassword(!showPassword)}>
                          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                      {errors.password && <div className="auth-field-error">{errors.password}</div>}
                    </div>

                    {view === 'signin' && (
                      <button type="button" className="auth-forgot-link" onClick={() => setView('forgot')}>
                        Forgot Password?
                      </button>
                    )}

                    {view === 'signup' && (
                      <div className="auth-field">
                        <label className="auth-field-label">Confirm Password</label>
                        <div className="auth-field-wrap">
                          <input 
                            type={showPassword ? "text" : "password"} 
                            className={`auth-field-input ${errors.confirmPassword ? 'has-error' : ''}`}
                            placeholder="••••••••"
                            value={confirmPassword}
                            onChange={(e) => { setConfirmPassword(e.target.value); setErrors({...errors, confirmPassword: null}); }}
                          />
                        </div>
                        {errors.confirmPassword && <div className="auth-field-error">{errors.confirmPassword}</div>}
                      </div>
                    )}

                    {view === 'signup' && (
                      <div className="auth-legal-group">
                        <div className="auth-legal-label">Agreements</div>
                        
                        <label className="auth-checkbox-row">
                          <input type="checkbox" checked={agreements.terms} onChange={() => toggleAgreement('terms')} />
                          <span className="auth-checkbox-text">
                            I agree to the <Link to="/legal/terms" target="_blank" className="auth-checkbox-link" onClick={(e) => e.stopPropagation()}>Terms & Conditions</Link>
                          </span>
                        </label>
                        
                        <label className="auth-checkbox-row">
                          <input type="checkbox" checked={agreements.privacy} onChange={() => toggleAgreement('privacy')} />
                          <span className="auth-checkbox-text">
                            I agree to the <Link to="/legal/privacy" target="_blank" className="auth-checkbox-link" onClick={(e) => e.stopPropagation()}>Privacy Policy</Link>
                          </span>
                        </label>
                        
                        <label className="auth-checkbox-row">
                          <input type="checkbox" checked={agreements.refund} onChange={() => toggleAgreement('refund')} />
                          <span className="auth-checkbox-text">
                            I agree to the <Link to="/legal/refund" target="_blank" className="auth-checkbox-link" onClick={(e) => e.stopPropagation()}>Refund Policy</Link>
                          </span>
                        </label>
                        
                        <label className="auth-checkbox-row">
                          <input type="checkbox" checked={agreements.ai} onChange={() => toggleAgreement('ai')} />
                          <span className="auth-checkbox-text">
                            I agree to the <Link to="/legal/ai-disclaimer" target="_blank" className="auth-checkbox-link" onClick={(e) => e.stopPropagation()}>AI Disclaimer</Link>
                          </span>
                        </label>

                        {errors.agreements && <div className="auth-legal-error"><AlertCircle size={14} /> {errors.agreements}</div>}
                      </div>
                    )}
                    
                    <button type="submit" className="auth-btn-primary" disabled={isSubmitting}>
                      {isSubmitting ? <div className="auth-spinner" /> : view === 'signin' ? 'Sign In' : 'Create Account'}
                    </button>
                    
                  </form>
                </motion.div>
              </AnimatePresence>

            </>
          )}

        </div>
      </div>
    </div>
  );
}
