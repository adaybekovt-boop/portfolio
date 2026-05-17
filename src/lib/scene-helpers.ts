import { motionValue } from 'motion/react';

export const filmProgress = motionValue(0);

export function sceneProgress(p: number, start: number, end: number): number {
  if (end === start) return 0;
  const v = (p - start) / (end - start);
  return Math.min(1, Math.max(0, v));
}

export function hit(p: number, peak: number, width = 0.04): number {
  const d = Math.abs(p - peak);
  if (d >= width) return 0;
  return Math.pow(1 - d / width, 2);
}
