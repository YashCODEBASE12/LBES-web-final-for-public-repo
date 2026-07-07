import React, { useState } from 'react';
import { X, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function CheckoutAgreementModal({ isOpen, onClose, onProceed, tierName }) {
  const [agreements, setAgreements] = useState({
    privacy: true,
    terms: true,
    ai: true,
    risk: true,
    founder: true
  });

  const allAccepted = Object.values(agreements).every(Boolean);

  const toggleAgreement = (key) => {
    setAgreements(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center p-4 pt-[10vh] sm:p-6 sm:pt-[12vh]">
          <motion.div 
            className="absolute inset-0 bg-[#05060B]/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          
          <motion.div 
            className="relative w-full max-w-lg bg-[#080B12] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[75vh]"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 pb-4 border-b border-white/5 bg-white/[0.02] shrink-0">
              <div>
                <h3 className="text-xl font-bold text-white mb-1">Before Continuing</h3>
                <p className="text-sm text-slate-400">Please acknowledge the following to proceed with {tierName}.</p>
              </div>
              <button 
                onClick={onClose}
                className="p-2 text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Content (Scrollable if needed) */}
            <div className="p-6 flex-1 overflow-y-auto space-y-4">
              <label className={`flex items-start gap-4 p-4 rounded-xl border cursor-pointer transition-colors ${agreements.privacy ? 'border-cyan-500/50 bg-cyan-500/5' : 'border-white/5 bg-white/[0.02] hover:bg-white/[0.04]'}`}>
                <input type="checkbox" className="hidden" checked={agreements.privacy} onChange={() => toggleAgreement('privacy')} />
                <div className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center shrink-0 border transition-colors ${agreements.privacy ? 'bg-cyan-500 border-cyan-500' : 'border-slate-500 bg-transparent'}`}>
                  {agreements.privacy && <CheckCircle2 size={14} className="text-[#05060B]" strokeWidth={3} />}
                </div>
                <span className="text-sm text-slate-300 leading-relaxed">
                  I have read and agree to the <Link to="/legal/privacy" target="_blank" className="text-cyan-400 hover:underline" onClick={e => e.stopPropagation()}>Privacy Policy</Link>.
                </span>
              </label>

              <label className={`flex items-start gap-4 p-4 rounded-xl border cursor-pointer transition-colors ${agreements.terms ? 'border-cyan-500/50 bg-cyan-500/5' : 'border-white/5 bg-white/[0.02] hover:bg-white/[0.04]'}`}>
                <input type="checkbox" className="hidden" checked={agreements.terms} onChange={() => toggleAgreement('terms')} />
                <div className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center shrink-0 border transition-colors ${agreements.terms ? 'bg-cyan-500 border-cyan-500' : 'border-slate-500 bg-transparent'}`}>
                  {agreements.terms && <CheckCircle2 size={14} className="text-[#05060B]" strokeWidth={3} />}
                </div>
                <span className="text-sm text-slate-300 leading-relaxed">
                  I agree to the <Link to="/legal/terms" target="_blank" className="text-cyan-400 hover:underline" onClick={e => e.stopPropagation()}>Terms & Conditions</Link>.
                </span>
              </label>

              <label className={`flex items-start gap-4 p-4 rounded-xl border cursor-pointer transition-colors ${agreements.ai ? 'border-cyan-500/50 bg-cyan-500/5' : 'border-white/5 bg-white/[0.02] hover:bg-white/[0.04]'}`}>
                <input type="checkbox" className="hidden" checked={agreements.ai} onChange={() => toggleAgreement('ai')} />
                <div className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center shrink-0 border transition-colors ${agreements.ai ? 'bg-cyan-500 border-cyan-500' : 'border-slate-500 bg-transparent'}`}>
                  {agreements.ai && <CheckCircle2 size={14} className="text-[#05060B]" strokeWidth={3} />}
                </div>
                <span className="text-sm text-slate-300 leading-relaxed">
                  I understand LBES provides <Link to="/legal/ai-disclaimer" target="_blank" className="text-cyan-400 hover:underline" onClick={e => e.stopPropagation()}>AI-assisted decision support and not financial advice</Link>.
                </span>
              </label>

              <label className={`flex items-start gap-4 p-4 rounded-xl border cursor-pointer transition-colors ${agreements.risk ? 'border-cyan-500/50 bg-cyan-500/5' : 'border-white/5 bg-white/[0.02] hover:bg-white/[0.04]'}`}>
                <input type="checkbox" className="hidden" checked={agreements.risk} onChange={() => toggleAgreement('risk')} />
                <div className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center shrink-0 border transition-colors ${agreements.risk ? 'bg-cyan-500 border-cyan-500' : 'border-slate-500 bg-transparent'}`}>
                  {agreements.risk && <CheckCircle2 size={14} className="text-[#05060B]" strokeWidth={3} />}
                </div>
                <span className="text-sm text-slate-300 leading-relaxed">
                  I understand trading involves risk.
                </span>
              </label>

              <label className={`flex items-start gap-4 p-4 rounded-xl border cursor-pointer transition-colors ${agreements.founder ? 'border-cyan-500/50 bg-cyan-500/5' : 'border-white/5 bg-white/[0.02] hover:bg-white/[0.04]'}`}>
                <input type="checkbox" className="hidden" checked={agreements.founder} onChange={() => toggleAgreement('founder')} />
                <div className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center shrink-0 border transition-colors ${agreements.founder ? 'bg-cyan-500 border-cyan-500' : 'border-slate-500 bg-transparent'}`}>
                  {agreements.founder && <CheckCircle2 size={14} className="text-[#05060B]" strokeWidth={3} />}
                </div>
                <span className="text-sm text-slate-300 leading-relaxed">
                  I understand <Link to="/legal/founder-access" target="_blank" className="text-cyan-400 hover:underline" onClick={e => e.stopPropagation()}>Founder Access</Link> purchases support ongoing development and provide access according to the published roadmap and subscription plan.
                </span>
              </label>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-white/5 bg-[#05060B] shrink-0">
              {!allAccepted ? (
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-amber-400/80 px-1">
                    <AlertCircle size={14} />
                    Please accept all agreements to continue.
                  </div>
                  <button 
                    onClick={() => setAgreements({privacy: true, terms: true, ai: true, risk: true, founder: true})}
                    className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 hover:underline px-2 py-1 rounded transition-colors"
                  >
                    Accept All
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-end mb-4">
                  <button 
                    onClick={() => setAgreements({privacy: false, terms: false, ai: false, risk: false, founder: false})}
                    className="text-xs font-medium text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    Deselect All
                  </button>
                </div>
              )}
              <button
                disabled={!allAccepted}
                onClick={onProceed}
                className={`w-full py-4 rounded-xl font-bold text-[15px] transition-all duration-300 flex items-center justify-center gap-2 ${
                  allAccepted 
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)]' 
                    : 'bg-white/5 text-slate-500 cursor-not-allowed border border-white/5'
                }`}
              >
                Continue to Payment
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
