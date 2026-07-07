import React, { useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useProfile } from '../contexts/ProfileContext';
import Button from './Button';
export default function Navbar() {
  const { user } = useProfile();
  const location = useLocation();
  const navigate = useNavigate();
  const handleOpenOnboarding = () => {
    openOnboarding();
  };

  const handleFoundingAccess = useCallback((e) => {
    e.preventDefault();

    const scrollToSection = () => {
      const el = document.getElementById('founding-access');
      if (!el) return;
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // single soft-blue pulse on the section after scroll lands
      setTimeout(() => {
        el.classList.add('nav-founding-pulse');
        setTimeout(() => el.classList.remove('nav-founding-pulse'), 900);
      }, 420);
    };

    if (location.pathname.startsWith('/lab')) {
      scrollToSection();
    } else {
      navigate('/lab');
      // wait for route + render, then scroll
      setTimeout(scrollToSection, 480);
    }
  }, [location.pathname, navigate]);

  const isFoundingActive = location.pathname.startsWith('/lab');

  const navLink = (to, label, matchFn) => (
    <Link
      to={to}
      className={
        matchFn(location.pathname)
          ? 'text-emerald-400 font-bold transition-colors duration-200'
          : 'hover:text-white transition-colors duration-200'
      }
    >
      {label}
    </Link>
  );

  return (
    <>
      {/* Inline pulse style — scoped, no global impact */}
      <style>{`
        @keyframes navFoundingPulse {
          0%   { box-shadow: 0 0 0 0 rgba(59,130,246,0); }
          35%  { box-shadow: 0 0 0 18px rgba(59,130,246,0.14); }
          100% { box-shadow: 0 0 0 0 rgba(59,130,246,0); }
        }
        .nav-founding-pulse {
          border-radius: 16px;
          animation: navFoundingPulse 0.9s ease-out forwards;
        }
        .nav-founding-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: color 200ms ease;
        }
        .nav-founding-link::after {
          content: '';
          position: absolute;
          bottom: -3px;
          left: 0;
          width: 0%;
          height: 1.5px;
          background: linear-gradient(90deg, #06B6D4, #3B82F6);
          border-radius: 999px;
          transition: width 250ms cubic-bezier(0.4, 0, 0.2, 1);
        }
        .nav-founding-link:hover::after,
        .nav-founding-link.is-active::after {
          width: 100%;
        }
        .nav-founding-link:hover svg,
        .nav-founding-link.is-active svg {
          filter: drop-shadow(0 0 5px rgba(6,182,212,0.55));
        }
      `}</style>

      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 bg-[#05060B]/70 backdrop-blur-xl border-b border-white/5 transition-all duration-300">
        <Link
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            cursor: 'pointer',
            transition: 'opacity 200ms ease, transform 200ms ease, filter 200ms ease',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'scale(1.02)';
            e.currentTarget.style.filter = 'drop-shadow(0 0 8px rgba(6,182,212,0.35))';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.filter = 'none';
          }}
          aria-label="LBES Home"
        >
          <img
            src="/lbes-logo.svg"
            alt="LBES – Trade Less. Execute Better."
            style={{
              height: '52px',
              width: 'auto',
              objectFit: 'contain',
              display: 'block',
              imageRendering: 'crisp-edges',
            }}
          />
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
          {navLink('/', 'Home', p => p === '/')}
          {navLink('/analyze', 'Analyze', p => p.startsWith('/analyze'))}
          {navLink('/performance', 'Performance', p => p.startsWith('/performance'))}
          {navLink('/lab', 'LBES Lab', p => p.startsWith('/lab'))}

          <a
            href="#founding-access"
            onClick={handleFoundingAccess}
            className={`nav-founding-link${isFoundingActive ? ' is-active' : ''}`}
            style={{ color: isFoundingActive ? '#34d399' : undefined }}
          >
            Features
          </a>
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <Button variant="primary" className="text-sm py-2 px-5 rounded-md" onClick={() => navigate('/performance')}>Go to Dashboard</Button>
          ) : (
            <>
              <Button variant="text" className="text-sm font-medium hidden sm:block" onClick={() => navigate('/auth')}>Log in</Button>
              <Button variant="primary" className="text-sm py-2 px-5 rounded-md" onClick={() => navigate('/auth')}>Build My Profile</Button>
            </>
          )}
        </div>
      </nav>
    </>
  );
}
