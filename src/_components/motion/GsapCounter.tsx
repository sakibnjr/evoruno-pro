'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';

interface GsapCounterProps {
  value: string;
  className?: string;
}

export function GsapCounter({ value, className }: GsapCounterProps) {
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    const match = value.match(/^(\d+)(.*)$/);
    if (!match) return;

    const target = Number.parseInt(match[1], 10);
    const suffix = match[2] ?? '';
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const state = { current: 0 };
      const tween = gsap.to(state, {
        current: target,
        duration: 1.25,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
        onUpdate: () => {
          el.textContent = `${Math.round(state.current)}${suffix}`;
        },
      });

      return () => tween.kill();
    });

    return () => mm.revert();
  }, [value]);

  return (
    <span ref={spanRef} className={className}>
      {value}
    </span>
  );
}
