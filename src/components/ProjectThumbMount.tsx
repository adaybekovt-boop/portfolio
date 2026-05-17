'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const ProjectThumb3D = dynamic(() => import('./three/ProjectThumb3D'), {
  ssr: false,
  loading: () => null,
});

export default function ProjectThumbMount({ slug }: { slug: string }) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // On phones (narrow viewport OR touch pointer) we don't mount per-card R3F.
    // Hero already spends the R3F budget; piling more canvases hurts FPS and battery.
    if (window.matchMedia('(max-width: 767px), (pointer: coarse)').matches) return;
    setEnabled(true);
  }, []);

  if (!enabled) {
    return (
      <div
        className="hidden md:block aspect-square w-full border border-[color:var(--color-rule)] bg-[color:var(--color-bg)]"
        aria-hidden="true"
      />
    );
  }

  return <ProjectThumb3D slug={slug} />;
}
