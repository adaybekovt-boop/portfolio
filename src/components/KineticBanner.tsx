'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type Props = {
  words: string[];
  reverse?: boolean;
};

export default function KineticBanner({ words, reverse = false }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const doubled = [...words, ...words, ...words];

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const root = ref.current;
    const t = track.current;
    if (!root || !t) return;

    const skewSetter = gsap.quickSetter(root, 'skewX', 'deg');
    const clamp = gsap.utils.clamp(-9, 9);
    const proxy = { skew: 0 };

    const trigger = ScrollTrigger.create({
      onUpdate: (self) => {
        const target = clamp(self.getVelocity() / -200);
        if (Math.abs(target) > Math.abs(proxy.skew)) {
          proxy.skew = target;
          gsap.to(proxy, {
            skew: 0,
            duration: 1,
            ease: 'elastic.out(1, 0.35)',
            overwrite: true,
            onUpdate: () => skewSetter(proxy.skew),
          });
        }
      },
    });

    const tween = gsap.to(t, {
      xPercent: reverse ? 0 : -50,
      x: reverse ? '50%' : 0,
      ease: 'none',
      scrollTrigger: {
        trigger: root,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.2,
      },
    });

    return () => {
      trigger.kill();
      tween.kill();
    };
  }, [reverse]);

  return (
    <div
      ref={ref}
      className="overflow-hidden border-y border-[color:var(--color-rule)] py-8 md:py-12"
    >
      <div
        ref={track}
        className="flex gap-12 whitespace-nowrap"
        style={{
          transform: reverse ? 'translate3d(-50%,0,0)' : 'translate3d(0,0,0)',
        }}
      >
        {doubled.map((w, i) => (
          <span
            key={`${w}-${i}`}
            className="font-sans text-[clamp(2.2rem,7vw,8rem)] leading-none tracking-tight font-medium text-[color:var(--color-fg)]"
          >
            {w}
            <span className="ml-12 inline-block translate-y-[-0.15em] text-[color:var(--color-accent)]">
              ●
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
