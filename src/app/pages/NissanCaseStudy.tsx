import React, { useState } from 'react';
import { Link } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft, CheckCircle, ChevronRight,
  AlertTriangle, Clock, FileCheck, Users, Car, BarChart3,
} from 'lucide-react';

/* ── Screen imports — full 15-screen flow ────────────────────────── */
import imgLogin        from '../../imports/1_Login.webp';
import imgHome         from '../../imports/02_Home.webp';
import imgAssignLead   from '../../imports/03_Assign_Lead.webp';
import imgPending      from '../../imports/4_Pending_Leads.webp';
import imgEvaluated    from '../../imports/5_Evaluated_Leads.webp';
import imgVehicle      from '../../imports/6_Evaluate_01_Vehicle_Details.webp';
import imgExterior     from '../../imports/6_Evaluate_02_Exteriors.webp';
import imgExtPopup     from '../../imports/6_Evaluate_02_Exteriors_pop-up.webp';
import imgHood         from '../../imports/6_Evaluate_03_Under_the_Hood.webp';
import imgInterior     from '../../imports/6_Evaluate_04_Interior.webp';
import imgUnderBody    from '../../imports/6_Evaluate_05_Under_Body.webp';
import imgRoadTest     from '../../imports/6_Evaluate_06_Road_Test.webp';
import imgAccessories  from '../../imports/6_Evaluate_07_Screen-7_Accessories.webp';
import imgMaintenance  from '../../imports/6_Evaluate_08__Periodic_Maintenance.webp';
import imgFinalScreen  from '../../imports/6_Evaluate_09_Final_Screen.webp';

/* ── Tokens ─────────────────────────────────────────────────────── */
const RED      = '#C41230';
const RED_DARK = '#8B0C1E';
const GRAD     = `linear-gradient(135deg,${RED},${RED_DARK})`;

/* ── Phone frame ─────────────────────────────────────────────────── */
const Phone = ({ src, alt, width = 176 }: { src: string; alt: string; width?: number }) => (
  <div
    className="relative rounded-[32px] border-[3px] border-[#1a1a1c] bg-[#1a1a1c] overflow-hidden shadow-2xl shrink-0"
    style={{ width }}
  >
    <div className="absolute top-[9px] left-1/2 -translate-x-1/2 w-10 h-[5px] bg-[#1a1a1c] rounded-full z-10" />
    <img src={src} alt={alt} style={{ width: '100%', height: 'auto', display: 'block' }} />
    <div className="absolute bottom-[7px] left-1/2 -translate-x-1/2 w-12 h-[3.5px] bg-white/45 rounded-full" />
  </div>
);

/* ── Section heading ─────────────────────────────────────────────── */
const SectionHead = ({ num, title, subtitle }: { num: string; title: string; subtitle: string }) => (
  <div className="mb-14">
    <div className="flex items-center gap-4 mb-5">
      <span className="text-xs font-bold tracking-[0.25em] uppercase" style={{ color: RED }}>{num}</span>
      <div className="h-px flex-1" style={{ background: `linear-gradient(to right,${RED}50,transparent)` }} />
    </div>
    <h2 className="mb-4" style={{ fontSize: 'clamp(2rem,5vw,3rem)', fontWeight: 700, fontFamily: "'proxima-nova','Nunito Sans',sans-serif", color: '#1A1A1A', lineHeight: 1.15 }}>
      {title}
    </h2>
    <p className="text-lg text-[#1A1A1A]/55 max-w-3xl leading-relaxed">{subtitle}</p>
  </div>
);

/* ── Complete 15-screen flow gallery ─────────────────────────────── */
const ALL_SCREENS = [
  { src: imgLogin,       label: 'Login',                step: '01' },
  { src: imgHome,        label: 'Home Dashboard',       step: '02' },
  { src: imgAssignLead,  label: 'Assign Lead',           step: '03' },
  { src: imgPending,     label: 'Pending Leads',         step: '04' },
  { src: imgEvaluated,   label: 'Evaluated Leads',       step: '05' },
  { src: imgVehicle,     label: 'Vehicle Details',       step: '06' },
  { src: imgExterior,    label: 'Exterior Check',        step: '07' },
  { src: imgExtPopup,    label: 'Defect Selection',      step: '08' },
  { src: imgHood,        label: 'Under the Hood',        step: '09' },
  { src: imgInterior,    label: 'Interior',              step: '10' },
  { src: imgUnderBody,   label: 'Under Body',            step: '11' },
  { src: imgRoadTest,    label: 'Road Test',             step: '12' },
  { src: imgAccessories, label: 'Accessories',           step: '13' },
  { src: imgMaintenance, label: 'Periodic Maintenance',  step: '14' },
  { src: imgFinalScreen, label: 'Price Calculation',     step: '15' },
];

/* ── Phase groups for the screens showcase ───────────────────────── */
const PHASE_GROUPS = [
  {
    label: 'Onboarding',        color: '#C41230', indices: [0],
    desc: 'Branded entry point',
  },
  {
    label: 'Lead Management',   color: '#7c3aed', indices: [1, 2, 3, 4],
    desc: 'Assign, track, review',
  },
  {
    label: '8-Step Evaluation', color: '#0891b2', indices: [5, 6, 7, 8, 9, 10, 11, 12, 13],
    desc: 'Structured inspection flow',
  },
  {
    label: 'Price Output',      color: '#22c55e', indices: [14],
    desc: 'Transparent valuation',
  },
];

/* ── All 8 evaluation steps ──────────────────────────────────────── */
const EVAL_STEPS = [
  {
    num: '01', label: 'Vehicle Details',     color: '#C41230', src: imgVehicle,
    headline: 'Start with the basics',
    desc: 'Make, model, variant, registration, RC availability, and chassis number captured upfront. Customer details logged. Photo uploads of RC and chassis plate are mandatory before advancing.',
  },
  {
    num: '02', label: 'Exterior',            color: '#b45309', src: imgExterior,
    headline: 'Part-by-part walkthrough',
    desc: 'Car viewed from Top, Front, Right, Left, and Rear. Each view has a standardised part list. Tapping any part opens a defect bottom-sheet: Deep Scratch, Repainted, Latch not Working, Damage, or OK.',
  },
  {
    num: '03', label: 'Under the Hood',      color: '#0891b2', src: imgHood,
    headline: 'Engine bay assessment',
    desc: 'Battery, Engine Coolant, Radiator, Master Cylinder, Condenser, Apron, Cooling Fan, and Engine Oil checked in a two-column list. Engine Room photo required. Refurbishment cost input per section.',
  },
  {
    num: '04', label: 'Interior',            color: '#7c3aed', src: imgInterior,
    headline: 'Cabin & controls',
    desc: 'Key Switch, Seat, Steering Wheel, Rear View Mirrors, Stereo, Headlight/Fog Light, Dashboard, Window Regulator, and Instrument Panel. Dashboard and Rear Seat photos uploaded before advancing.',
  },
  {
    num: '05', label: 'Under Body',          color: '#059669', src: imgUnderBody,
    headline: 'Chassis & drivetrain',
    desc: 'Under Body Flooring, Steering System, Fuel & Emission, Transmission & Brakes checked. Two mandatory under-body photos (Front + Rear) document chassis condition for pricing transparency.',
  },
  {
    num: '06', label: 'Road Test',           color: '#ea580c', src: imgRoadTest,
    headline: 'Dynamic performance check',
    desc: 'Engine, Brakes, Transmission, AC & Heater, Wheel Bearing & Differential, Suspension, and Steering assessed during a live road test. Refurbishment cost captured for mechanical corrections.',
  },
  {
    num: '07', label: 'Accessories',         color: '#d97706', src: imgAccessories,
    headline: 'Extra-fitted valuation',
    desc: 'All non-standard accessories — Air Conditioner, Stereo, Alloy Wheels, Fog Lamps, Door Moulding — individually costed. Running total shown in real time. Photos of high-value accessories required.',
  },
  {
    num: '08', label: 'Maintenance',         color: '#6366f1', src: imgMaintenance,
    headline: 'Service history',
    desc: 'Vehicle Service history, Exterior Cleaning, and Interior Cleaning checked. The final step before the system calculates the full evaluation and generates the Buying Price Calculation report.',
  },
];

/* ══════════════════════════════════════════════════════════════════
   PAGE
════════════════════════════════════════════════════════════════════ */
export default function NissanCaseStudy() {
  const [evalStep, setEvalStep] = useState(0);
  const step = EVAL_STEPS[evalStep];

  return (
    <div style={{ fontFamily: "'proxima-nova','Nunito Sans',sans-serif" }}>

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ background: GRAD, minHeight: '85vh' }}>
        <div className="absolute inset-0 pointer-events-none opacity-[0.05]"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h60v60H0z' fill='none' stroke='white' strokeWidth='0.5'/%3E%3C/svg%3E")`, backgroundSize: '60px 60px' }} />

        <div className="max-w-7xl mx-auto px-6 pt-16 pb-0 relative z-10">
          <Link to="/" className="inline-flex items-center gap-2 text-white/55 hover:text-white text-xs font-semibold tracking-widest uppercase mb-12 transition-colors">
            <ArrowLeft className="w-3 h-3" /> Portfolio
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-end">
            {/* Copy */}
            <div className="pb-16 lg:pb-24">
              <div className="flex flex-wrap gap-2 mb-8">
                {['Mobile App', 'UX / UI Design', 'Automotive'].map(t => (
                  <span key={t} className="px-3 py-1.5 rounded-full text-[10px] font-black tracking-[0.18em] uppercase text-white bg-white/15 border border-white/20">{t}</span>
                ))}
              </div>
              <h1 style={{ fontWeight: 900, fontSize: 'clamp(2.75rem,9vw,6rem)', lineHeight: 1.0, letterSpacing: '-0.03em', color: 'white' }}>
                Nissan<br /><span style={{ opacity: 0.88 }}>Intelligent</span><br /><span style={{ opacity: 0.72 }}>Choice.</span>
              </h1>
              <p className="mt-7 text-white/70 text-lg leading-relaxed max-w-lg">
                Digitising Mahindra First Choice's used car evaluation process — bringing transparency, speed, and consistency to certified pre-owned inspections across the dealership network.
              </p>
              <div className="inline-flex items-center gap-5 mt-10 px-6 py-4 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-sm">
                <div>
                  <div style={{ fontSize: '2.25rem', fontWeight: 900, color: 'white', lineHeight: 1 }}>30%</div>
                  <div className="text-white/60 text-xs mt-1">reduction in offline errors</div>
                </div>
                <div className="w-px h-12 bg-white/20" />
                <div>
                  <div style={{ fontSize: '2.25rem', fontWeight: 900, color: 'white', lineHeight: 1 }}>8</div>
                  <div className="text-white/60 text-xs mt-1">evaluation steps</div>
                </div>
                <div className="w-px h-12 bg-white/20" />
                <div>
                  <div style={{ fontSize: '2.25rem', fontWeight: 900, color: 'white', lineHeight: 1 }}>15</div>
                  <div className="text-white/60 text-xs mt-1">app screens</div>
                </div>
              </div>
            </div>

            {/* Phone trio */}
            <div className="relative flex items-end justify-center gap-5 pb-0">
              <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% 80%,rgba(255,255,255,0.08),transparent 65%)' }} />
              <div style={{ transform: 'translateY(16px)', opacity: 0.80 }}><Phone src={imgLogin} alt="Login" width={150} /></div>
              <div style={{ transform: 'translateY(0px)' }}><Phone src={imgAssignLead} alt="Assign Lead" width={178} /></div>
              <div style={{ transform: 'translateY(16px)', opacity: 0.80 }}><Phone src={imgExterior} alt="Exterior inspection" width={150} /></div>
              <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none" style={{ background: `linear-gradient(to bottom,transparent,${RED_DARK})` }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── Context strip ────────────────────────────────────── */}
      <div className="border-b border-[#1A1A1A]/08 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-[#1A1A1A]/06">
            {[
              { label: 'Role',     value: 'Lead UX/UI Designer' },
              { label: 'Client',   value: 'Mahindra First Choice' },
              { label: 'Brand',    value: 'Nissan Intelligent Choice' },
              { label: 'Platform', value: 'Android / iOS Mobile App' },
            ].map(({ label, value }) => (
              <div key={label} className="px-6 py-5">
                <div className="text-[10px] text-[#1A1A1A]/40 font-medium tracking-widest uppercase mb-1">{label}</div>
                <div className="text-xs font-semibold text-[#1A1A1A]">{value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <main className="pb-40 bg-[#fafafa]">

        {/* ── 01. The Problem ──────────────────────────────────── */}
        <section className="max-w-7xl mx-auto px-6 py-24">
          <SectionHead
            num="01 / The Problem"
            title="Paper. Errors. Zero Transparency."
            subtitle="Used car evaluation at Mahindra First Choice was fully manual. Inspectors filled paper checklists on-site, submitted physical forms to the branch, and errors only surfaced after significant back-and-forth — hours or days later."
          />
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: AlertTriangle, color: '#ef4444', title: '30% Offline Error Rate', desc: 'Missed fields, illegible handwriting, and ambiguous defect descriptions forced the pricing team to call inspectors back for clarification before every valuation.' },
              { icon: Clock,         color: '#f59e0b', title: '24–48hr Turnaround',     desc: 'Evaluation reports had to physically travel from site to branch. Customers waited days for a price — and many walked away to faster competitors.' },
              { icon: FileCheck,     color: '#6366f1', title: 'No Audit Trail',          desc: 'If a customer disputed a valuation, there was no documented evidence. Inconsistent inspector standards meant the same car got different prices.' },
            ].map(({ icon: Icon, color, title, desc }) => (
              <div key={title} className="rounded-2xl border border-[#1A1A1A]/08 bg-white p-7 hover:border-[#1A1A1A]/15 hover:shadow-sm transition-all">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5" style={{ background: `${color}10` }}>
                  <Icon className="w-5 h-5" style={{ color }} />
                </div>
                <h3 className="font-bold text-[#1A1A1A] mb-2" style={{ fontSize: '0.95rem' }}>{title}</h3>
                <p className="text-sm text-[#1A1A1A]/55 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── 02. Solution ─────────────────────────────────────── */}
        <section className="py-24" style={{ background: `${RED}04` }}>
          <div className="max-w-7xl mx-auto px-6">
            <SectionHead
              num="02 / The Solution"
              title="One App. Three Workflows."
              subtitle="The app gives inspectors a complete digital workflow — from receiving a lead to submitting a structured 8-step evaluation — with every field enforced, every photo required, and pricing calculated automatically at the end."
            />
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { num: '01', icon: Users,    color: RED,       title: 'Lead Management',          src: imgAssignLead,
                  points: ['Assigned leads pushed from HQ to inspector', 'Vehicle, KMs, and registration visible upfront', 'Reschedule, decline, or begin evaluation in one tap'] },
                { num: '02', icon: Car,      color: '#0891b2', title: '8-Step Digital Evaluation', src: imgVehicle,
                  points: ['Vehicle → Exterior → Hood → Interior → Under Body → Road Test → Accessories → Maintenance', 'Standardised defect taxonomy per part', 'Mandatory photo evidence at every stage'] },
                { num: '03', icon: BarChart3, color: '#7c3aed', title: 'Transparent Pricing',      src: imgFinalScreen,
                  points: ['Condition graded automatically from inspection inputs', 'Indian Blue Book matrix pricing applied', 'Correction factors (mileage, accessories, refurbishment) shown line by line'] },
              ].map(({ num, icon: Icon, color, title, src, points }) => (
                <div key={num} className="flex flex-col rounded-2xl border border-[#1A1A1A]/08 bg-white overflow-hidden hover:shadow-md transition-all">
                  <div className="flex justify-center items-end pt-7 px-8 pb-0" style={{ background: `${color}07` }}>
                    <div className="relative rounded-t-2xl overflow-hidden border-t-2 border-x-2 border-[#d0d0d4] shadow-md" style={{ width: 130 }}>
                      <img src={src} alt={title} style={{ width: '100%', height: 'auto', display: 'block' }} />
                    </div>
                  </div>
                  <div className="p-6 flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-black shrink-0" style={{ background: color }}>{num}</div>
                      <h3 className="font-bold text-[#1A1A1A]" style={{ fontSize: '0.9rem' }}>{title}</h3>
                    </div>
                    <ul className="space-y-2.5">
                      {points.map(p => (
                        <li key={p} className="flex items-start gap-2.5 text-xs text-[#1A1A1A]/55 leading-relaxed">
                          <CheckCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color }} />{p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 03. All 15 Screens — Bento ──────────────────────── */}
        <section className="py-24" style={{ background: '#0d0d11' }}>
          <div className="max-w-7xl mx-auto px-6">

            {/* Heading */}
            <div className="mb-12">
              <div className="flex items-center gap-4 mb-5">
                <span className="text-xs font-bold tracking-[0.25em] uppercase" style={{ color: RED }}>03 / App Screens</span>
                <div className="h-px flex-1 bg-white/08" />
              </div>
              <h2 className="mb-3 text-white" style={{ fontSize: 'clamp(2rem,5vw,3rem)', fontWeight: 700, fontFamily: "'proxima-nova','Nunito Sans',sans-serif", lineHeight: 1.15 }}>
                All 15 Screens
              </h2>
              <p className="text-white/40 text-base max-w-2xl leading-relaxed">
                The complete inspector journey grouped into four phases — from onboarding through the 8-step evaluation to the final automated valuation.
              </p>
            </div>

            <div className="space-y-4">

              {/* ── Phase A: Onboarding + Lead Management (5 screens) ── */}
              <div className="rounded-3xl overflow-hidden border border-white/06" style={{ background: 'rgba(196,18,48,0.07)' }}>
                <div className="flex items-center gap-3 px-6 py-3.5 border-b border-white/05">
                  <div className="w-2 h-2 rounded-full" style={{ background: RED }} />
                  <span className="text-[10px] font-black tracking-[0.2em] uppercase" style={{ color: RED }}>Onboarding · Lead Management</span>
                  <span className="text-white/25 text-[10px]">· 5 screens</span>
                </div>
                {/* 4-col bento: Login spans 2 rows left, 2×2 right */}
                <div className="p-5" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10 }}>
                  {/* Login — tall, col 1-2, rows 1-2 */}
                  <div className="rounded-2xl border border-white/07 flex flex-col items-center gap-3 p-4"
                    style={{ gridColumn: '1 / span 2', gridRow: '1 / span 2', background: 'rgba(255,255,255,0.025)' }}>
                    <div className="flex justify-between items-center w-full">
                      <span className="text-[9px] font-mono font-bold" style={{ color: `${RED}90` }}>01</span>
                      <span className="text-[9px] text-white/30">Login</span>
                    </div>
                    <div className="rounded-[22px] overflow-hidden border-[2.5px] border-[#2e2e32] shadow-2xl" style={{ width: 148 }}>
                      <img src={imgLogin} alt="Login" style={{ width: '100%', height: 'auto', display: 'block' }} />
                    </div>
                  </div>
                  {/* Home */}
                  {[
                    { src: imgHome,       step: '02', label: 'Home'          },
                    { src: imgAssignLead, step: '03', label: 'Assign Lead'   },
                    { src: imgPending,    step: '04', label: 'Pending Leads' },
                    { src: imgEvaluated,  step: '05', label: 'Evaluated'     },
                  ].map(s => (
                    <div key={s.step} className="rounded-2xl border border-white/06 flex flex-col items-center gap-2.5 p-3"
                      style={{ background: 'rgba(255,255,255,0.02)' }}>
                      <div className="flex justify-between items-center w-full">
                        <span className="text-[8px] font-mono font-bold" style={{ color: `${RED}70` }}>{s.step}</span>
                        <span className="text-[8px] text-white/25">{s.label}</span>
                      </div>
                      <div className="rounded-[18px] overflow-hidden border-[2px] border-[#2a2a2e] shadow-lg" style={{ width: 100 }}>
                        <img src={s.src} alt={s.label} style={{ width: '100%', height: 'auto', display: 'block' }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ── Phase B: 8-Step Evaluation (9 screens) ─────────── */}
              <div className="rounded-3xl overflow-hidden border border-white/06" style={{ background: 'rgba(8,145,178,0.06)' }}>
                <div className="flex items-center gap-3 px-6 py-3.5 border-b border-white/05">
                  <div className="w-2 h-2 rounded-full bg-[#0891b2]" />
                  <span className="text-[10px] font-black tracking-[0.2em] uppercase text-[#0891b2]">8-Step Evaluation</span>
                  <span className="text-white/25 text-[10px]">· 9 screens</span>
                </div>
                {/* 5-col first row + 4-col second row */}
                <div className="p-5 space-y-3">
                  {/* Row 1: steps 1-5 */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 10 }}>
                    {[
                      { src: imgVehicle,  step: '06', label: 'Vehicle Details' },
                      { src: imgExterior, step: '07', label: 'Exterior'        },
                      { src: imgExtPopup, step: '08', label: 'Defect Select'   },
                      { src: imgHood,     step: '09', label: 'Under the Hood'  },
                      { src: imgInterior, step: '10', label: 'Interior'        },
                    ].map(s => (
                      <div key={s.step} className="rounded-2xl border border-white/06 flex flex-col items-center gap-2.5 p-3"
                        style={{ background: 'rgba(255,255,255,0.02)' }}>
                        <div className="flex justify-between items-center w-full">
                          <span className="text-[8px] font-mono font-bold text-[#0891b2]/70">{s.step}</span>
                          <span className="text-[8px] text-white/25">{s.label}</span>
                        </div>
                        <div className="rounded-[16px] overflow-hidden border-[2px] border-[#2a2a2e] shadow-lg w-full">
                          <img src={s.src} alt={s.label} style={{ width: '100%', height: 'auto', display: 'block' }} />
                        </div>
                      </div>
                    ))}
                  </div>
                  {/* Row 2: steps 6-9, Accessories gets extra width */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 2fr 1fr', gap: 10 }}>
                    {[
                      { src: imgUnderBody,   step: '11', label: 'Under Body'  },
                      { src: imgRoadTest,    step: '12', label: 'Road Test'   },
                      { src: imgAccessories, step: '13', label: 'Accessories' },
                      { src: imgMaintenance, step: '14', label: 'Maintenance' },
                    ].map((s, i) => (
                      <div key={s.step} className="rounded-2xl border border-white/06 flex flex-col items-center gap-2.5 p-3"
                        style={{ background: 'rgba(255,255,255,0.02)' }}>
                        <div className="flex justify-between items-center w-full">
                          <span className="text-[8px] font-mono font-bold text-[#0891b2]/70">{s.step}</span>
                          <span className="text-[8px] text-white/25">{s.label}</span>
                        </div>
                        {/* Accessories is in a wider column — constrain phone width */}
                        <div className="rounded-[16px] overflow-hidden border-[2px] border-[#2a2a2e] shadow-lg"
                          style={{ width: i === 2 ? 130 : '100%' }}>
                          <img src={s.src} alt={s.label} style={{ width: '100%', height: 'auto', display: 'block' }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* ── Phase C: Price Output (1 screen, featured) ──────── */}
              <div className="rounded-3xl overflow-hidden border border-white/06" style={{ background: 'rgba(34,197,94,0.06)' }}>
                <div className="flex items-center gap-3 px-6 py-3.5 border-b border-white/05">
                  <div className="w-2 h-2 rounded-full bg-[#22c55e]" />
                  <span className="text-[10px] font-black tracking-[0.2em] uppercase text-[#22c55e]">Price Output</span>
                  <span className="text-white/25 text-[10px]">· 1 screen · Final step</span>
                </div>
                <div className="p-5 flex flex-col md:flex-row items-center gap-10">
                  {/* Phone */}
                  <div className="relative shrink-0">
                    <div className="absolute -inset-8 rounded-full blur-3xl opacity-20 pointer-events-none bg-[#22c55e]" />
                    <div className="relative rounded-[30px] overflow-hidden border-[3px] border-[#2e2e32] shadow-2xl" style={{ width: 180 }}>
                      <img src={imgFinalScreen} alt="Price Calculation" style={{ width: '100%', height: 'auto', display: 'block' }} />
                    </div>
                    <div className="text-center mt-2">
                      <span className="text-[8px] font-mono font-bold text-[#22c55e]/70">15</span>
                      <span className="text-[8px] text-white/25 ml-2">Buying Price Calculation</span>
                    </div>
                  </div>
                  {/* Info */}
                  <div className="space-y-4 max-w-sm">
                    <h3 className="text-white font-bold" style={{ fontSize: '1.15rem' }}>The Final Output</h3>
                    <p className="text-white/45 text-sm leading-relaxed">
                      After completing all 8 inspection steps, the app auto-generates a transparent valuation — vehicle condition graded, Indian Blue Book matrix price applied, and all correction factors listed line by line before the final offer price is shown to the customer.
                    </p>
                    <div className="grid grid-cols-2 gap-3 pt-1">
                      {[
                        { label: 'Matrix Price', value: 'Rs. 2,40,500' },
                        { label: 'Condition',    value: 'Good'          },
                        { label: 'Calculated',   value: 'Rs. 2,49,300' },
                        { label: 'Offered',      value: 'Rs. 2,50,000' },
                      ].map(({ label, value }) => (
                        <div key={label} className="rounded-xl border border-white/08 px-3 py-2.5" style={{ background: 'rgba(255,255,255,0.03)' }}>
                          <div className="text-[9px] text-white/35 uppercase tracking-widest mb-1">{label}</div>
                          <div className="text-sm font-bold text-[#22c55e]">{value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ── 04. Evaluation Flow ──────────────────────────────── */}
        <section className="py-24" style={{ background: `${RED}03` }}>
          <div className="max-w-7xl mx-auto px-6">
            <SectionHead
              num="04 / Evaluation Flow"
              title="The 8-Step Inspection"
              subtitle="Each step uses the same UX pattern — section header with part count, standardised checklist, photo uploads, and per-section refurbishment cost — enforcing completeness before the inspector can advance."
            />

            <div className="grid lg:grid-cols-12 gap-10 items-start">

              {/* Step grid — left (2×4) */}
              <div className="lg:col-span-4">
                <div className="grid grid-cols-2 gap-2.5">
                  {EVAL_STEPS.map((s, idx) => {
                    const isActive = idx === evalStep;
                    return (
                      <button
                        key={idx}
                        onClick={() => setEvalStep(idx)}
                        className="p-3.5 rounded-2xl border text-left transition-all duration-200"
                        style={{
                          background: isActive ? `${s.color}12` : 'white',
                          borderColor: isActive ? `${s.color}50` : 'rgba(26,26,26,0.08)',
                          boxShadow: isActive ? `0 4px 16px ${s.color}18` : 'none',
                        }}
                      >
                        <div className="flex items-center gap-2 mb-1.5">
                          <div className="w-6 h-6 rounded-lg flex items-center justify-center text-[9px] font-black transition-all"
                            style={{ background: isActive ? s.color : 'rgba(26,26,26,0.07)', color: isActive ? 'white' : 'rgba(26,26,26,0.35)' }}>
                            {s.num}
                          </div>
                        </div>
                        <p className="text-[11px] font-semibold leading-tight"
                          style={{ color: isActive ? '#1A1A1A' : 'rgba(26,26,26,0.45)' }}>
                          {s.label}
                        </p>
                        {isActive && (
                          <p className="text-[9px] mt-1 leading-tight" style={{ color: s.color }}>{s.headline}</p>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Phone — center */}
              <div className="lg:col-span-4 flex justify-center">
                <div className="relative">
                  <div className="absolute -inset-10 rounded-full blur-3xl opacity-15 pointer-events-none" style={{ background: step.color }} />
                  <div className="relative rounded-[38px] border-[4px] border-[#1a1a1c] bg-[#1a1a1c] overflow-hidden shadow-2xl" style={{ width: 224 }}>
                    <div className="absolute top-[10px] left-1/2 -translate-x-1/2 w-14 h-[5px] bg-[#1a1a1c] rounded-full z-10" />
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={evalStep}
                        src={step.src}
                        alt={step.label}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.26, ease: [0.4, 0, 0.2, 1] }}
                        style={{ width: '100%', height: 'auto', display: 'block' }}
                      />
                    </AnimatePresence>
                    <div className="absolute bottom-[8px] left-1/2 -translate-x-1/2 w-16 h-[4px] bg-white/50 rounded-full" />
                  </div>
                </div>
              </div>

              {/* Annotation — right */}
              <div className="lg:col-span-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={evalStep}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.26, ease: [0.4, 0, 0.2, 1] }}
                    className="space-y-5"
                  >
                    <span className="inline-block text-[9px] font-black tracking-[0.2em] uppercase px-3 py-1.5 rounded-full"
                      style={{ background: `${step.color}14`, color: step.color, border: `1px solid ${step.color}30` }}>
                      Step {step.num} of 8
                    </span>
                    <h3 style={{ fontWeight: 700, fontSize: '1.4rem', color: '#1A1A1A', lineHeight: 1.2 }}>{step.label}</h3>
                    <p className="text-sm text-[#1A1A1A]/58 leading-relaxed">{step.desc}</p>
                    <div className="h-px" style={{ background: `linear-gradient(to right,${step.color}45,transparent)` }} />

                    {/* Dot progress */}
                    <div className="flex items-center gap-1.5">
                      {EVAL_STEPS.map((_, di) => (
                        <button key={di} onClick={() => setEvalStep(di)}
                          className="rounded-full transition-all duration-300"
                          style={{
                            width: di === evalStep ? 20 : 6,
                            height: 6,
                            background: di === evalStep ? step.color : di < evalStep ? `${EVAL_STEPS[di].color}55` : 'rgba(26,26,26,0.12)',
                          }} />
                      ))}
                    </div>

                    <div className="flex gap-3 pt-1">
                      <button onClick={() => setEvalStep(s => Math.max(0, s - 1))} disabled={evalStep === 0}
                        className="flex-1 px-4 py-2.5 rounded-xl text-xs font-bold border transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                        style={{ borderColor: 'rgba(26,26,26,0.12)', color: '#1A1A1A', background: 'white' }}>
                        ← Prev
                      </button>
                      <button onClick={() => setEvalStep(s => Math.min(EVAL_STEPS.length - 1, s + 1))} disabled={evalStep === EVAL_STEPS.length - 1}
                        className="flex-1 px-4 py-2.5 rounded-xl text-xs font-bold text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                        style={{ background: step.color }}>
                        Next →
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* ── 05. The Final Output ─────────────────────────────── */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-6">
            <SectionHead
              num="05 / The Final Output"
              title="Buying Price Calculation"
              subtitle="After completing all 8 inspection steps, the app automatically calculates a transparent, data-driven valuation — eliminating negotiation guesswork and giving both inspector and customer a documented, trustworthy price."
            />

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Phone with final screen */}
              <div className="flex justify-center">
                <div className="relative">
                  <div className="absolute -inset-12 rounded-full blur-3xl opacity-15 pointer-events-none" style={{ background: GRAD }} />
                  <Phone src={imgFinalScreen} alt="Buying Price Calculation" width={240} />
                </div>
              </div>

              {/* Breakdown annotation */}
              <div className="space-y-6">
                <div className="space-y-4">
                  {/* Condition badge */}
                  <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl border border-[#1A1A1A]/08 bg-white">
                    <div className="w-3 h-3 rounded-full" style={{ background: '#22c55e' }} />
                    <span className="text-sm font-bold text-[#1A1A1A]">Condition: <span style={{ color: '#22c55e' }}>Good</span></span>
                    <span className="text-xs text-[#1A1A1A]/40">Based on evaluation inputs</span>
                  </div>

                  {/* Price card */}
                  <div className="rounded-2xl border border-[#1A1A1A]/08 bg-white overflow-hidden">
                    <div className="px-6 py-4 border-b border-[#1A1A1A]/06">
                      <p className="text-xs text-[#1A1A1A]/45 uppercase tracking-widest font-medium mb-1">Average Matrix Price</p>
                      <p style={{ fontSize: '2rem', fontWeight: 900, color: '#1A1A1A' }}>Rs. 2,40,500</p>
                      <p className="text-xs text-[#1A1A1A]/40 mt-1">Indian Blue Book pricing · model / variant / year / mileage / condition</p>
                    </div>

                    {/* Correction factors */}
                    <div className="px-6 py-4 space-y-2.5">
                      <p className="text-[10px] font-black tracking-[0.18em] uppercase text-[#1A1A1A]/40 mb-3">Correction Factors</p>
                      {[
                        { label: 'Mileage Correction', value: '+ Rs. 3,200' },
                        { label: 'Insurance Valuation', value: '+ Rs. 3,500' },
                        { label: 'Tyre Valuation',      value: '+ Rs. 5,000' },
                        { label: 'Cost of Accessories', value: '+ Rs. 6,000' },
                        { label: 'Total Refurbishment', value: '+ Rs. 12,000' },
                      ].map(({ label, value }) => (
                        <div key={label} className="flex items-center justify-between text-sm">
                          <span className="text-[#1A1A1A]/60">{label}</span>
                          <span className="font-semibold text-[#1A1A1A]">{value}</span>
                        </div>
                      ))}
                    </div>

                    {/* Final prices */}
                    <div className="grid grid-cols-2 divide-x divide-[#1A1A1A]/08 border-t border-[#1A1A1A]/08">
                      <div className="px-5 py-4">
                        <p className="text-[10px] text-[#1A1A1A]/45 uppercase tracking-widest mb-1.5">Calculated Price</p>
                        <p style={{ fontSize: '1.4rem', fontWeight: 900, color: RED }}>Rs. 2,49,300</p>
                      </div>
                      <div className="px-5 py-4">
                        <p className="text-[10px] text-[#1A1A1A]/45 uppercase tracking-widest mb-1.5">Offered to Customer</p>
                        <p style={{ fontSize: '1.4rem', fontWeight: 900, color: RED }}>Rs. 2,50,000</p>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-[#1A1A1A]/50 leading-relaxed">
                  Every correction factor traces directly back to inspection inputs — mileage from vehicle details, accessories cost from step 7, refurbishment cost aggregated across all 8 steps. The customer sees exactly how the price was built.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── 06. Impact ───────────────────────────────────────── */}
        <section className="py-24" style={{ background: `${RED}03` }}>
          <div className="max-w-7xl mx-auto px-6">
            <SectionHead
              num="06 / Impact"
              title="Measurable Results"
              subtitle="Deployed across Mahindra First Choice's inspector network, the Nissan Intelligent Choice app replaced a paper liability with a real-time digital record."
            />

            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-16">
              {[
                { value: '30%',   label: 'Reduction in offline evaluation errors' },
                { value: '100%',  label: 'Digital inspection — zero paper forms' },
                { value: '8',     label: 'Standardised evaluation steps' },
                { value: '< 1hr', label: 'Report turnaround vs. 24–48hr offline' },
              ].map(({ value, label }) => (
                <div key={label} className="rounded-2xl border border-[#1A1A1A]/08 bg-white p-7 text-center relative overflow-hidden group hover:border-[#C41230]/25 transition-all">
                  <div className="relative mb-2"
                    style={{ fontSize: 'clamp(1.75rem,4vw,2.75rem)', fontWeight: 900, fontFamily: "'proxima-nova','Nunito Sans',sans-serif", backgroundImage: GRAD, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                    {value}
                  </div>
                  <div className="text-xs font-medium text-[#1A1A1A]/50 leading-snug">{label}</div>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="rounded-2xl border border-[#1A1A1A]/08 bg-white p-8">
                <h3 className="font-bold text-[#1A1A1A] mb-6" style={{ fontSize: '1.1rem' }}>Key Design Decisions</h3>
                <ul className="space-y-5">
                  {[
                    { h: 'Mandatory completion enforced by UX, not validation errors', b: 'Each section required all fields before the Next button activated — eliminating missed inputs without disruptive mid-form error states.' },
                    { h: 'Standardised defect taxonomy instead of free-text', b: 'Predefined options (Deep Scratch, Repainted, Latch not Working, Damage, OK) removed ambiguity and made pricing consistent across all inspectors.' },
                    { h: 'Per-section refurbishment cost, not one total at the end', b: 'Capturing cost immediately after each section reduced cognitive load and gave the pricing team granular, auditable breakdown data.' },
                  ].map(({ h, b }) => (
                    <li key={h} className="flex gap-4 list-none">
                      <div className="w-1 self-stretch rounded-full shrink-0" style={{ background: `${RED}50` }} />
                      <p className="text-sm text-[#1A1A1A]/60 leading-relaxed"><strong className="text-[#1A1A1A] font-semibold">{h}: </strong>{b}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#1A1A1A]/08 bg-white p-8">
                <h3 className="font-bold text-[#1A1A1A] mb-6" style={{ fontSize: '1.1rem' }}>Learnings</h3>
                <ul className="space-y-4">
                  {[
                    'Field users needed minimal typing — radio-button defect selection reduced per-part input time significantly vs. a text field.',
                    'Brand alignment mattered: Nissan red throughout reinforced CPO trustworthiness with customers observing the evaluation in real time.',
                    'Inline photo placement (within each section, not at the end) increased photo compliance rates considerably.',
                    'The 8-dot progress bar gave inspectors momentum and a sense of completion without revealing total remaining effort upfront.',
                    'Transparent correction factors on the final screen built customer trust — they could see exactly why the price was what it was.',
                  ].map(item => (
                    <li key={item} className="flex gap-4 list-none">
                      <div className="w-1 self-stretch rounded-full shrink-0 bg-[#1A1A1A]/15" />
                      <p className="text-sm text-[#1A1A1A]/60 leading-relaxed">{item}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

    </div>
  );
}
