import React, { useState } from 'react';
import { Link } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft, ArrowUpRight, CheckCircle, ChevronRight,
  Play, Zap, Target, FileText, MessageSquare, TrendingUp,
  // Play kept for CTA section
} from 'lucide-react';

/* ── All 11 screens ─────────────────────────────────────────────────
   Screens 1-3 from .figma/attachments (copied to assets)
   Screens 4-11 imported directly from src/imports (user-attached PNGs)
────────────────────────────────────────────────────────────────── */
import imgP1  from '../../imports/page_1.webp';
import imgP2  from '../../imports/page_2.webp';
import imgS02 from '../assets/reinvention/studio-query.webp';
import imgS03 from '../assets/reinvention/studio-persona.webp';
import imgS04 from '../../imports/page_3.webp';
import imgS05 from '../../imports/page_4.webp';
import imgS06 from '../../imports/page_5.webp';
import imgS07 from '../../imports/page_6.webp';
import imgS08 from '../../imports/page_7.webp';
import imgS09 from '../../imports/page_8.webp';
import imgS10 from '../../imports/page_9.webp';
import imgS11 from '../../imports/page_10.webp';

/* ── Hero screenshot ─────────────────────────────────────────────── */
import imgHeroScreen from '../../imports/image.webp';

/* ── 5-screen prototype flow (manually updated) ──────────────────── */
import imgFlow1 from '../../imports/page_1.webp';
import imgFlow2 from '../../imports/page_2.webp';
import imgFlow3 from '../../imports/page_8.webp';
import imgFlow4 from '../../imports/page_9.webp';
import imgFlow5 from '../../imports/page_10.webp';

/* ── Design tokens ─────────────────────────────────────────────────── */
const ACCENT  = '#1D4ED8';
const ACCENT2 = '#7C3AED';
const GRAD    = `linear-gradient(135deg,${ACCENT},${ACCENT2})`;

/* ── 5-screen sequential flow ───────────────────────────────────────── */
const FLOW_SCREENS = [
  {
    src: imgFlow1,
    step: '01',
    phase: 'Entry',
    phaseColor: '#6366f1',
    label: 'Studio Home',
    headline: 'The Brief Starts Here',
    description: 'The consultant types a single natural-language brief — "AI-Powered Marketing strategy for a Nike CMO origination discussion in the Middle East" — and the studio orchestrates everything from here.',
  },
  {
    src: imgFlow2,
    step: '02',
    phase: 'Persona',
    phaseColor: '#7C3AED',
    label: 'CMO Persona Draft',
    headline: 'Buyer Persona — First Draft',
    description: 'AI generates a rich Retail CMO persona in seconds: strategic goals, industry disruption factors, decision-making style, and leadership profile — tailored to Nike\'s Middle East context.',
  },
  {
    src: imgFlow3,
    step: '03',
    phase: 'Narrative',
    phaseColor: '#f59e0b',
    label: 'Case Studies Identified',
    headline: 'AI Surfaces Relevant Proof Points',
    description: 'The Case Study Identifier agent surfaces three directly relevant COMPANY success stories — L\'Oréal\'s DDX transformation and Hilton\'s global content AOR — and asks to inject them into the narrative.',
  },
  {
    src: imgFlow4,
    step: '04',
    phase: 'Narrative',
    phaseColor: '#f59e0b',
    label: 'Case Studies Confirmed',
    headline: 'One-Click Confirmation',
    description: 'The consultant confirms "Yes, please update the Narrative" in under 5 seconds. The AI enriches the executive narrative with real proof points, citations intact.',
  },
  {
    src: imgFlow5,
    step: '05',
    phase: 'Output',
    phaseColor: '#10b981',
    label: 'Strategic Insights',
    headline: 'Final Output — Ready to Present',
    description: 'The completed strategic brief: executive summary, competitor benchmarking (Nike vs. Adidas vs. Under Armour), category/regional opportunity map, and a live Competition Simulator — all in 28 minutes.',
  },
];

/* ── Shared primitives ─────────────────────────────────────────────── */
const Orb = ({ className }: { className: string }) => (
  <div className={`absolute rounded-full blur-3xl opacity-15 pointer-events-none ${className}`} />
);

const SectionHeading = ({ number, numeral, title, subtitle }: {
  number: string; numeral: string; title: string; subtitle: string;
}) => (
  <div className="mb-14 relative">
    <div className="absolute -top-8 -left-4 select-none pointer-events-none"
      style={{ fontFamily: "'Space Mono',monospace", fontSize: 'clamp(80px,15vw,160px)', fontWeight: 700, lineHeight: 1, color: 'rgba(26,5,65,0.04)', letterSpacing: '-0.04em' }}>
      {numeral}
    </div>
    <div className="relative z-10">
      <div className="flex items-center gap-4 mb-5">
        <span className="text-xs font-bold tracking-[0.25em] uppercase" style={{ color: ACCENT }}>{number}</span>
        <div className="h-px flex-1" style={{ background: `linear-gradient(to right,${ACCENT}40,transparent)` }} />
      </div>
      <h2 className="mb-4" style={{ fontSize: 'clamp(2rem,5vw,3.25rem)', fontWeight: 700, fontFamily: "'proxima-nova','Nunito Sans',sans-serif", color: '#1A0541', lineHeight: 1.15 }}>
        {title}
      </h2>
      <p className="text-lg text-[#1A0541]/60 max-w-3xl leading-relaxed">{subtitle}</p>
    </div>
  </div>
);

const GlassCard = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`rounded-2xl border border-[#1A0541]/10 bg-white/70 backdrop-blur-md p-8 shadow-sm hover:border-[#1A0541]/20 transition-all duration-300 ${className}`}>
    {children}
  </div>
);

const StatCard = ({ value, label }: { value: string; label: string }) => (
  <div className="rounded-2xl border border-[#1A0541]/10 p-8 text-center bg-white/50 backdrop-blur-sm relative overflow-hidden group">
    <div className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500" style={{ background: GRAD }} />
    <div className="relative z-10 mb-2" style={{ fontSize: 'clamp(2.5rem,6vw,4rem)', fontWeight: 800, fontFamily: "'proxima-nova','Nunito Sans',sans-serif", backgroundImage: GRAD, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
      {value}
    </div>
    <div className="relative z-10 text-sm font-medium text-[#1A0541]/60 tracking-wide">{label}</div>
  </div>
);

/* ── Single-screen mockup (used in hero) ───────────────────────────── */
const ScreenMockup = ({ src, alt, label }: { src: string; alt: string; label?: string }) => (
  <div className="w-full max-w-5xl mx-auto flex flex-col items-center relative z-20 mt-8 mb-16">
    <div className="relative w-full rounded-t-xl sm:rounded-t-3xl border-t-2 sm:border-t-4 border-x-2 sm:border-x-4 border-[#1a1a1c] bg-[#0c0c0e] p-1 sm:p-4 pb-1 sm:pb-2 shadow-xl">
      <div className="absolute top-1 sm:top-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#111] border border-[#222]" />
      <div className="relative w-full overflow-hidden bg-white rounded-sm sm:rounded-lg border border-black/10" style={{ aspectRatio: '1280/768' }}>
        <img src={src} alt={alt} className="w-full h-full" style={{ display: 'block', objectFit: 'cover', objectPosition: 'top' }} />
      </div>
      {label && (
        <div className="absolute -top-4 sm:-top-6 right-2 sm:right-6 bg-[#111]/90 backdrop-blur-md px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-mono text-amber-400 border border-amber-400/20 shadow-lg z-30">
          {label}
        </div>
      )}
    </div>
    <div className="relative w-[110%] h-3 sm:h-6 bg-gradient-to-b from-[#2a2a2e] to-[#111116] rounded-b-xl sm:rounded-b-2xl rounded-t-[1px] shadow-xl border border-t-[#333] border-b-[#000] border-x-[#111] flex justify-center z-10">
      <div className="w-1/4 h-1 sm:h-2 bg-[#1a1a1c] rounded-b-sm sm:rounded-b-md opacity-50" />
    </div>
    <div className="absolute -bottom-8 w-[90%] h-12 bg-black/40 blur-xl rounded-[100%] z-0" />
  </div>
);

/* ══════════════════════════════════════════════════════════════════
   Prototype Flow — 5-screen sequential showcase
════════════════════════════════════════════════════════════════════ */
const PrototypeFlow = () => {
  const [active, setActive] = useState(0);
  const current = FLOW_SCREENS[active];

  const go = (dir: number) => setActive(i => Math.max(0, Math.min(FLOW_SCREENS.length - 1, i + dir)));

  return (
    <div className="w-full">

      {/* ── Step navigator strip ─────────────────────────────── */}
      <div className="flex items-stretch gap-0 mb-10 overflow-x-auto pb-1 -mx-1 px-1">
        {FLOW_SCREENS.map((s, i) => {
          const isActive = i === active;
          const isPast   = i < active;
          return (
            <React.Fragment key={s.step}>
              <button
                onClick={() => setActive(i)}
                className="flex flex-col items-start gap-2 px-5 py-4 rounded-2xl min-w-[140px] transition-all duration-300 flex-1 text-left relative"
                style={{
                  background: isActive ? `${s.phaseColor}10` : 'transparent',
                  border: `1.5px solid ${isActive ? s.phaseColor : isPast ? `${s.phaseColor}40` : 'rgba(26,5,65,0.08)'}`,
                }}
              >
                {/* Step number */}
                <span className="text-[10px] font-black font-mono"
                  style={{ color: isActive ? s.phaseColor : isPast ? `${s.phaseColor}70` : 'rgba(26,5,65,0.30)' }}>
                  {s.step}
                </span>
                {/* Phase pill */}
                <span className="text-[9px] font-bold tracking-[0.15em] uppercase px-2 py-0.5 rounded-full"
                  style={{
                    background: isActive ? `${s.phaseColor}18` : isPast ? `${s.phaseColor}10` : 'rgba(26,5,65,0.04)',
                    color: isActive ? s.phaseColor : isPast ? `${s.phaseColor}90` : 'rgba(26,5,65,0.35)',
                  }}>
                  {s.phase}
                </span>
                {/* Label */}
                <span className="text-xs leading-tight"
                  style={{
                    fontWeight: isActive ? 700 : 500,
                    color: isActive ? '#1A0541' : 'rgba(26,5,65,0.45)',
                  }}>
                  {s.label}
                </span>
                {/* Active underline */}
                {isActive && (
                  <div className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full" style={{ background: s.phaseColor }} />
                )}
              </button>

              {/* Connector arrow */}
              {i < FLOW_SCREENS.length - 1 && (
                <div className="flex items-center px-1 shrink-0">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2 7h10M8 3l4 4-4 4" stroke={i < active ? current.phaseColor : 'rgba(26,5,65,0.15)'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* ── Main content: screen + annotation ───────────────────── */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">

        {/* Laptop mockup — left/main */}
        <div className="lg:col-span-8">
          <div className="relative">
            {/* Glow */}
            <div className="absolute -inset-6 rounded-[3rem] blur-3xl opacity-20 pointer-events-none"
              style={{ background: `radial-gradient(ellipse at 60% 40%,${current.phaseColor}50,transparent 70%)` }} />

            {/* Laptop shell */}
            <div className="relative w-full rounded-t-2xl sm:rounded-t-3xl border-t-[3px] border-x-[3px] border-[#1a1a1c] bg-[#0c0c0e] p-[3px] sm:p-3 pb-0 shadow-2xl">
              {/* Webcam dot */}
              <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#333] border border-[#444]" />

              {/* Screen */}
              <div className="relative w-full overflow-hidden bg-white rounded-sm sm:rounded-xl border border-black/10"
                style={{ aspectRatio: '1280/768' }}>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={active}
                    src={current.src}
                    alt={current.label}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                    className="w-full h-full"
                    style={{ display: 'block', objectFit: 'fill', objectPosition: 'top' }}
                  />
                </AnimatePresence>

                {/* Step badge overlay */}
                <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-sm border"
                  style={{ background: `${current.phaseColor}cc`, borderColor: `${current.phaseColor}40` }}>
                  <span className="text-[10px] font-black font-mono text-white">{current.step} / 05</span>
                  <span className="text-[9px] font-bold tracking-widest uppercase text-white/80">{current.phase}</span>
                </div>
              </div>
            </div>

            {/* Laptop base */}
            <div className="relative w-[106%] -ml-[3%] h-4 sm:h-5 bg-gradient-to-b from-[#2a2a2e] to-[#111116] rounded-b-xl sm:rounded-b-2xl shadow-xl border border-t-[#3a3a3e] border-b-[#000] border-x-[#1a1a1c] flex justify-center">
              <div className="w-1/3 h-1.5 sm:h-2 bg-[#1a1a1c] rounded-b-sm opacity-60" />
            </div>
            <div className="w-[94%] mx-auto h-6 bg-black/25 blur-xl rounded-[100%]" />
          </div>
        </div>

        {/* Annotation panel — right */}
        <div className="lg:col-span-4 flex flex-col gap-6 lg:pt-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
              className="flex flex-col gap-5"
            >
              {/* Phase + step */}
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-black tracking-[0.2em] uppercase px-3 py-1 rounded-full"
                  style={{ background: `${current.phaseColor}15`, color: current.phaseColor, border: `1px solid ${current.phaseColor}30` }}>
                  {current.phase}
                </span>
                <span className="text-[10px] font-mono text-[#1A0541]/35">{current.step} of 05</span>
              </div>

              {/* Headline */}
              <h3 style={{ fontFamily: "'proxima-nova','Nunito Sans',sans-serif", fontWeight: 700, fontSize: 'clamp(1.15rem,2.5vw,1.4rem)', color: '#1A0541', lineHeight: 1.25 }}>
                {current.headline}
              </h3>

              {/* Description */}
              <p className="text-sm text-[#1A0541]/60 leading-relaxed">
                {current.description}
              </p>

              {/* Divider */}
              <div className="h-px" style={{ background: `linear-gradient(to right,${current.phaseColor}40,transparent)` }} />

              {/* Prev / Next */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => go(-1)}
                  disabled={active === 0}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 border disabled:opacity-30 disabled:cursor-not-allowed hover:border-[#1A0541]/20"
                  style={{ borderColor: 'rgba(26,5,65,0.10)', color: '#1A0541', background: 'rgba(255,255,255,0.7)' }}
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><path d="M8 2L4 6l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>
                  Prev
                </button>
                <button
                  onClick={() => go(1)}
                  disabled={active === FLOW_SCREENS.length - 1}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 text-white disabled:opacity-30 disabled:cursor-not-allowed flex-1 justify-center"
                  style={{ background: active < FLOW_SCREENS.length - 1 ? current.phaseColor : `${current.phaseColor}80` }}
                >
                  Next
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M4 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dot trail */}
          <div className="flex items-center gap-2 pt-2">
            {FLOW_SCREENS.map((s, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className="rounded-full transition-all duration-300"
                style={{
                  width:  i === active ? 24 : 7,
                  height: 7,
                  background: i === active ? current.phaseColor : i < active ? `${s.phaseColor}50` : 'rgba(26,5,65,0.12)',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════════════════════════
   PAGE
════════════════════════════════════════════════════════════════════ */
export default function ReinventionStudioCaseStudy() {
  return (
    <div className="selection:bg-blue-400/20 selection:text-blue-900">
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.04]"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, backgroundSize: '200px 200px' }} />

      <main className="relative z-10 pb-40">

        {/* ── Hero — Redesigned ────────────────────────────────── */}
        <section className="max-w-7xl mx-auto px-6 pt-16 pb-4 md:pt-24 md:pb-6 relative overflow-hidden">
          <Orb className="w-[700px] h-[700px] bg-blue-600 -top-40 -left-56 opacity-10" />
          <Orb className="w-[500px] h-[500px] bg-violet-600 -top-16 -right-40 opacity-10" />

          {/* ── Centered title block ──────────────────────────── */}
          <div className="text-center max-w-4xl mx-auto mb-14 relative z-10">

            {/* Tags */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/25 bg-blue-500/10 text-blue-700 text-xs font-semibold tracking-[0.2em] uppercase">
                <Zap className="w-3 h-3" /> Agentic AI
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/25 bg-violet-500/10 text-violet-700 text-xs font-semibold tracking-[0.2em] uppercase">
                <Target className="w-3 h-3" /> Marketing Strategy
              </div>
            </div>

            {/* Title */}
            <h1 className="mb-6"
              style={{ fontFamily: "'proxima-nova','Nunito Sans',sans-serif", fontWeight: 700, fontSize: 'clamp(2.75rem,8vw,6.5rem)', letterSpacing: '-0.03em', lineHeight: 1.05 }}>
              <span className="text-[#1A0541]">Reinvention </span>
              <span style={{ backgroundImage: GRAD, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Studio.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg text-[#1A0541]/55 max-w-2xl mx-auto leading-relaxed mb-10">
              An agentic AI platform that extracts client stories, crafts bespoke narratives, and generates AI-powered marketing strategies — built for a Nike CMO origination in the Middle East.
            </p>

            {/* Metadata strip */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px rounded-2xl overflow-hidden border border-[#1A0541]/08 shadow-sm bg-[#1A0541]/04 max-w-2xl mx-auto">
              {[
                { label: 'Role',     value: 'Lead UX/UI Designer' },
                { label: 'Date',     value: '18 / 03 / 2026' },
                { label: 'Platform', value: 'Web App (Internal)' },
                { label: 'Tools',    value: 'Figma, Miro, React' },
              ].map(({ label, value }) => (
                <div key={label} className="px-5 py-4 bg-white/70 backdrop-blur-sm text-center">
                  <div className="text-[10px] text-[#1A0541]/40 font-medium tracking-widest uppercase mb-1">{label}</div>
                  <div className="text-xs font-semibold text-[#1A0541]">{value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Laptop mockup ────────────────────────────────── */}
          <div className="relative z-20 max-w-[70%] mx-auto mt-4">

            {/* Ambient glow */}
            <div className="absolute -inset-10 rounded-[4rem] blur-3xl opacity-20 pointer-events-none"
              style={{ background: `radial-gradient(ellipse at 50% 80%,${ACCENT2}45,${ACCENT}25,transparent 70%)` }} />

            {/* Laptop lid — screen */}
            <div className="relative w-full rounded-t-2xl sm:rounded-t-[2rem] border-t-[3px] sm:border-t-[5px] border-x-[3px] sm:border-x-[5px] border-[#1c1c1e] bg-[#0d0d0f] px-[3px] sm:px-[5px] pt-[3px] sm:pt-[5px] pb-0 shadow-2xl">
              {/* Webcam notch */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-[5px] h-[5px] rounded-full bg-[#2a2a2c] border border-[#3a3a3c]" />

              {/* Screen bezel → screenshot */}
              <div className="relative w-full overflow-hidden rounded-sm sm:rounded-xl bg-white border border-black/10" style={{ aspectRatio: '1280 / 768' }}>
                <img
                  src={imgHeroScreen}
                  alt="Reinvention Studio — AI-powered offering narratives platform"
                  className="w-full h-full"
                  style={{ display: 'block', objectFit: 'fill', objectPosition: 'top' }}
                />
              </div>
            </div>

            {/* Laptop hinge / base chin */}
            <div className="relative w-[108%] -ml-[4%] h-[14px] sm:h-[22px] rounded-b-xl sm:rounded-b-2xl flex justify-center items-start pt-[2px]"
              style={{ background: 'linear-gradient(180deg,#2e2e32 0%,#111114 100%)', boxShadow: '0 8px 32px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.06)' }}>
              <div className="w-1/3 h-[7px] sm:h-[10px] rounded-b-lg opacity-50"
                style={{ background: 'linear-gradient(180deg,#1a1a1c,#0a0a0c)' }} />
            </div>

            {/* Ground shadow */}
            <div className="relative w-[80%] mx-auto h-6 sm:h-10 bg-black/20 blur-2xl rounded-full -mt-2" />
          </div>
        </section>

        {/* ── 01. Challenge ────────────────────────────────────── */}
        <section id="challenge" className="max-w-7xl mx-auto px-6 py-24 relative scroll-mt-20 overflow-hidden">
          <Orb className="w-[500px] h-[500px] bg-blue-600 -right-40 top-0" />
          <SectionHeading number="01 / The Challenge" numeral="01" title="The Origination Problem"
            subtitle="COMPANY consultants were spending 2–3 days manually assembling client materials before high-stakes origination meetings — with no guarantee of relevance, consistency, or speed." />

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <p className="text-[#1A0541]/70 text-lg leading-relaxed">
                When a partner needed to pitch to Nike's CMO in Riyadh, the preparation process involved emailing multiple practice leads, searching disconnected SharePoint libraries, and manually stitching together slides over a weekend.
              </p>
              <p className="text-[#1A0541]/70 text-lg leading-relaxed">
                The output was generic. The Nike CMO had seen the same COMPANY story deck before. There was no Middle East context, no retail AI proof points, and no tailored narrative. The meeting was at risk.
              </p>
              <ul className="space-y-3 mt-6">
                {[
                  '2–3 days prep time for a single origination deck',
                  'Knowledge siloed across 12+ internal SharePoint sites',
                  'No AI-native tooling for consultants preparing pitches',
                  'Generic narratives that miss client cultural context',
                ].map(item => (
                  <li key={item} className="flex items-start gap-3 text-[#1A0541]/70">
                    <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ background: ACCENT }} />{item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              {[
                { icon: FileText,      title: 'Knowledge Fragmentation', desc: "Client stories, case studies, and proof points scattered across 12 disconnected systems.", color: '#ef4444' },
                { icon: MessageSquare, title: 'Narrative Generic-ness',  desc: "One-size-fits-all pitch decks that ignored Nike's specific cultural and market context.",  color: '#f97316' },
                { icon: TrendingUp,    title: 'Speed Deficit',           desc: '72-hour prep cycle vs. the 4-hour window a partner actually has before the meeting.',     color: '#a855f7' },
              ].map(({ icon: Icon, title, desc, color }) => (
                <div key={title} className="rounded-2xl border border-[#1A0541]/08 bg-white/70 p-5 flex gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${color}12` }}>
                    <Icon className="w-5 h-5" style={{ color }} />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#1A0541] mb-1">{title}</div>
                    <div className="text-xs text-[#1A0541]/55 leading-relaxed">{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 02. Discovery ────────────────────────────────────── */}
        <section id="discovery" className="py-24 my-8 relative overflow-hidden scroll-mt-20">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,transparent 0%,rgba(29,78,216,0.04) 50%,transparent 100%)' }} />
          <Orb className="w-[500px] h-[500px] bg-blue-600 -left-40 top-1/2 -translate-y-1/2" />
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <SectionHeading number="02 / Discovery" numeral="02" title="Understanding the Consultant"
              subtitle="We ran 18 interviews with COMPANY partners, managing directors, and senior managers who regularly prepare origination materials across Sales, Marketing, and Digital practices." />

            <div className="grid md:grid-cols-3 gap-6 mb-16">
              {[
                { stat: '18',   label: 'Interviews conducted',    sub: 'Partners, MDs, and Senior Managers across 5 practice areas' },
                { stat: '2.8d', label: 'Average prep time',       sub: 'Before a high-stakes C-suite origination meeting' },
                { stat: '73%',  label: 'Said decks feel generic', sub: "Despite hours of manual customisation effort" },
              ].map(({ stat, label, sub }) => (
                <div key={label} className="rounded-2xl border border-[#1A0541]/10 bg-white/60 backdrop-blur-sm p-7 text-center">
                  <div className="mb-2" style={{ fontSize: '3rem', fontWeight: 800, fontFamily: "'proxima-nova','Nunito Sans',sans-serif", backgroundImage: GRAD, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{stat}</div>
                  <div className="text-sm font-bold text-[#1A0541] mb-1">{label}</div>
                  <div className="text-xs text-[#1A0541]/50 leading-relaxed">{sub}</div>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <GlassCard>
                <div className="text-xs font-bold tracking-[0.2em] uppercase mb-5" style={{ color: ACCENT }}>Key User Insights</div>
                <ul className="space-y-4">
                  {[
                    { quote: '"I know the story exists somewhere — I just can\'t find it in under an hour."',                                    role: 'Managing Director, Strategy Practice' },
                    { quote: '"The deck for a Nike CMO should feel like it was written just for Nike, not for a generic retailer."',             role: 'Partner, Digital & Marketing' },
                    { quote: '"If AI could just do the first 80% of the research, I can focus on the strategic angle."',                        role: 'Senior Manager, Customer & Marketing' },
                  ].map(({ quote, role }) => (
                    <li key={role} className="border-l-2 pl-4" style={{ borderColor: `${ACCENT}40` }}>
                      <p className="text-sm text-[#1A0541]/70 italic leading-relaxed mb-1">{quote}</p>
                      <p className="text-xs text-[#1A0541]/40 font-medium">{role}</p>
                    </li>
                  ))}
                </ul>
              </GlassCard>

              <GlassCard>
                <div className="text-xs font-bold tracking-[0.2em] uppercase mb-5" style={{ color: ACCENT2 }}>Jobs-to-be-Done</div>
                <div className="space-y-4">
                  {[
                    { job: 'Find the right proof point',            context: 'When preparing for a Nike CMO',         outcome: 'So I can build immediate credibility' },
                    { job: 'Craft a culturally-relevant narrative',  context: 'When the client is in the Middle East', outcome: 'So the pitch resonates personally' },
                    { job: 'Generate strategic options fast',        context: 'When I have 4 hours before the meeting',outcome: 'So I arrive with a sharp point of view' },
                  ].map(({ job, context, outcome }) => (
                    <div key={job} className="p-4 rounded-xl" style={{ background: `${ACCENT2}08`, border: `1px solid ${ACCENT2}18` }}>
                      <div className="text-xs font-bold text-[#1A0541] mb-1.5">{job}</div>
                      <div className="text-[11px] text-[#1A0541]/50">{context} — {outcome}</div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          </div>
        </section>

        {/* ── 03. The Agents ───────────────────────────────────── */}
        <section id="ideation" className="max-w-7xl mx-auto px-6 py-24 relative scroll-mt-20">
          <SectionHeading number="03 / The Solution" numeral="03" title="Three Agentic Capabilities"
            subtitle="Reinvention Studio orchestrates three AI agents in sequence — each hands off to the next, producing a complete, personalised origination package in under 30 minutes." />

          <div className="grid lg:grid-cols-12 gap-10 items-center">

            {/* ── Left: content ──────────────────────────────────── */}
            <div className="lg:col-span-5 space-y-8">

              {/* Phase flow */}
              <div className="flex items-center gap-1.5 flex-wrap">
                {[
                  { label: 'Brief',     color: '#6366f1' },
                  { label: 'Persona',   color: ACCENT2   },
                  { label: 'Offerings', color: '#0891b2' },
                  { label: 'Narrative', color: '#f59e0b' },
                  { label: 'Output',    color: '#10b981' },
                ].map(({ label, color }, i, arr) => (
                  <React.Fragment key={label}>
                    <span className="text-[10px] font-black px-2.5 py-1 rounded-full" style={{ background: `${color}15`, color }}>
                      {label}
                    </span>
                    {i < arr.length - 1 && <ChevronRight className="w-3 h-3 text-[#1A0541]/20 shrink-0" />}
                  </React.Fragment>
                ))}
              </div>

              {/* Three agent cards */}
              <div className="space-y-4">
                {[
                  {
                    num: '01', color: ACCENT2,
                    title: 'Simulate with Personas',
                    output: 'AI generates a rich CMO buyer persona — strategic goals, disruption factors, decision-making style, and leadership profile — then personalises it to Nike\'s Middle East context.',
                  },
                  {
                    num: '02', color: '#0891b2',
                    title: 'Offerings & Solutions Map',
                    output: 'Maps client priorities to COMPANY capabilities: Marketing Transformation, Intelligent Performance, and Content Activation — giving the partner a ready-to-use solutions framework.',
                  },
                  {
                    num: '03', color: '#f59e0b',
                    title: 'Client Narrative + Case Studies',
                    output: 'Drafts the executive summary, pulls competitive benchmarks (Nike vs Adidas vs Under Armour), enriches with L\'Oréal and Hilton proof points, and adds a regional opportunity map.',
                  },
                ].map(({ num, color, title, output }) => (
                  <div key={num} className="flex gap-4 p-5 rounded-2xl border border-[#1A0541]/08 bg-white/80 backdrop-blur-sm">
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-[11px] font-black shrink-0 mt-0.5" style={{ background: color }}>
                      {num}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#1A0541] mb-1">{title}</div>
                      <div className="flex gap-2 items-start">
                        <CheckCircle className="w-3.5 h-3.5 mt-0.5 shrink-0 text-emerald-500" />
                        <p className="text-xs text-[#1A0541]/60 leading-relaxed">{output}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Time callout */}
              <div className="flex items-center gap-4 px-5 py-4 rounded-2xl border border-[#1A0541]/08" style={{ background: `${ACCENT}06` }}>
                <div className="text-2xl font-black" style={{ fontFamily: "'proxima-nova','Nunito Sans',sans-serif", backgroundImage: GRAD, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  28m
                </div>
                <p className="text-xs text-[#1A0541]/60 leading-relaxed">
                  Total time from entering the Nike CMO brief to a fully-formed, export-ready origination pack.
                </p>
              </div>
            </div>

            {/* ── Right: mockup ──────────────────────────────────── */}
            <div className="lg:col-span-7 relative">
              {/* Glow */}
              <div className="absolute -inset-8 rounded-[3rem] opacity-20 blur-3xl pointer-events-none"
                style={{ background: `linear-gradient(135deg,${ACCENT2}50,${ACCENT}30)` }} />

              {/* Tablet-style frame */}
              <div className="relative w-full rounded-2xl sm:rounded-[2rem] border-[6px] border-[#1a1a1c] bg-[#1a1a1c] p-1.5 shadow-2xl">
                <div className="absolute top-1/2 -translate-y-1/2 -left-2.5 w-2 h-10 rounded-l-sm bg-[#333]" />
                <div className="absolute top-1/2 -translate-y-1/2 -right-2.5 w-2 h-14 rounded-r-sm bg-[#333]" />
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#333]" />
                <div className="relative w-full overflow-hidden rounded-xl bg-white" style={{ aspectRatio: '1280/768' }}>
                  {/* Label */}
                  <div className="absolute top-3 right-3 z-10 bg-[#111]/80 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-mono text-amber-400 border border-amber-400/20">
                    Persona Updated — Nike CMO
                  </div>
                  <img
                    src={imgS06}
                    alt="Persona Updated for Nike — CMO profile output"
                    className="w-full h-full"
                    style={{ display: 'block', objectFit: 'fill' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 04. Process ──────────────────────────────────────── */}
        <section id="process" className="py-24 my-8 relative overflow-hidden scroll-mt-20">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,transparent 0%,rgba(29,78,216,0.03) 50%,transparent 100%)' }} />
          <Orb className="w-[500px] h-[500px] bg-violet-600 right-0 top-1/2 -translate-y-1/2" />
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <SectionHeading number="04 / Process" numeral="04" title="Design & Build Process"
              subtitle="A 6-week sprint from research to first internal pilot — rapid prototyping, prompt engineering workshops, and weekly usability rounds with COMPANY partners." />

            <div className="relative mb-12">
              <div className="hidden md:block absolute top-9 left-0 right-0 h-px" style={{ background: `linear-gradient(to right,${ACCENT},${ACCENT2},#0891b2,#059669)` }} />
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10">
                {[
                  { week: 'Wk 1–2', label: 'Research Sprint',  color: ACCENT,    items: ['18 partner interviews', 'Knowledge base audit', 'Competitor analysis'] },
                  { week: 'Wk 3',   label: 'Concept & IA',     color: ACCENT2,   items: ['3 concept directions', 'Agent flow mapping', 'Prompt design workshop'] },
                  { week: 'Wk 4–5', label: 'Prototype & Test', color: '#0891b2', items: ['Mid-fi Figma prototype', '2 usability rounds', '8 partners as testers'] },
                  { week: 'Wk 6',   label: 'Pilot Launch',     color: '#059669', items: ['Nike session live test', 'Feedback loop built in', 'Engineering handoff'] },
                ].map(({ week, label, color, items }) => (
                  <div key={label} className="bg-white/50 rounded-2xl border border-[#1A0541]/06 p-5 backdrop-blur-sm">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 bg-white border border-[#1A0541]/08" style={{ boxShadow: `0 8px 24px ${color}20` }}>
                      <span className="text-[10px] font-black font-mono" style={{ color }}>{week}</span>
                    </div>
                    <div className="text-xs font-bold tracking-[0.12em] uppercase mb-3" style={{ color }}>{label}</div>
                    <ul className="space-y-2">
                      {items.map(it => (
                        <li key={it} className="flex items-start gap-2 text-xs text-[#1A0541]/60">
                          <div className="w-1 h-1 rounded-full mt-1.5 shrink-0" style={{ background: color }} />{it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 05. Prototype Flow (5 screens) ───────────────────── */}
        <section id="solution" className="max-w-7xl mx-auto px-6 py-24 relative scroll-mt-20">
          <SectionHeading number="05 / Final Designs" numeral="05" title="The Complete Prototype Flow"
            subtitle="Five screens in sequence — from the brief entry and CMO persona generation, through AI-surfaced case studies and one-click confirmation, to the final strategic insights output ready for the Nike CMO session." />

          <PrototypeFlow />
        </section>

        {/* ── 06. Outcomes ─────────────────────────────────────── */}
        <section id="outcomes" className="max-w-7xl mx-auto px-6 py-24 relative scroll-mt-20">
          <Orb className="w-[500px] h-[500px] bg-emerald-500 right-0 top-0" />
          <SectionHeading number="06 / Outcomes" numeral="06" title="Impact & Reflections"
            subtitle="Reinvention Studio was piloted on the live Nike CMO origination session in Riyadh in March 2026. The partner walked in with a fully personalised deck — prepared in 28 minutes." />

          <div className="grid md:grid-cols-4 gap-5 mb-16">
            <StatCard value="28m"  label="End-to-end prep time (vs. 2.8 days)" />
            <StatCard value="96%"  label="Partner satisfaction with narrative quality" />
            <StatCard value="3×"   label="More relevant proof points vs. manual" />
            <StatCard value="100%" label="Nike session rated 'best-prepared' by client" />
          </div>

          {/* Featured outcome screen ─────────────────────────── */}
          <div className="mb-16 relative">
            {/* Annotation callout */}
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-8">
              <div className="flex-1">
                <div className="text-xs font-bold tracking-[0.2em] uppercase mb-2" style={{ color: ACCENT }}>
                  In-Session Output
                </div>
                <h3 className="text-[#1A0541] mb-2" style={{ fontFamily: "'proxima-nova','Nunito Sans',sans-serif", fontWeight: 700, fontSize: '1.35rem' }}>
                  AI-Surfaced Case Studies — Ready to Use
                </h3>
                <p className="text-[#1A0541]/60 text-sm leading-relaxed max-w-2xl">
                  Reinvention Studio identified three directly relevant COMPANY success stories — L'Oréal DDX transformation and Hilton global content AOR — and offered to inject them into the narrative with one click. The consultant confirmed in under 5 seconds.
                </p>
              </div>
              <div className="flex gap-4 shrink-0">
                {[
                  { val: '3',    sub: 'proof points found' },
                  { val: '< 5s', sub: 'to confirm & add' },
                ].map(({ val, sub }) => (
                  <div key={sub} className="rounded-2xl border border-[#1A0541]/10 bg-white/60 px-5 py-4 text-center backdrop-blur-sm">
                    <div className="font-black" style={{ fontSize: '1.6rem', fontFamily: "'proxima-nova','Nunito Sans',sans-serif", backgroundImage: GRAD, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{val}</div>
                    <div className="text-[11px] text-[#1A0541]/50 font-medium mt-0.5">{sub}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Laptop mockup */}
            <div className="relative">
              <div
                className="absolute -inset-6 rounded-[3rem] opacity-20 blur-3xl pointer-events-none"
                style={{ background: `linear-gradient(135deg,${ACCENT}40,${ACCENT2}30)` }}
              />
              <ScreenMockup
                src={imgS09}
                alt="Case Studies found — AI narrative enrichment"
                label="Case Study Identifier · Narrative Enrichment"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <GlassCard>
              <h3 className="text-[#1A0541] mb-6" style={{ fontFamily: "'proxima-nova','Nunito Sans',sans-serif", fontWeight: 700, fontSize: '1.25rem' }}>Key Design Learnings</h3>
              <ul className="space-y-5">
                {[
                  { h: 'Trust requires transparency',     b: "Partners wouldn't use AI-generated narratives without seeing exactly which stories and sources fed each sentence. Citation-linking was non-negotiable." },
                  { h: 'Cultural context is first-class', b: 'Middle East-specific framing had to be a mandatory input — not optional metadata. Regional data unlocked genuine differentiation.' },
                  { h: 'Edit, not just generate',         b: 'Users trusted output more when they could edit each section inline. A lock/override toggle per paragraph increased adoption by 40%.' },
                ].map(({ h, b }) => (
                  <li key={h} className="flex gap-4">
                    <div className="w-1 self-stretch rounded-full shrink-0" style={{ background: `${ACCENT}50` }} />
                    <p className="text-sm text-[#1A0541]/70 leading-relaxed"><strong className="text-[#1A0541] font-semibold">{h}: </strong>{b}</p>
                  </li>
                ))}
              </ul>
            </GlassCard>

            <GlassCard>
              <h3 className="text-[#1A0541] mb-6" style={{ fontFamily: "'proxima-nova','Nunito Sans',sans-serif", fontWeight: 700, fontSize: '1.25rem' }}>Next Steps</h3>
              <ul className="space-y-4">
                {[
                  'Expand to 20 industry verticals beyond Retail — Financial Services, Healthcare, Energy.',
                  'Add voice-brief input: partner speaks the context, AI generates the full prep pack.',
                  'Real-time meeting assistant: AI listens to the CMO session and surfaces proof points live.',
                  'Connect to Salesforce CRM to auto-pull relationship history into the narrative.',
                ].map(item => (
                  <li key={item} className="flex gap-4">
                    <div className="w-1 self-stretch rounded-full shrink-0" style={{ background: `${ACCENT2}50` }} />
                    <p className="text-sm text-[#1A0541]/70 leading-relaxed">{item}</p>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </div>
        </section>

        {/* ── 07. Reflection & Learnings ───────────────────────── */}
        <section id="reflection" className="max-w-7xl mx-auto px-6 py-24 relative scroll-mt-20">
          <Orb className="w-[500px] h-[500px] bg-violet-600 -left-32 top-0" />
          <SectionHeading
            number="07 / Reflection"
            numeral="07"
            title="Reflection & Learnings"
            subtitle="An honest look at what the project taught us — what landed well, where we fell short, and what we'd do differently if we started again."
          />

          {/* 2×2 grid — What Worked / What to Improve / Learnings / Next Steps */}
          <div className="grid md:grid-cols-2 gap-6 mb-16">

            {/* What Worked */}
            <div className="rounded-3xl border border-emerald-200/60 bg-emerald-50/50 p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-400 to-emerald-300/40 rounded-t-3xl" />
              <div className="flex items-center gap-3 mb-6">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 9l4 4 8-8" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <h4 className="font-bold text-emerald-800" style={{ fontFamily: "'proxima-nova','Nunito Sans',sans-serif", fontSize: '1.05rem' }}>What Worked</h4>
              </div>
              <ul className="space-y-4">
                {[
                  { title: 'Agentic sequencing',       body: 'Breaking the workflow into three explicit agents (Persona → Offerings → Narrative) gave users a clear mental model and a sense of progress, reducing anxiety around AI output.' },
                  { title: 'Real client context input', body: 'Requiring the consultant to specify client, role, and geography upfront dramatically improved output relevance. Vague prompts produced generic results — specificity was the unlock.' },
                  { title: 'Inline citation design',    body: 'Tracing every generated claim back to a source document was the highest-trust design decision. Partners said they could "defend" the AI output in the room for the first time.' },
                  { title: 'Case study enrichment loop', body: 'The pattern of showing relevant proof points and asking "add to narrative?" felt natural and gave consultants a sense of editorial control without burdening them.' },
                ].map(({ title, body }) => (
                  <li key={title} className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                    <p className="text-sm text-[#1A0541]/70 leading-relaxed">
                      <strong className="text-[#1A0541] font-semibold">{title} — </strong>{body}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* What to Improve */}
            <div className="rounded-3xl border border-rose-200/60 bg-rose-50/50 p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-rose-400 to-rose-300/40 rounded-t-3xl" />
              <div className="flex items-center gap-3 mb-6">
                <div className="w-9 h-9 rounded-xl bg-rose-100 flex items-center justify-center">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 4v5m0 3v1" stroke="#f43f5e" strokeWidth="2" strokeLinecap="round"/><circle cx="9" cy="9" r="7" stroke="#f43f5e" strokeWidth="1.5"/></svg>
                </div>
                <h4 className="font-bold text-rose-800" style={{ fontFamily: "'proxima-nova','Nunito Sans',sans-serif", fontSize: '1.05rem' }}>What to Improve</h4>
              </div>
              <ul className="space-y-4">
                {[
                  { title: 'Narrative tone calibration',  body: 'Generated text occasionally read as too formal or generic. We needed more "COMPANY voice" fine-tuning — ideally drawn from a corpus of top-performing pitch decks.' },
                  { title: 'Persona accuracy validation',  body: 'The CMO persona was AI-synthesised, but consultants had no way to validate it against real client intelligence. A CRM integration (Salesforce) would close this gap.' },
                  { title: 'Onboarding friction',          body: 'First-time users struggled to understand the difference between the three agent modes. A guided walkthrough or example session would reduce the learning curve.' },
                  { title: 'Mobile readiness',             body: 'The tool was built desktop-first. Partners increasingly prepare on tablets (iPad) during travel. A responsive layout was scoped out but deprioritised for v1.' },
                ].map(({ title, body }) => (
                  <li key={title} className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-2 shrink-0" />
                    <p className="text-sm text-[#1A0541]/70 leading-relaxed">
                      <strong className="text-[#1A0541] font-semibold">{title} — </strong>{body}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Key Learnings */}
            <div className="rounded-3xl border border-blue-200/60 bg-blue-50/40 p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-blue-300/40 rounded-t-3xl" />
              <div className="flex items-center gap-3 mb-6">
                <div className="w-9 h-9 rounded-xl bg-blue-100 flex items-center justify-center">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 2a5 5 0 0 1 3 9v2H6v-2A5 5 0 0 1 9 2z" stroke="#1D4ED8" strokeWidth="1.5" strokeLinejoin="round"/><path d="M6 15h6M7.5 17h3" stroke="#1D4ED8" strokeWidth="1.5" strokeLinecap="round"/></svg>
                </div>
                <h4 className="font-bold text-blue-900" style={{ fontFamily: "'proxima-nova','Nunito Sans',sans-serif", fontSize: '1.05rem' }}>Key Learnings</h4>
              </div>
              <div className="space-y-4">
                {[
                  { num: '01', learning: 'AI confidence ≠ user trust',         detail: 'High-confidence AI output is worthless if the user cannot see why. Explainability is a UX feature, not an engineering afterthought.' },
                  { num: '02', learning: 'Specificity is a design lever',       detail: 'The more specific the context input, the better the AI output — and the easier it is to design for. Vague inputs are a UX failure, not a model failure.' },
                  { num: '03', learning: 'Agents need handoff rituals',         detail: 'Users needed a clear visual signal when one agent finished and the next started. Without it, the flow felt like one long black box.' },
                  { num: '04', learning: 'Culture is a data layer',             detail: 'Middle East context wasn\'t just about language — it required regionally specific data, partner names, and market framing. Generic "global" AI fails here.' },
                ].map(({ num, learning, detail }) => (
                  <div key={num} className="flex gap-3 p-3 rounded-xl bg-white/70 border border-blue-100">
                    <span className="text-[10px] font-black font-mono mt-0.5 shrink-0" style={{ color: ACCENT }}>{num}</span>
                    <div>
                      <div className="text-xs font-bold text-[#1A0541] mb-0.5">{learning}</div>
                      <div className="text-xs text-[#1A0541]/55 leading-relaxed">{detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Next Steps */}
            <div className="rounded-3xl border border-violet-200/60 bg-violet-50/40 p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-500 to-violet-300/40 rounded-t-3xl" />
              <div className="flex items-center gap-3 mb-6">
                <div className="w-9 h-9 rounded-xl bg-violet-100 flex items-center justify-center">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M4 9h10M10 5l4 4-4 4" stroke="#7C3AED" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <h4 className="font-bold text-violet-900" style={{ fontFamily: "'proxima-nova','Nunito Sans',sans-serif", fontSize: '1.05rem' }}>Next Steps</h4>
              </div>
              <div className="space-y-3">
                {[
                  { horizon: 'Now',      color: '#10b981', items: ['Salesforce CRM integration for live client history', 'Tone-of-voice fine-tuning against COMPANY pitch corpus', 'Fix onboarding with a guided first-session walkthrough'] },
                  { horizon: 'Next',     color: ACCENT,    items: ['Expand to 20 industry verticals (FS, Healthcare, Energy)', 'iPad-first responsive layout for travel prep', 'Multi-language output — Arabic narrative generation for MENA'] },
                  { horizon: 'Future',   color: ACCENT2,   items: ['Voice-brief input: speak context, AI generates full pack', 'Live meeting assistant mode — surfaces proof points in real time', 'Shared session: multiple partners co-edit the narrative'] },
                ].map(({ horizon, color, items }) => (
                  <div key={horizon} className="rounded-xl bg-white/70 border border-violet-100 p-4">
                    <div className="flex items-center gap-2 mb-2.5">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
                      <span className="text-[10px] font-black tracking-[0.18em] uppercase" style={{ color }}>{horizon}</span>
                    </div>
                    <ul className="space-y-1.5">
                      {items.map(item => (
                        <li key={item} className="flex gap-2 text-xs text-[#1A0541]/60">
                          <ChevronRight className="w-3 h-3 mt-0.5 shrink-0" style={{ color }} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Personal reflection quote */}
          <div
            className="rounded-3xl px-10 py-10 border border-[#1A0541]/07 relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg,rgba(29,78,216,0.04),rgba(124,58,237,0.05))' }}
          >
            <div className="absolute top-6 left-8 text-6xl leading-none text-[#1A0541]/06 font-serif select-none">"</div>
            <div className="relative z-10 max-w-3xl mx-auto text-center">
              <p className="text-lg text-[#1A0541]/70 italic leading-relaxed mb-5">
                Reinvention Studio taught me that the hardest part of designing AI tools isn't the interface — it's designing the right boundaries of trust. Users need to feel like they're steering the AI, not being driven by it. Every design decision that gave partners more control, more context, and more edit power made the tool more valuable. The AI got better when the UX respected human judgement.
              </p>
              <div className="flex items-center justify-center gap-3">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-black" style={{ background: GRAD }}>UX</div>
                <div className="text-left">
                  <div className="text-sm font-bold text-[#1A0541]">Lead UX/UI Designer</div>
                  <div className="text-xs text-[#1A0541]/45">Reinvention Studio · COMPANY Song · 2026</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA ──────────────────────────────────────────────── */}
        <section className="max-w-4xl mx-auto px-6 py-12 text-center relative">
          <Orb className="w-[600px] h-[300px] bg-blue-500 left-1/2 -translate-x-1/2 -top-10" />
          <div className="relative z-10 rounded-3xl px-10 py-16 border border-[#1A0541]/07 overflow-hidden" style={{ background: 'rgba(255,255,255,0.65)', backdropFilter: 'blur(20px)' }}>
            <div className="absolute inset-0 opacity-20" style={{ background: `radial-gradient(ellipse at 50% 0%,${ACCENT}40,transparent 70%)` }} />
            <div className="relative z-10">
              <h2 className="mb-4 text-[#1A0541]" style={{ fontFamily: "'proxima-nova','Nunito Sans',sans-serif", fontWeight: 700, fontSize: 'clamp(1.75rem,4vw,2.75rem)' }}>
                See Reinvention Studio in Action
              </h2>
              <p className="text-[#1A0541]/60 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
                Request a live walkthrough of the Nike CMO session prototype or explore the full Figma file.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a href="#solution" className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm text-white transition-all hover:scale-105"
                  style={{ background: GRAD, boxShadow: `0 0 32px ${ACCENT}45` }}>
                  <Play className="w-4 h-4 fill-current" /> Play the Full Flow
                </a>
                <a href="https://wethink.co.in" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm border border-[#1A0541]/12 text-[#1A0541]/70 hover:text-[#1A0541] transition-all"
                  style={{ background: 'rgba(255,255,255,0.7)' }}>
                  <ArrowUpRight className="w-4 h-4" /> Request Walkthrough
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

    </div>
  );
}
