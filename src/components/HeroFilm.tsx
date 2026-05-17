'use client';

import { useEffect, useRef, type PropsWithChildren } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { filmProgress } from '@/lib/scene-helpers';

export default function HeroFilm({ children }: PropsWithChildren) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Skip the pinned ScrollFilm on phones — too heavy alongside R3F + Lenis.
    // Mobile gets a static composition that already looks finished on first paint.
    if (window.matchMedia('(max-width: 767px), (pointer: coarse)').matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (!root.current) return;
      const q = gsap.utils.selector(root);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: '+=200%',
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => filmProgress.set(self.progress),
        },
        defaults: { ease: 'none' },
      });

      // Shot 1 → Shot 2 — name compresses to a corner, meta + scroll hint slide in.
      tl.to(q('[data-shot="name"]'), {
        scale: 0.42,
        xPercent: -28,
        yPercent: -34,
        duration: 1,
      })
        .fromTo(
          q('[data-shot="meta"]'),
          { opacity: 0, x: -40 },
          { opacity: 1, x: 0, duration: 1 },
          '<0.25',
        )
        .fromTo(
          q('[data-shot="scrollhint"]'),
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.8 },
          '<0.2',
        );

      // Shot 2 → Shot 3 — positioning paragraph + CTAs reveal.
      tl.fromTo(
        q('[data-shot="positioning"]'),
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1 },
      ).fromTo(
        q('[data-shot="ctas"]'),
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.9 },
        '<0.25',
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="top"
      className="relative overflow-hidden min-h-[100dvh] md:h-[100dvh]"
    >
      {children}
    </section>
  );
}
