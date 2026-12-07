export interface CaseStudy {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  description: string;
  role: string;
  date: string;
  platform: string;
  tools: string;
  tags: string[];
  accent: string;
  accentSecondary: string;
  path: string;
  status: 'published' | 'coming-soon';
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'generate-insight-revamp',
    num: '01',
    title: 'Generate Insight Revamp',
    subtitle: 'AI-Powered Insights for Enterprise Consultants',
    description: "Redesigning COMPANY's AI insights tool so consultants can uncover, synthesise, and present strategic intelligence faster than ever.",
    role: 'Lead UX/UI Designer',
    date: '10 / 02 / 2026',
    platform: 'Web App (Console)',
    tools: 'Figma, Miro, React',
    tags: ['AI', 'Chat Interface', 'Enterprise'],
    accent: '#A100FF',
    accentSecondary: '#FF007F',
    path: '/case-study/generate-insight-revamp',
    status: 'published',
  },
  {
    id: 'reinvention-studio',
    num: '02',
    title: 'Reinvention Studio',
    subtitle: 'Agentic AI for High-Stakes Client Origination',
    description: 'An agentic AI platform that extracts client stories, generates bespoke narratives, and builds AI-powered marketing strategies — designed for a Nike CMO origination discussion in the Middle East.',
    role: 'Lead UX/UI Designer',
    date: '18 / 03 / 2026',
    platform: 'Web App (Internal Tool)',
    tools: 'Figma, Miro, React',
    tags: ['Agentic AI', 'Marketing Strategy', 'Enterprise'],
    accent: '#1D4ED8',
    accentSecondary: '#7C3AED',
    path: '/case-study/reinvention-studio',
    status: 'published',
  },
  {
    id: 'nissan-intelligent-choice',
    num: '03',
    title: 'Nissan Intelligent Choice',
    subtitle: 'Used Car Evaluation Platform · Mobile App',
    description: 'Digitising Mahindra First Choice\'s paper-based car evaluation process — bringing transparency, speed, and a 30% reduction in offline errors to certified pre-owned inspections.',
    role: 'Lead UX/UI Designer',
    date: '2018',
    platform: 'Android / iOS Mobile App',
    tools: 'Figma, Sketch, InVision',
    tags: ['Mobile App', 'Automotive', 'UX Design'],
    accent: '#C41230',
    accentSecondary: '#8B0C1E',
    path: '/case-study/nissan-intelligent-choice',
    status: 'published',
  },
  {
    id: 'neo-design-system',
    num: '04',
    title: 'NEO Design System',
    subtitle: 'Token-Based Component Library · 250+ Components',
    description: 'A unified design system powering 250+ components across Angular, React and HTML — built by designers for designers, WCAG AA compliant, deployed across NEO, Workbench, ART and PIP.',
    role: 'Design System Lead',
    date: '2024 – 2025',
    platform: 'Angular · React · HTML',
    tools: 'Figma, Storybook, Tokens Studio',
    tags: ['Design System', 'Components', 'Tokens'],
    accent: '#7500C0',
    accentSecondary: '#68CEDB',
    path: '/case-study/neo-design-system',
    status: 'published',
  },
];
