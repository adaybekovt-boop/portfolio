import { getTranslations } from 'next-intl/server';
import KineticParagraph from './KineticParagraph';

const ACCENTS_BY_LOCALE: Record<string, string[]> = {
  en: ['AI', 'engineering', 'prompt', 'engineering.', 'production', 'work'],
  ru: ['AI', 'engineering', 'prompt', 'engineering.', 'продакшен-работой'],
};

export default async function About() {
  const t = await getTranslations('about');
  const body = t('body');
  const isRu = /[а-яё]/i.test(body);
  const accents = ACCENTS_BY_LOCALE[isRu ? 'ru' : 'en'];

  return (
    <section
      id="about"
      className="shell py-20 md:py-32 border-t border-[color:var(--color-rule)]"
    >
      <div className="grid grid-cols-12 gap-6">
        <p className="mono col-span-12 md:col-span-2">{t('sectionLabel')}</p>
        <div className="col-span-12 md:col-span-9 md:col-start-3">
          <KineticParagraph
            text={body}
            accents={accents}
            className="font-sans text-2xl md:text-4xl tracking-tight font-medium leading-snug max-w-[40ch] text-[color:var(--color-fg)]"
          />
        </div>
      </div>
    </section>
  );
}
