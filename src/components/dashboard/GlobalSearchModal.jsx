import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Hash, Clock, FileText, Activity } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const mockResults = [
  { id: '1', type: 'pair', title: 'BTCUSDT', desc: 'Crypto Pair', icon: Hash },
  { id: '2', type: 'trade', title: 'BTC Trade #24', desc: 'Win • +$500.00 • Jun 30', icon: Clock },
  { id: '3', type: 'setup', title: 'BTC Breakout Setup', desc: 'Strategy Template', icon: Activity },
  { id: '4', type: 'journal', title: 'BTC Journal', desc: 'Notes from Jun 29', icon: FileText },
];

export default function GlobalSearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % mockResults.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + mockResults.length) % mockResults.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        // Handle selection
        if (query) {
          onClose();
          setQuery('');
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, query]);

  // Reset state when closed
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setQuery('');
        setActiveIndex(0);
      }, 300);
    }
  }, [isOpen]);

  const filteredResults = query
    ? mockResults.filter(r => r.title.toLowerCase().includes(query.toLowerCase()) || r.desc.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 bg-[#05060B]/80 backdrop-blur-sm"
            onClick={onClose}
          />
          <div className="fixed inset-0 z-50 pointer-events-none flex items-start justify-center pt-[15vh]">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="w-full max-w-2xl bg-[#0C1118] border border-white/[0.08] rounded-2xl shadow-2xl overflow-hidden pointer-events-auto flex flex-col"
            >
              {/* Search Input */}
              <div className="flex items-center px-4 py-4 border-b border-white/[0.06]">
                <Search className="w-5 h-5 text-emerald-500 mr-3" />
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActiveIndex(0);
                  }}
                  placeholder="Search trades, notes, setups, symbols..."
                  className="flex-1 bg-transparent text-white placeholder-slate-500 outline-none text-lg"
                />
                <button
                  onClick={onClose}
                  className="text-[10px] font-semibold text-slate-500 border border-white/10 rounded px-1.5 py-0.5 bg-white/5 hover:bg-white/10 hover:text-white transition-colors"
                >
                  ESC
                </button>
              </div>

              {/* Results */}
              {query && (
                <div className="max-h-[60vh] overflow-y-auto p-2">
                  {filteredResults.length > 0 ? (
                    filteredResults.map((result, index) => {
                      const isActive = index === activeIndex;
                      return (
                        <div
                          key={result.id}
                          className={cn(
                            "flex items-center p-3 rounded-xl cursor-pointer transition-colors",
                            isActive ? "bg-emerald-500/10 border-emerald-500/20" : "hover:bg-white/[0.04] border-transparent",
                            "border"
                          )}
                          onMouseEnter={() => setActiveIndex(index)}
                          onClick={() => {
                            onClose();
                            setQuery('');
                          }}
                        >
                          <div className={cn(
                            "w-10 h-10 rounded-lg flex items-center justify-center mr-4",
                            isActive ? "bg-emerald-500/20 text-emerald-400" : "bg-white/[0.04] text-slate-400"
                          )}>
                            <result.icon className="w-5 h-5" />
                          </div>
                          <div className="flex-1">
                            <h4 className={cn("text-sm font-semibold", isActive ? "text-emerald-400" : "text-white")}>
                              {result.title}
                            </h4>
                            <p className="text-xs text-slate-500 mt-0.5">{result.desc}</p>
                          </div>
                          {isActive && (
                            <span className="text-[10px] font-bold text-emerald-500 tracking-wider">
                              ENTER
                            </span>
                          )}
                        </div>
                      );
                    })
                  ) : (
                    <div className="p-8 text-center text-slate-500 text-sm">
                      No results found for "{query}"
                    </div>
                  )}
                </div>
              )}
              {!query && (
                <div className="p-4 bg-white/[0.02]">
                  <p className="text-xs font-semibold text-slate-500 mb-3 uppercase tracking-wider">Quick Actions</p>
                  <div className="flex gap-2">
                    <span className="px-3 py-1.5 rounded-lg bg-white/[0.04] text-slate-400 text-xs cursor-pointer hover:bg-white/[0.08] hover:text-white transition-colors">BTC</span>
                    <span className="px-3 py-1.5 rounded-lg bg-white/[0.04] text-slate-400 text-xs cursor-pointer hover:bg-white/[0.08] hover:text-white transition-colors">Today's Trades</span>
                    <span className="px-3 py-1.5 rounded-lg bg-white/[0.04] text-slate-400 text-xs cursor-pointer hover:bg-white/[0.08] hover:text-white transition-colors">Win Rate</span>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
