'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { gsap, SplitText } from '@/lib/gsap';

interface ProcessMotionProps {
  children: ReactNode;
  className?: string;
}

const STAGE_SHAPES = [
  'M12,3 A9,9 0 1,1 11.99,3 Z',
  'M12,3 L20,7.5 L20,16.5 L12,21 L4,16.5 L4,7.5 Z',
  'M12,2 L21,12 L12,22 L3,12 Z',
  'M12,2 L19,11 L15,11 L15,21 L9,21 L9,11 L5,11 Z',
];

export function ProcessMotion({ children, className }: ProcessMotionProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      let split: SplitText | undefined;
      let cycleCall: gsap.core.Tween | undefined;

      const ctx = gsap.context(() => {
        const heading = el.querySelector<HTMLElement>('[data-process-heading]');
        if (heading) {
          split = SplitText.create(heading, { type: 'lines,words', mask: 'lines' });
          gsap.from(split.words, {
            yPercent: 110,
            opacity: 0,
            duration: 0.78,
            stagger: 0.045,
            ease: 'power4.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: el, start: 'top 84%', once: true },
          });
        }

        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: 'top 80%', once: true },
        });

        tl.fromTo(
          '[data-process-line]',
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 1.05, ease: 'power2.inOut' },
          0
        ).fromTo(
          '[data-process-step]',
          { y: 24, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.65,
            stagger: 0.16,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.08
        );

        gsap.fromTo(
          '[data-process-pulse]',
          { left: '0%', opacity: 0 },
          {
            left: '100%',
            opacity: 1,
            duration: 3.4,
            repeat: -1,
            ease: 'none',
            keyframes: [
              { opacity: 0, left: '0%', duration: 0 },
              { opacity: 1, left: '12%', duration: 0.4 },
              { opacity: 1, left: '88%', duration: 2.6 },
              { opacity: 0, left: '100%', duration: 0.4 },
            ],
          }
        );

        const morphTarget = el.querySelector<SVGPathElement>('[data-process-morph]');
        const steps = el.querySelectorAll<HTMLElement>('[data-process-step]');
        if (morphTarget && steps.length) {
          let activeIdx = 0;
          const activateStep = (idx: number) => {
            gsap.to(morphTarget, {
              morphSVG: STAGE_SHAPES[idx % STAGE_SHAPES.length],
              duration: 0.45,
              ease: 'power2.inOut',
            });
          };

          const loopStep = () => {
            activeIdx = (activeIdx + 1) % steps.length;
            activateStep(activeIdx);
            cycleCall = gsap.delayedCall(2.4, loopStep);
          };
          cycleCall = gsap.delayedCall(2.4, loopStep);

          steps.forEach((stepEl, idx) => {
            const onEnter = () => {
              cycleCall?.pause();
              activateStep(idx);
            };
            const onLeave = () => {
              cycleCall?.resume();
            };
            stepEl.addEventListener('mouseenter', onEnter);
            stepEl.addEventListener('mouseleave', onLeave);
            stepEl.addEventListener('focusin', onEnter);
            stepEl.addEventListener('focusout', onLeave);
          });
        }
      }, el);

      return () => {
        cycleCall?.kill();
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
