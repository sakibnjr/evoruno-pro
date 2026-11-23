'use client';

import { useEffect, useRef } from 'react';
import { HeroPreviewBody } from '@/_components/sections/HeroPreviewBody';
import { gsap } from '@/lib/gsap';

export function HeroBottomPreview() {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const card = cardRef.current;
    if (!stage || !card) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          stage,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            delay: 0.3,
            ease: 'power3.out',
            clearProps: 'y,opacity',
          }
        );

        gsap.fromTo(
          card,
          { transformPerspective: 1300, rotateX: 18, scale: 0.96 },
          {
            transformPerspective: 1300,
            rotateX: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: document.documentElement,
              start: 'top top',
              end: '+=420',
              scrub: 0.5,
            },
          }
        );
      }, stage);

      return () => ctx.revert();
    });

    mm.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
      const rotY = gsap.quickTo(card, 'rotateY', { duration: 0.55, ease: 'power3.out' });

      const handleMove = (event: MouseEvent) => {
        const rect = stage.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / rect.width - 0.5;
        rotY(nx * 8);
      };

      const handleLeave = () => {
        rotY(0);
      };

      stage.addEventListener('mousemove', handleMove);
      stage.addEventListener('mouseleave', handleLeave);

      return () => {
        stage.removeEventListener('mousemove', handleMove);
        stage.removeEventListener('mouseleave', handleLeave);
        gsap.set(card, { clearProps: 'rotateY' });
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={stageRef}
      className="hero-3d-stage relative z-30 -mt-36 mb-16 w-full sm:-mt-44 sm:mb-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 left-1/2 h-28 w-4/5 -translate-x-1/2 rounded-full bg-primary/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 left-1/2 h-12 w-[92%] -translate-x-1/2 rounded-full bg-background/50 blur-xl"
      />

      <div
        ref={cardRef}
        className="hero-3d-card relative rounded-2xl border border-primary/40 border-t-accent/50 bg-gradient-to-b from-card via-card to-background text-foreground"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-t-2xl border-b border-border/80 bg-background/85 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/45" />
              <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/45" />
              <span className="h-2.5 w-2.5 rounded-full bg-primary/80" />
            </div>
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Client Results Overview
            </span>
          </div>

          <div className="hidden rounded-md border border-border/80 bg-card/95 px-4 py-1 text-[11px] text-muted-foreground shadow-inner sm:block">
            yourbusiness.com
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/15 px-2.5 py-0.5 text-[11px] font-medium text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Growing Online
          </span>
        </div>

        <HeroPreviewBody />

        <div
          aria-hidden="true"
          className="h-2.5 w-full rounded-b-2xl border-t border-border/60 bg-gradient-to-b from-muted to-background"
        />
      </div>
    </div>
  );
}
