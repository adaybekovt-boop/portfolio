import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { routing, type Locale } from '@/i18n/routing';
import { getProject } from '@/lib/projects';
import { loadCaseStudy } from '@/lib/mdx';
import CaseStudy from '@/components/CaseStudy';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const project = getProject('orbits', locale as Locale);
  return {
    title: project?.title ?? 'Orbits',
    description: project?.summary,
    openGraph: {
      title: project?.title,
      description: project?.summary,
    },
  };
}

export default async function OrbitsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const project = getProject('orbits', locale as Locale);
  if (!project) notFound();

  const Content = await loadCaseStudy('orbits', locale as Locale);
  const t = await getTranslations('caseStudy');

  return (
    <CaseStudy project={project} locale={locale as Locale}>
      {Content ? <Content /> : <p className="prose-doc">{t('sections.problem')}: TODO</p>}
    </CaseStudy>
  );
}
