'use client';

import { useEffect, useRef, type ReactNode, type JSX } from 'react';

export default function RevealOnScroll({
  children,
  delay = 0,
  as: Tag = 'div',
  className,
}: {
  children: ReactNode;
  delay?: number;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      el.setAttribute('data-revealed', 'true');
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            window.setTimeout(() => {
              target.setAttribute('data-revealed', 'true');
            }, delay);
            io.unobserve(target);
          }
        });
      },
      { threshold: 0.18, rootMargin: '0px 0px -8% 0px' },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [delay]);

  const Component = Tag as keyof JSX.IntrinsicElements;
  return (
    // @ts-expect-error — dynamic tag
    <Component ref={ref} className={`reveal ${className ?? ''}`}>
      {children}
    </Component>
  );
}
