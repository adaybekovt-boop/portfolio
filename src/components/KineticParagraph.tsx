'use client';

import { motion, useInView } from 'motion/react';
import { useMemo, useRef } from 'react';

type Props = {
  text: string;
  accents?: string[];
  className?: string;
};

export default function KineticParagraph({ text, accents = [], className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });

  const accentSet = useMemo(
    () => new Set(accents.map((a) => a.toLowerCase().replace(/[.,;:]/g, ''))),
    [accents],
  );

  const words = text.split(/\s+/);

  return (
    <div ref={ref} className={className}>
      <p>
        {words.map((word, i) => {
          const cleaned = word.toLowerCase().replace(/[.,;:—–-]/g, '');
          const isAccent = accentSet.has(cleaned);

          return (
            <motion.span
              key={`${word}-${i}`}
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{
                duration: 0.55,
                delay: 0.015 * i,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={
                isAccent
                  ? 'inline-block mr-[0.22em] text-[color:var(--color-accent)]'
                  : 'inline-block mr-[0.22em]'
              }
            >
              {word}
            </motion.span>
          );
        })}
      </p>
    </div>
  );
}
