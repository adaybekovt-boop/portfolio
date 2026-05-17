import { getTranslations } from 'next-intl/server';
import { CONTACT } from '@/lib/contact';
import MotionReveal from './MotionReveal';

export default async function Contact() {
  const t = await getTranslations('contact');

  const lines = [
    { label: t('email'), value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    {
      label: t('telegram'),
      value: CONTACT.telegramHandle,
      href: CONTACT.telegram,
    },
    {
      label: t('whatsapp'),
      value: CONTACT.whatsappHandle,
      href: CONTACT.whatsapp,
    },
    { label: t('github'), value: CONTACT.githubHandle, href: CONTACT.github },
  ];

  return (
    <section
      id="contact"
      className="shell py-24 md:py-44 border-t border-[color:var(--color-rule)]"
    >
      <div className="grid grid-cols-12 gap-6">
        <p className="mono col-span-12 md:col-span-2">{t('sectionLabel')}</p>

        <MotionReveal className="col-span-12 md:col-span-10">
          <h2 className="font-sans text-4xl md:text-7xl tracking-tight font-medium leading-[1] mb-8">
            {t('sectionTitle')}.
          </h2>
          <p className="text-[color:var(--color-fg-muted)] max-w-[44ch] mb-12">
            {t('intro')}
          </p>

          <ul className="divide-y divide-[color:var(--color-rule)] border-y border-[color:var(--color-rule)] max-w-2xl">
            {lines.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target={l.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={
                    l.href.startsWith('mailto:')
                      ? undefined
                      : 'noreferrer noopener'
                  }
                  className="group flex items-baseline justify-between gap-6 py-5 hover:text-[color:var(--color-accent)] transition-colors duration-150"
                >
                  <span className="mono">{l.label}</span>
                  <span className="font-mono text-sm md:text-base text-[color:var(--color-fg)] group-hover:text-[color:var(--color-accent)]">
                    {l.value}
                    <span className="inline-block ml-2 transition-transform duration-150 group-hover:translate-x-0.5">
                      ↗
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </MotionReveal>
      </div>
    </section>
  );
}
