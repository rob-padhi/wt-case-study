import React from 'react';
import { Outlet, useLocation } from 'react-router';
import { Header } from './components/Header';
import { CaseStudyNav } from './components/CaseStudyNav';
import { Footer } from './components/Footer';
import { MvpBanner } from './components/MvpBanner';
import { CASE_STUDIES } from './data/caseStudies';

export default function Root() {
  const location = useLocation();
  const onCaseStudy = CASE_STUDIES.some(cs => location.pathname === cs.path);
  const isHome = location.pathname === '/';
  const topPad = onCaseStudy ? 'pt-[6.25rem]' : 'pt-16';

  return (
    <div
      className={`min-h-screen flex flex-col ${topPad}`}
      style={{
        // Home uses the WeThink brand theme; internal pages keep their light theme.
        background: isHome ? '#000000' : '#FCFBFF',
        fontFamily: "'proxima-nova','Nunito Sans',sans-serif",
        color: isHome ? '#ffffff' : '#1A0541',
      }}
    >
      <Header />
      <div className="flex-1">
        <Outlet />
        {onCaseStudy && (
          <>
            <CaseStudyNav />
            <MvpBanner />
          </>
        )}
      </div>
      <Footer />
    </div>
  );
}
