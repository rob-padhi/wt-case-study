import React from 'react';
import { Link } from 'react-router';
import { ArrowUpRight, Mail, Globe, Linkedin } from 'lucide-react';
import { CASE_STUDIES } from '../data/caseStudies';

const SITE_URL = 'https://wethink.co.in';
const SITE_LABEL = 'wethink.co.in';
const EMAIL = 'support@wethink.co.in';

const focus =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffe95a] ' +
  'focus-visible:ring-offset-4 focus-visible:ring-offset-[#1a1a1a]';

const linkClass = `rounded-sm text-sm font-medium text-[#c6c6c6] transition-colors hover:text-white ${focus}`;

export function Footer() {
  const published = CASE_STUDIES.filter(cs => cs.status === 'published');
  const comingSoon = CASE_STUDIES.filter(cs => cs.status === 'coming-soon');

  const socials = [
    { icon: Mail,     href: `mailto:${EMAIL}`, label: 'Email WeThink' },
    { icon: Globe,    href: SITE_URL,          label: 'WeThink website', external: true },
    { icon: Linkedin, href: '#',               label: 'WeThink on LinkedIn' },
  ];

  return (
    <footer
      className="border-t border-white/10 bg-[#1a1a1a] text-white"
      style={{ fontFamily: '"Montserrat", sans-serif' }}
    >
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-12">
        <div className="grid gap-10 md:grid-cols-12">

          {/* Brand */}
          <div className="space-y-6 md:col-span-5">
            <Link
              to="/"
              aria-label="WeThink home"
              className={`inline-block rounded-sm text-[1.6rem] font-black leading-none tracking-normal text-white ${focus}`}
            >
              We<span className="ml-1 text-[#ffe95a]">Think</span>
            </Link>

            <p className="max-w-xs text-sm leading-relaxed text-[#c6c6c6]">
              Designing AI-native products — from chat interfaces and agentic flows to enterprise dashboards and design systems.
            </p>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#ffe95a]/25 bg-[#ffe95a]/[0.06] px-3.5 py-2">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ffe95a]" aria-hidden="true" />
              <span className="text-[11px] font-semibold text-[#ffe95a]">Available for new work</span>
            </div>

            <div className="flex items-center gap-2 pt-1">
              {socials.map(({ icon: Icon, href, label, external }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className={`flex h-11 w-11 items-center justify-center rounded-[12px] bg-white/[0.06] text-[#c6c6c6] transition-colors hover:bg-[#ffe95a] hover:text-[#080808] ${focus}`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Case studies */}
          <div className="space-y-5 md:col-span-4">
            <h4 className="text-[10px] font-black uppercase tracking-[0.22em] text-white/40">Case Studies</h4>
            <ul className="space-y-3">
              {published.map(cs => (
                <li key={cs.id}>
                  <Link to={cs.path} className={`group flex items-start gap-3 ${linkClass}`}>
                    <span className="mt-0.5 shrink-0 font-mono text-[10px] font-black text-[#ffe95a]/60 transition-colors group-hover:text-[#ffe95a]">
                      {cs.num}
                    </span>
                    <span className="leading-snug">{cs.title}</span>
                  </Link>
                </li>
              ))}
              {comingSoon.map(cs => (
                <li key={cs.id} className="flex cursor-default items-start gap-3 opacity-40">
                  <span className="mt-0.5 shrink-0 font-mono text-[10px] font-black text-white/50">{cs.num}</span>
                  <span className="text-sm font-medium leading-snug text-white/60">
                    {cs.title}
                    <span className="ml-2 rounded-full border border-white/15 px-1.5 py-0.5 align-middle text-[9px] text-white/50">Soon</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-5 md:col-span-3">
            <h4 className="text-[10px] font-black uppercase tracking-[0.22em] text-white/40">Contact</h4>
            <p className="text-xs leading-relaxed text-[#c6c6c6]/80">
              Open to freelance projects, full-time roles, and design collaborations.
            </p>
            <ul className="space-y-2">
              <li>
                <a href={`mailto:${EMAIL}`} className={`group inline-flex items-center gap-2 ${linkClass}`}>
                  <Mail className="h-3.5 w-3.5 text-[#ffe95a]" aria-hidden="true" />
                  {EMAIL}
                </a>
              </li>
              <li>
                <a href={SITE_URL} target="_blank" rel="noopener noreferrer" className={`group inline-flex items-center gap-2 ${linkClass}`}>
                  <Globe className="h-3.5 w-3.5 text-[#ffe95a]" aria-hidden="true" />
                  {SITE_LABEL}
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                </a>
              </li>
            </ul>

            <a
              href={SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-[12px] bg-[#ffe95a] px-4 py-2 text-sm font-medium text-[#080808] transition-colors hover:bg-[#ffdf24] ${focus}`}
            >
              Let's Talk <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 sm:flex-row">
          <p className="text-[11px] tracking-wide text-white/40">
            © {new Date().getFullYear()} WeThink. All rights reserved.
          </p>
          <a href={SITE_URL} target="_blank" rel="noopener noreferrer" className={`rounded-sm text-[11px] text-white/40 transition-colors hover:text-[#ffe95a] ${focus}`}>
            {SITE_LABEL}
          </a>
        </div>
      </div>
    </footer>
  );
}
