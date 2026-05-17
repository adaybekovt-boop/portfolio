import { setRequestLocale } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing, type Locale } from '@/i18n/routing';
import Hero from '@/components/Hero';
import SelectedWork from '@/components/SelectedWork';
import About from '@/components/About';
import Stack from '@/components/Stack';
import Contact from '@/components/Contact';
import KineticBanner from '@/components/KineticBanner';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  const banner =
    locale === 'ru'
      ? ['full-stack', 'mobile', 'ai engineering', 'prompt engineering', 'flutter', 'next.js']
      : ['full-stack', 'mobile', 'ai engineering', 'prompt engineering', 'flutter', 'next.js'];

  return (
    <>
      <Hero />
      <SelectedWork locale={locale as Locale} />
      <About />
      <KineticBanner words={banner} />
      <Stack />
      <Contact />
    </>
  );
}
