import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, Download, FileText, Search, Clock, Calendar } from 'lucide-react';

export default function LegalLayout({ title, lastUpdated, readTime, toc, children }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#05060B] text-slate-300 font-sans selection:bg-cyan-500/30">
      {/* Background glow effects */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[radial-gradient(ellipse_at_top,rgba(6,182,212,0.06),transparent_60%)]" />
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      </div>

      {/* Header */}
      <header className="relative z-10 sticky top-0 w-full border-b border-white/5 bg-[#05060B]/80 backdrop-blur-xl">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/settings" className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors group">
            <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back to Settings
          </Link>
          
          <div className="flex items-center gap-3">
            <button className="p-2 text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-colors" title="Search (Coming soon)">
              <Search size={16} />
            </button>
            <button 
              onClick={handlePrint}
              className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-white bg-white/5 hover:bg-white/10 rounded-lg transition-colors border border-white/10"
            >
              <Download size={14} />
              <span className="hidden sm:inline">Download PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-[1200px] mx-auto px-6 py-12 lg:py-20 flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">
        
        {/* Document Body */}
        <article className="flex-1 max-w-[800px] pb-32">
          <div className="mb-12">
            <div className="flex items-center gap-4 text-xs font-semibold text-slate-500 mb-6 uppercase tracking-wider">
              <span className="flex items-center gap-1.5"><Calendar size={14} /> Updated: {lastUpdated}</span>
              <span className="flex items-center gap-1.5"><Clock size={14} /> {readTime}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-6">{title}</h1>
          </div>

          <div className="prose prose-invert max-w-none prose-headings:font-bold prose-headings:text-white prose-a:text-cyan-400 hover:prose-a:text-cyan-300 prose-hr:border-white/10 space-y-6">
            {children}
          </div>
        </article>

        {/* Sticky Table of Contents */}
        {toc && toc.length > 0 && (
          <aside className="hidden lg:block w-[280px] shrink-0 sticky top-28">
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-md">
              <h3 className="flex items-center gap-2 text-sm font-bold text-white mb-4">
                <FileText size={16} className="text-cyan-400" />
                Table of Contents
              </h3>
              <nav className="flex flex-col gap-2.5 relative before:absolute before:left-[3px] before:top-1 before:bottom-1 before:w-[1px] before:bg-white/10">
                {toc.map((item, i) => (
                  <a 
                    key={i} 
                    href={`#${item.id}`}
                    className="text-sm font-medium text-slate-400 hover:text-white pl-4 relative before:absolute before:left-[1px] before:top-[7px] before:w-[5px] before:h-[5px] before:rounded-full before:bg-white/10 hover:before:bg-cyan-400 transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
          </aside>
        )}
      </main>
    </div>
  );
}
