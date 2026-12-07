import React from 'react';
import { Link } from 'react-router';
import { ArrowLeft, Clock, ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, CaseStudy } from '../data/caseStudies';

function PlaceholderPage({ cs }: { cs: CaseStudy }) {
  const idx = CASE_STUDIES.findIndex(c => c.id === cs.id);
  const next = CASE_STUDIES[(idx + 1) % CASE_STUDIES.length];

  return (
    <div className="selection:bg-amber-400/30 selection:text-indigo-900">
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.04]"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, backgroundSize: '200px 200px' }} />

      <main className="relative z-10 pb-32">

        {/* ── Hero ─────────────────────────────────────────────── */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg,#0a0014 0%,#1a0541 60%,#0e0028 100%)' }} />
          <div className="absolute inset-0 opacity-20" style={{ background: `radial-gradient(ellipse at 20% 50%,${cs.accent}80,transparent 60%)` }} />
          <div className="absolute inset-0 opacity-10" style={{ background: `radial-gradient(ellipse at 80% 20%,${cs.accentSecondary}80,transparent 60%)` }} />

          <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-36">
            <div className="flex flex-wrap items-center gap-3 mb-10">
              <span className="text-[10px] font-black font-mono px-3 py-1.5 rounded-full text-white" style={{ background: `linear-gradient(135deg,${cs.accent},${cs.accentSecondary})` }}>
                {cs.num} / 04
              </span>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.18em] uppercase px-3 py-1.5 rounded-full bg-white/10 text-white/60 border border-white/15">
                <Clock className="w-3 h-3" /> Case Study Coming Soon
              </span>
            </div>

            <h1 style={{ fontFamily: "'proxima-nova','Nunito Sans',sans-serif", fontWeight: 700, fontSize: 'clamp(2.5rem,7vw,6rem)', letterSpacing: '-0.03em', lineHeight: 1.05, color: 'white' }}>
              {cs.title.split(' ').slice(0, -1).join(' ')}{' '}
              <span style={{ backgroundImage: `linear-gradient(135deg,${cs.accent},${cs.accentSecondary})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                {cs.title.split(' ').slice(-1)[0]}
              </span>
            </h1>

            <p className="mt-6 text-white/50 text-lg max-w-xl leading-relaxed">{cs.description}</p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-px rounded-2xl overflow-hidden border border-white/08 mt-12 bg-white/05">
              {[{ label: 'Role', value: cs.role }, { label: 'Date', value: cs.date }, { label: 'Platform', value: cs.platform }, { label: 'Tools', value: cs.tools }].map(({ label, value }) => (
                <div key={label} className="px-6 py-5 bg-white/05">
                  <div className="text-[10px] text-white/35 font-medium tracking-widest uppercase mb-1">{label}</div>
                  <div className="text-sm font-semibold text-white/70">{value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Coming soon card ─────────────────────────────────── */}
        <section className="max-w-4xl mx-auto px-6 py-24 text-center">
          <div className="rounded-3xl border border-[#1A0541]/10 bg-white/70 backdrop-blur-sm px-10 py-16 relative overflow-hidden"
            style={{ boxShadow: '0 8px 40px rgba(26,5,65,0.08)' }}>
            <div className="absolute inset-0 opacity-5" style={{ background: `radial-gradient(ellipse at 50% 0%,${cs.accent},transparent 70%)` }} />
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
                style={{ background: `linear-gradient(135deg,${cs.accent}20,${cs.accentSecondary}20)`, border: `1px solid ${cs.accent}30` }}>
                <Clock className="w-7 h-7" style={{ color: cs.accent }} />
              </div>
              <h2 style={{ fontFamily: "'proxima-nova','Nunito Sans',sans-serif", fontWeight: 700, fontSize: 'clamp(1.5rem,3vw,2.25rem)', color: '#1A0541', lineHeight: 1.2 }}>
                Full case study in progress
              </h2>
              <p className="mt-4 text-[#1A0541]/55 leading-relaxed max-w-lg mx-auto">
                I'm currently writing up the research, process, and final designs for this project. Check back soon — or reach out if you'd like a preview walkthrough.
              </p>

              <div className="mt-10 grid md:grid-cols-3 gap-4 text-left">
                {[
                  { title: 'Research & Discovery', desc: '12 user interviews, heuristic evaluation, and usage analytics review.' },
                  { title: 'Design & Prototype', desc: 'Information architecture, mid-fi wireframes, and high-fi Figma prototype.' },
                  { title: 'Test & Deliver', desc: 'Usability testing rounds, iteration, and final design handoff to engineering.' },
                ].map(({ title, desc }) => (
                  <div key={title} className="rounded-2xl border border-[#1A0541]/08 bg-white/60 p-5">
                    <div className="w-1.5 h-1.5 rounded-full mb-3" style={{ background: cs.accent }} />
                    <div className="text-sm font-bold text-[#1A0541] mb-1">{title}</div>
                    <div className="text-xs text-[#1A0541]/50 leading-relaxed">{desc}</div>
                  </div>
                ))}
              </div>

              <a href="https://wethink.co.in" target="_blank" rel="noopener noreferrer"
                className="mt-10 inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-white font-bold text-sm transition-all hover:opacity-90"
                style={{ background: `linear-gradient(135deg,${cs.accent},${cs.accentSecondary})`, boxShadow: `0 8px 24px ${cs.accent}40` }}>
                Request a Preview <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* ── Next case study ───────────────────────────────────── */}
        <section className="max-w-7xl mx-auto px-6">
          <Link to={next.path}
            className="group flex items-center justify-between rounded-2xl border border-[#1A0541]/08 bg-white/70 px-8 py-6 transition-all hover:-translate-y-0.5"
            style={{ boxShadow: '0 2px 16px rgba(26,5,65,0.05)' }}>
            <div>
              <div className="text-xs font-bold tracking-[0.2em] uppercase text-[#1A0541]/40 mb-1">Next Case Study</div>
              <div style={{ fontFamily: "'proxima-nova','Nunito Sans',sans-serif", fontWeight: 700, fontSize: '1.1rem', color: '#1A0541' }}>{next.title}</div>
            </div>
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" style={{ color: next.accent }} />
          </Link>
        </section>
      </main>

    </div>
  );
}

export function AIDashboardCaseStudy() {
  const cs = CASE_STUDIES.find(c => c.id === 'ai-analytics-dashboard')!;
  return <PlaceholderPage cs={cs} />;
}

export function DesignSystemCaseStudy() {
  const cs = CASE_STUDIES.find(c => c.id === 'design-system-2')!;
  return <PlaceholderPage cs={cs} />;
}
