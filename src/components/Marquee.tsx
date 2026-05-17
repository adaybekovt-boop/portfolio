'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Marquee({ items }: { items: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const doubled = [...items, ...items];

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const el = ref.current;
    if (!el) return;

    const skewSetter = gsap.quickSetter(el, 'skewY', 'deg');
    const clamp = gsap.utils.clamp(-7, 7);
    const proxy = { skew: 0 };

    const trigger = ScrollTrigger.create({
      onUpdate: (self) => {
        const target = clamp(self.getVelocity() / -220);
        if (Math.abs(target) > Math.abs(proxy.skew)) {
          proxy.skew = target;
          gsap.to(proxy, {
            skew: 0,
            duration: 0.9,
            ease: 'elastic.out(1, 0.3)',
            overwrite: true,
            onUpdate: () => skewSetter(proxy.skew),
          });
        }
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <div
      ref={ref}
      className="marquee py-6 border-y border-[color:var(--color-rule)]"
    >
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="font-mono text-sm tracking-wide text-[color:var(--color-fg-muted)]"
          >
            {item}
            <span className="mx-6 text-[color:var(--color-fg-dim)]">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
