import { getTranslations } from 'next-intl/server';
import MagneticLink from './MagneticLink';
import HeroSceneMount from './HeroSceneMount';
import BackgroundGrid from './BackgroundGrid';
import HeroFilm from './HeroFilm';

function RevealWords({ text, base = 0 }: { text: string; base?: number }) {
  const words = text.split(' ');
  return (
    <>
      {words.map((word, i) => {
        const delay = base + i * 70;
        return (
          <span key={`${word}-${i}`} className="reveal-word mr-[0.22em]">
            <span style={{ ['--reveal-delay' as string]: `${delay}ms` }}>
              {word}
            </span>
          </span>
        );
      })}
    </>
  );
}

export default async function Hero() {
  const t = await getTranslations('hero');

  return (
    <HeroFilm>
      <BackgroundGrid />
      <HeroSceneMount />

      <div className="relative shell min-h-[100dvh] grid grid-cols-12 gap-x-6 gap-y-8 content-between pt-20 pb-12 md:pt-24 md:pb-16">
        <div
          data-shot="status"
          className="col-span-12 md:col-span-4 md:row-start-1 self-start"
        >
          <p className="mono">
            <span className="text-[color:var(--color-accent)]">●</span>{' '}
            {t('available')}
          </p>
        </div>

        <div
          data-shot="name"
          className="col-span-12 md:col-span-12 md:row-start-2 self-center origin-left pointer-events-none"
        >
          <h1 className="font-sans text-[clamp(2.5rem,10.5vw,9.5rem)] leading-[0.9] tracking-tight font-medium mix-blend-difference">
            <RevealWords text={t('name')} base={140} />
            <span className="caret align-baseline" aria-hidden="true" />
          </h1>
        </div>

        <div
          data-shot="meta"
          className="col-span-12 md:col-span-3 md:row-start-3 self-end"
        >
          <dl className="space-y-3 font-mono text-xs text-[color:var(--color-fg-muted)] bg-[color:var(--color-bg)]/55 backdrop-blur-[2px] p-3 -m-3">
            <div className="flex justify-between gap-4 border-b border-[color:var(--color-rule)] pb-2">
              <dt>role</dt>
              <dd className="text-[color:var(--color-fg)]">{t('role')}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[color:var(--color-rule)] pb-2">
              <dt>based</dt>
              <dd className="text-[color:var(--color-fg)]">{t('location')}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[color:var(--color-rule)] pb-2">
              <dt>github</dt>
              <dd className="text-[color:var(--color-fg)]">adaybekovt-boop</dd>
            </div>
          </dl>
        </div>

        <div
          data-shot="positioning"
          className="col-span-12 md:col-span-6 md:col-start-5 md:row-start-3 self-end"
        >
          <p className="text-lg md:text-xl leading-snug max-w-[34ch] text-[color:var(--color-fg)]">
            {t('positioning')}
          </p>

          <div data-shot="ctas" className="mt-8 flex flex-wrap items-center gap-3">
            <MagneticLink
              href="#work"
              className="font-mono text-sm px-5 py-3 bg-[color:var(--color-accent)] text-[color:var(--color-bg)] hover:opacity-90 transition-opacity duration-150"
            >
              → {t('ctaWork')}
            </MagneticLink>
            <MagneticLink
              href="#contact"
              className="font-mono text-sm px-5 py-3 border border-[color:var(--color-rule)] text-[color:var(--color-fg)] hover:border-[color:var(--color-fg-muted)] transition-colors duration-150 bg-[color:var(--color-bg)]/40 backdrop-blur-[2px]"
            >
              {t('ctaContact')}
            </MagneticLink>
          </div>
        </div>

        <div
          data-shot="scrollhint"
          className="col-span-12 md:col-span-2 md:col-start-11 md:row-start-3 self-end justify-self-end"
        >
          <p className="mono text-right">
            scroll<br />
            <span className="text-[color:var(--color-accent)]">↓</span>
          </p>
        </div>
      </div>
    </HeroFilm>
  );
}
