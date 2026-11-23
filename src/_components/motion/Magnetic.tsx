'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { gsap } from '@/lib/gsap';

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function Magnetic({ children, className, strength = 0.25 }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
      const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' });

      const handleMove = (event: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const relX = (event.clientX - (rect.left + rect.width / 2)) * strength;
        const relY = (event.clientY - (rect.top + rect.height / 2)) * strength;
        xTo(Math.max(-10, Math.min(10, relX)));
        yTo(Math.max(-10, Math.min(10, relY)));
      };

      const handleLeave = () => {
        gsap.to(el, {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: 'elastic.out(1, 0.45)',
          overwrite: 'auto',
        });
      };

      el.addEventListener('mousemove', handleMove);
      el.addEventListener('mouseleave', handleLeave);

      return () => {
        el.removeEventListener('mousemove', handleMove);
        el.removeEventListener('mouseleave', handleLeave);
        gsap.set(el, { clearProps: 'x,y' });
      };
    });

    return () => mm.revert();
  }, [strength]);

  return (
    <div ref={ref} className={className ?? 'inline-flex'}>
      {children}
    </div>
  );
}
