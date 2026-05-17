import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { Hanken_Grotesk, JetBrains_Mono } from 'next/font/google';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { CONTACT, SITE_URL } from '@/lib/contact';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import GrainOverlay from '@/components/GrainOverlay';
import LenisProvider from '@/components/LenisProvider';
import Preloader from '@/components/Preloader';
import '../globals.css';

const sans = Hanken_Grotesk({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-sans',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin', 'cyrillic', 'cyrillic-ext'],
  variable: '--font-mono',
  display: 'swap',
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t('siteTitle'),
      template: `%s — ${t('siteTitle')}`,
    },
    description: t('siteDescription'),
    alternates: {
      canonical: '/',
      languages: {
        en: '/',
        ru: '/ru',
      },
    },
    openGraph: {
      type: 'website',
      url: SITE_URL,
      siteName: t('siteTitle'),
      title: t('siteTitle'),
      description: t('siteDescription'),
      locale: locale === 'ru' ? 'ru_RU' : 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: t('siteTitle'),
      description: t('siteDescription'),
    },
    icons: {
      icon: '/favicon.svg',
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  const personLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Tamirlan Adaybekov',
    alternateName: 'Tamer',
    jobTitle: 'Software Engineer',
    url: SITE_URL,
    email: `mailto:${CONTACT.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Aktobe',
      addressCountry: 'KZ',
    },
    sameAs: [CONTACT.github, CONTACT.telegram],
  };

  return (
    <html lang={locale} className={`${sans.variable} ${mono.variable}`}>
      <body>
        <Preloader />
        <LenisProvider />
        <ScrollProgress />
        <GrainOverlay />
        <NextIntlClientProvider>
          <Nav locale={locale} />
          <main id="content">{children}</main>
          <Footer />
        </NextIntlClientProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
        />
      </body>
    </html>
  );
}
