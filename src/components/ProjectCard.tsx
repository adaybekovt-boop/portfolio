import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import type { Project } from '@/lib/projects';
import ProjectThumbMount from './ProjectThumbMount';
import TiltCard from './TiltCard';

type Size = 'lg' | 'sm';

export default async function ProjectCard({
  project,
  size = 'sm',
}: {
  project: Project;
  size?: Size;
}) {
  const t = await getTranslations('work');
  const isLarge = size === 'lg';

  return (
    <TiltCard intensity={isLarge ? 4 : 5} className="h-full">
      <article
        className={`card-shift group relative flex flex-col h-full border border-[color:var(--color-rule)] bg-[color:var(--color-bg-elev)] ${
          isLarge ? 'p-7 md:p-10' : 'p-6 md:p-8'
        }`}
      >
        <header className="flex items-baseline justify-between gap-4 mb-6">
          <p className="mono">{project.slug}</p>
          <p className="mono">{project.period}</p>
        </header>

        <div className={`flex-1 grid ${isLarge ? 'md:grid-cols-5 gap-8' : 'gap-6'}`}>
          <div className={isLarge ? 'md:col-span-3' : ''}>
            <h3
              className={
                isLarge
                  ? 'font-sans text-4xl md:text-6xl tracking-tight leading-[0.95] font-medium'
                  : 'font-sans text-3xl md:text-4xl tracking-tight leading-tight font-medium'
              }
            >
              {project.title}
            </h3>
            <p className="mt-4 text-[color:var(--color-fg-muted)] max-w-[52ch] leading-relaxed">
              {project.summary}
            </p>
          </div>

          <div
            className={
              isLarge
                ? 'md:col-span-2 md:pl-8 md:border-l md:border-[color:var(--color-rule)] flex flex-col gap-6'
                : 'flex flex-col gap-6'
            }
          >
            {isLarge ? (
              <div className="hidden md:block max-w-[260px]">
                <ProjectThumbMount slug={project.slug} />
              </div>
            ) : null}

            <div>
              <p className="mono mb-3">stack</p>
              <ul className="flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-xs text-[color:var(--color-fg)]">
                {project.stack.map((tag) => (
                  <li
                    key={tag}
                    className="border border-[color:var(--color-rule)] px-2 py-1"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <footer className="mt-8 pt-6 border-t border-[color:var(--color-rule)] flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-xs">
          <Link
            href={`/${project.slug}` as '/orbits'}
            className="text-[color:var(--color-fg)] hover:text-[color:var(--color-accent)] transition-colors duration-150"
          >
            → {t('viewCaseStudy')}
          </Link>
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="text-[color:var(--color-fg-muted)] hover:text-[color:var(--color-fg)] transition-colors duration-150"
            >
              {t('viewRepo')} ↗
            </a>
          ) : null}
          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="text-[color:var(--color-fg-muted)] hover:text-[color:var(--color-fg)] transition-colors duration-150"
            >
              {t('viewLive')} ↗
            </a>
          ) : null}
        </footer>
      </article>
    </TiltCard>
  );
}
