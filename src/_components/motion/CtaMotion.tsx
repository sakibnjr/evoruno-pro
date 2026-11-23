'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { gsap, SplitText } from '@/lib/gsap';

interface CtaMotionProps {
  children: ReactNode;
  className?: string;
}

const TARGET_WAVE_FILL =
  'M0,0 L1440,0 L1440,34 C1295,104 1130,180 940,186 C720,192 540,78 360,28 C210,-12 85,18 0,76 Z';
const TARGET_WAVE_STROKE =
  'M0,76 C85,18 210,-12 360,28 C540,78 720,192 940,186 C1130,180 1295,104 1440,34';

export function CtaMotion({ children, className }: CtaMotionProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      let split: SplitText | undefined;

      const ctx = gsap.context(() => {
        const waveFill = el.querySelector<SVGPathElement>('[data-cta-wave-fill]');
        const waveStroke = el.querySelector<SVGPathElement>('[data-cta-wave-stroke]');

        if (waveFill) {
          gsap.to(waveFill, {
            morphSVG: TARGET_WAVE_FILL,
            duration: 1.35,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 86%', once: true },
          });
        }

        if (waveStroke) {
          gsap.to(waveStroke, {
            morphSVG: TARGET_WAVE_STROKE,
            duration: 1.35,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 86%', once: true },
          });
        }

        const heading = el.querySelector<HTMLElement>('[data-cta-split]');
        if (heading) {
          split = SplitText.create(heading, { type: 'lines,words', mask: 'lines' });
          gsap.from(split.words, {
            yPercent: 112,
            rotate: 1.2,
            opacity: 0,
            duration: 0.82,
            stagger: 0.048,
            ease: 'power4.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: el, start: 'top 82%', once: true },
          });
        }

        gsap.fromTo(
          '[data-cta-item]',
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: el, start: 'top 82%', once: true },
          }
        );

        gsap.to('[data-cta-aurora]', {
          yPercent: -14,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.1,
          },
        });
      }, el);

      return () => {
        split?.revert();
        ctx.revert();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
