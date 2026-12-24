export type ProjectCategory = 'ALL' | 'SYSTEMS' | 'INTERFACES' | 'CREATIVE';

export interface Project {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'ALL'>;
  year: string;
  clearance: string;
  summary: string;
  brief: string;
  architecture: string[];
  stack: string[];
  metrics: { label: string; value: string }[];
  liveUrl: string;
  repoUrl: string;
  accent: string;
}

export interface Capability {
  code: string;
  title: string;
  description: string;
  level: number;
  tools: string[];
}

export interface Milestone {
  period: string;
  code: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
  highlights: string[];
}

export const PROFILE = {
  monogram: 'SK',
  name: 'SHUBH KATIYAR',
  firstName: 'SHUBH',
  lastName: 'KATIYAR',
  tagline: 'FULL-STACK CODE · CINEMATIC EDITS · DIGITAL GROWTH',
  roles: [
    'FULL-STACK DEVELOPER',
    'VIDEO EDITOR & MOTION DESIGNER',
    'DIGITAL MARKETER',
    'UI / VISUAL DESIGNER & FREELANCER',
  ],
  status: 'AVAILABLE // FREELANCE & COLLABS',
  location: 'GREATER NOIDA, IN // 28.4744° N, 77.5040° E',
  coordinates: '28.4744° N  ·  77.5040° E',
  email: 'shubhkatiyar6513@gmail.com',
  bioLead:
    'Founder of HomeDo, full-stack developer, video editor, designer, and digital marketer based in Greater Noida — turning ideas into high-impact web apps, custom CRMs, visuals, and growth campaigns.',
  bioBody:
    'Founder & CEO at HomeDo and Digital Marketer at Kinshu EdTech Pvt. Ltd. and Kinshu EdTech Immigrations Pvt. Ltd., while building products like Vlynxly, custom multi-panel CRMs, sharp visual designs, and scroll-stopping video edits. I blend self-taught engineering precision with creative storytelling.',
  stats: [
    { label: 'DISCIPLINES', value: 4, suffix: '+' },
    { label: 'REPOS & BUILDS', value: 15, suffix: '+' },
    { label: 'FRAME TARGET', value: 60, suffix: ' FPS' },
    { label: 'COMMITMENT', value: 100, suffix: '%' },
  ],
  socials: [
    { label: 'GITHUB', href: 'https://github.com/shubh-source' },
    { label: 'LINKEDIN', href: 'https://www.linkedin.com/in/shubhkatiyar' },
    { label: 'PEERLIST', href: 'https://peerlist.io/shubhkatiyar' },
    { label: 'EMAIL', href: 'mailto:shubhkatiyar6513@gmail.com' },
  ],
};

export const PROJECTS: Project[] = [
  {
    id: 'kinshu-edtech-profile',
    code: 'CASE // 01',
    title: 'KINSHU EDTECH & CUSTOM CRM',
    subtitle: 'Both official websites + bespoke multi-panel CRM engineered from scratch',
    category: 'SYSTEMS',
    year: '2026',
    clearance: 'CLIENT ECOSYSTEM',
    summary:
      'Built the complete digital ecosystem for both Kinshu EdTech Pvt. Ltd. and Kinshu EdTech Immigrations Pvt. Ltd. — including both official websites and a custom, multi-panel personalized CRM packed with advanced features not found in off-the-shelf paid CRMs.',
    brief:
      'Off-the-shelf paid CRMs were expensive, rigid, and missing the exact workflows needed for education + immigration operations. Alongside managing Kinshu’s verified Google Business Profile and Meta Business Suite portfolio, I designed and engineered both company websites and a fully personalized, role-based multi-panel CRM tailored 100% to internal teams, pipelines, and growth campaigns.',
    architecture: [
      'Two Official Websites — Kinshu EdTech Pvt. Ltd. & Kinshu EdTech Immigrations Pvt. Ltd. built for speed, trust, and high-converting lead capture',
      'Multi-Panel Personalized CRM — dedicated role-based panels (Admin, Sales/Counselors, Operations/Immigration, Marketing) with strict workflow isolation',
      'Advanced Custom Features Beyond Paid CRMs — custom lead routing, automated stage tracking, document/case pipelines, and tailored analytics dashboards',
      'Verified Digital Asset Management — Google Business Profile Manager (4.8★ rating, 243+ interactions) & Meta Business Portfolio (@kinshuedtech: Ads, Instagram, WhatsApp & Pages)',
    ],
    stack: ['TypeScript', 'React', 'Custom CRM', 'Multi-Panel RBAC', 'Google Business', 'Meta Business Suite'],
    metrics: [
      { label: 'WEBSITES + CRM', value: '2 + MULTI' },
      { label: 'GOOGLE RATING', value: '4.8 ★' },
      { label: 'INTERACTIONS', value: '243+' },
    ],
    liveUrl: 'https://github.com/shubh-source/kinshu-edtech-profile',
    repoUrl: 'https://github.com/shubh-source/kinshu-edtech-profile',
    accent: '#ff2e4c',
  },
  {
    id: 'nexus-3d-portal',
    code: 'CASE // 02',
    title: 'NEXUS 3D PORTAL',
    subtitle: 'Interactive 3D web portal & motion experiment',
    category: 'CREATIVE',
    year: '2026',
    clearance: 'OPEN SOURCE',
    summary:
      'An experimental 3D portal built in JavaScript exploring depth, perspective, and smooth visual storytelling in the browser.',
    brief:
      'Created to push interactive browser graphics beyond flat layouts using immersive depth cues, lighting, and fluid motion.',
    architecture: [
      'Real-time 3D scene rendering with camera perspective dynamics',
      'Optimized JavaScript animation loop for responsive interaction',
      'Atmospheric dark-mode styling with layered spatial depth',
    ],
    stack: ['JavaScript', '3D Web', 'Animation', 'UI Design'],
    metrics: [
      { label: 'FOCUS', value: '3D / MOTION' },
      { label: 'LANG', value: 'JS' },
      { label: 'ACCESS', value: 'OPEN' },
    ],
    liveUrl: 'https://github.com/shubh-source/nexus-3d-portal',
    repoUrl: 'https://github.com/shubh-source/nexus-3d-portal',
    accent: '#6ee7f7',
  },
  {
    id: 'guardian-pulse',
    code: 'CASE // 03',
    title: 'GUARDIAN PULSE',
    subtitle: 'Real-time monitoring & responsive alert interface',
    category: 'SYSTEMS',
    year: '2025',
    clearance: 'OPEN SOURCE',
    summary:
      'A JavaScript application built around live status tracking, clean visual alerts, and fast user-facing controls.',
    brief:
      'Focused on delivering immediate clarity and low-friction interaction when users need to monitor critical states quickly.',
    architecture: [
      'Event-driven JavaScript state architecture for live updates',
      'Responsive UI components designed for desktop and mobile clarity',
      'Streamlined alert feedback loop with minimal visual clutter',
    ],
    stack: ['JavaScript', 'Full-Stack', 'UI/UX', 'Real-Time'],
    metrics: [
      { label: 'TYPE', value: 'SYSTEM' },
      { label: 'LANG', value: 'JS' },
      { label: 'ACCESS', value: 'OPEN' },
    ],
    liveUrl: 'https://github.com/shubh-source/guardian-pulse',
    repoUrl: 'https://github.com/shubh-source/guardian-pulse',
    accent: '#ff5c72',
  },
  {
    id: 'paxly-lite',
    code: 'CASE // 04',
    title: 'PAXLY LITE',
    subtitle: 'Lightweight, fast-loading web application',
    category: 'SYSTEMS',
    year: '2025',
    clearance: 'OPEN SOURCE',
    summary:
      'A streamlined JavaScript app designed for speed, simplicity, and clean everyday usability across devices.',
    brief:
      'Engineered to keep core workflows snappy and lightweight without unnecessary bloat or complex setup.',
    architecture: [
      'Lean JavaScript bundle focused on fast initial load',
      'Clean modular component organization for easy iteration',
      'Mobile-first responsive interface design',
    ],
    stack: ['JavaScript', 'HTML/CSS', 'Web App', 'Performance'],
    metrics: [
      { label: 'BUILD', value: 'LIGHTWEIGHT' },
      { label: 'LANG', value: 'JS' },
      { label: 'ACCESS', value: 'OPEN' },
    ],
    liveUrl: 'https://github.com/shubh-source/Paxly-Lite',
    repoUrl: 'https://github.com/shubh-source/Paxly-Lite',
    accent: '#a78bfa',
  },
];

export const CAPABILITIES: Capability[] = [
  {
    code: 'PROTO // 01',
    title: 'Full-Stack Web Development',
    description:
      'End-to-end web apps, responsive frontends, interactive portfolios, REST APIs, and scalable backends built cleanly for speed and reliability.',
    level: 94,
    tools: ['TypeScript', 'React', 'JavaScript', 'Node.js', 'Python', 'HTML / CSS', 'Tailwind'],
  },
  {
    code: 'PROTO // 02',
    title: 'Video Editing & Motion Graphics',
    description:
      'High-retention reels, promo edits, cinematic cuts, sound-synced transitions, color grading, and engaging visual storytelling for brands & creators.',
    level: 93,
    tools: ['Premiere Pro', 'After Effects', 'CapCut', 'Color Grading', 'Reels / Shorts', 'Sound Sync'],
  },
  {
    code: 'PROTO // 03',
    title: 'UI / Graphic Design & Branding',
    description:
      'Sharp social creatives, thumbnails, landing page interfaces, brand kits, and dark atmospheric visuals crafted to stand out immediately.',
    level: 91,
    tools: ['Figma', 'Photoshop', 'Canva', 'UI/UX', 'Brand Identity', 'Social Creatives'],
  },
  {
    code: 'PROTO // 04',
    title: 'Digital Marketing & Growth Strategy',
    description:
      'Performance campaigns, social media growth, content funnels, lead generation, SEO fundamentals, and audience analytics — currently applied at Kinshu EdTech.',
    level: 90,
    tools: ['Meta Ads', 'Google Ads', 'SEO', 'Content Strategy', 'Lead Gen', 'Analytics'],
  },
];

export const MILESTONES: Milestone[] = [
  {
    period: 'PRESENT',
    code: 'LOG // 04',
    role: 'Founder & CEO',
    organization: 'HomeDo',
    location: 'Greater Noida · India',
    summary:
      'Building and leading HomeDo as a self-taught full-stack developer and founder — combining product engineering, design, and growth execution.',
    highlights: [
      'Architecting full-stack web experiences and creative digital products (including Vlynxly)',
      'Driving end-to-end branding, UI/UX design, and digital launch strategy',
    ],
  },
  {
    period: 'PRESENT',
    code: 'LOG // 03',
    role: 'Digital Marketer',
    organization: 'Kinshu EdTech Pvt. Ltd.',
    location: 'Greater Noida',
    summary:
      'Managing digital marketing, verified brand assets (Google Business Profile & Meta Business Suite), video content, and lead-generation campaigns to grow student reach and engagement.',
    highlights: [
      'Verified Manager — Google Business Profile (4.8★, 243+ customer interactions, Gaur City Mall, Greater Noida)',
      'Meta Business Portfolio (@kinshuedtech) — managing Pages, Ad Accounts, Instagram & WhatsApp assets',
      'Built both official websites + custom multi-panel personalized CRM with advanced features beyond paid CRMs',
    ],
  },
  {
    period: 'PRESENT',
    code: 'LOG // 02',
    role: 'Digital Marketer',
    organization: 'Kinshu EdTech Immigrations Pvt. Ltd.',
    location: 'Greater Noida',
    summary:
      'Driving online visibility, targeted outreach creatives, and campaign assets for immigration services and client inquiries.',
    highlights: [
      'Producing high-converting visual and short-form video content',
      'Optimizing audience targeting and digital funnel touchpoints',
    ],
  },
  {
    period: 'ONGOING',
    code: 'LOG // 01',
    role: 'Freelance Developer, Editor & Designer',
    organization: 'Independent',
    location: 'Remote · India',
    summary:
      'Collaborating with founders, creators, and businesses to build custom websites, edit engaging videos, and craft clean visual identities.',
    highlights: [
      '15+ public code experiments & web builds on GitHub (@shubh-source)',
      'Delivering full-stack sites, creative edits, and design packs on deadline',
    ],
  },
];
