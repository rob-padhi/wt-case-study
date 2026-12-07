import type React from 'react';
import { createBrowserRouter, redirect } from 'react-router';
import Root from './Root';
import Home from './pages/Home';
import { PageLoading } from './components/PageLoading';

// Case study pages are loaded on demand so the home page ships less JavaScript.
const page = (load: () => Promise<{ default: React.ComponentType }>) => async () => ({
  Component: (await load()).default,
});

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    HydrateFallback: PageLoading,
    children: [
      { index: true, Component: Home },
      { path: 'case-study/generate-insight-revamp',   lazy: page(() => import('./pages/GenerateInsightCaseStudy')) },
      { path: 'case-study/reinvention-studio',        lazy: page(() => import('./pages/ReinventionStudioCaseStudy')) },
      { path: 'case-study/nissan-intelligent-choice', lazy: page(() => import('./pages/NissanCaseStudy')) },
      { path: 'case-study/neo-design-system',         lazy: page(() => import('./pages/NeoDesignSystemCaseStudy')) },
      // Keep old links working after the NEU → NEO rename.
      { path: 'case-study/neu-design-system', loader: () => redirect('/case-study/neo-design-system') },
    ],
  },
]);
