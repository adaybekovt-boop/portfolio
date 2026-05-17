import { getTranslations } from 'next-intl/server';
import { listProjects } from '@/lib/projects';
import type { Locale } from '@/i18n/routing';
import ProjectCard from './ProjectCard';
import MotionReveal from './MotionReveal';

export default async function SelectedWork({ locale }: { locale: Locale }) {
  const t = await getTranslations('work');
  const projects = listProjects(locale);
  const primary = projects.find((p) => p.featured && p.slug === 'orbits');
  const secondary = projects.filter((p) => p.slug !== 'orbits');

  return (
    <section id="work" className="shell py-24 md:py-40">
      <MotionReveal>
        <header className="grid grid-cols-12 gap-6 mb-12 md:mb-20">
          <p className="mono col-span-12 md:col-span-2">{t('sectionLabel')}</p>
          <h2 className="col-span-12 md:col-span-10 font-sans text-3xl md:text-5xl tracking-tight font-medium max-w-[18ch]">
            {t('sectionTitle')}
          </h2>
        </header>
      </MotionReveal>

      <div className="grid grid-cols-12 gap-6">
        {primary ? (
          <MotionReveal className="col-span-12">
            <ProjectCard project={primary} size="lg" />
          </MotionReveal>
        ) : null}

        {secondary.map((p, i) => (
          <MotionReveal
            key={p.slug}
            delay={0.1 * (i + 1)}
            className="col-span-12 md:col-span-6 flex"
          >
            <ProjectCard project={p} size="sm" />
          </MotionReveal>
        ))}
      </div>
    </section>
  );
}
