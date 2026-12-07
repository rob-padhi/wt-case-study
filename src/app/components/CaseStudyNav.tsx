import React from 'react';
import { Link, useLocation } from 'react-router';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
// ArrowLeft kept for prev card direction indicator
import { CASE_STUDIES } from '../data/caseStudies';

export function CaseStudyNav() {
  const { pathname } = useLocation();
  const idx = CASE_STUDIES.findIndex(cs => cs.path === pathname);
  if (idx === -1) return null;

  const prev = idx > 0 ? CASE_STUDIES[idx - 1] : null;
  const next = idx < CASE_STUDIES.length - 1 ? CASE_STUDIES[idx + 1] : null;

  return (
    <section className="border-t border-[#1A0541]/08" style={{ background: '#FAFAFA' }}>
      {/* Section label */}
      <div className="max-w-7xl mx-auto px-6 pt-10 pb-2 flex items-center gap-4">
        <span className="text-[10px] font-black tracking-[0.25em] uppercase text-[#1A0541]/30">More Case Studies</span>
        <div className="h-px flex-1 bg-[#1A0541]/06" />
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-16">
        <div className="grid md:grid-cols-2 gap-4">

          {/* ── Previous ── */}
          {prev ? (
            <Link
              to={prev.path}
              className="group relative flex flex-col justify-between rounded-2xl border border-[#1A0541]/08 bg-white p-7 overflow-hidden transition-all duration-300 hover:-translate-y-1"
              style={{ boxShadow: '0 2px 12px rgba(26,5,65,0.04)' }}
            >
              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ background: `radial-gradient(ellipse at 0% 50%,${prev.accent}08,transparent 60%)` }} />

              {/* Accent bar */}
              <div className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-2xl transition-all duration-300"
                style={{ background: `linear-gradient(to bottom,${prev.accent},${prev.accentSecondary})`, opacity: 0.5 }} />

              <div className="pl-2">
                {/* Direction label */}
                <div className="flex items-center gap-2 mb-5">
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" style={{ color: prev.accent }} />
                  <span className="text-[10px] font-black tracking-[0.2em] uppercase text-[#1A0541]/35">Previous</span>
                </div>

                {/* Number */}
                <div className="text-[10px] font-black font-mono mb-1.5" style={{ color: prev.accent }}>{prev.num}</div>

                {/* Title */}
                <h3 style={{ fontFamily: "'proxima-nova','Nunito Sans',sans-serif", fontWeight: 700, fontSize: '1.15rem', color: '#1A0541', lineHeight: 1.2 }}
                  className="mb-2 group-hover:opacity-80 transition-opacity">
                  {prev.title}
                </h3>

                {/* Subtitle */}
                <p className="text-xs text-[#1A0541]/50 leading-relaxed mb-5 max-w-xs">{prev.subtitle}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {prev.tags.map(t => (
                    <span key={t} className="text-[10px] px-2.5 py-1 rounded-full border font-medium"
                      style={{ color: prev.accent, borderColor: `${prev.accent}28`, background: `${prev.accent}08` }}>
                      {t}
                    </span>
                  ))}
                  {prev.status === 'coming-soon' && (
                    <span className="text-[10px] px-2.5 py-1 rounded-full border font-medium flex items-center gap-1 text-[#1A0541]/40 border-[#1A0541]/12">
                      <Clock className="w-2.5 h-2.5" /> Coming Soon
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {/* ── Next ── */}
          {next ? (
            <Link
              to={next.path}
              className="group relative flex flex-col justify-between rounded-2xl border border-[#1A0541]/08 bg-white p-7 overflow-hidden text-right transition-all duration-300 hover:-translate-y-1"
              style={{ boxShadow: '0 2px 12px rgba(26,5,65,0.04)' }}
            >
              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ background: `radial-gradient(ellipse at 100% 50%,${next.accent}08,transparent 60%)` }} />

              {/* Accent bar */}
              <div className="absolute right-0 top-0 bottom-0 w-[3px] rounded-r-2xl transition-all duration-300"
                style={{ background: `linear-gradient(to bottom,${next.accent},${next.accentSecondary})`, opacity: 0.5 }} />

              <div className="pr-2">
                {/* Direction label */}
                <div className="flex items-center justify-end gap-2 mb-5">
                  <span className="text-[10px] font-black tracking-[0.2em] uppercase text-[#1A0541]/35">Next</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" style={{ color: next.accent }} />
                </div>

                {/* Number */}
                <div className="text-[10px] font-black font-mono mb-1.5" style={{ color: next.accent }}>{next.num}</div>

                {/* Title */}
                <h3 style={{ fontFamily: "'proxima-nova','Nunito Sans',sans-serif", fontWeight: 700, fontSize: '1.15rem', color: '#1A0541', lineHeight: 1.2 }}
                  className="mb-2 group-hover:opacity-80 transition-opacity">
                  {next.title}
                </h3>

                {/* Subtitle */}
                <p className="text-xs text-[#1A0541]/50 leading-relaxed mb-5 max-w-xs ml-auto">{next.subtitle}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 justify-end">
                  {next.tags.map(t => (
                    <span key={t} className="text-[10px] px-2.5 py-1 rounded-full border font-medium"
                      style={{ color: next.accent, borderColor: `${next.accent}28`, background: `${next.accent}08` }}>
                      {t}
                    </span>
                  ))}
                  {next.status === 'coming-soon' && (
                    <span className="text-[10px] px-2.5 py-1 rounded-full border font-medium flex items-center gap-1 text-[#1A0541]/40 border-[#1A0541]/12">
                      <Clock className="w-2.5 h-2.5" /> Coming Soon
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>
    </section>
  );
}
