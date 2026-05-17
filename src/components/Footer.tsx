import { getTranslations } from 'next-intl/server';
import { CONTACT } from '@/lib/contact';

export default async function Footer() {
  const t = await getTranslations('footer');
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[color:var(--color-rule)]">
      <div className="shell py-10 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[color:var(--color-fg-muted)]">
        <p>
          © {year} Tamirlan Adaybekov. {t('rights')}
        </p>
        <p>
          <a
            href={CONTACT.github}
            target="_blank"
            rel="noreferrer noopener"
            className="hover:text-[color:var(--color-fg)] transition-colors duration-150"
          >
            github
          </a>
          <span className="mx-3 text-[color:var(--color-fg-dim)]">·</span>
          <a
            href={`mailto:${CONTACT.email}`}
            className="hover:text-[color:var(--color-fg)] transition-colors duration-150"
          >
            email
          </a>
        </p>
      </div>
    </footer>
  );
}
