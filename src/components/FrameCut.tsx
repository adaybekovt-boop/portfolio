'use client';

import { motion, AnimatePresence } from 'motion/react';

type Variant = 'flash' | 'black' | 'wipe-right';

export default function FrameCut({
  active,
  variant = 'flash',
}: {
  active: boolean;
  variant?: Variant;
}) {
  return (
    <AnimatePresence>
      {active ? (
        <motion.div
          key="cut"
          className="pointer-events-none fixed inset-0 z-[90]"
          initial={
            variant === 'wipe-right'
              ? { clipPath: 'inset(0 100% 0 0)' }
              : { opacity: 0 }
          }
          animate={
            variant === 'wipe-right'
              ? { clipPath: 'inset(0 0 0 0)' }
              : { opacity: 1 }
          }
          exit={
            variant === 'wipe-right'
              ? { clipPath: 'inset(0 0 0 100%)' }
              : { opacity: 0 }
          }
          transition={{ duration: variant === 'wipe-right' ? 0.32 : 0.18, ease: [0.16, 1, 0.3, 1] }}
          style={{
            background:
              variant === 'black'
                ? 'var(--color-bg)'
                : variant === 'flash'
                  ? 'var(--color-fg)'
                  : 'var(--color-accent)',
          }}
        />
      ) : null}
    </AnimatePresence>
  );
}
