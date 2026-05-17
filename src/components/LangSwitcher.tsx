'use client';

import { useTranslations } from 'next-intl';
import { usePathname, useRouter, routing } from '@/i18n/routing';

export default function LangSwitcher({ current }: { current: string }) {
  const t = useTranslations('langSwitcher');
  const pathname = usePathname();
  const router = useRouter();

  return (
    <nav aria-label={t('label')} className="flex items-center gap-1 font-mono text-xs">
      {routing.locales.map((loc) => {
        const active = loc === current;
        return (
          <button
            key={loc}
            type="button"
            onClick={() => router.replace(pathname, { locale: loc })}
            className={
              active
                ? 'px-1.5 py-1 text-[color:var(--color-fg)] underline underline-offset-4 decoration-[color:var(--color-accent)]'
                : 'px-1.5 py-1 text-[color:var(--color-fg-muted)] hover:text-[color:var(--color-fg)] transition-colors duration-150'
            }
            aria-current={active ? 'page' : undefined}
          >
            {t(loc)}
          </button>
        );
      })}
    </nav>
  );
}
