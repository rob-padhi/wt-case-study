import React, { useState } from 'react';
import { Link } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, CheckCircle } from 'lucide-react';

/* ── NEO brand tokens ────────────────────────────────────────────── */
const VIOLET   = '#A100FF';
const ROYAL    = '#7500C0';
const INDIGO   = '#460073';
const AQUA     = '#68CEDB';
const GRAD     = 'linear-gradient(135deg, #7215BE 0%, #68CEDB 100%)';
const GRAD_STR = 'linear-gradient(91.9deg, #A72DD4 6.25%, #68DBB9 97.46%)';

/* ── Shared section heading ──────────────────────────────────────── */
const SectionHead = ({ num, title, subtitle }: { num: string; title: string; subtitle: string }) => (
  <div className="mb-14">
    <div className="flex items-center gap-4 mb-5">
      <span className="text-xs font-bold tracking-[0.25em] uppercase" style={{ color: ROYAL }}>{num}</span>
      <div className="h-px flex-1" style={{ background: `linear-gradient(to right,${ROYAL}50,transparent)` }} />
    </div>
    <h2 className="mb-4" style={{ fontSize: 'clamp(2rem,5vw,3rem)', fontWeight: 700, color: '#0D0A1A', lineHeight: 1.15 }}>
      {title}
    </h2>
    <p className="text-lg max-w-3xl leading-relaxed" style={{ color: 'rgba(13,10,26,0.55)' }}>{subtitle}</p>
  </div>
);

/* ── Color swatch atom ───────────────────────────────────────────── */
const ColorSwatch = ({ name, hex, rgb, gradient, wide }: { name: string; hex: string; rgb: string; gradient?: string; wide?: boolean }) => (
  <div className={`flex flex-col gap-3 ${wide ? 'col-span-2' : ''}`}>
    <div className="rounded-2xl border border-black/08 shadow-sm" style={{ height: 72, background: gradient || hex }} />
    <div>
      <p className="text-xs font-bold text-[#0D0A1A]">{name}</p>
      <p className="text-[10px] font-mono mt-0.5" style={{ color: 'rgba(13,10,26,0.45)' }}>{hex}</p>
      <p className="text-[9px] font-mono" style={{ color: 'rgba(13,10,26,0.35)' }}>{rgb}</p>
    </div>
  </div>
);

/* ── Typography specimen atom ────────────────────────────────────── */
const TypeSpecimen = ({ label, size, weight, tracking, lineHeight, sample }: {
  label: string; size: string; weight: string; tracking: string; lineHeight: string; sample: string;
}) => (
  <div className="flex items-start gap-6 py-5 border-b border-[#0D0A1A]/06 last:border-0">
    <div className="w-28 shrink-0 pt-1">
      <span className="text-[9px] font-bold tracking-[0.18em] uppercase px-2 py-1 rounded-full"
        style={{ background: `${ROYAL}12`, color: ROYAL }}>
        {label}
      </span>
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-[#0D0A1A] truncate" style={{ fontSize: size, fontWeight: weight, letterSpacing: tracking, lineHeight }}>
        {sample}
      </p>
    </div>
    <div className="shrink-0 text-right hidden sm:block">
      <p className="text-[10px] font-mono" style={{ color: 'rgba(13,10,26,0.35)' }}>{size} / {lineHeight}</p>
      <p className="text-[10px] font-mono mt-0.5" style={{ color: 'rgba(13,10,26,0.25)' }}>{weight} · {tracking}</p>
    </div>
  </div>
);

/* ── Grid column atom ────────────────────────────────────────────── */
const GridViz = () => (
  <div className="relative w-full rounded-2xl overflow-hidden border border-[#D299FF] p-8"
    style={{ background: 'linear-gradient(145deg, #F0FFFE 0%, #DFE2FF 100%)' }}>
    {/* Column grid */}
    <div className="relative h-48 rounded-xl overflow-hidden bg-white/60">
      {/* Margin indicator */}
      <div className="absolute left-0 top-0 bottom-0 w-5 rounded-l-xl" style={{ background: '#FFB4C2' }} />
      <div className="absolute right-0 top-0 bottom-0 w-5 rounded-r-xl" style={{ background: '#FFB4C2' }} />
      {/* 5 columns with gutters */}
      {[73, 175, 277, 379, 481].map((left, i) => (
        <div key={i} className="absolute top-5 bottom-5 rounded-lg" style={{ left, width: 82, background: '#FED3D7' }} />
      ))}
      {/* Grid lines horizontal */}
      {[48, 96, 144].map(top => (
        <div key={top} className="absolute left-5 right-5 h-px" style={{ top, background: '#D6D6D6' }} />
      ))}
      {/* Labels */}
      <div className="absolute bottom-2 left-1/3 text-[10px] font-medium" style={{ color: '#5D5D5D' }}>Columns</div>
      <div className="absolute top-2 left-5 text-[10px]" style={{ color: '#5D5D5D' }}>Margin</div>
    </div>
    {/* Specs row */}
    <div className="flex flex-wrap gap-3 mt-5">
      {[
        { label: 'Standard', value: '1280 × 768 px' },
        { label: 'Wide',     value: '1440 × 768 px' },
        { label: 'XL',       value: '1920 × 768 px' },
        { label: 'Columns',  value: '12' },
        { label: 'Gutter',   value: '32px' },
        { label: 'Margin',   value: '20px' },
      ].map(({ label, value }) => (
        <div key={label} className="flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs"
          style={{ background: '#F0F1FF', borderColor: '#B5D2FF' }}>
          <span style={{ color: 'rgba(13,10,26,0.45)' }}>{label}</span>
          <span className="font-semibold text-[#0D0A1A]">{value}</span>
        </div>
      ))}
    </div>
  </div>
);

/* ── Button atom ─────────────────────────────────────────────────── */
const Btn = ({ label, variant }: { label: string; variant: 'primary' | 'secondary' | 'ghost' | 'disabled' }) => {
  const styles: Record<string, React.CSSProperties> = {
    primary:   { background: GRAD, color: 'white', border: 'none' },
    secondary: { background: 'white', color: ROYAL, border: `1.5px solid ${ROYAL}` },
    ghost:     { background: 'transparent', color: ROYAL, border: `1.5px solid rgba(117,0,192,0.25)` },
    disabled:  { background: '#E8E8E8', color: '#A0A0A0', border: 'none', cursor: 'not-allowed' },
  };
  return (
    <button className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all" style={styles[variant]}>
      {label}
    </button>
  );
};

/* ── Chip atom ───────────────────────────────────────────────────── */
const Chip = ({ label, selected, color }: { label: string; selected?: boolean; color?: string }) => (
  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all"
    style={{
      background: selected ? `${color || ROYAL}14` : 'white',
      borderColor: selected ? (color || ROYAL) : 'rgba(13,10,26,0.14)',
      color: selected ? (color || ROYAL) : 'rgba(13,10,26,0.55)',
    }}>
    {selected && <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: color || ROYAL }} />}
    {label}
  </span>
);

/* ── Radio atom ──────────────────────────────────────────────────── */
const Radio = ({ state, color }: { state: 'default' | 'hover' | 'selected' | 'disabled'; color?: string }) => {
  const c = color || ROYAL;
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all"
        style={{
          borderColor: state === 'disabled' ? '#C8C8C8' : state === 'default' ? '#9CA3AF' : c,
          background: state === 'selected' ? `${c}10` : 'white',
          opacity: state === 'disabled' ? 0.4 : 1,
        }}>
        {state === 'selected' && <span className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />}
        {state === 'hover' && <span className="w-1.5 h-1.5 rounded-full" style={{ background: `${c}60` }} />}
      </div>
      <span className="text-[9px] capitalize" style={{ color: 'rgba(13,10,26,0.4)' }}>{state}</span>
    </div>
  );
};

/* ── Avatar atom ─────────────────────────────────────────────────── */
const Avatar = ({ size, initials, bg }: { size: number; initials: string; bg: string }) => (
  <div className="flex flex-col items-center gap-2">
    <div className="rounded-full flex items-center justify-center text-white font-bold shrink-0"
      style={{ width: size, height: size, background: bg, fontSize: size * 0.36 }}>
      {initials}
    </div>
    <span className="text-[9px]" style={{ color: 'rgba(13,10,26,0.4)' }}>{size}px</span>
  </div>
);

/* ══════════════════════════════════════════════════════════════════
   TABS for component sections
════════════════════════════════════════════════════════════════════ */
const COMP_TABS = ['Buttons', 'Chips', 'Radio', 'Avatars'] as const;
type CompTab = typeof COMP_TABS[number];

/* ══════════════════════════════════════════════════════════════════
   PAGE
════════════════════════════════════════════════════════════════════ */
export default function NeoDesignSystemCaseStudy() {
  const [activeTab, setActiveTab] = useState<CompTab>('Buttons');

  return (
    <div style={{ fontFamily: "'proxima-nova','Nunito Sans',sans-serif" }}>

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden min-h-[80vh] flex items-end">
        {/* Split background */}
        <div className="absolute inset-0 grid grid-cols-2">
          <div style={{ background: '#131313' }} />
          <div style={{ background: 'linear-gradient(145deg, #EDE9FF 0%, #D2F5F9 100%)' }} />
        </div>

        {/* Gradient "NEO" text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <p className="font-black select-none"
            style={{ fontSize: 'clamp(10rem,22vw,22rem)', letterSpacing: '-0.06em', lineHeight: 1, backgroundImage: GRAD, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', opacity: 0.18 }}>
            NEO
          </p>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-14 pt-24 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-end">

            {/* Left — dark side */}
            <div>
              <Link to="/" className="inline-flex items-center gap-2 text-white/50 hover:text-white text-xs font-semibold tracking-widest uppercase mb-10 transition-colors">
                <ArrowLeft className="w-3 h-3" /> Portfolio
              </Link>
              <div className="flex flex-wrap gap-2 mb-7">
                {['Design System', 'Component Library', 'Enterprise'].map(t => (
                  <span key={t} className="px-3 py-1.5 rounded-full text-[10px] font-black tracking-[0.18em] uppercase text-white bg-white/12 border border-white/18">{t}</span>
                ))}
              </div>
              <h1 style={{ fontWeight: 900, fontSize: 'clamp(2.75rem,8vw,5.5rem)', lineHeight: 1.0, letterSpacing: '-0.04em' }}>
                <span className="block text-white">NEO</span>
                <span className="block text-white/75">Design</span>
                <span className="block" style={{ backgroundImage: GRAD, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>System.</span>
              </h1>
              <p className="mt-6 text-white/60 text-base leading-relaxed max-w-md">
                A unified, token-based design system powering COMPANY's enterprise AI products — built by designers for designers, scaled across Angular, React, and HTML platforms.
              </p>
            </div>

            {/* Right — light side */}
            <div className="flex flex-col gap-5">
              {/* "Build by designers for designers" */}
              <p className="text-[#0D0A1A] font-light" style={{ fontSize: 'clamp(1.2rem,2.5vw,1.75rem)', letterSpacing: '-0.03em' }}>
                Build by designers<br />for designers.
              </p>
              {/* Stats */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: '250+', label: 'Components' },
                  { value: 'WCAG AA', label: 'Accessible' },
                  { value: '4+', label: 'Platforms' },
                ].map(({ value, label }) => (
                  <div key={label} className="rounded-2xl bg-white/70 border border-white/60 p-4 text-center backdrop-blur-sm">
                    <div className="font-black text-[#0D0A1A]" style={{ fontSize: '1.5rem', backgroundImage: GRAD, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                      {value}
                    </div>
                    <div className="text-[10px] font-medium mt-1" style={{ color: 'rgba(13,10,26,0.5)' }}>{label}</div>
                  </div>
                ))}
              </div>
              {/* Team credit */}
              <p className="text-[10px] tracking-widest uppercase" style={{ color: 'rgba(13,10,26,0.4)' }}>
                Team: Gaurav, Romit, Nagappan & Team
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Context strip ────────────────────────────────────── */}
      <div className="border-b border-[#0D0A1A]/08 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-[#0D0A1A]/06">
            {[
              { label: 'Role',     value: 'Design System Lead' },
              { label: 'Team',     value: 'Gaurav, Romit, Nagappan & Team' },
              { label: 'Year',     value: '2024 – 2025' },
              { label: 'Stack',    value: 'Angular · React · HTML · CSS' },
            ].map(({ label, value }) => (
              <div key={label} className="px-6 py-5">
                <div className="text-[10px] font-medium tracking-widest uppercase mb-1" style={{ color: 'rgba(13,10,26,0.40)' }}>{label}</div>
                <div className="text-xs font-semibold text-[#0D0A1A]">{value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <main className="pb-40 bg-[#FAFAFA]">

        {/* ── 01. Design Principles ────────────────────────── */}
        <section className="max-w-7xl mx-auto px-6 py-24">
          <SectionHead
            num="01 / Overview"
            title="Six Design Principles"
            subtitle="NEO is built on a foundation of purposeful constraints — each principle guides decisions across components, patterns, and documentation, ensuring the system scales without losing coherence."
          />
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
            {[
              { num: '01', title: 'Consistency',    desc: 'Repeated patterns across surfaces reduce cognitive load and build user trust across all COMPANY platforms.',  icon: '⊞' },
              { num: '02', title: 'Usability',      desc: 'Every component is designed with real workflow contexts in mind — not abstract patterns, but tested interactions.',  icon: '◎' },
              { num: '03', title: 'Accessibility',  desc: 'WCAG AA compliance is a baseline. Colour contrast, focus states, and ARIA roles are built into every atom.',       icon: '⊕' },
              { num: '04', title: 'Motion',         desc: 'Animation serves communication — transitions convey state, hierarchy, and causality without adding distraction.',     icon: '≋' },
              { num: '05', title: 'Aesthetics',     desc: 'Visual quality signals system maturity. Bold gradients, refined typography, and precise spacing define the brand.', icon: '◈' },
              { num: '06', title: 'Bold Simplicity', desc: 'Complex information presented simply. NEO strips away noise so the content — not the chrome — earns attention.',   icon: '△' },
            ].map(({ num, title, desc, icon }) => (
              <div key={num} className="rounded-2xl border border-[#0D0A1A]/08 bg-white p-7 hover:shadow-sm hover:border-[#0D0A1A]/14 transition-all group">
                <div className="flex items-start justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl" style={{ background: `${ROYAL}10` }}>
                    {icon}
                  </div>
                  <span className="text-[9px] font-mono font-bold" style={{ color: `${ROYAL}60` }}>{num}</span>
                </div>
                <h3 className="font-bold text-[#0D0A1A] mb-2" style={{ fontSize: '1rem' }}>{title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: 'rgba(13,10,26,0.55)' }}>{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── 02. Research & Discovery ─────────────────────── */}
        <section className="max-w-7xl mx-auto px-6 py-24">
          <SectionHead
            num="02 / Research & Discovery"
            title="Understanding Before Building"
            subtitle="Before a single component was designed, we spent four weeks in deep discovery — auditing existing products, interviewing users, and mapping the landscape that would shape every decision in the system."
          />

          {/* ── Research Methods ── */}
          <div className="mb-16">
            <p className="text-[10px] font-black tracking-[0.22em] uppercase mb-6" style={{ color: `${ROYAL}80` }}>Research Methods</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  method: 'Product Audit',
                  color: '#ef4444',
                  icon: '◎',
                  who: '4 products · 6 weeks',
                  desc: 'Systematically catalogued every UI component across NEO Console, Workbench, ART, and PIP — documenting visual inconsistencies, interaction patterns, and gaps.',
                },
                {
                  method: 'Stakeholder Interviews',
                  color: ROYAL,
                  icon: '◈',
                  who: '13 participants',
                  desc: 'Semi-structured interviews with 6 UI designers, 4 frontend engineers, and 3 product managers. Focused on daily friction points, tool usage, and unmet needs.',
                },
                {
                  method: 'Competitive Analysis',
                  color: '#0050CA',
                  icon: '▦',
                  who: '5 design systems',
                  desc: 'Benchmarked Material Design, Ant Design, IBM Carbon, Shopify Polaris, and Atlassian Design System — extracting patterns for token architecture and documentation.',
                },
                {
                  method: 'Heuristic Evaluation',
                  color: AQUA,
                  icon: '⊕',
                  who: '3 evaluators',
                  desc: 'Evaluated existing products against Nielsen\'s 10 usability heuristics, surfacing systemic issues around consistency, error prevention, and recognition over recall.',
                },
              ].map(({ method, color, icon, who, desc }) => (
                <div key={method} className="rounded-2xl border border-[#0D0A1A]/08 bg-white p-6 hover:shadow-sm transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                      style={{ background: `${color}10` }}>
                      <span style={{ color }}>{icon}</span>
                    </div>
                    <span className="text-[9px] font-bold px-2 py-1 rounded-full"
                      style={{ background: `${color}10`, color }}>
                      {who}
                    </span>
                  </div>
                  <h3 className="font-bold text-[#0D0A1A] mb-2" style={{ fontSize: '0.9rem' }}>{method}</h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'rgba(13,10,26,0.55)' }}>{desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── Key Findings ── */}
          <div className="mb-16">
            <p className="text-[10px] font-black tracking-[0.22em] uppercase mb-6" style={{ color: `${ROYAL}80` }}>Key Findings from the Audit</p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
              {[
                { stat: '60+',  label: 'Inconsistent component implementations across 4 products',    color: '#ef4444' },
                { stat: '300+', label: 'Unique UI patterns catalogued — most with no documentation',  color: '#f59e0b' },
                { stat: '0',    label: 'Shared design tokens — every team maintained their own',       color: ROYAL    },
                { stat: '70%',  label: 'Components missing dark mode or only half-implemented',        color: '#0050CA' },
                { stat: '40%',  label: 'Components had no documented spec or usage guideline',         color: AQUA     },
              ].map(({ stat, label, color }) => (
                <div key={stat} className="rounded-2xl border border-[#0D0A1A]/08 bg-white p-5 text-center">
                  <div className="font-black mb-2" style={{ fontSize: 'clamp(1.75rem,4vw,2.5rem)', backgroundImage: `linear-gradient(135deg,${color},${color}99)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                    {stat}
                  </div>
                  <p className="text-[10px] leading-snug" style={{ color: 'rgba(13,10,26,0.50)' }}>{label}</p>
                </div>
              ))}
            </div>
            {/* Finding quote */}
            <div className="rounded-2xl border-l-4 border-[#0D0A1A]/08 bg-white p-6" style={{ borderLeftColor: ROYAL }}>
              <p className="text-sm italic leading-relaxed mb-3" style={{ color: 'rgba(13,10,26,0.60)' }}>
                "Every time I hand off a design, the developer builds it differently. There's no single source of truth — I've seen our primary button in five different shades of purple across the same product."
              </p>
              <p className="text-[10px] font-bold tracking-widest uppercase" style={{ color: `${ROYAL}70` }}>
                — UI Designer, NEO Console Team
              </p>
            </div>
          </div>

          {/* ── How Research Shaped Direction ── */}
          <div>
            <p className="text-[10px] font-black tracking-[0.22em] uppercase mb-8" style={{ color: `${ROYAL}80` }}>
              How Research Shaped Direction
            </p>

            <div className="space-y-4">
              {[
                {
                  num: '01',
                  decision: 'Token-first, not component-first',
                  insight: 'The audit showed that components weren\'t the real problem — the lack of a shared token system was. Every team had hardcoded values. Fixing the foundation first meant every future component would be consistent by default.',
                  before: 'Start with building buttons and inputs — ship tangible UI fast.',
                  after:  'Define the color, spacing, and typography token system before designing a single component.',
                  color: ROYAL,
                },
                {
                  num: '02',
                  decision: 'Dark mode from day one',
                  insight: '70% of components had no dark mode. Retrofitting dark mode is 3× harder than building it in from the start. All 250+ components were designed in Light and Dark simultaneously — non-negotiable from sprint one.',
                  before: 'Ship light mode first, add dark mode later when there\'s time.',
                  after:  'Every component designed in both modes in parallel — dark mode is never a backlog item.',
                  color: '#0050CA',
                },
                {
                  num: '03',
                  decision: 'Graphik as the single typeface',
                  insight: 'Interviews revealed designers were using Graphik, Inter, and system fonts interchangeably across the same product. Standardising on Graphik across all four platforms removed one of the most visible sources of visual inconsistency instantly.',
                  before: 'Each team choosing their own preferred typeface or system font stack.',
                  after:  'Graphik across all products — 5 weights, one scale, one Figma text style library.',
                  color: AQUA,
                },
                {
                  num: '04',
                  decision: 'Contribution model from launch, not version 2',
                  insight: 'Product managers flagged that teams were building components outside the system because contributing back was too slow and opaque. A governed contribution model at launch prevented fragmentation before it had a chance to start.',
                  before: 'Core team owns, reviews, and gates every new component — fast for quality, slow for adoption.',
                  after:  'Open contribution model with peer review — any team can propose, design, and ship a component.',
                  color: '#22c55e',
                },
              ].map(({ num, decision, insight, before, after, color }) => (
                <div key={num} className="rounded-2xl border border-[#0D0A1A]/08 bg-white overflow-hidden">
                  {/* Top accent bar */}
                  <div className="h-[3px]" style={{ background: `linear-gradient(90deg,${color},${color}35)` }} />

                  <div className="p-8 grid md:grid-cols-12 gap-8 items-start">

                    {/* Left: number + title + insight (7 cols) */}
                    <div className="md:col-span-7">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-[10px] font-black font-mono px-2.5 py-1 rounded-full"
                          style={{ background: `${color}14`, color }}>
                          {num}
                        </span>
                        <div className="h-px flex-1 max-w-[40px]" style={{ background: `${color}40` }} />
                      </div>
                      <h3 className="font-bold text-[#0D0A1A] mb-3" style={{ fontSize: '1.1rem', letterSpacing: '-0.01em' }}>
                        {decision}
                      </h3>
                      <p className="text-sm leading-relaxed" style={{ color: 'rgba(13,10,26,0.55)' }}>
                        {insight}
                      </p>
                    </div>

                    {/* Right: before → after (5 cols) */}
                    <div className="md:col-span-5 flex flex-col gap-2.5">

                      {/* Before */}
                      <div className="rounded-2xl px-5 py-4"
                        style={{ background: 'rgba(239,68,68,0.05)', border: '1px solid rgba(239,68,68,0.16)' }}>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-4 h-4 rounded-full flex items-center justify-center bg-red-100">
                            <svg width="8" height="8" viewBox="0 0 8 8"><path d="M2 2l4 4M6 2L2 6" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round"/></svg>
                          </div>
                          <p className="text-[9px] font-black tracking-[0.2em] uppercase text-red-400">Before</p>
                        </div>
                        <p className="text-xs leading-snug" style={{ color: 'rgba(13,10,26,0.58)' }}>{before}</p>
                      </div>

                      {/* Connector arrow */}
                      <div className="flex items-center justify-center py-0.5">
                        <div className="flex items-center gap-2">
                          <div className="h-px w-6 rounded-full" style={{ background: `${color}45` }} />
                          <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0"
                            style={{ background: `${color}14`, border: `1px solid ${color}30` }}>
                            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                              <path d="M1 5h7M5.5 2l3 3-3 3" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </div>
                          <div className="h-px w-6 rounded-full" style={{ background: `${color}45` }} />
                        </div>
                      </div>

                      {/* After */}
                      <div className="rounded-2xl px-5 py-4"
                        style={{ background: `${color}07`, border: `1px solid ${color}28` }}>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-4 h-4 rounded-full flex items-center justify-center"
                            style={{ background: `${color}20` }}>
                            <svg width="8" height="8" viewBox="0 0 8 8"><path d="M1.5 4l2 2 3-3.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                          </div>
                          <p className="text-[9px] font-black tracking-[0.2em] uppercase" style={{ color }}>After</p>
                        </div>
                        <p className="text-xs leading-snug" style={{ color: 'rgba(13,10,26,0.58)' }}>{after}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 03. Design System Users ──────────────────────── */}
        <section className="py-24" style={{ background: `${ROYAL}04` }}>
          <div className="max-w-7xl mx-auto px-6">
            <SectionHead
              num="03 / Design System Users"
              title="Who We Designed For"
              subtitle="Three distinct user types drive the design system — each with fundamentally different contexts, tools, and success metrics. Understanding their friction was the prerequisite for every design decision."
            />

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  name: 'Priya S.',
                  role: 'Senior UI Designer',
                  team: 'NEO Console',
                  color: VIOLET,
                  avatar: 'PS',
                  tagline: 'Ships screens daily in Figma, iterates fast, handoffs to dev.',
                  goal: 'Ship high-quality screens fast without reinventing components each time.',
                  pains: ['Inconsistent Figma files with duplicated components', 'No dark mode reference to copy from', 'Design-to-code mismatch after every handoff'],
                  needs: ['Ready-to-use Figma kit with all states', 'Dark + Light mode variants in one file', 'Locked component props to prevent drift'],
                },
                {
                  name: 'Arjun M.',
                  role: 'Frontend Engineer',
                  team: 'Workbench',
                  color: '#0050CA',
                  avatar: 'AM',
                  tagline: 'Builds Angular & React apps, consumes design specs daily.',
                  goal: 'Implement components from design accurately without guessing spacing or tokens.',
                  pains: ['No token reference — hardcoded hex values everywhere', 'Missing hover/focus/disabled state specs', 'Different component APIs across Angular and React'],
                  needs: ['Token JSON consumable by Angular & React', 'Storybook with props table and code snippets', 'Semantic naming that maps directly to CSS variables'],
                },
                {
                  name: 'Sarah K.',
                  role: 'Product Manager',
                  team: 'ART Platform',
                  color: '#22c55e',
                  avatar: 'SK',
                  tagline: 'Owns the product roadmap, coordinates design and engineering.',
                  goal: 'Ensure new features look and feel consistent without slowing down the team.',
                  pains: ['Visual regressions when teams build in parallel', 'No contribution process for new patterns', 'Can\'t communicate design decisions to engineering'],
                  needs: ['Versioned releases with clear change logs', 'Contribution guidelines for new components', 'Governance process that doesn\'t block velocity'],
                },
              ].map(({ name, role, team, color, avatar, tagline, goal, pains, needs }) => (
                <div key={name} className="rounded-2xl border border-[#0D0A1A]/08 bg-white overflow-hidden flex flex-col hover:shadow-md transition-all">

                  {/* Persona header */}
                  <div className="px-7 pt-7 pb-6 border-b border-[#0D0A1A]/06">
                    <div className="flex items-center gap-4 mb-5">
                      <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-black shrink-0"
                        style={{ background: `linear-gradient(135deg,${color},${color}80)`, fontSize: '1rem' }}>
                        {avatar}
                      </div>
                      <div>
                        <p className="font-bold text-[#0D0A1A]" style={{ fontSize: '1rem' }}>{name}</p>
                        <p className="text-xs font-medium mt-0.5" style={{ color: 'rgba(13,10,26,0.50)' }}>{role}</p>
                        <span className="text-[9px] font-bold px-2 py-0.5 rounded-full mt-1 inline-block"
                          style={{ background: `${color}12`, color }}>
                          {team}
                        </span>
                      </div>
                    </div>
                    <p className="text-[10px] font-medium italic leading-relaxed mb-3" style={{ color: 'rgba(13,10,26,0.45)' }}>
                      {tagline}
                    </p>
                    <div className="rounded-xl px-4 py-3 border" style={{ background: `${color}07`, borderColor: `${color}20` }}>
                      <p className="text-[9px] font-black tracking-[0.18em] uppercase mb-1.5" style={{ color }}>Goal</p>
                      <p className="text-xs leading-snug text-[#0D0A1A] font-medium">"{goal}"</p>
                    </div>
                  </div>

                  {/* Pain points + Needs */}
                  <div className="grid grid-cols-2 divide-x divide-[#0D0A1A]/06 flex-1">
                    <div className="px-5 py-5">
                      <p className="text-[9px] font-black tracking-[0.18em] uppercase mb-4" style={{ color: '#ef4444' }}>Pain Points</p>
                      <ul className="space-y-3">
                        {pains.map(p => (
                          <li key={p} className="flex gap-2.5 text-[10px] leading-snug" style={{ color: 'rgba(13,10,26,0.55)' }}>
                            <span className="w-1 h-1 rounded-full bg-red-400 mt-1.5 shrink-0" />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="px-5 py-5">
                      <p className="text-[9px] font-black tracking-[0.18em] uppercase mb-4" style={{ color }}>Needs</p>
                      <ul className="space-y-3">
                        {needs.map(n => (
                          <li key={n} className="flex gap-2.5 text-[10px] leading-snug" style={{ color: 'rgba(13,10,26,0.55)' }}>
                            <span className="w-1 h-1 rounded-full mt-1.5 shrink-0" style={{ background: color }} />
                            {n}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 04. Process ──────────────────────────────────── */}
        <section className="py-24" style={{ background: '#0D0A1A' }}>
          <div className="max-w-7xl mx-auto px-6">

            {/* Heading on dark */}
            <div className="mb-14">
              <div className="flex items-center gap-4 mb-5">
                <span className="text-xs font-bold tracking-[0.25em] uppercase" style={{ color: AQUA }}>04 / Process</span>
                <div className="h-px flex-1 bg-white/08" />
              </div>
              <h2 className="text-white mb-4" style={{ fontSize: 'clamp(2rem,5vw,3rem)', fontWeight: 700, lineHeight: 1.15 }}>
                How We Built NEO
              </h2>
              <p className="text-white/45 text-lg max-w-3xl leading-relaxed">
                Six phases from fragmented products to a unified system adopted across four enterprise platforms — audit to governance.
              </p>
            </div>

            {/* Phase flow pills */}
            <div className="flex flex-wrap items-center gap-2 mb-12">
              {[
                { num: '01', name: 'Audit',         color: '#ef4444' },
                { num: '02', name: 'Strategy',      color: ROYAL    },
                { num: '03', name: 'Foundation',    color: '#0050CA' },
                { num: '04', name: 'Components',    color: AQUA     },
                { num: '05', name: 'Dev Handoff',   color: VIOLET   },
                { num: '06', name: 'Ship & Govern', color: '#22c55e' },
              ].map((p, i, arr) => (
                <React.Fragment key={p.num}>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[10px] font-black"
                    style={{ borderColor: `${p.color}50`, color: p.color, background: `${p.color}12` }}>
                    <span className="font-mono">{p.num}</span>
                    <span>{p.name}</span>
                  </div>
                  {i < arr.length - 1 && (
                    <svg width="16" height="6" viewBox="0 0 16 6" fill="none" className="shrink-0">
                      <path d="M0 3h13M10 1l3 2-3 2" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Phase cards — 3×2 grid */}
            <div className="grid md:grid-cols-3 gap-4">
              {[
                {
                  num: '01', name: 'Audit & Discovery', color: '#ef4444',
                  icon: '◎',
                  activities: [
                    'Audited 4 active products: NEO Console, Workbench, ART, PIP',
                    'Catalogued 300+ unique UI patterns across platforms',
                    'Mapped 60+ inconsistent components creating visual debt',
                  ],
                  output: 'Inconsistency report · Component priority matrix',
                },
                {
                  num: '02', name: 'Research & Strategy', color: ROYAL,
                  icon: '▦',
                  activities: [
                    'Ran cross-functional workshops with designers & developers',
                    'Benchmarked Material Design, Ant Design, IBM Carbon',
                    'Defined 6 core principles and token architecture model',
                  ],
                  output: 'Design principles doc · System architecture blueprint',
                },
                {
                  num: '03', name: 'Foundation Design', color: '#0050CA',
                  icon: '⬡',
                  activities: [
                    'Built color system: 3 brand + 6 accents + 12 gradients',
                    'Defined Graphik type scale: 5 weights, 8 size levels',
                    '12-column grid: 32px gutter, 1280px standard baseline',
                  ],
                  output: 'Token file · Figma primitives library',
                },
                {
                  num: '04', name: 'Component Library', color: AQUA,
                  icon: '⊞',
                  activities: [
                    'Designed 250+ components — atoms to organisms',
                    'Documented anatomy, variants, and 4+ states per component',
                    'Dark mode + Light mode built for every single component',
                  ],
                  output: 'Figma Design Kit · 250+ components · 2 modes',
                },
                {
                  num: '05', name: 'Developer Handoff', color: VIOLET,
                  icon: '⟨/⟩',
                  activities: [
                    'Token pipeline: Figma Tokens plugin → JSON → CSS vars',
                    'Storybook built for Angular, React, and HTML/CSS stacks',
                    'Per-component API docs with code snippets and guidelines',
                  ],
                  output: 'Storybook library · Token JSON · Dev documentation',
                },
                {
                  num: '06', name: 'Ship & Govern', color: '#22c55e',
                  icon: '↑',
                  activities: [
                    'Version-controlled release cadence with change logs',
                    'Community contribution model for new component proposals',
                    'Adopted across NEO, Workbench, ART, and PIP — WCAG AA',
                  ],
                  output: '4 platforms · Active governance · Ongoing iteration',
                },
              ].map(p => (
                <div key={p.num}
                  className="rounded-2xl border flex flex-col p-7 transition-all duration-200 hover:border-opacity-60"
                  style={{ background: `${p.color}08`, borderColor: `${p.color}22` }}>

                  {/* Header */}
                  <div className="flex items-start justify-between mb-5">
                    <span className="text-[9px] font-black tracking-[0.2em] uppercase px-2.5 py-1 rounded-full"
                      style={{ background: `${p.color}20`, color: p.color }}>
                      Phase {p.num}
                    </span>
                    <span className="text-xl select-none" style={{ color: `${p.color}70` }}>{p.icon}</span>
                  </div>

                  {/* Title */}
                  <h3 className="font-bold text-white mb-5" style={{ fontSize: '1rem' }}>{p.name}</h3>

                  {/* Activities */}
                  <ul className="space-y-3 flex-1 mb-6">
                    {p.activities.map(act => (
                      <li key={act} className="flex gap-3 text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.50)' }}>
                        <div className="w-[3px] mt-1 rounded-full shrink-0 self-stretch" style={{ background: `${p.color}55` }} />
                        {act}
                      </li>
                    ))}
                  </ul>

                  {/* Output */}
                  <div className="pt-4 border-t" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
                    <p className="text-[9px] tracking-[0.18em] uppercase font-bold mb-1.5" style={{ color: 'rgba(255,255,255,0.25)' }}>Output</p>
                    <p className="text-xs font-medium leading-snug" style={{ color: `${p.color}90` }}>{p.output}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 05. Color System ─────────────────────────────── */}
        <section className="py-24" style={{ background: `${ROYAL}04` }}>
          <div className="max-w-7xl mx-auto px-6">
            <SectionHead
              num="05 / Color System"
              title="Brand, Accents & Gradients"
              subtitle="NEO's color system is anchored in three brand purples and six vibrant accent hues, all meeting WCAG AA contrast standards. Gradients are used purposefully — in data visualization, iconography, and hero surfaces."
            />

            {/* Brand */}
            <div className="mb-10">
              <p className="text-[10px] font-black tracking-[0.22em] uppercase mb-5" style={{ color: `${ROYAL}80` }}>Brand</p>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
                <ColorSwatch name="Vivid Violet" hex="#A100FF" rgb="rgb(161, 0, 255)" />
                <ColorSwatch name="Royal Violet" hex="#7500C0" rgb="rgb(117, 0, 192)" />
                <ColorSwatch name="Indigo"       hex="#460073" rgb="rgb(70, 0, 115)" />
                {/* Gradient entries */}
                <ColorSwatch name="Warm Spectrum Pink"  hex="—" rgb="Linear" gradient="linear-gradient(135deg,#FF3AB3,#FF8C00)" />
                <ColorSwatch name="Purple Core"         hex="—" rgb="Linear" gradient="linear-gradient(135deg,#7215BE,#68CEDB)" />
                <ColorSwatch name="Lavender Flow"       hex="—" rgb="Linear" gradient="linear-gradient(135deg,#E5DDFF,#B8F0FF)" />
              </div>
            </div>

            {/* Accents */}
            <div>
              <p className="text-[10px] font-black tracking-[0.22em] uppercase mb-5" style={{ color: `${ROYAL}80` }}>Accents</p>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
                <ColorSwatch name="Blue"        hex="#0050CA" rgb="rgb(0, 80, 202)" />
                <ColorSwatch name="Aquamarine"  hex="#68CEDB" rgb="rgb(104, 206, 219)" />
                <ColorSwatch name="Neon Pink"   hex="#FF3AB3" rgb="rgb(255, 58, 179)" />
                <ColorSwatch name="Ice Blue"    hex="#B8F0FF" rgb="rgb(184, 240, 255)" />
                <ColorSwatch name="Lavender"    hex="#E5DDFF" rgb="rgb(229, 221, 255)" />
                <ColorSwatch name="Blush"       hex="#FFD6F0" rgb="rgb(255, 214, 240)" />
              </div>
            </div>
          </div>
        </section>

        {/* ── 06. Typography ───────────────────────────────── */}
        <section className="max-w-7xl mx-auto px-6 py-24">
          <SectionHead
            num="06 / Typography"
            title="Type Scale — Graphik"
            subtitle="NEO uses Graphik across five weights — Extralight, Light, Regular, Medium, Semibold. The type scale is defined in 8px increments and maps directly to design tokens for developer consumption."
          />
          <div className="rounded-2xl border border-[#0D0A1A]/08 bg-white overflow-hidden">
            <TypeSpecimen label="Hero 01" size="64px"  weight="300" tracking="-0.04em" lineHeight="1.1"  sample="The quick brown fox." />
            <TypeSpecimen label="Hero 02" size="48px"  weight="300" tracking="-0.03em" lineHeight="1.15" sample="The quick brown fox." />
            <TypeSpecimen label="H1"      size="40px"  weight="500" tracking="-0.025em" lineHeight="1.2" sample="The quick brown fox jumps." />
            <TypeSpecimen label="H2"      size="32px"  weight="500" tracking="-0.02em" lineHeight="1.25" sample="The quick brown fox jumps." />
            <TypeSpecimen label="H3"      size="24px"  weight="500" tracking="-0.01em" lineHeight="1.3"  sample="The quick brown fox jumps over." />
            <TypeSpecimen label="Body L"  size="18px"  weight="400" tracking="0"        lineHeight="1.6"  sample="The quick brown fox jumps over the lazy dog." />
            <TypeSpecimen label="Body M"  size="16px"  weight="400" tracking="0"        lineHeight="1.6"  sample="The quick brown fox jumps over the lazy dog." />
            <TypeSpecimen label="Caption" size="12px"  weight="400" tracking="0.02em"   lineHeight="1.5"  sample="The quick brown fox jumps over the lazy dog." />
          </div>
        </section>

        {/* ── 07. Grid System ──────────────────────────────── */}
        <section className="py-24" style={{ background: `${AQUA}06` }}>
          <div className="max-w-7xl mx-auto px-6">
            <SectionHead
              num="07 / Grid System"
              title="12-Column, Fluid & Fixed"
              subtitle="NEO's grid is the geometric foundation of all visual elements. Two grid types — fluid and fixed — both use breakpoints to adapt between viewport sizes, standardised across NEO, Workbench, ART, and PIP."
            />
            <GridViz />
            <div className="mt-8 grid md:grid-cols-3 gap-5">
              {[
                { title: 'Fluid Grid',   desc: 'Column widths scale proportionally. Columns maintain their count while width adjusts to viewport.' },
                { title: 'Fixed Grid',   desc: 'The grid container has a fixed max-width. Margins absorb the additional viewport space at wider screens.' },
                { title: 'Breakpoints', desc: '1280px (standard) · 1366px · 1440px · 1920px. All platforms align to the same grid for cross-product coherence.' },
              ].map(({ title, desc }) => (
                <div key={title} className="rounded-2xl border border-[#0D0A1A]/08 bg-white p-6">
                  <h3 className="font-bold text-[#0D0A1A] mb-2 text-sm">{title}</h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'rgba(13,10,26,0.55)' }}>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 08. Component Atoms ──────────────────────────── */}
        <section className="max-w-7xl mx-auto px-6 py-24">
          <SectionHead
            num="08 / Components"
            title="Atomic Design — Individual Atoms"
            subtitle="250+ components built on atomic principles. Each atom is designed with all states documented — default, hover, selected, focused, disabled — in both light and dark modes."
          />

          {/* Tab selector */}
          <div className="flex gap-1 p-1 rounded-2xl mb-10 w-fit border border-[#0D0A1A]/08 bg-white">
            {COMP_TABS.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="px-5 py-2 rounded-xl text-xs font-bold transition-all duration-200"
                style={{
                  background: activeTab === tab ? GRAD : 'transparent',
                  color: activeTab === tab ? 'white' : 'rgba(13,10,26,0.50)',
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Atom showcase */}
          <div className="rounded-2xl border border-[#0D0A1A]/08 bg-white overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
                className="p-10"
              >

                {activeTab === 'Buttons' && (
                  <div className="space-y-10">
                    {/* Primary + variants */}
                    {[
                      { label: 'Default',   color: ROYAL,   rows: ['Primary', 'Secondary', 'Ghost', 'Disabled'] },
                      { label: 'Violet',    color: VIOLET,  rows: ['Primary', 'Secondary', 'Ghost', 'Disabled'] },
                      { label: 'Aqua',      color: '#0891b2', rows: ['Primary', 'Secondary', 'Ghost', 'Disabled'] },
                    ].map(({ label, color, rows }) => (
                      <div key={label}>
                        <p className="text-[10px] font-black tracking-[0.2em] uppercase mb-4" style={{ color: `${color}80` }}>{label}</p>
                        <div className="flex flex-wrap gap-4">
                          {rows.map((v, i) => (
                            <div key={v} className="flex flex-col items-center gap-2">
                              <button className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shrink-0"
                                style={{
                                  background: i === 0 ? GRAD : i === 3 ? '#E8E8E8' : 'transparent',
                                  color: i === 0 ? 'white' : i === 3 ? '#A0A0A0' : color,
                                  border: i === 1 ? `1.5px solid ${color}` : i === 2 ? `1.5px solid ${color}40` : 'none',
                                  cursor: i === 3 ? 'not-allowed' : 'pointer',
                                }}>
                                {v}
                              </button>
                              <span className="text-[9px]" style={{ color: 'rgba(13,10,26,0.35)' }}>{v}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'Chips' && (
                  <div className="space-y-8">
                    {[
                      { label: 'Default / Royal Violet', color: ROYAL },
                      { label: 'Blue',                   color: '#0050CA' },
                      { label: 'Aquamarine',             color: '#0891b2' },
                      { label: 'Neon Pink',              color: '#FF3AB3' },
                    ].map(({ label, color }) => (
                      <div key={label}>
                        <p className="text-[10px] font-black tracking-[0.2em] uppercase mb-4" style={{ color: `${color}80` }}>{label}</p>
                        <div className="flex flex-wrap gap-3">
                          <Chip label="Unselected" color={color} />
                          <Chip label="Selected" selected color={color} />
                          <Chip label="Dashboard" selected color={color} />
                          <Chip label="Analytics" color={color} />
                          <Chip label="Reports" selected color={color} />
                          <Chip label="Settings" color={color} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'Radio' && (
                  <div className="space-y-10">
                    {[
                      { label: 'Royal Violet', color: ROYAL  },
                      { label: 'Blue',         color: '#0050CA' },
                      { label: 'Neon Pink',    color: '#FF3AB3' },
                    ].map(({ label, color }) => (
                      <div key={label}>
                        <p className="text-[10px] font-black tracking-[0.2em] uppercase mb-6" style={{ color: `${color}80` }}>{label}</p>
                        <div className="flex gap-10">
                          <Radio state="default"  color={color} />
                          <Radio state="hover"    color={color} />
                          <Radio state="selected" color={color} />
                          <Radio state="disabled" color={color} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'Avatars' && (
                  <div className="space-y-10">
                    <div>
                      <p className="text-[10px] font-black tracking-[0.2em] uppercase mb-8" style={{ color: `${ROYAL}80` }}>Circular Avatars — All Sizes</p>
                      <div className="flex items-end gap-10 flex-wrap">
                        <Avatar size={80} initials="GK" bg={GRAD} />
                        <Avatar size={64} initials="RM" bg="linear-gradient(135deg,#0050CA,#68CEDB)" />
                        <Avatar size={48} initials="NP" bg="linear-gradient(135deg,#FF3AB3,#FF8C00)" />
                        <Avatar size={40} initials="AK" bg="linear-gradient(135deg,#460073,#7215BE)" />
                        <Avatar size={32} initials="SK" bg="linear-gradient(135deg,#0891b2,#68CEDB)" />
                        <Avatar size={24} initials="MJ" bg={GRAD} />
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] font-black tracking-[0.2em] uppercase mb-8" style={{ color: `${ROYAL}80` }}>Monogram Variants</p>
                      <div className="flex items-center gap-6 flex-wrap">
                        {['GK', 'RM', 'NP', 'AK', 'SK', 'MJ', 'PT'].map((init, i) => {
                          const colors = [GRAD, `linear-gradient(135deg,#0050CA,#68CEDB)`, `linear-gradient(135deg,#FF3AB3,#FF8C00)`, `linear-gradient(135deg,#460073,#7215BE)`, `linear-gradient(135deg,#0891b2,#68CEDB)`, GRAD, `linear-gradient(135deg,#7500C0,#A100FF)`];
                          return <Avatar key={init} size={44} initials={init} bg={colors[i % colors.length]} />;
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* ── 09. Impact ───────────────────────────────────── */}
        <section className="py-24" style={{ background: '#0D0A1A' }}>
          <div className="max-w-7xl mx-auto px-6">

            {/* Heading — white on dark */}
            <div className="mb-14">
              <div className="flex items-center gap-4 mb-5">
                <span className="text-xs font-bold tracking-[0.25em] uppercase" style={{ color: AQUA }}>09 / Impact</span>
                <div className="h-px flex-1 bg-white/08" />
              </div>
              <h2 className="mb-4 text-white" style={{ fontSize: 'clamp(2rem,5vw,3rem)', fontWeight: 700, lineHeight: 1.15 }}>
                Scale & Adoption
              </h2>
              <p className="text-white/45 text-lg max-w-3xl leading-relaxed">
                NEO shipped across four major COMPANY enterprise products and is actively maintained as the single source of truth for design and development decisions.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
              {[
                { value: '250+', label: 'Components shipped' },
                { value: 'WCAG AA', label: 'Accessibility standard' },
                { value: '4',     label: 'Developer frameworks' },
                { value: '4+',    label: 'Enterprise products' },
              ].map(({ value, label }) => (
                <div key={label} className="rounded-2xl border border-white/07 p-6 text-center" style={{ background: 'rgba(255,255,255,0.04)' }}>
                  <div className="font-black mb-1" style={{ fontSize: 'clamp(1.75rem,4vw,2.5rem)', backgroundImage: GRAD, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                    {value}
                  </div>
                  <div className="text-xs font-medium text-white/40">{label}</div>
                </div>
              ))}
            </div>

            {/* Platform tiles */}
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 mb-14">
              {[
                { name: 'NEO Console',          desc: 'Primary design surface — 1280px standard grid, dark + light', color: VIOLET },
                { name: 'Workbench',             desc: 'Analytical workspace — data-heavy components, table patterns',  color: '#0050CA' },
                { name: 'ART',                   desc: 'Reporting tool — chart components, export views',               color: AQUA },
                { name: 'PIP / GCC',             desc: 'Process platform — form components, wizard flows',              color: '#FF3AB3' },
              ].map(({ name, desc, color }) => (
                <div key={name} className="rounded-2xl border border-white/07 p-5" style={{ background: 'rgba(255,255,255,0.04)' }}>
                  <div className="w-2 h-2 rounded-full mb-4" style={{ background: color }} />
                  <h3 className="text-white font-bold text-sm mb-2">{name}</h3>
                  <p className="text-white/40 text-xs leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>

            {/* Developer frameworks */}
            <div>
              <p className="text-[10px] font-black tracking-[0.22em] uppercase text-white/30 mb-5">Developer Frameworks</p>
              <div className="flex flex-wrap gap-3">
                {['Angular', 'React', 'HTML', 'CSS', 'Storybook', 'Figma Tokens'].map(fw => (
                  <div key={fw} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 text-sm font-medium text-white/55"
                    style={{ background: 'rgba(255,255,255,0.05)' }}>
                    <CheckCircle className="w-3.5 h-3.5" style={{ color: AQUA }} />
                    {fw}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 10. Reflection & Learnings ───────────────────── */}
        <section className="max-w-7xl mx-auto px-6 py-24">
          <SectionHead
            num="10 / Reflection & Learnings"
            title="Honest Retrospective"
            subtitle="Building a design system at enterprise scale is humbling. This section captures what genuinely worked, where we fell short, the lessons we're carrying forward, and what comes next for NEO."
          />

          {/* ── What Worked / What to Improve ── */}
          <div className="grid md:grid-cols-2 gap-6 mb-16">

            {/* What Worked */}
            <div className="rounded-2xl border border-[#0D0A1A]/08 bg-white overflow-hidden">
              <div className="px-7 py-5 border-b border-[#0D0A1A]/06 flex items-center gap-3"
                style={{ background: 'rgba(34,197,94,0.05)' }}>
                <div className="w-8 h-8 rounded-xl flex items-center justify-center text-sm" style={{ background: 'rgba(34,197,94,0.12)' }}>✓</div>
                <h3 className="font-bold text-[#0D0A1A]" style={{ fontSize: '1rem' }}>What Worked Well</h3>
              </div>
              <ul className="p-7 space-y-5">
                {[
                  {
                    title: 'Token-first architecture',
                    desc: 'Starting with tokens before components meant every component was consistent by default. Cross-platform parity came for free instead of being retrofitted.',
                  },
                  {
                    title: 'Audit before design',
                    desc: 'Running a full product audit in week one gave us evidence to push back on scope creep and justify every decision. The data silenced opinion debates.',
                  },
                  {
                    title: 'Shipping Figma kit + Storybook in parallel',
                    desc: 'Releasing design and code simultaneously meant no lag between design and implementation. Teams could adopt on day one — not wait months for the code to catch up.',
                  },
                  {
                    title: 'Dark mode from the start',
                    desc: 'The upfront investment in dual-mode design saved an estimated 6 weeks of retrofitting. Every new component comes in both modes automatically.',
                  },
                ].map(({ title, desc }) => (
                  <li key={title} className="flex gap-4">
                    <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ background: '#22c55e' }} />
                    <div>
                      <p className="text-sm font-semibold text-[#0D0A1A] mb-1">{title}</p>
                      <p className="text-xs leading-relaxed" style={{ color: 'rgba(13,10,26,0.55)' }}>{desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* What to Improve */}
            <div className="rounded-2xl border border-[#0D0A1A]/08 bg-white overflow-hidden">
              <div className="px-7 py-5 border-b border-[#0D0A1A]/06 flex items-center gap-3"
                style={{ background: 'rgba(245,158,11,0.05)' }}>
                <div className="w-8 h-8 rounded-xl flex items-center justify-center text-sm" style={{ background: 'rgba(245,158,11,0.12)' }}>△</div>
                <h3 className="font-bold text-[#0D0A1A]" style={{ fontSize: '1rem' }}>What to Improve</h3>
              </div>
              <ul className="p-7 space-y-5">
                {[
                  {
                    title: 'Documentation lagged component delivery',
                    desc: 'We shipped components faster than we could document them. Teams in early adoption had to reverse-engineer usage from the Figma file — a failure mode we should have anticipated.',
                  },
                  {
                    title: 'Contribution process was too slow at launch',
                    desc: 'The peer review cycle took 3+ weeks for new components in the first quarter. Teams bypassed the system rather than wait. We needed a faster lane for low-risk atoms.',
                  },
                  {
                    title: 'Responsive breakpoints underspecified',
                    desc: 'The initial token set was optimised for 1280–1920px desktop. When teams needed 768px tablet layouts, there were no tokens or grid guidance — causing inconsistency between products.',
                  },
                  {
                    title: 'No stakeholder adoption dashboard',
                    desc: 'We couldn\'t quantify adoption until months after launch. Without usage metrics, it was hard to prioritise which components needed improvement or more documentation.',
                  },
                ].map(({ title, desc }) => (
                  <li key={title} className="flex gap-4">
                    <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ background: '#f59e0b' }} />
                    <div>
                      <p className="text-sm font-semibold text-[#0D0A1A] mb-1">{title}</p>
                      <p className="text-xs leading-relaxed" style={{ color: 'rgba(13,10,26,0.55)' }}>{desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ── Key Learnings ── */}
          <div className="mb-16">
            <p className="text-[10px] font-black tracking-[0.22em] uppercase mb-6" style={{ color: `${ROYAL}80` }}>Key Learnings</p>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                {
                  num: '01',
                  learning: 'A design system is a product, not a project',
                  detail: 'We treated it like a project with a delivery date. Midway through, we realised it needs product thinking — backlog, roadmap, versioning, and a team that owns it long-term. The moment the "launch" mindset crept in, adoption stalled.',
                  color: ROYAL,
                },
                {
                  num: '02',
                  learning: 'Token naming is the hardest problem in design systems',
                  detail: 'Getting token names wrong costs months. Bad names like `color-purple-500` describe the value, not the intent. Semantic names like `color-brand-primary` outlive any colour change. We had to rename 40+ tokens after launch — a painful migration.',
                  color: '#0050CA',
                },
                {
                  num: '03',
                  learning: 'Adoption requires evangelism, not just delivery',
                  detail: '"Build it and they will come" doesn\'t hold at enterprise scale. The teams that adopted fastest were the ones we showed up for — joining their sprint reviews, pairing on the first implementation, and answering Slack questions at 11pm.',
                  color: AQUA,
                },
                {
                  num: '04',
                  learning: 'The design-dev gap lives in the handoff, not the design',
                  detail: 'We assumed close Figma fidelity would solve implementation inconsistency. It didn\'t. The real gap was in how components were specced — spacing values, interaction states, and edge cases weren\'t explicit enough. Storybook closed this faster than any annotation.',
                  color: '#22c55e',
                },
              ].map(({ num, learning, detail, color }) => (
                <div key={num} className="rounded-2xl border border-[#0D0A1A]/08 bg-white p-7">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-xs font-black shrink-0"
                      style={{ background: `linear-gradient(135deg,${color},${color}99)` }}>
                      {num}
                    </div>
                    <h3 className="font-bold text-[#0D0A1A] leading-snug" style={{ fontSize: '0.95rem' }}>{learning}</h3>
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: 'rgba(13,10,26,0.55)' }}>{detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── Next Steps ── */}
          <div>
            <p className="text-[10px] font-black tracking-[0.22em] uppercase mb-6" style={{ color: `${ROYAL}80` }}>Next Steps — NEO Roadmap</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  horizon: 'Q3 2025',
                  title: 'Mobile Components',
                  desc: 'Extend NEO to native iOS and Android. Initial scope: navigation, forms, cards, and modals — the highest-frequency patterns from the mobile audit.',
                  color: VIOLET,
                  status: 'In Scoping',
                },
                {
                  horizon: 'Q4 2025',
                  title: 'Motion Library',
                  desc: 'A standardised animation token set and interaction pattern library — covering transitions, loading states, skeleton screens, and micro-interactions.',
                  color: '#0050CA',
                  status: 'In Planning',
                },
                {
                  horizon: 'Q1 2026',
                  title: 'Adoption Dashboard',
                  desc: 'A real-time usage dashboard surfacing which components are used, which are ignored, and where teams are building outside the system.',
                  color: AQUA,
                  status: 'Discovery',
                },
                {
                  horizon: 'Q2 2026',
                  title: 'AI-Assisted Docs',
                  desc: 'Using LLMs to auto-generate first-draft documentation from component source code, reducing the documentation lag that slowed adoption in v1.',
                  color: '#22c55e',
                  status: 'Exploring',
                },
              ].map(({ horizon, title, desc, color, status }) => (
                <div key={title} className="rounded-2xl border border-[#0D0A1A]/08 bg-white p-6 flex flex-col hover:shadow-sm transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[9px] font-mono font-bold" style={{ color: `${color}90` }}>{horizon}</span>
                    <span className="text-[9px] font-black tracking-[0.15em] uppercase px-2.5 py-1 rounded-full"
                      style={{ background: `${color}12`, color }}>
                      {status}
                    </span>
                  </div>
                  <div className="w-8 h-1 rounded-full mb-4" style={{ background: `linear-gradient(90deg,${color},${color}60)` }} />
                  <h3 className="font-bold text-[#0D0A1A] mb-2" style={{ fontSize: '0.9rem' }}>{title}</h3>
                  <p className="text-xs leading-relaxed flex-1" style={{ color: 'rgba(13,10,26,0.55)' }}>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
