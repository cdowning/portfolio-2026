import type {
  EducationEntry,
  ExperienceRole,
  NavigationItem,
  SiteProfile,
  SkillGroup,
  WorkItem,
} from '~/types/content'

export const navigation: NavigationItem[] = [
  { label: 'Work', href: '/#work' },
  { label: 'About', href: '/#about' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Contact', href: '/#contact' },
]

export const resumeNavigation: NavigationItem[] = [
  { label: 'Portfolio work', href: '/#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const profile: SiteProfile = {
  name: 'Caitlin Hawley',
  role: 'Frontend Developer',
  email: 'caitlin.j.hawley@gmail.com',
  location: 'Franklin, Tennessee',
  experienceLabel: '15+ years',
  website: 'https://www.caitlinhawley.com',
  shortSummary: 'I’m a senior frontend engineer in Franklin, Tennessee, building accessible interfaces with Vue.js, TypeScript, and CSS.',
  summary:
    'Frontend developer with 15+ years of experience turning visual ideas into clear, reusable interfaces. I focus on accessible interfaces, Vue, Nuxt, TypeScript, and design systems — combining design sensibility with practical, human-centered solutions.',
  approach:
    'I’m drawn to the space where design, technology, and human understanding meet. I care about details — from the logic under the hood to the little moments people experience on screen. I build accessible, reusable interfaces with Vue, Nuxt, and TypeScript, and I love turning complex problems into simple, intuitive solutions.',
  contacts: [
    { label: 'Email', href: 'mailto:caitlin.j.hawley@gmail.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/caitlindowning/', external: true },
    { label: 'GitHub', href: 'https://github.com/cdowning', external: true },
    { label: 'CodePen', href: 'https://codepen.io/cdowning', external: true },
  ],
}

export const workItems: WorkItem[] = [
  {
    index: '01',
    title: 'Component library',
    eyebrow: 'Scalable UI building blocks',
    description: 'A flexible, accessible component library built for consistency and real-world use.',
    href: 'https://storybook.caitlinhawley.com/',
    linkLabel: 'Open Storybook',
    external: true,
    tags: ['Vue', 'TypeScript', 'Design systems', 'Accessibility'],
    specimen: 'components',
  },
  {
    index: '02',
    title: 'Interaction studies',
    eyebrow: 'People-centered experiences',
    description: 'A lightweight skeleton loading state shaped with CSS keyframes.',
    href: 'https://codepen.io/cdowning/pen/dEVWKb',
    linkLabel: 'Open skeleton demo on CodePen',
    external: true,
    tags: ['User research', 'Prototyping', 'Interaction design'],
    specimen: 'interaction',
  },
  {
    index: '03',
    title: 'Frontend systems',
    eyebrow: 'Portfolio case study',
    description: 'One Vue.js timeline serves the homepage and résumé. A typed slot shapes each layout, CSS custom properties position the markers, and aria-current identifies the current role.',
    href: '#experience',
    linkLabel: 'See the homepage timeline',
    relatedLink: { href: '/resume/#experience', label: 'See the résumé timeline' },
    tags: ['Vue', 'TypeScript', 'CSS', 'Accessibility'],
    tagTitles: { Vue: 'Vue.js' },
    specimen: 'systems',
  },
]

export const experience: ExperienceRole[] = [
  {
    company: 'Allocate',
    current: true,
    title: 'Senior Frontend Engineer',
    period: 'July 2025 — Present',
    shortPeriod: '2025 — Present',
    discipline: 'Product engineering',
    bullets: [
      'Develop rich, focused user experiences for new products.',
      'Partner with product to iterate on designs and user experience flows.',
      'Deliver customer-facing and administrative portal features across the stack.',
      'Build reusable, testable code that supports engineering maturity.',
    ],
    skills: ['Vue', 'TypeScript', 'Design systems', 'Product development'],
  },
  {
    company: 'Allocate',
    title: 'Frontend Engineer',
    period: 'April 2024 — July 2025',
    shortPeriod: '2024 — 2025',
    discipline: 'Frontend engineering',
    bullets: [
      'Developed frontend web applications with Vue.js and TypeScript.',
      'Collaborated with product and design to refine interfaces and user flows.',
      'Contributed to cross-functional design, development, testing, and delivery.',
      'Wrote clean, maintainable, and testable application code.',
    ],
    skills: ['Vue', 'TypeScript', 'Frontend architecture', 'Accessibility'],
  },
  {
    company: 'Quore',
    title: 'Frontend Developer',
    period: 'October 2016 — April 2024',
    shortPeriod: '2016 — 2024',
    discipline: 'Product development',
    bullets: [
      'Create and manage global Vue.js components using Storybook.',
      'Build product experiences with Nuxt.',
      'Resolve styling and functionality issues.',
      'Implement features in an established product.',
    ],
    skills: ['Vue', 'Nuxt', 'TypeScript', 'Storybook'],
  },
  {
    company: 'NIC, Inc',
    title: 'Senior User Interface Designer',
    period: 'May 2016 — October 2016',
    shortPeriod: '2016',
    discipline: 'Web applications',
    bullets: [
      'Implemented and maintained styles and scripts.',
      'Communicated project risks.',
      'Analyzed interface problems and created practical solutions.',
    ],
    skills: ['JavaScript', 'Sass', 'Product design'],
  },
  {
    company: 'NIC, Inc',
    title: 'User Interface Designer',
    period: 'May 2011 — May 2016',
    shortPeriod: '2011 — 2016',
    discipline: 'Digital products',
    bullets: [
      'Improved TN.gov usability.',
      'Partnered across product roles.',
      'Designed interactive web/mobile prototypes.',
      'Built standards-compliant cross-browser interfaces.',
    ],
    skills: ['HTML', 'CSS', 'JavaScript', 'Responsive design'],
  },
  {
    company: 'ARS Interactive',
    title: 'Frontend Developer',
    period: 'March 2010 — May 2011',
    shortPeriod: '2010 — 2011',
    discipline: 'Web foundations',
    bullets: [
      'Managed digital advertising experiences.',
      'Translated creative direction into compliant interfaces.',
      'Implemented standards-aligned web applications.',
    ],
    skills: ['HTML', 'CSS', 'JavaScript', 'UI implementation'],
  },
]

export const education: EducationEntry = {
  school: 'The Art Institute of Tennessee—Nashville',
  degree: 'BFA Interactive Media & Web Design',
  period: '2007 — 2009',
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Core skills',
    items: ['Vue.js', 'Nuxt', 'TypeScript', 'JavaScript', 'HTML', 'CSS & Sass', 'Accessibility', 'Design systems'],
  },
  {
    title: 'Tools I use',
    items: ['Storybook', 'Figma', 'Tailwind', 'Git', 'VS Code', 'Vitest', 'Claude', 'Codex', 'Spec-Driven Development'],
  },
]

export const toolkit = [
  'Vue',
  'TypeScript',
  'JavaScript',
  'Sass',
  'Tailwind',
  'Figma',
  'Storybook',
  'Accessibility',
  'Design systems',
  'Claude',
  'Codex',
  'Spec-Driven Development',
]
