export type StackCategoryKey =
  | 'languages'
  | 'frameworks'
  | 'mobile'
  | 'tools'
  | 'other';

export const STACK: Record<StackCategoryKey, string[]> = {
  languages: ['TypeScript', 'JavaScript', 'Dart', 'Python', 'Rust', 'SQL'],
  frameworks: ['Next.js', 'React', 'Node.js', 'Express'],
  mobile: ['Flutter', 'Dart', 'Capacitor', 'Tauri'],
  tools: ['Git', 'Vite', 'Webpack', 'Docker', 'pnpm', 'Vercel', 'Figma'],
  other: [
    'React Three Fiber',
    'Three.js',
    'GSAP / ScrollTrigger',
    'Lenis',
    'Motion',
    'WebRTC',
    'IndexedDB / Hive',
    'AI engineering',
    'Prompt engineering',
  ],
};

export const STACK_ORDER: StackCategoryKey[] = [
  'languages',
  'frameworks',
  'mobile',
  'tools',
  'other',
];
