import { createBrowserRouter } from 'react-router';
import Root from './Root';
import Home from './pages/Home';
import GenerateInsightCaseStudy from './pages/GenerateInsightCaseStudy';
import ReinventionStudioCaseStudy from './pages/ReinventionStudioCaseStudy';
import NissanCaseStudy from './pages/NissanCaseStudy';
import NeuDesignSystemCaseStudy from './pages/NeuDesignSystemCaseStudy';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: 'case-study/generate-insight-revamp',   Component: GenerateInsightCaseStudy },
      { path: 'case-study/reinvention-studio',        Component: ReinventionStudioCaseStudy },
      { path: 'case-study/nissan-intelligent-choice', Component: NissanCaseStudy },
      { path: 'case-study/neu-design-system',         Component: NeuDesignSystemCaseStudy },
    ],
  },
]);
