'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const PHASES = ['init', 'load.fonts', 'load.shaders', 'mount', 'ready'];

export default function Preloader() {
  const overlay = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const phaseRef = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDone(true);
      document.documentElement.classList.remove('preload-lock');
      return;
    }

    document.documentElement.classList.add('preload-lock');

    const progress = { v: 0, phase: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(overlay.current, {
          opacity: 0,
          duration: 0.55,
          ease: 'power2.inOut',
          onComplete: () => {
            document.documentElement.classList.remove('preload-lock');
            setDone(true);
          },
        });
      },
    });

    tl.to(progress, {
      v: 100,
      phase: PHASES.length - 1,
      duration: 1.3,
      ease: 'power2.inOut',
      onUpdate: () => {
        const v = Math.round(progress.v);
        if (counter.current)
          counter.current.textContent = String(v).padStart(3, '0');
        if (bar.current) bar.current.style.transform = `scaleX(${v / 100})`;
        const idx = Math.min(PHASES.length - 1, Math.floor(progress.phase));
        if (phaseRef.current) phaseRef.current.textContent = PHASES[idx];
      },
    });

    return () => {
      tl.kill();
      document.documentElement.classList.remove('preload-lock');
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={overlay}
      className="fixed inset-0 z-[100] bg-[color:var(--color-bg)] grid place-items-center"
      aria-hidden="true"
    >
      <div className="w-[min(86vw,520px)]">
        <div className="flex items-baseline justify-between gap-4 mb-3 font-mono text-xs text-[color:var(--color-fg-muted)]">
          <span>
            <span className="text-[color:var(--color-accent)]">●</span>{' '}
            <span ref={phaseRef}>{PHASES[0]}</span>
          </span>
          <span className="text-[color:var(--color-fg)]">
            <span ref={counter}>000</span>%
          </span>
        </div>
        <div className="h-px w-full bg-[color:var(--color-rule)] relative">
          <div
            ref={bar}
            className="absolute inset-0 origin-left bg-[color:var(--color-accent)]"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
        <p className="mt-6 font-mono text-[10px] tracking-wide text-[color:var(--color-fg-dim)] leading-relaxed">
          tamer.dev — compiling portfolio<br />
          three.js · gsap · motion · lenis · next.js
        </p>
      </div>
    </div>
  );
}
