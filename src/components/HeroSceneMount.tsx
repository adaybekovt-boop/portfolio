'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import VisibilityGate from './VisibilityGate';

const HeroScene = dynamic(() => import('./three/HeroScene'), {
  ssr: false,
  loading: () => null,
});

export default function HeroSceneMount() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Check basic WebGL availability — skip gracefully on very old browsers.
    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        (canvas.getContext('experimental-webgl') as WebGLRenderingContext | null);
      if (!gl) return;
    } catch {
      return;
    }

    // Skip when the device is reporting save-data (cellular savings mode).
    type Conn = { saveData?: boolean };
    const conn =
      (navigator as Navigator & { connection?: Conn }).connection ?? undefined;
    if (conn?.saveData) return;

    setEnabled(true);
  }, []);

  if (!enabled) return null;

  return (
    <VisibilityGate
      className="absolute inset-0 pointer-events-none"
      rootMargin="400px"
    >
      <HeroScene />
    </VisibilityGate>
  );
}
