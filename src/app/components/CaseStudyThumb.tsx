import React from 'react';
import imgReinventionHero from '../../imports/image.webp';
import imgNissanLogin from '../../imports/1_Login.webp';
import imgNissanAssign from '../../imports/03_Assign_Lead.webp';
import imgNissanExterior from '../../imports/6_Evaluate_02_Exteriors.webp';

// Thumbnails reuse each case study's own hero visuals.

function MiniPhone({ src, alt, width, className = '' }: { src: string; alt: string; width: number; className?: string }) {
  return (
    <div
      className={`overflow-hidden rounded-[12px] border-[3px] border-[#111] bg-[#111] shadow-[0_12px_30px_rgba(0,0,0,0.45)] ${className}`}
      style={{ width }}
    >
      <img src={src} alt={alt} className="block h-auto w-full" loading="lazy" />
    </div>
  );
}

function ReinventionThumb() {
  return (
    <div className="absolute inset-0 flex items-end justify-center px-6 pt-6">
      <div className="w-full max-w-[300px] translate-y-3 overflow-hidden rounded-t-lg border border-white/15 bg-white shadow-[0_16px_40px_rgba(0,0,0,0.5)] transition-transform duration-500 group-hover:translate-y-1">
        <div className="flex h-3.5 items-center gap-1 bg-[#e9e9ef] px-2" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
        </div>
        <img
          src={imgReinventionHero}
          alt="Reinvention Studio home screen"
          className="block w-full"
          style={{ aspectRatio: '1280 / 768', objectFit: 'cover', objectPosition: 'top' }}
          loading="lazy"
        />
      </div>
    </div>
  );
}

function NissanThumb() {
  return (
    <div className="absolute inset-0 flex items-start justify-center gap-3 pt-6">
      <MiniPhone src={imgNissanLogin} alt="Nissan app login" width={66} className="mt-5 opacity-80" />
      <MiniPhone
        src={imgNissanAssign}
        alt="Nissan app assign lead"
        width={80}
        className="transition-transform duration-500 group-hover:-translate-y-1"
      />
      <MiniPhone src={imgNissanExterior} alt="Nissan app exterior inspection" width={66} className="mt-5 opacity-80" />
    </div>
  );
}

function NeoThumb() {
  return (
    <div
      className="absolute inset-0 flex items-center gap-5 px-6"
      style={{ background: 'linear-gradient(135deg, #7215BE 0%, #68CEDB 100%)' }}
      role="img"
      aria-label="NEO Design System tokens and components"
    >
      <div className="text-white" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 900, lineHeight: 0.95, letterSpacing: '-0.04em' }}>
        <div className="text-[30px]">NEO</div>
        <div className="text-[30px] text-white/75">Design</div>
        <div className="text-[30px]">System.</div>
      </div>
      <div
        aria-hidden="true"
        className="ml-auto flex w-[118px] flex-col gap-2 rounded-xl bg-white/90 p-3 shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition-transform duration-500 group-hover:-translate-y-1"
      >
        <div className="flex gap-1">
          {['#A100FF', '#7500C0', '#460073', '#68CEDB', '#0D0A1A'].map(c => (
            <span key={c} className="h-4 flex-1 rounded" style={{ background: c }} />
          ))}
        </div>
        <span className="rounded-md bg-[#7500C0] py-1 text-center text-[8px] font-bold text-white">Button</span>
        <div className="flex items-center justify-between">
          <span className="rounded-full border border-[#7500C0]/30 px-1.5 py-0.5 text-[7px] font-semibold text-[#7500C0]">Chip</span>
          <span className="flex h-3 w-6 items-center justify-end rounded-full bg-[#68CEDB] px-0.5">
            <span className="h-2 w-2 rounded-full bg-white" />
          </span>
        </div>
        <span className="h-1.5 w-3/4 rounded bg-[#0D0A1A]/15" />
        <span className="h-1.5 w-1/2 rounded bg-[#0D0A1A]/10" />
      </div>
    </div>
  );
}

const THUMBS: Record<string, () => React.JSX.Element> = {
  'reinvention-studio': ReinventionThumb,
  'nissan-intelligent-choice': NissanThumb,
  'neo-design-system': NeoThumb,
};

export function hasCaseStudyThumb(id: string) {
  return id in THUMBS;
}

export function CaseStudyThumb({ id }: { id: string }) {
  const Thumb = THUMBS[id];
  return Thumb ? <Thumb /> : null;
}
