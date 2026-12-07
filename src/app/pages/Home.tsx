import React from 'react';
import { Link } from 'react-router';
import { ArrowUpRight, Sparkles, Clock } from 'lucide-react';
import { CASE_STUDIES } from '../data/caseStudies';
import { CaseStudyThumb, hasCaseStudyThumb } from '../components/CaseStudyThumb';
import imgLandingPage from '../assets/image-0.webp';

// WeThink home palette: navy, black and white bands with a yellow accent.
const NAVY = '#18143B';
const BLACK = '#000000';
const ACCENT = '#ffe95a';
const HEADING = "'Montserrat', sans-serif";

// Selected-work cards whose cover uses the project's own brand gradient.
const PROJECT_COLOR_COVERS = new Set(['reinvention-studio', 'nissan-intelligent-choice']);

const COVERS: Record<string, string> = {
  'generate-insight-revamp': imgLandingPage,
};

const ring = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-4';
const focusOnNavy = `${ring} focus-visible:ring-[#ffe95a] focus-visible:ring-offset-[#18143B]`;
const focusOnWhite = `${ring} focus-visible:ring-[#18143B] focus-visible:ring-offset-white`;

const yellowBtn =
  'inline-flex min-h-11 items-center gap-2 rounded-[12px] bg-[#ffe95a] px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#ffdf24]';

const STEPS = [
  { week: '01', title: 'Discover & define', body: 'Goals, users, scope and core flows.' },
  { week: '02', title: 'UX & UI design',    body: 'Wireframes to a clickable, branded prototype.' },
  { week: '03', title: 'Build',             body: 'Front-end, back-end and integrations.' },
  { week: '04', title: 'Test & launch',     body: 'QA, polish and go live.' },
];

export default function Home() {
  const [featured, ...rest] = CASE_STUDIES;

  return (
    <div className="selection:bg-[#ffe95a] selection:text-black">
      <main>

        {/* ── Navy band: hero + featured case study ─────────────── */}
        <section className="relative overflow-hidden text-white" style={{ background: NAVY }}>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-[0.08]"
            style={{
              backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
              backgroundSize: '28px 28px',
              maskImage: 'linear-gradient(to bottom, black, transparent)',
              WebkitMaskImage: 'linear-gradient(to bottom, black, transparent)',
            }}
          />

          <div className="relative mx-auto max-w-7xl px-5 pt-20 pb-24">
            <div className="mb-20 max-w-3xl">
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
                <Sparkles className="h-3 w-3 text-[#ffe95a]" aria-hidden="true" /> UX / UI Design Portfolio
              </div>
              <h1 style={{ fontFamily: HEADING, fontWeight: 900, fontSize: 'clamp(2.75rem,6.5vw,5.5rem)', letterSpacing: '-0.035em', lineHeight: 1.04 }}>
                Designing AI<br />
                <span className="text-[#ffe95a]">experiences</span> that matter.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
                Lead UX/UI Designer at COMPANY. I shape AI-native products — from chat interfaces and agentic flows to enterprise dashboards and design systems.
              </p>
            </div>

            {/* Featured case study — light card on navy */}
            <Link
              to={featured.path}
              className={`group relative block overflow-hidden rounded-3xl bg-white transition-shadow hover:shadow-[0_24px_60px_rgba(0,0,0,0.35)] ${focusOnNavy}`}
              style={{ color: NAVY }}
            >
              <div className="h-1 bg-[#ffe95a]" />
              <div className="grid md:grid-cols-5">
                <div className="flex flex-col justify-between p-8 md:col-span-2 md:p-12">
                  <div>
                    <div className="mb-6 flex items-center gap-3">
                      <span className="rounded-full bg-[#ffe95a] px-2.5 py-1 font-mono text-[10px] font-black text-black">{featured.num}</span>
                      <span className="rounded-full border border-[#18143B]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#18143B]/70">Published</span>
                    </div>
                    <h2 style={{ fontFamily: HEADING, fontWeight: 800, fontSize: 'clamp(1.5rem,3vw,2.25rem)', lineHeight: 1.15, letterSpacing: '-0.02em' }}>
                      {featured.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#18143B]/65">{featured.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {featured.tags.map(t => (
                        <span key={t} className="rounded-full border border-[#18143B]/12 px-3 py-1 text-xs text-[#18143B]/65">{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-8 flex items-center gap-2 text-sm font-bold text-black">
                    <span className="underline decoration-[#ffe95a] decoration-2 underline-offset-4">View Case Study</span> <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </div>
                </div>
                <div className="relative min-h-[280px] overflow-hidden md:col-span-3 md:min-h-0 bg-[#F4F3F8]">
                  <img
                    src={COVERS[featured.id]}
                    alt={featured.title}
                    className="block h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              </div>
            </Link>
          </div>
        </section>

        {/* ── White band: case study grid ───────────────────────── */}
        <section className="bg-white py-24" style={{ color: NAVY }}>
          <div className="mx-auto max-w-7xl px-5">
            <div className="mb-10 flex items-end justify-between gap-6">
              <div>
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#18143B]/50">Selected work</p>
                <h2 style={{ fontFamily: HEADING, fontWeight: 900, fontSize: 'clamp(1.75rem,3vw,2.5rem)', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
                  More Case Studies
                </h2>
              </div>
              <div className="mb-3 hidden h-px flex-1 bg-gradient-to-r from-[#18143B]/15 to-transparent sm:block" />
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {rest.map(cs => {
                const published = cs.status === 'published';
                const projectCover = PROJECT_COLOR_COVERS.has(cs.id);
                return (
                  <Link
                    key={cs.id}
                    to={cs.path}
                    className={`group flex flex-col overflow-hidden rounded-2xl border border-[#18143B]/10 bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(24,20,59,0.14)] ${focusOnWhite}`}
                  >
                    {/* Navy cover with the case study's own thumbnail */}
                    <div
                      className="relative h-52 overflow-hidden"
                      style={{
                        background: projectCover
                          ? `linear-gradient(135deg, ${cs.accent}, ${cs.accentSecondary})`
                          : NAVY,
                      }}
                    >
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                        style={{
                          background: projectCover
                            ? 'radial-gradient(ellipse at 50% 100%, rgba(255,255,255,0.22), transparent 65%)'
                            : 'radial-gradient(ellipse at 50% 100%, rgba(255,233,90,0.18), transparent 65%)',
                        }}
                      />
                      {hasCaseStudyThumb(cs.id) ? (
                        <CaseStudyThumb id={cs.id} />
                      ) : (
                        <div className="absolute inset-0 flex items-end p-5">
                          <span
                            className="select-none font-black leading-none text-white/10"
                            style={{ fontFamily: HEADING, fontSize: 64, letterSpacing: '-0.05em' }}
                          >
                            {cs.num}
                          </span>
                        </div>
                      )}
                      <span
                        className="absolute top-4 left-4 rounded-full bg-[#ffe95a] px-2.5 py-1 font-mono text-[10px] font-black text-black"
                      >
                        {cs.num}
                      </span>
                      {!published && (
                        <div className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
                          <Clock className="h-3 w-3 text-white/70" aria-hidden="true" />
                          <span className="text-[10px] font-bold text-white/70">Coming Soon</span>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="mb-4 h-0.5 w-8 rounded-full bg-[#ffe95a]" />
                      <h3 style={{ fontFamily: HEADING, fontWeight: 800, fontSize: '1.05rem', lineHeight: 1.3 }}>{cs.title}</h3>
                      <p className="mt-2 flex-1 text-xs leading-relaxed text-[#18143B]/65">{cs.description}</p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {cs.tags.map(t => (
                          <span key={t} className="rounded-full border border-[#18143B]/12 px-2.5 py-1 text-[10px] text-[#18143B]/60">{t}</span>
                        ))}
                      </div>
                      <div className={`mt-5 flex items-center gap-1.5 text-xs font-bold ${published ? 'text-black' : 'text-[#18143B]/35'}`}>
                        {published ? (
                          <>
                            <span className="underline decoration-[#ffe95a] decoration-2 underline-offset-4">View Case Study</span>
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                          </>
                        ) : (
                          <>Case Study Coming Soon</>
                        )}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Black band: WeThink campaign, MVP in 4 weeks ──────── */}
        <section className="py-24 text-white" style={{ background: BLACK }} aria-labelledby="mvp-campaign">
          <div className="mx-auto max-w-7xl px-5">
            <div className="relative overflow-hidden rounded-3xl border border-white/10" style={{ background: NAVY }}>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-40 -right-32 h-[420px] w-[420px] rounded-full opacity-[0.14] blur-3xl"
                style={{ background: ACCENT }}
              />

              <div className="relative grid gap-12 px-6 py-12 sm:px-10 md:py-14 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-14">
                <div className="lg:col-span-7">
                  <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#ffe95a]/25 bg-[#ffe95a]/[0.08] px-3.5 py-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#ffe95a]" aria-hidden="true" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ffe95a]">WeThink · MVP Sprint</span>
                  </div>

                  <h2
                    id="mvp-campaign"
                    style={{ fontFamily: HEADING, fontWeight: 900, fontSize: 'clamp(1.9rem,4vw,3.1rem)', lineHeight: 1.08, letterSpacing: '-0.03em' }}
                  >
                    Your SaaS MVP — designed, built
                    <br className="hidden sm:block" /> and shipped in <span className="text-[#ffe95a]">4 weeks.</span>
                  </h2>

                  <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70">
                    WeThink is focused on MVP SaaS product design and development. One senior team takes you from idea to a launch-ready product in a single month.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3" style={{ fontFamily: HEADING }}>
                    <a href="https://wethink.co.in" target="_blank" rel="noopener noreferrer" className={`${yellowBtn} ${focusOnNavy}`}>
                      Start your MVP <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <ol className="relative lg:col-span-5" aria-label="4-week MVP delivery plan">
                  {STEPS.map((step, i) => {
                    const last = i === STEPS.length - 1;
                    return (
                      <li key={step.week} className="relative flex gap-5 pb-6 last:pb-0">
                        {!last && <span aria-hidden="true" className="absolute top-11 bottom-1 left-[21px] w-px bg-white/15" />}
                        <span
                          className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] text-xs font-black ${
                            last ? 'bg-[#ffe95a] text-black' : 'border border-white/15 bg-black text-[#ffe95a]'
                          }`}
                          style={{ fontFamily: HEADING }}
                        >
                          W{step.week.slice(1)}
                        </span>
                        <div className="pt-1">
                          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">Week {step.week}</p>
                          <p className="mt-0.5 text-sm font-bold" style={{ fontFamily: HEADING }}>{step.title}</p>
                          <p className="mt-0.5 text-xs leading-relaxed text-white/65">{step.body}</p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
