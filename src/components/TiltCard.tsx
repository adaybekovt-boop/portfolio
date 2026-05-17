'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import {
  useEffect,
  useRef,
  type CSSProperties,
  type PropsWithChildren,
} from 'react';

const SPRING = { stiffness: 220, damping: 28, mass: 0.6 };

export default function TiltCard({
  children,
  intensity = 6,
  className,
}: PropsWithChildren<{ intensity?: number; className?: string }>) {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);

  const rx = useSpring(useTransform(py, [-0.5, 0.5], [intensity, -intensity]), SPRING);
  const ry = useSpring(useTransform(px, [-0.5, 0.5], [-intensity, intensity]), SPRING);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const el = ref.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      px.set((e.clientX - r.left) / r.width - 0.5);
      py.set((e.clientY - r.top) / r.height - 0.5);
    };
    const onLeave = () => {
      px.set(0);
      py.set(0);
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [px, py]);

  const style: CSSProperties = {
    rotateX: rx as unknown as number,
    rotateY: ry as unknown as number,
    transformStyle: 'preserve-3d',
    transformPerspective: 1100,
  } as CSSProperties;

  return (
    <motion.div ref={ref} style={style} className={className}>
      {children}
    </motion.div>
  );
}
