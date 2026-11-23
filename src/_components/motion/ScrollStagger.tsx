'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { gsap, SplitText } from '@/lib/gsap';

interface ScrollStaggerProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
  yOffset?: number;
}

export function ScrollStagger({
  children,
  className,
  stagger = 0.1,
  yOffset = 24,
}: ScrollStaggerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const splits: SplitText[] = [];

      const ctx = gsap.context(() => {
        const headings = container.querySelectorAll<HTMLElement>('[data-split-heading]');
        headings.forEach((heading) => {
          const split = SplitText.create(heading, { type: 'lines,words', mask: 'lines' });
          splits.push(split);
          gsap.from(split.words, {
            yPercent: 110,
            rotate: 1.2,
            opacity: 0,
            duration: 0.78,
            stagger: 0.045,
            ease: 'power4.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: heading, start: 'top 85%', once: true },
          });
        });

        const scrubParagraphs = container.querySelectorAll<HTMLElement>('[data-scrub-words]');
        scrubParagraphs.forEach((para) => {
          const split = SplitText.create(para, { type: 'words' });
          splits.push(split);
          gsap.fromTo(
            split.words,
            { opacity: 0.25 },
            {
              opacity: 1,
              stagger: 0.04,
              ease: 'none',
              scrollTrigger: {
                trigger: para,
                start: 'top 84%',
                end: 'bottom 58%',
                scrub: 0.6,
              },
            }
          );
        });

        const items = container.querySelectorAll('[data-stagger-item]');
        if (items.length) {
          gsap.fromTo(
            items,
            { y: yOffset, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.72,
              stagger,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: { trigger: container, start: 'top 84%', once: true },
            }
          );
        }

        const parallaxTargets = container.querySelectorAll<HTMLElement>('[data-parallax-y]');
        parallaxTargets.forEach((target) => {
          const shift = Number(target.dataset.parallaxY ?? '24');
          gsap.fromTo(
            target,
            { y: -shift },
            {
              y: shift,
              ease: 'none',
              scrollTrigger: {
                trigger: container,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.1,
              },
            }
          );
        });

        const floaters = container.querySelectorAll('[data-float-node]');
        if (floaters.length) {
          gsap.to(floaters, {
            y: -7,
            duration: 2.8,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
            stagger: 0.35,
          });
        }
      }, container);

      return () => {
        splits.forEach((s) => s.revert());
        ctx.revert();
      };
    });

    return () => mm.revert();
  }, [stagger, yOffset]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
