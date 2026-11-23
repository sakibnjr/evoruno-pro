'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { gsap, ScrollTrigger, SplitText } from '@/lib/gsap';

interface ServicesScrollMotionProps {
  children: ReactNode;
  className?: string;
}

export function ServicesScrollMotion({ children, className }: ServicesScrollMotionProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference) and (min-width: 1024px)', () => {
      let split: SplitText | undefined;

      const ctx = gsap.context(() => {
        const track = el.querySelector<HTMLElement>('[data-services-track]');
        const progressBar = el.querySelector<HTMLElement>('[data-services-progress]');
        const countEl = el.querySelector<HTMLElement>('[data-services-count]');
        const heading = el.querySelector<HTMLElement>('[data-services-heading]');
        const cards = el.querySelectorAll<HTMLElement>('[data-service-card]');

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

        gsap.fromTo(
          '[data-services-header]',
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.68,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: el, start: 'top 84%', once: true },
          }
        );

        if (!track) return;

        const getDistance = () => Math.max(0, track.scrollWidth - track.clientWidth);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: 'center center',
            end: () => `+=${Math.max(getDistance() * 1.35, 600)}`,
            pin: true,
            scrub: 0.85,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (!countEl) return;
              const visible = Math.min(6, 3 + Math.round(self.progress * 3));
              countEl.textContent = `0${visible} / 06`;
            },
          },
        });

        tl.to(track, { x: () => -getDistance(), ease: 'none' }, 0);

        if (progressBar) {
          tl.fromTo(
            progressBar,
            { scaleX: 0, transformOrigin: 'left center' },
            { scaleX: 1, ease: 'none' },
            0
          );
        }

        cards.forEach((card, index) => {
          if (index < 3) return;
          gsap.fromTo(
            card,
            { opacity: 0.35, scale: 0.93, y: 24 },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                containerAnimation: tl,
                start: 'left 96%',
                end: 'left 68%',
                scrub: true,
              },
            }
          );
        });
      }, el);

      const raf = requestAnimationFrame(() => ScrollTrigger.refresh());

      return () => {
        cancelAnimationFrame(raf);
        split?.revert();
        ctx.revert();
      };
    });

    mm.add('(prefers-reduced-motion: no-preference) and (max-width: 1023px)', () => {
      const ctx = gsap.context(() => {
        const cards = el.querySelectorAll<HTMLElement>('[data-service-card]');
        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { y: 36, opacity: 0, scale: 0.97 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.65,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: { trigger: card, start: 'top 86%', once: true },
            }
          );
        });
      }, el);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
