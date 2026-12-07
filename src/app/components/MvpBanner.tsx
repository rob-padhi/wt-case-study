import React from 'react';
import { ArrowUpRight } from 'lucide-react';

// Slim WeThink campaign banner shown on internal (case study) pages.
export function MvpBanner() {
  return (
    <section aria-labelledby="mvp-banner" className="bg-[#FAFAFA] pb-16">
      <div className="mx-auto max-w-7xl px-6">
        <div
          className="relative flex flex-col gap-6 overflow-hidden rounded-2xl px-6 py-6 text-white sm:px-8 md:flex-row md:items-center md:gap-10"
          style={{ background: '#18143B', fontFamily: '"Montserrat", sans-serif' }}
        >
          {/* Soft yellow glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -bottom-28 h-64 w-64 rounded-full bg-[#ffe95a] opacity-[0.12] blur-3xl"
          />

          <div className="relative flex-1">
            <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ffe95a]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ffe95a]" aria-hidden="true" />
              WeThink · MVP Sprint
            </p>
            <h2
              id="mvp-banner"
              className="mt-2 text-xl font-black leading-tight tracking-[-0.02em] sm:text-2xl"
            >
              Your SaaS MVP, shipped in <span className="text-[#ffe95a]">4 weeks.</span>
            </h2>
          </div>

          {/* 4-week progress */}
          <ol aria-label="4-week delivery" className="relative flex items-center gap-1.5">
            {[1, 2, 3, 4].map(w => (
              <li key={w} className="flex items-center gap-1.5">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-[10px] text-[10px] font-black ${
                    w === 4 ? 'bg-[#ffe95a] text-black' : 'border border-white/15 text-white/70'
                  }`}
                >
                  W{w}
                </span>
                {w < 4 && <span aria-hidden="true" className="h-px w-3 bg-white/20" />}
              </li>
            ))}
          </ol>

          <a
            href="https://wethink.co.in"
            target="_blank"
            rel="noopener noreferrer"
            className="relative inline-flex min-h-11 w-fit shrink-0 items-center gap-1.5 rounded-[12px] bg-[#ffe95a] px-5 py-2 text-sm font-semibold text-black transition-colors hover:bg-[#ffdf24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffe95a] focus-visible:ring-offset-4 focus-visible:ring-offset-[#18143B]"
          >
            Start your MVP <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
