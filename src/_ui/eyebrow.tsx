'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { cn } from '@/lib/utils';

interface SectionEyebrowProps {
  label: string;
  tone?: 'dark' | 'light';
  morphId?: string;
  autoMorph?: boolean;
  className?: string;
}

const EYEBROW_SHAPES = [
  'M12,2 L21,12 L12,22 L3,12 Z',
  'M12,3 L20,7.5 L20,16.5 L12,21 L4,16.5 L4,7.5 Z',
  'M12,3 A9,9 0 1,1 11.99,3 Z',
];

export function SectionEyebrow({
  label,
  tone = 'dark',
  morphId,
  autoMorph = true,
  className,
}: SectionEyebrowProps) {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!autoMorph) return;
    const pathEl = pathRef.current;
    if (!pathEl) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      let idx = 0;
      let timer: gsap.core.Tween | undefined;

      const cycle = () => {
        idx = (idx + 1) % EYEBROW_SHAPES.length;
        gsap.to(pathEl, {
          morphSVG: EYEBROW_SHAPES[idx],
          duration: 0.65,
          ease: 'power2.inOut',
        });
        timer = gsap.delayedCall(2.8, cycle);
      };

      timer = gsap.delayedCall(2.2, cycle);
      return () => timer?.kill();
    });

    return () => mm.revert();
  }, [autoMorph]);

  return (
    <div className={cn('inline-flex items-center gap-2.5', className)}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="h-4 w-4 shrink-0 text-primary"
      >
        <path
          ref={pathRef}
          {...(morphId ? { [morphId]: true } : {})}
          d={EYEBROW_SHAPES[0]}
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
      <p
        className={cn(
          'text-xs font-medium uppercase tracking-[0.2em]',
          tone === 'light' ? 'text-light-muted' : 'text-muted-foreground'
        )}
      >
        {label}
      </p>
    </div>
  );
}
