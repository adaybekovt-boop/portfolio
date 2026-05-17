import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import LangSwitcher from './LangSwitcher';

export default async function Nav({ locale }: { locale: string }) {
  const t = await getTranslations('nav');

  const links = [
    { href: '/#work', label: t('work') },
    { href: '/#about', label: t('about') },
    { href: '/#stack', label: t('stack') },
    { href: '/#contact', label: t('contact') },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-sm bg-[color:var(--color-bg)]/85 border-b border-[color:var(--color-rule)]">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:bg-[color:var(--color-bg-elev)] focus:px-3 focus:py-2 focus:text-sm focus:font-mono"
      >
        {t('skipToContent')}
      </a>
      <div className="shell flex h-14 items-center justify-between gap-6">
        <Link
          href="/"
          className="font-mono text-sm tracking-tight text-[color:var(--color-fg)] hover:text-[color:var(--color-accent)] transition-colors duration-150"
        >
          tamer<span className="text-[color:var(--color-fg-muted)]">.dev</span>
        </Link>

        <nav className="hidden md:block">
          <ul className="flex items-center gap-7 font-mono text-xs text-[color:var(--color-fg-muted)]">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="hover:text-[color:var(--color-fg)] transition-colors duration-150"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <LangSwitcher current={locale} />
      </div>
    </header>
  );
}
