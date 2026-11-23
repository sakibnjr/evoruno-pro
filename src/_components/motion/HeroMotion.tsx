'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { gsap, SplitText } from '@/lib/gsap';

interface HeroMotionProps {
  children: ReactNode;
  className?: string;
}

export function HeroMotion({ children, className }: HeroMotionProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      let split: SplitText | undefined;

      const ctx = gsap.context(() => {
        const title = root.querySelector<HTMLElement>('[data-hero-split]');
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        if (title) {
          split = SplitText.create(title, { type: 'lines,words', mask: 'lines' });
          tl.from(
            split.words,
            {
              yPercent: 115,
              rotate: 1.4,
              opacity: 0,
              duration: 0.85,
              stagger: 0.05,
              ease: 'power4.out',
              clearProps: 'transform,opacity',
            },
            0.08
          );
        }

        tl.fromTo(
          '[data-hero-fade]',
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 },
          0.3
        )
          .fromTo(
            '[data-hero-wing-left]',
            { x: -48, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.9, ease: 'power3.out' },
            0.22
          )
          .fromTo(
            '[data-hero-wing-right]',
            { x: 48, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.9, ease: 'power3.out' },
            0.22
          );

        gsap.to('[data-hero-wing-left]', {
          y: -9,
          duration: 3.1,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        gsap.to('[data-hero-wing-right]', {
          y: 9,
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        const pulses = root.querySelectorAll<SVGPathElement>('[data-circuit-pulse]');
        pulses.forEach((path, idx) => {
          const length = path.getTotalLength();
          gsap.set(path, { strokeDasharray: `90 ${length}`, strokeDashoffset: length + 90 });
          gsap.to(path, {
            strokeDashoffset: -90,
            duration: 2.8,
            repeat: -1,
            delay: idx * 0.7,
            ease: 'power1.inOut',
          });
        });

        gsap.to('[data-hero-bottom-glow]', {
          opacity: 0.78,
          scale: 1.04,
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }, root);

      return () => {
        split?.revert();
        ctx.revert();
      };
    });

    mm.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
      const leftWing = root.querySelector<HTMLElement>('[data-hero-wing-left]');
      const rightWing = root.querySelector<HTMLElement>('[data-hero-wing-right]');
      if (!leftWing || !rightWing) return;

      const xL = gsap.quickTo(leftWing, 'x', { duration: 0.7, ease: 'power3.out' });
      const xR = gsap.quickTo(rightWing, 'x', { duration: 0.7, ease: 'power3.out' });

      const onMove = (e: MouseEvent) => {
        const rect = root.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        xL(nx * -16);
        xR(nx * -16);
      };

      root.addEventListener('mousemove', onMove);
      return () => {
        root.removeEventListener('mousemove', onMove);
        gsap.set([leftWing, rightWing], { clearProps: 'x' });
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={rootRef} className={className}>
      {children}
    </div>
  );
}
