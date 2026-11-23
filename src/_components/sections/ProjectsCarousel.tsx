'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import type { MetricItem, ProjectItem } from '@/data/landing';
import { ProjectCard } from '@/_components/cards/ProjectCard';
import { ArrowLeftIcon, ArrowRightIcon } from '@/_components/icons/UiIcons';
import { GsapCounter } from '@/_components/motion/GsapCounter';
import { Magnetic } from '@/_components/motion/Magnetic';
import { Flip, gsap } from '@/lib/gsap';

interface ProjectsCarouselProps {
  metrics: MetricItem[];
  projects: ProjectItem[];
}

export function ProjectsCarousel({ metrics, projects }: ProjectsCarouselProps) {
  const [offset, setOffset] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);

  const orderedProjects = projects.map(
    (_, index) => projects[(index + offset) % projects.length]
  );

  useLayoutEffect(() => {
    const state = flipStateRef.current;
    if (!state) return;
    flipStateRef.current = null;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      Flip.from(state, {
        duration: 0.6,
        ease: 'power3.inOut',
        stagger: 0.04,
        scale: true,
      });
    });

    return () => mm.revert();
  }, [offset]);

  const cycle = (delta: number) => {
    const grid = gridRef.current;
    if (grid) {
      flipStateRef.current = Flip.getState(grid.querySelectorAll('[data-flip-card]'));
    }
    setOffset((prev) => (prev + delta + projects.length) % projects.length);
  };

  return (
    <>
      <div className="mt-12 flex flex-wrap items-end justify-between gap-8">
        <div className="grid grid-cols-2 gap-x-10 gap-y-6 sm:grid-cols-4 sm:gap-x-14">
          {metrics.map((metric) => (
            <div key={metric.label} data-stagger-item>
              <p className="font-display text-2xl font-semibold tracking-tight tabular-nums text-light-section-text sm:text-3xl">
                <GsapCounter value={metric.value} />
              </p>
              <p className="mt-1 text-[13px] text-light-muted">{metric.label}</p>
            </div>
          ))}
        </div>

        <div data-stagger-item className="flex items-center gap-2.5">
          <Magnetic strength={0.3}>
            <button
              type="button"
              onClick={() => cycle(-1)}
              aria-label="Previous project"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-light-border bg-light-card text-light-section-text touch-manipulation transition-[border-color,color,transform] duration-150 hover:border-primary/50 hover:text-primary active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-light-section cursor-pointer"
            >
              <ArrowLeftIcon className="h-4 w-4" />
            </button>
          </Magnetic>
          <Magnetic strength={0.3}>
            <button
              type="button"
              onClick={() => cycle(1)}
              aria-label="Next project"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-light-border bg-light-card text-light-section-text touch-manipulation transition-[border-color,color,transform] duration-150 hover:border-primary/50 hover:text-primary active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-light-section cursor-pointer"
            >
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          </Magnetic>
        </div>
      </div>

      <div
        ref={gridRef}
        className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {orderedProjects.map((project, index) => (
          <div key={project.id} data-stagger-item data-flip-card data-flip-id={project.id}>
            <ProjectCard
              project={project}
              highlighted={offset > 0 && index === 0}
            />
          </div>
        ))}
      </div>
    </>
  );
}
