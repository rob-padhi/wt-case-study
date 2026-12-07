import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { ArrowUpRight, Menu, X, ChevronRight } from 'lucide-react';
import { CASE_STUDIES } from '../data/caseStudies';

const ACCENT = '#ffe95a';

const focus =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffe95a] ' +
  'focus-visible:ring-offset-4 focus-visible:ring-offset-[#1a1a1a]';

const ctaClass =
  'min-h-11 items-center justify-center gap-1.5 rounded-[12px] bg-[#ffe95a] px-4 py-2 ' +
  `text-sm font-medium text-[#080808] transition-colors hover:bg-[#ffdf24] ${focus}`;

const SECTIONS = ['Challenge', 'Discovery', 'Ideation', 'Process', 'Solution', 'Outcomes', 'Reflection'];

export function Header() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  const activeCaseStudy = CASE_STUDIES.find(cs => location.pathname === cs.path);
  const isHome = location.pathname === '/';

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#1a1a1a]"
      style={{ fontFamily: '"Montserrat", sans-serif' }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false);
          event.currentTarget.querySelector<HTMLButtonElement>('[aria-controls]')?.focus();
        }
      }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5">
        {/* Logo */}
        <Link
          to="/"
          aria-label="WeThink home"
          className={`shrink-0 rounded-sm text-[1.6rem] font-black leading-none tracking-normal text-white ${focus}`}
        >
          We<span className="ml-1 text-[#ffe95a]">Think</span>
        </Link>

        {/* Desktop nav: full labels */}
        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex xl:gap-8">
          {CASE_STUDIES.map((cs) => {
            const active = location.pathname === cs.path;
            return (
              <Link
                key={cs.id}
                to={cs.path}
                aria-current={active ? 'page' : undefined}
                className={[
                  'inline-flex min-h-11 items-center gap-1.5 rounded-md text-sm font-medium transition-colors hover:text-white',
                  active ? 'text-[#ffe95a]' : 'text-[#c6c6c6]',
                  focus,
                ].join(' ')}
              >
                {cs.title}
                {cs.status === 'coming-soon' && (
                  <span className="rounded-full border border-white/15 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-white/45">
                    Soon
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Tablet nav: numbers only */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex lg:hidden">
          {CASE_STUDIES.map((cs) => {
            const active = location.pathname === cs.path;
            return (
              <Link
                key={cs.id}
                to={cs.path}
                title={cs.title}
                aria-label={cs.title}
                aria-current={active ? 'page' : undefined}
                className={[
                  'flex h-11 w-11 items-center justify-center rounded-md text-sm font-medium transition-colors hover:text-white',
                  active ? 'text-[#ffe95a]' : 'text-[#c6c6c6]',
                  focus,
                ].join(' ')}
              >
                {cs.num}
              </Link>
            );
          })}
        </nav>

        {/* Right */}
        <div className="flex shrink-0 items-center gap-2">
          <a href="https://wethink.co.in" target="_blank" rel="noopener noreferrer" className={`hidden md:inline-flex ${ctaClass}`}>
            Let's Talk
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen(open => !open)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className={`flex h-11 w-11 items-center justify-center rounded-md text-white md:hidden ${focus}`}
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Breadcrumb + section anchors (case study pages only) */}
      {activeCaseStudy && (
        <div className="hidden border-t border-white/10 md:block">
          <div className="mx-auto flex h-9 max-w-7xl items-center gap-2 px-5">
            <Link to="/" className={`rounded-sm text-[11px] font-medium text-[#c6c6c6]/70 transition-colors hover:text-white ${focus}`}>
              All Work
            </Link>
            <ChevronRight className="h-3 w-3 shrink-0 text-white/25" aria-hidden="true" />
            <span className="text-[11px] font-semibold" style={{ color: ACCENT }}>
              {activeCaseStudy.title}
            </span>
            <div className="flex-1" />
            {SECTIONS.map(s => (
              <a
                key={s}
                href={`#${s.toLowerCase()}`}
                className={`rounded-sm px-2 py-1 text-[11px] font-medium text-[#c6c6c6]/70 transition-colors hover:text-white ${focus}`}
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="flex max-h-[calc(100vh-4rem)] flex-col gap-1 overflow-y-auto border-t border-white/10 bg-[#1a1a1a] px-5 py-4 md:hidden"
        >
          <Link
            to="/"
            aria-current={isHome ? 'page' : undefined}
            className={`inline-flex min-h-11 items-center rounded-md px-2 text-sm font-medium transition-colors hover:text-white ${isHome ? 'text-[#ffe95a]' : 'text-[#c6c6c6]'} ${focus}`}
          >
            All Case Studies
          </Link>
          {CASE_STUDIES.map(cs => {
            const active = location.pathname === cs.path;
            return (
              <Link
                key={cs.id}
                to={cs.path}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex min-h-11 items-center gap-3 rounded-md px-2 text-sm font-medium transition-colors hover:text-white ${active ? 'text-[#ffe95a]' : 'text-[#c6c6c6]'} ${focus}`}
              >
                <span className="w-6 text-xs text-white/35">{cs.num}</span>
                <span className="flex-1">{cs.title}</span>
                {cs.status === 'coming-soon' && (
                  <span className="rounded-full border border-white/15 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-white/45">
                    Soon
                  </span>
                )}
              </Link>
            );
          })}
          <a href="https://wethink.co.in" target="_blank" rel="noopener noreferrer" className={`mt-3 inline-flex w-fit ${ctaClass}`}>
            Let's Talk
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  );
}
