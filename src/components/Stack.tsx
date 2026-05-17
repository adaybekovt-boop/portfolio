import { getTranslations } from 'next-intl/server';
import { STACK, STACK_ORDER } from '@/lib/stack';
import MotionReveal from './MotionReveal';
import Marquee from './Marquee';

export default async function Stack() {
  const t = await getTranslations('stack');
  const marqueeItems = STACK_ORDER.flatMap((cat) => STACK[cat]);

  return (
    <section
      id="stack"
      className="border-t border-[color:var(--color-rule)] py-20 md:py-36"
    >
      <div className="shell">
        <MotionReveal>
          <header className="grid grid-cols-12 gap-6 mb-10 md:mb-16">
            <p className="mono col-span-12 md:col-span-2">{t('sectionLabel')}</p>
            <h2 className="col-span-12 md:col-span-10 font-sans text-3xl md:text-5xl tracking-tight font-medium">
              {t('sectionTitle')}
            </h2>
          </header>
        </MotionReveal>

        <dl className="grid grid-cols-12 gap-x-6 gap-y-10">
          {STACK_ORDER.map((cat, i) => (
            <MotionReveal
              key={cat}
              delay={0.06 * i}
              className="col-span-12 md:col-span-6 lg:col-span-4"
            >
              <div className="border-t border-[color:var(--color-rule)] pt-4">
                <dt className="mono mb-4">{t(`categories.${cat}`)}</dt>
                <dd>
                  <ul className="space-y-1.5 font-mono text-sm text-[color:var(--color-fg)]">
                    {STACK[cat].map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            </MotionReveal>
          ))}
        </dl>
      </div>

      <div className="mt-20 md:mt-32">
        <Marquee items={marqueeItems} />
      </div>
    </section>
  );
}
