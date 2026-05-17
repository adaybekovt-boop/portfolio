import type { Locale } from '@/i18n/routing';
import type { ComponentType } from 'react';

type MDXModule = { default: ComponentType };

export async function loadCaseStudy(
  slug: string,
  locale: Locale,
): Promise<ComponentType | null> {
  try {
    const mod = (await import(
      `../../content/${locale}/${slug}.mdx`
    )) as MDXModule;
    return mod.default;
  } catch {
    if (locale !== 'en') {
      try {
        const fallback = (await import(
          `../../content/en/${slug}.mdx`
        )) as MDXModule;
        return fallback.default;
      } catch {
        return null;
      }
    }
    return null;
  }
}
