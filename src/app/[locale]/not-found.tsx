import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';

export default function LocaleNotFound() {
  const t = useTranslations('notFound');

  return (
    <section className="shell py-32 md:py-48">
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-8 md:col-start-2">
          <p className="mono mb-6">{t('title')}</p>
          <h1 className="font-sans text-4xl md:text-6xl tracking-tight leading-none">
            {t('body')}
          </h1>
          <Link
            href="/"
            className="mono mt-12 inline-block border-b border-fg-muted pb-1 text-fg"
          >
            ← {t('back')}
          </Link>
        </div>
      </div>
    </section>
  );
}
