import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { SITE_URL } from '@/lib/contact';
import { PROJECT_SLUGS } from '@/lib/projects';

const ROUTES = ['', ...PROJECT_SLUGS.map((s) => `/${s}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const route of ROUTES) {
    for (const locale of routing.locales) {
      const prefix =
        locale === routing.defaultLocale ? '' : `/${locale}`;
      entries.push({
        url: `${SITE_URL}${prefix}${route}`,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: route === '' ? 1 : 0.7,
      });
    }
  }

  return entries;
}
