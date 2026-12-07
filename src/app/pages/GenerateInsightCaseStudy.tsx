import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ExternalLink, Figma, Apple, Play, ArrowLeft, Search, FlaskConical,
  Layers, CheckCircle2, Repeat2, Zap, MonitorSmartphone, Lightbulb, Layout,
} from 'lucide-react';

import imgLandingPage from '../assets/image-0.webp';
import imgScreen0 from '../assets/image-1.webp';
import imgScreen1 from '../assets/image-2.webp';
import imgScreen2 from '../assets/image-3.webp';
import imgScreen3 from '../assets/image-4.webp';
import imgScreen4 from '../assets/image-5.webp';
import imgScreen5 from '../assets/image-6.webp';
import imgScreen6 from '../assets/image-7.webp';
import imgPromptLibrary from '../assets/image-8.webp';
import imgScreen7 from '../assets/image-9.webp';

/* ── Mockup components ─────────────────────────────────────────────── */
const FigmaMockup = ({ src, label }: { src: string; label?: string }) => (
  <div className="w-full overflow-hidden relative rounded-2xl shadow-xl shadow-black/20 bg-white" style={{ aspectRatio: '1280/768' }}>
    <img src={src} alt={label ?? ''} className="w-full h-full" style={{ display: 'block', objectFit: 'fill' }} />
    {label && (
      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-mono text-[#1A0541]/80 border border-[#1A0541]/10 z-30">
        {label}
      </div>
    )}
  </div>
);

const LaptopMockup = ({ src, label }: { src: string; label?: string }) => (
  <div className="w-full max-w-5xl mx-auto flex flex-col items-center relative z-20 mt-8 mb-16">
    <div className="relative w-full rounded-t-xl sm:rounded-t-3xl border-t-2 sm:border-t-4 border-x-2 sm:border-x-4 border-[#1a1a1c] bg-[#0c0c0e] p-1 sm:p-4 pb-1 sm:pb-2 shadow-xl">
      <div className="absolute top-1 sm:top-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#111] border border-[#222]" />
      <div className="relative w-full overflow-hidden bg-white rounded-sm sm:rounded-lg border border-black/10" style={{ aspectRatio: '1280/768' }}>
        <img src={src} alt={label ?? ''} className="w-full h-full" style={{ display: 'block', objectFit: 'fill' }} />
      </div>
      {label && (
        <div className="absolute -top-4 sm:-top-6 right-2 sm:right-6 bg-[#111]/90 backdrop-blur-md px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-mono text-amber-400 border border-amber-400/20 shadow-lg z-30">
          {label}
        </div>
      )}
    </div>
    <div className="relative w-[110%] h-3 sm:h-6 bg-gradient-to-b from-[#2a2a2e] to-[#111116] rounded-b-xl sm:rounded-b-2xl rounded-t-[1px] sm:rounded-t-sm shadow-xl border border-t-[#333] border-b-[#000] border-x-[#111] flex justify-center z-10">
      <div className="w-1/4 h-1 sm:h-2 bg-[#1a1a1c] rounded-b-sm sm:rounded-b-md mt-0 opacity-50" />
    </div>
    <div className="absolute -bottom-8 w-[90%] h-12 bg-black/50 blur-xl rounded-[100%] z-0" />
  </div>
);

const TabletMockup = ({ src, label }: { src: string; label?: string }) => (
  <div className="w-full mx-auto flex flex-col items-center relative z-20 mt-8 mb-16">
    <div className="relative w-full rounded-2xl sm:rounded-[2.5rem] border-[6px] sm:border-[12px] border-[#1a1a1c] bg-[#1a1a1c] p-1 sm:p-2 shadow-xl">
      <div className="absolute top-1/2 -translate-y-1/2 -left-1.5 sm:-left-3 w-1.5 sm:w-3 h-8 sm:h-12 rounded-l-sm bg-[#333]" />
      <div className="absolute top-1/2 -translate-y-1/2 -right-1.5 sm:-right-3 w-1.5 sm:w-3 h-10 sm:h-16 rounded-r-sm bg-[#333]" />
      <div className="absolute top-2 sm:top-4 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#333] border border-[#222]" />
      <div className="relative w-full overflow-hidden bg-white rounded-lg sm:rounded-2xl border border-black/10" style={{ aspectRatio: '1280/768' }}>
        <img src={src} alt={label ?? ''} className="w-full h-full" style={{ display: 'block', objectFit: 'fill' }} />
      </div>
      {label && (
        <div className="absolute -top-4 sm:-top-6 right-4 sm:right-8 bg-[#111]/90 backdrop-blur-md px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-mono text-amber-400 border border-amber-400/20 shadow-lg z-30">
          {label}
        </div>
      )}
    </div>
  </div>
);

/* ── Prototype Player ──────────────────────────────────────────────── */
const PROTO_SCREENS = [
  { src: imgScreen0, label: 'Empty State', step: '01' },
  { src: imgScreen1, label: 'Smart Suggestions', step: '02' },
  { src: imgScreen2, label: 'Inline Query & Prompt', step: '03' },
  { src: imgScreen3, label: 'Create Presentation', step: '04' },
  { src: imgScreen4, label: 'Form-Fill Flow', step: '05' },
  { src: imgScreen5, label: 'Presentation Ready', step: '06' },
  { src: imgScreen6, label: 'Generate Visuals', step: '07' },
  { src: imgScreen7, label: 'AI Response', step: '08' },
  { src: imgPromptLibrary, label: 'Prompt Library', step: '09' },
];
const DURATION = 3000;

const PrototypePlayer = () => {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearTimers = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (progressRef.current) clearInterval(progressRef.current);
  }, []);

  const startTimers = useCallback(() => {
    clearTimers();
    setProgress(0);
    const tick = 50;
    progressRef.current = setInterval(() => setProgress(p => Math.min(p + (tick / DURATION) * 100, 100)), tick);
    intervalRef.current = setInterval(() => { setIndex(i => (i + 1) % PROTO_SCREENS.length); setProgress(0); }, DURATION);
  }, [clearTimers]);

  useEffect(() => { if (playing) startTimers(); else clearTimers(); return clearTimers; }, [playing, startTimers, clearTimers]);
  useEffect(() => { setProgress(0); }, [index]);

  const go = (dir: number) => { setIndex(i => (i + dir + PROTO_SCREENS.length) % PROTO_SCREENS.length); if (playing) startTimers(); };
  const current = PROTO_SCREENS[index];

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="flex flex-col items-center">
        <div className="relative w-full rounded-t-xl sm:rounded-t-3xl border-t-2 sm:border-t-4 border-x-2 sm:border-x-4 border-[#1a1a1c] bg-[#0c0c0e] p-1 sm:p-4 pb-0 shadow-2xl">
          <div className="absolute top-1 sm:top-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#111] border border-[#222]" />
          <div className="relative w-full overflow-hidden bg-white rounded-sm sm:rounded-lg border border-black/10" style={{ aspectRatio: '1280/768' }}>
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-black/10 z-10">
              <div className="h-full transition-none" style={{ background: 'linear-gradient(90deg,#A100FF,#FF007F,#FF5E00)', width: `${progress}%` }} />
            </div>
            <AnimatePresence mode="wait">
              <motion.img key={index} src={current.src} alt={current.label}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="w-full h-full" style={{ display: 'block', objectFit: 'fill' }}
              />
            </AnimatePresence>
          </div>
          <div className="flex items-center justify-between px-3 py-2 bg-[#0c0c0e]">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-[10px] font-mono text-amber-400/60 shrink-0">{current.step}/{PROTO_SCREENS.length.toString().padStart(2, '0')}</span>
              <span className="text-[11px] font-medium text-white/60 truncate">{current.label}</span>
            </div>
            <div className="flex items-center gap-1">
              {PROTO_SCREENS.map((_, i) => (
                <button key={i} onClick={() => { setIndex(i); if (playing) startTimers(); }}
                  className="rounded-full transition-all duration-200 focus:outline-none"
                  style={{ width: i === index ? 16 : 6, height: 6, background: i === index ? 'linear-gradient(90deg,#A100FF,#FF5E00)' : 'rgba(255,255,255,0.2)' }}
                />
              ))}
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button onClick={() => go(-1)} className="w-7 h-7 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/15 transition-colors text-white/60 hover:text-white">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><path d="M8.5 2L4 6l4.5 4V2zM3 2h1v8H3V2z" /></svg>
              </button>
              <button onClick={() => setPlaying(p => !p)} className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white">
                {playing
                  ? <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><rect x="2" y="2" width="3" height="8" /><rect x="7" y="2" width="3" height="8" /></svg>
                  : <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><path d="M3 2l7 4-7 4V2z" /></svg>}
              </button>
              <button onClick={() => go(1)} className="w-7 h-7 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/15 transition-colors text-white/60 hover:text-white">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><path d="M3.5 2L8 6 3.5 10V2zM8 2h1v8H8V2z" /></svg>
              </button>
            </div>
          </div>
        </div>
        <div className="relative w-[110%] h-3 sm:h-6 bg-gradient-to-b from-[#2a2a2e] to-[#111116] rounded-b-xl sm:rounded-b-2xl rounded-t-[1px] shadow-xl border border-t-[#333] border-b-[#000] border-x-[#111] flex justify-center z-10">
          <div className="w-1/4 h-1 sm:h-2 bg-[#1a1a1c] rounded-b-sm sm:rounded-b-md mt-0 opacity-50" />
        </div>
        <div className="w-[90%] h-8 bg-black/30 blur-xl rounded-[100%] mt-0" />
      </div>
    </div>
  );
};

/* ── Shared section primitives ─────────────────────────────────────── */
const Orb = ({ className }: { className: string }) => (
  <div className={`absolute rounded-full blur-3xl opacity-20 pointer-events-none ${className}`} />
);

const SectionHeading = ({ number, numeral, title, subtitle }: { number: string; numeral: string; title: string; subtitle: string }) => (
  <div className="mb-14 relative">
    <div className="absolute -top-8 -left-4 select-none pointer-events-none"
      style={{ fontFamily: "'Space Mono',monospace", fontSize: 'clamp(80px,15vw,160px)', fontWeight: 700, lineHeight: 1, color: 'rgba(26,5,65,0.04)', letterSpacing: '-0.04em' }}>
      {numeral}
    </div>
    <div className="relative z-10">
      <div className="flex items-center gap-4 mb-5">
        <span className="text-xs font-bold tracking-[0.25em] uppercase text-amber-500/80">{number}</span>
        <div className="h-px bg-gradient-to-r from-amber-400/40 to-transparent flex-1" />
      </div>
      <h2 className="mb-4" style={{ fontSize: 'clamp(2rem,5vw,3.25rem)', fontWeight: 700, fontFamily: "'proxima-nova','Nunito Sans',sans-serif", color: '#1A0541', lineHeight: 1.15 }}>
        {title}
      </h2>
      <p className="text-lg text-[#1A0541]/60 max-w-3xl leading-relaxed">{subtitle}</p>
    </div>
  </div>
);

const GlassCard = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`rounded-2xl border border-[#1A0541]/10 bg-white/60 backdrop-blur-md p-8 shadow-sm hover:border-[#1A0541]/20 hover:bg-white/80 transition-all duration-300 ${className}`}>
    {children}
  </div>
);

const StatCard = ({ value, label, gradient }: { value: string; label: string; gradient: string }) => (
  <div className="rounded-2xl border border-[#1A0541]/10 p-8 text-center relative overflow-hidden group bg-white/40 shadow-sm backdrop-blur-sm">
    <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500" style={{ background: gradient }} />
    <div className="relative z-10 mb-2"
      style={{ fontSize: 'clamp(2.5rem,6vw,4rem)', fontWeight: 800, fontFamily: "'proxima-nova','Nunito Sans',sans-serif", backgroundImage: gradient, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
      {value}
    </div>
    <div className="relative z-10 text-sm font-medium text-[#1A0541]/60 tracking-wide">{label}</div>
  </div>
);

/* ══════════════════════════════════════════════════════════════════
   PAGE
════════════════════════════════════════════════════════════════════ */
export default function GenerateInsightCaseStudy() {
  return (
    <div className="selection:bg-amber-400/30 selection:text-indigo-900">
      {/* Noise texture */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.05]"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, backgroundSize: '200px 200px' }} />

      <main className="relative z-10 pb-40">

        {/* ── Hero ─────────────────────────────────────────────── */}
        <section className="max-w-7xl mx-auto px-6 py-16 md:py-28 relative">
          <Orb className="w-[600px] h-[600px] bg-amber-500 -top-40 -left-60" />
          <Orb className="w-[400px] h-[400px] bg-violet-600 top-0 right-0" />
          <div className="max-w-4xl mb-16 relative z-10">
            <div className="flex flex-wrap items-center gap-3 mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/20 bg-amber-500/10 text-amber-600 text-xs font-semibold tracking-[0.2em] uppercase">
                <Zap className="w-3 h-3" /> UX Case Study
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/20 bg-violet-500/10 text-violet-600 text-xs font-semibold tracking-[0.2em] uppercase">
                <Repeat2 className="w-3 h-3" /> Re-design
              </div>
            </div>
            <h1 className="mb-8"
              style={{ fontFamily: "'proxima-nova','Nunito Sans',sans-serif", fontWeight: 700, fontSize: 'clamp(3rem,9vw,7.5rem)', letterSpacing: '-0.03em', lineHeight: 1.05 }}>
              <span className="block text-[#1A0541]">Generate</span>
              <span className="block" style={{ backgroundImage: 'linear-gradient(135deg,#A100FF 0%,#FF007F 50%,#FF5E00 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Insight Revamp.
              </span>
            </h1>
            <p className="text-xl text-[#1A0541]/60 max-w-2xl leading-relaxed mb-14">
              A comprehensive UX case study on designing an AI-powered insights generation tool that empowers consultants to uncover, synthesise, and present strategic intelligence — faster than ever before.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px rounded-2xl overflow-hidden border border-[#1A0541]/10 shadow-sm bg-[#1A0541]/5">
              {[{ label: 'Role', value: 'Lead UX/UI Designer' }, { label: 'Date', value: '10 / 02 / 2026' }, { label: 'Platform', value: 'Web App (Console)' }, { label: 'Tools', value: 'Figma, Miro, React' }].map(({ label, value }) => (
                <div key={label} className="px-6 py-5 bg-white/60 backdrop-blur-sm">
                  <div className="text-xs text-[#1A0541]/50 font-medium tracking-widest uppercase mb-1">{label}</div>
                  <div className="text-sm font-semibold text-[#1A0541]">{value}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative mt-16 z-20">
            <div className="absolute -inset-10 rounded-[4rem] opacity-30 blur-3xl" style={{ background: 'linear-gradient(135deg,rgba(161,0,255,0.2),rgba(150,31,252,0.2))' }} />
            <LaptopMockup src={imgLandingPage} label="Generate Insight Console" />
          </div>
        </section>

        {/* ── 01. Challenge ────────────────────────────────────── */}
        <section id="challenge" className="max-w-7xl mx-auto px-6 py-24 relative scroll-mt-20 overflow-hidden">
          <Orb className="w-[500px] h-[500px] bg-rose-600 -right-32 top-0" />
          <SectionHeading number="01 / The Challenge" numeral="01" title="Defining the Problem"
            subtitle="Consultants were spending up to 60% of their research time manually aggregating insights across disconnected data sources, leaving too little time for actual analysis." />
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-[#1A0541]/70 text-lg leading-relaxed">
                The existing workflow required switching between 5–8 tools per session. Key intelligence was locked in PDFs, dashboards, and legacy knowledge bases — none of which talked to each other.
              </p>
              <ul className="space-y-3">
                {['Fragmented data sources with no unified query layer', 'No natural-language interface for non-technical consultants', 'Generated outputs required manual reformatting for presentations'].map(item => (
                  <li key={item} className="flex items-start gap-3 text-[#1A0541]/70">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />{item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <FigmaMockup src={imgScreen0} label="Before State — Empty Canvas" />
              <div className="absolute -bottom-6 -left-6 md:-bottom-8 md:-left-8 z-20">
                <GlassCard className="!p-5 max-w-xs shadow-xl border-rose-500/30">
                  <div className="text-rose-500 font-bold text-xs tracking-wider uppercase mb-1">The Problem</div>
                  <p className="text-[#1A0541]/70 text-sm">Users start with a blank screen and siloed navigation, providing zero context on how to begin complex queries.</p>
                </GlassCard>
              </div>
            </div>
          </div>
        </section>

        {/* ── 02. Discovery ────────────────────────────────────── */}
        <section id="discovery" className="py-24 my-8 relative overflow-hidden scroll-mt-20">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,transparent 0%,rgba(99,102,241,0.04) 50%,transparent 100%)' }} />
          <Orb className="w-[600px] h-[600px] bg-indigo-600 -left-40 top-1/2 -translate-y-1/2" />
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <SectionHeading number="02 / Discovery" numeral="02" title="Understanding the User"
              subtitle="We ran 14 contextual interviews with strategy consultants, senior analysts, and client engagement leads across COMPANY's global practices." />
            <div className="mb-12 relative w-[80%] mx-auto">
              <TabletMockup src={imgScreen1} label="Smart Suggestions" />
              <div className="absolute top-1/2 -translate-y-1/2 -right-6 md:-right-12 z-20 hidden lg:block">
                <GlassCard className="!p-5 max-w-xs shadow-xl border-violet-500/30">
                  <div className="text-violet-600 font-bold text-xs tracking-wider uppercase mb-1">Intent Mapping</div>
                  <p className="text-[#1A0541]/70 text-sm">We surfaced the 4 most common analytical requests as one-click templates to eliminate the 'blank canvas' paralysis.</p>
                </GlassCard>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: 'Contextual Interviews', body: '14 consultants across 4 practice areas. 78% cited "finding the right data fast" as their #1 productivity blocker.', dot: '#f59e0b' },
                { title: 'Competitive Analysis', body: 'Reviewed 6 enterprise AI platforms. None offered a seamless insight-to-presentation pipeline in a single flow.', dot: '#22d3ee' },
                { title: 'Usage Analytics', body: 'Session recordings showed an average of 4.2 tool-switches per research task. Target: under 1.', dot: '#a78bfa' },
              ].map(({ title, body, dot }) => (
                <GlassCard key={title} className="relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-0.5" style={{ background: `linear-gradient(to right,${dot},transparent)` }} />
                  <div className="w-2 h-2 rounded-full mb-4" style={{ background: dot, boxShadow: `0 0 12px ${dot}` }} />
                  <h4 className="text-[#1A0541] mb-3" style={{ fontFamily: "'proxima-nova','Nunito Sans',sans-serif", fontWeight: 700, fontSize: '1.1rem' }}>{title}</h4>
                  <p className="text-[#1A0541]/70 text-sm leading-relaxed">{body}</p>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>

        {/* ── 03. Ideation ─────────────────────────────────────── */}
        <section id="ideation" className="max-w-7xl mx-auto px-6 py-24 relative scroll-mt-20">
          <SectionHeading number="03 / Ideation" numeral="03" title="Structuring the Experience"
            subtitle="From key insight clusters we ran How Might We sessions, rapid sketching, and three concept sprint rounds to land on the chat-first interaction model." />
          <div className="space-y-10">
            <div className="relative mb-16 w-[80%] mx-auto">
              <TabletMockup src={imgScreen2} label="Core Interaction Concept" />
              <div className="absolute -bottom-8 right-10 z-20 hidden md:block">
                <GlassCard className="!p-5 max-w-sm shadow-xl border-amber-500/30">
                  <div className="text-amber-600 font-bold text-xs tracking-wider uppercase mb-1">Inline Citations</div>
                  <p className="text-[#1A0541]/70 text-sm">Every generated claim maps directly to a source document, ensuring consultant trust and immediate traceability.</p>
                </GlassCard>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <GlassCard>
                <div className="w-2 h-2 rounded-full bg-amber-400 mb-4" style={{ boxShadow: '0 0 12px #A100FF' }} />
                <h4 className="text-[#1A0541] mb-3" style={{ fontFamily: "'proxima-nova','Nunito Sans',sans-serif", fontWeight: 700, fontSize: '1.1rem' }}>Information Architecture</h4>
                <p className="text-[#1A0541]/70 text-sm leading-relaxed mb-4">Mapped the query → response → action pipeline. Three top-level modes: Generate Insights, Create Presentation, and Analyze Document — all accessible from a single prompt bar.</p>
                <div className="flex gap-2 flex-wrap">
                  {['Chat-first', 'Progressive disclosure', 'Action-forward'].map(tag => (
                    <span key={tag} className="text-xs px-3 py-1 rounded-full border border-amber-500/20 text-amber-600 bg-amber-500/5">{tag}</span>
                  ))}
                </div>
              </GlassCard>
              <GlassCard>
                <div className="w-2 h-2 rounded-full bg-cyan-400 mb-4" style={{ boxShadow: '0 0 12px #FF6C00' }} />
                <h4 className="text-[#1A0541] mb-3" style={{ fontFamily: "'proxima-nova','Nunito Sans',sans-serif", fontWeight: 700, fontSize: '1.1rem' }}>Mid-Fi Wireframes</h4>
                <p className="text-[#1A0541]/70 text-sm leading-relaxed mb-4">Three low-fi concepts were tested with 6 users. The conversational layout with inline citations won on clarity and trust — users could trace every AI claim back to its source.</p>
                <div className="flex gap-2 flex-wrap">
                  {['Inline citations', 'Source traceability', 'Contextual actions'].map(tag => (
                    <span key={tag} className="text-xs px-3 py-1 rounded-full border border-cyan-500/20 text-cyan-600 bg-cyan-500/5">{tag}</span>
                  ))}
                </div>
              </GlassCard>
            </div>
          </div>
        </section>

        {/* ── 04. Process ──────────────────────────────────────── */}
        <section id="process" className="py-24 my-8 relative overflow-hidden scroll-mt-20">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,transparent 0%,rgba(161,0,255,0.03) 50%,transparent 100%)' }} />
          <Orb className="w-[500px] h-[500px] bg-amber-500 right-0 top-1/2 -translate-y-1/2" />
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <SectionHeading number="04 / Process" numeral="04" title="How We Got There"
              subtitle="A double-diamond design process — diverging to explore broadly, then converging on the right solution across five iterative phases." />
            <div className="relative">
              <div className="hidden md:block absolute top-10 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right,#f59e0b,#a855f7,#22d3ee,#f97316,#10b981)' }} />
              <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
                {[
                  { icon: Search, label: '01 — Discover', color: '#f59e0b', desc: 'Interviews, analytics review, competitive benchmarking across 6 AI tools.' },
                  { icon: FlaskConical, label: '02 — Define', color: '#a855f7', desc: 'HMW statements, affinity mapping, two key personas crystallised.' },
                  { icon: Lightbulb, label: '03 — Ideate', color: '#22d3ee', desc: 'Crazy 8s, dot voting, chat-first interaction model selected.' },
                  { icon: Layers, label: '04 — Prototype', color: '#f97316', desc: 'Mid-fi wireframes → high-fi Figma prototype → usability testing.' },
                  { icon: CheckCircle2, label: '05 — Validate', color: '#10b981', desc: 'Moderated tests with 10 consultants, 3 iteration rounds, final sign-off.' },
                ].map(({ icon: Icon, label, color, desc }) => (
                  <div key={label} className="flex flex-col items-center text-center group bg-white/40 p-4 rounded-2xl border border-[#1A0541]/5 backdrop-blur-sm">
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5 border border-[#1A0541]/10 group-hover:scale-105 transition-transform duration-200 bg-white" style={{ boxShadow: `0 8px 32px ${color}20` }}>
                      <Icon style={{ width: 28, height: 28, color }} />
                    </div>
                    <div className="text-xs font-bold tracking-[0.15em] uppercase mb-2" style={{ color }}>{label}</div>
                    <p className="text-xs text-[#1A0541]/60 leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-14 flex flex-col md:flex-row items-center gap-5 rounded-2xl px-8 py-7 border border-amber-400/15" style={{ background: 'rgba(161,0,255,0.05)' }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(161,0,255,0.12)' }}>
                <Repeat2 className="w-6 h-6 text-amber-600" />
              </div>
              <p className="text-[#1A0541]/70 text-sm leading-relaxed">
                <strong className="text-amber-600 font-semibold">Iteration is built in.</strong>{' '}After each usability test round we returned to Ideation or Prototype to address blockers — looping through the diamond until consultant confidence reached ≥ 85%.
              </p>
            </div>
            <div className="mt-16">
              <LaptopMockup src={imgScreen3} label="Agentic Presentation Flow" />
            </div>
          </div>
        </section>

        {/* ── 05. Visual Design ────────────────────────────────── */}
        <section className="max-w-7xl mx-auto px-6 py-24 relative">
          <Orb className="w-[500px] h-[500px] bg-violet-600 -left-32 top-0" />
          <SectionHeading number="05 / Visual Design" numeral="05" title="Bringing it to Life"
            subtitle="The design language draws from COMPANY's brand — clean, purposeful, and professional — layered with AI-native affordances like inline citations, star-loader animations, and gradient agent icons." />
          <div className="mb-12 relative w-[56%] mx-auto">
            <TabletMockup src={imgScreen4} label="Presentation Agent — Form-Fill Flow" />
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 z-20 w-full max-w-md hidden md:block">
              <GlassCard className="!p-5 shadow-xl border-cyan-500/30 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-cyan-500/10 flex items-center justify-center shrink-0">
                  <Layout className="w-5 h-5 text-cyan-600" />
                </div>
                <div>
                  <div className="text-cyan-600 font-bold text-xs tracking-wider uppercase mb-1">Form-Fill Architecture</div>
                  <p className="text-[#1A0541]/70 text-sm">A guided, progressive disclosure UI replaces overwhelming dashboards.</p>
                </div>
              </GlassCard>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center mt-24">
            <div className="w-full relative">
              <TabletMockup src={imgScreen6} label="Key Interaction — Typographic Hierarchy" />
            </div>
            <div className="space-y-5">
              <h3 className="text-[#1A0541]" style={{ fontFamily: "'proxima-nova','Nunito Sans',sans-serif", fontWeight: 700, fontSize: '1.75rem' }}>The New Insights Experience</h3>
              <p className="text-[#1A0541]/70 text-lg leading-relaxed">We replaced the blank canvas with a guided, contextual conversation. The AI responds with structured markdown, inline source citations, and immediate action options — no follow-up search required.</p>
              <ul className="space-y-3">
                {['Inline [1][2][3] citations with expandable source drawer', 'One-click "Create Presentation" and "View Sources" from any response', 'Star-loader animation communicates live synthesis — not just loading'].map(item => (
                  <li key={item} className="flex items-start gap-3 text-[#1A0541]/70">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-2 shrink-0" />{item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── 06. Final Designs ────────────────────────────────── */}
        <section id="solution" className="py-24 my-8 relative overflow-hidden scroll-mt-20">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg,rgba(150,31,252,0.08) 0%,rgba(161,0,255,0.05) 50%,rgba(255,108,0,0.06) 100%)' }} />
          <div className="absolute inset-0 border-y border-[#1A0541]/[0.05]" />
          <Orb className="w-[700px] h-[700px] bg-violet-700 left-1/2 -translate-x-1/2 top-0" />
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="mb-12 relative">
              <div className="absolute -top-8 -left-4 select-none pointer-events-none" style={{ fontFamily: "'Space Mono',monospace", fontSize: 'clamp(80px,15vw,160px)', fontWeight: 700, lineHeight: 1, color: 'rgba(26,5,65,0.04)', letterSpacing: '-0.04em' }}>06</div>
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-5">
                  <span className="text-xs font-bold tracking-[0.25em] uppercase text-amber-500/80">06 / The Solution</span>
                  <div className="h-px bg-gradient-to-r from-amber-500/40 to-transparent flex-1" />
                </div>
                <h2 className="mb-4 text-[#1A0541]" style={{ fontFamily: "'proxima-nova','Nunito Sans',sans-serif", fontWeight: 700, fontSize: 'clamp(2rem,5vw,3.25rem)', lineHeight: 1.15 }}>Final Designs</h2>
                <p className="text-lg text-[#1A0541]/70 max-w-3xl leading-relaxed">A closer look at the three core flows delivered in the final product.</p>
              </div>
            </div>
            <PrototypePlayer />
            <div className="grid md:grid-cols-3 gap-6 mt-16">
              {[
                { step: '01', color: '#f59e0b', title: 'Generate Insights Chat', desc: 'A conversational interface that synthesizes data into actionable intelligence with markdown, live streaming, and inline citations.' },
                { step: '02', color: '#a855f7', title: 'Guided Onboarding', desc: 'Smart suggestions and a Prompt Library act as training wheels, helping new users craft complex queries with one click.' },
                { step: '03', color: '#10b981', title: 'Agentic Presentations', desc: 'Instantly transform chat insights into fully structured, branded slide decks with auto-generated charts and speaker notes.' },
              ].map(({ step, color, title, desc }) => (
                <div key={step} className="rounded-2xl border border-[#1A0541]/10 bg-white/60 backdrop-blur-md p-6 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-0.5" style={{ background: `linear-gradient(to right,${color},transparent)` }} />
                  <span className="text-xs font-mono font-bold mb-3 block" style={{ color }}>{step} / 03</span>
                  <h4 className="text-[#1A0541] mb-2" style={{ fontFamily: "'proxima-nova','Nunito Sans',sans-serif", fontWeight: 700, fontSize: '1rem' }}>{title}</h4>
                  <p className="text-[#1A0541]/60 text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 07. The Product ──────────────────────────────────── */}
        <section id="live-app" className="max-w-7xl mx-auto px-6 py-24 relative">
          <SectionHeading number="07 / The Product" numeral="07" title="See it in Action"
            subtitle="Explore the interactive prototype or experience the live application on the COMPANY Reinvention Console." />
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Figma, title: 'Interactive Prototype', desc: 'Play with the high-fidelity Figma prototype — all flows interactive.', cta: 'Open Prototype', color: '#961FFC', bg: 'rgba(161,0,255,0.06)', border: 'rgba(161,0,255,0.15)' },
              { icon: Apple, title: 'App Store', desc: 'Download the COMPANY Console app on iOS devices.', cta: 'View in App Store', color: '#FF6C00', bg: 'rgba(255,108,0,0.06)', border: 'rgba(255,108,0,0.15)' },
              { icon: MonitorSmartphone, title: 'Live Console', desc: 'Access Generate Insights on the COMPANY Reinvention Console.', cta: 'Open Console', color: '#EEAD92', bg: 'rgba(238,173,146,0.06)', border: 'rgba(238,173,146,0.15)' },
            ].map(({ icon: Icon, title, desc, cta, color, bg, border }) => (
              <a key={title} href="#" className="flex flex-col items-center text-center p-10 rounded-3xl group transition-all duration-300"
                style={{ background: bg, border: `1px solid ${border}` }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = color; (e.currentTarget as HTMLElement).style.boxShadow = `0 0 40px -8px ${color}40`; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = border; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}>
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-200" style={{ background: `${color}15` }}>
                  <Icon style={{ width: 28, height: 28, color }} />
                </div>
                <h3 className="text-[#1A0541] mb-2" style={{ fontFamily: "'proxima-nova','Nunito Sans',sans-serif", fontWeight: 700, fontSize: '1.1rem' }}>{title}</h3>
                <p className="text-[#1A0541]/70 text-sm mb-6 leading-relaxed">{desc}</p>
                <span className="text-sm font-semibold flex items-center gap-2" style={{ color }}>{cta} <ExternalLink className="w-4 h-4" /></span>
              </a>
            ))}
          </div>
        </section>

        {/* ── 08. Outcomes ─────────────────────────────────────── */}
        <section id="outcomes" className="max-w-7xl mx-auto px-6 py-24 relative scroll-mt-20">
          <Orb className="w-[500px] h-[500px] bg-emerald-600 right-0 top-0" />
          <SectionHeading number="08 / Conclusion" numeral="08" title="Outcomes & Reflections"
            subtitle="Generate Insight shipped to pilot users in Q1 2026 — tracked across consultant activation, task time, and perceived trust in AI-generated content." />
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <StatCard value="-52%" label="Reduction in Insight-Gathering Time" gradient="linear-gradient(135deg,rgba(161,0,255,0.12),rgba(150,31,252,0.08))" />
            <StatCard value="91%" label="Consultant Trust in AI Citations" gradient="linear-gradient(135deg,rgba(255,108,0,0.12),rgba(150,31,252,0.08))" />
            <StatCard value="4.7★" label="Pilot User Satisfaction Score" gradient="linear-gradient(135deg,rgba(238,173,146,0.12),rgba(255,108,0,0.08))" />
          </div>
          <div className="grid md:grid-cols-2 gap-10">
            <GlassCard>
              <h3 className="text-[#1A0541] mb-6" style={{ fontFamily: "'proxima-nova','Nunito Sans',sans-serif", fontWeight: 700, fontSize: '1.25rem' }}>Key Learnings</h3>
              <ul className="space-y-5">
                {[
                  { heading: 'Trust is earned per citation', body: "Users wouldn't act on AI insights without traceable sources. Inline [n] citations were the single highest-impact design decision." },
                  { heading: 'The action bar closes the loop', body: 'Adding "Create Presentation" and "View Sources" directly beneath each response reduced context-switching from 4.2 tool-switches to 0.8.' },
                ].map(({ heading, body }) => (
                  <li key={heading} className="flex gap-4">
                    <div className="w-1 self-stretch rounded-full bg-amber-500/40 shrink-0" />
                    <p className="text-[#1A0541]/70 text-sm leading-relaxed"><strong className="text-[#1A0541] font-semibold">{heading}: </strong>{body}</p>
                  </li>
                ))}
              </ul>
            </GlassCard>
            <GlassCard>
              <h3 className="text-[#1A0541] mb-6" style={{ fontFamily: "'proxima-nova','Nunito Sans',sans-serif", fontWeight: 700, fontSize: '1.25rem' }}>Next Steps</h3>
              <ul className="space-y-5">
                {['Expand the Prompt Library to support 50+ industry-specific starter templates.', 'Build a multi-document context window so consultants can query across uploaded reports simultaneously.'].map(item => (
                  <li key={item} className="flex gap-4">
                    <div className="w-1 self-stretch rounded-full bg-cyan-500/40 shrink-0" />
                    <p className="text-[#1A0541]/70 text-sm leading-relaxed">{item}</p>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </div>
        </section>

        {/* ── CTA Banner ───────────────────────────────────────── */}
        <section className="max-w-4xl mx-auto px-6 py-12 text-center relative">
          <Orb className="w-[600px] h-[300px] bg-amber-500 left-1/2 -translate-x-1/2 -top-10" />
          <div className="relative z-10 rounded-3xl px-10 py-16 border border-[#1A0541]/[0.07] overflow-hidden" style={{ background: 'rgba(255,255,255,0.6)', backdropFilter: 'blur(20px)' }}>
            <div className="absolute inset-0 opacity-30" style={{ background: 'radial-gradient(ellipse at 50% 0%,rgba(161,0,255,0.25) 0%,transparent 70%)' }} />
            <div className="relative z-10">
              <h2 className="mb-4 text-[#1A0541]" style={{ fontFamily: "'proxima-nova','Nunito Sans',sans-serif", fontWeight: 700, fontSize: 'clamp(1.75rem,4vw,2.75rem)' }}>
                Experience Generate Insight
              </h2>
              <p className="text-[#1A0541]/70 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
                Dive into the high-fidelity prototype or open the live COMPANY Reinvention Console to see the full Generate Insight experience.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a href="#prototype" className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm transition-all duration-200 hover:scale-105"
                  style={{ background: 'linear-gradient(135deg,#A100FF,#961FFC)', color: '#ffffff', boxShadow: '0 0 32px rgba(161,0,255,0.35)' }}>
                  <Play className="w-4 h-4 fill-current" /> View Prototype
                </a>
                <a href="#live-app" className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm border border-[#1A0541]/10 text-[#1A0541]/70 hover:text-[#1A0541] hover:border-[#1A0541]/20 transition-all duration-200"
                  style={{ background: 'rgba(255,255,255,0.6)' }}>
                  <ExternalLink className="w-4 h-4" /> Open Console
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

    </div>
  );
}
