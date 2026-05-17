import type { Locale } from '@/i18n/routing';

export type Project = {
  slug: string;
  title: string;
  role: string;
  period: string;
  stack: string[];
  summary: string;
  cover?: string;
  demoUrl?: string;
  repoUrl?: string;
  featured: boolean;
};

type LocalizedProject = {
  slug: string;
  period: string;
  stack: string[];
  cover?: string;
  demoUrl?: string;
  repoUrl?: string;
  featured: boolean;
  i18n: Record<Locale, { title: string; role: string; summary: string }>;
};

const PROJECTS: LocalizedProject[] = [
  {
    slug: 'orbits',
    period: '2024 — present',
    stack: [
      'Flutter',
      'Dart',
      'WebRTC',
      'Hive / Isar',
      'libsodium',
      'Riverpod',
    ],
    repoUrl: 'https://github.com/adaybekovt-boop/orbits',
    featured: true,
    i18n: {
      en: {
        title: 'Orbits',
        role: 'Solo — architecture, full stack',
        summary:
          'Decentralized peer-to-peer messenger. WebRTC transport, end-to-end encryption, local-first storage. Single Flutter codebase ships to iOS, Android, desktop and web.',
      },
      ru: {
        title: 'Orbits',
        role: 'Один — архитектура, разработка',
        summary:
          'Децентрализованный P2P-мессенджер. Транспорт на WebRTC, сквозное шифрование, локальное хранилище. Одна Flutter-кодовая база собирается под iOS, Android, desktop и web.',
      },
    },
  },
  {
    slug: 'ekeb',
    period: '2025',
    stack: [
      'Next.js 15',
      'React Three Fiber',
      'Three.js',
      'GSAP / ScrollTrigger',
      'Lenis',
      'Motion',
      'Tailwind v4',
      'TypeScript',
    ],
    featured: true,
    i18n: {
      en: {
        title: 'EKEB — college site',
        role: 'Solo — design and build',
        summary:
          'Marketing and information site for EKEB college. Cinematic scroll experience: 3D hero scene, pinned scroll choreography, smooth scroll, motion-driven reveals. Built end-to-end as a brand and prospective-student touchpoint.',
      },
      ru: {
        title: 'EKEB — сайт колледжа',
        role: 'Один — дизайн и разработка',
        summary:
          'Информационно-имиджевый сайт колледжа EKEB. Кинематографичный скролл: 3D-сцена в hero, pinned-секции, smooth scroll, моушн-раскрытия. Полный цикл — от дизайна до сборки.',
      },
    },
  },
  {
    slug: 'gmg',
    period: '2024',
    stack: ['Next.js', 'TypeScript', 'Tailwind'],
    featured: false,
    i18n: {
      en: {
        title: 'GMG — Global Master Group',
        role: 'Solo — design and build',
        summary:
          'Marketing site for a beverage production company. Catalog, contact, multi-language groundwork.',
      },
      ru: {
        title: 'GMG — Global Master Group',
        role: 'Один — дизайн и разработка',
        summary:
          'Сайт компании по производству напитков. Каталог, контакты, основа под мультиязычность.',
      },
    },
  },
];

export function listProjects(locale: Locale): Project[] {
  return PROJECTS.map((p) => ({
    slug: p.slug,
    period: p.period,
    stack: p.stack,
    cover: p.cover,
    demoUrl: p.demoUrl,
    repoUrl: p.repoUrl,
    featured: p.featured,
    title: p.i18n[locale].title,
    role: p.i18n[locale].role,
    summary: p.i18n[locale].summary,
  }));
}

export function getProject(slug: string, locale: Locale): Project | undefined {
  return listProjects(locale).find((p) => p.slug === slug);
}

export const PROJECT_SLUGS = PROJECTS.map((p) => p.slug);
