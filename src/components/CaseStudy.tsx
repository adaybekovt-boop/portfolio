import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import type { Project } from '@/lib/projects';
import type { Locale } from '@/i18n/routing';

export default async function CaseStudy({
  project,
  children,
}: {
  project: Project;
  children: ReactNode;
  locale?: Locale;
}) {
  const t = await getTranslations('caseStudy');

  return (
    <article className="shell py-20 md:py-36">
      <Link
        href="/#work"
        className="mono inline-flex items-center gap-2 mb-12 hover:text-[color:var(--color-fg)] transition-colors duration-150"
      >
        ← {t('backToWork')}
      </Link>

      <header className="grid grid-cols-12 gap-6 mb-16 md:mb-24 border-b border-[color:var(--color-rule)] pb-12">
        <p className="mono col-span-12 md:col-span-2">{project.slug}</p>
        <div className="col-span-12 md:col-span-10">
          <h1 className="font-sans text-5xl md:text-8xl tracking-tight font-medium leading-[0.95]">
            {project.title}
          </h1>
          <p className="mt-8 text-[color:var(--color-fg-muted)] max-w-[60ch] text-lg leading-relaxed">
            {project.summary}
          </p>

          <dl className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-6 font-mono text-xs">
            <div>
              <dt className="text-[color:var(--color-fg-muted)] mb-2">{t('role')}</dt>
              <dd className="text-[color:var(--color-fg)]">{project.role}</dd>
            </div>
            <div>
              <dt className="text-[color:var(--color-fg-muted)] mb-2">{t('period')}</dt>
              <dd className="text-[color:var(--color-fg)]">{project.period}</dd>
            </div>
            <div>
              <dt className="text-[color:var(--color-fg-muted)] mb-2">{t('stack')}</dt>
              <dd className="text-[color:var(--color-fg)] leading-relaxed">
                {project.stack.join(', ')}
              </dd>
            </div>
          </dl>

          {(project.demoUrl || project.repoUrl) && (
            <div className="mt-10 flex flex-wrap gap-3 font-mono text-sm">
              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="border border-[color:var(--color-rule)] px-4 py-2 hover:border-[color:var(--color-fg-muted)] transition-colors duration-150"
                >
                  {t('demo')} ↗
                </a>
              ) : null}
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="border border-[color:var(--color-rule)] px-4 py-2 hover:border-[color:var(--color-fg-muted)] transition-colors duration-150"
                >
                  {t('repo')} ↗
                </a>
              ) : null}
            </div>
          )}
        </div>
      </header>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-10 md:col-start-3">
          <div className="prose-doc">{children}</div>
        </div>
      </div>
    </article>
  );
}
