'use client';

import { useId, useLayoutEffect, useRef, useState } from 'react';
import type { FaqItem } from '@/data/landing';
import { Flip, gsap } from '@/lib/gsap';
import { cn } from '@/lib/utils';

interface AccordionProps {
  items: FaqItem[];
}

export function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);
  const panelRefs = useRef<Array<HTMLDivElement | null>>([]);

  useLayoutEffect(() => {
    const state = flipStateRef.current;
    if (!state) return;
    flipStateRef.current = null;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      Flip.from(state, {
        duration: 0.34,
        ease: 'power2.out',
        nested: true,
      });

      if (openIndex !== null) {
        const activePanel = panelRefs.current[openIndex];
        if (activePanel) {
          gsap.fromTo(
            activePanel,
            { opacity: 0, y: -6 },
            {
              opacity: 1,
              y: 0,
              duration: 0.28,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            }
          );
        }
      }
    });

    return () => mm.revert();
  }, [openIndex]);

  const handleToggle = (index: number) => {
    const list = listRef.current;
    if (list) {
      flipStateRef.current = Flip.getState(list.querySelectorAll('[data-faq-row]'));
    }
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div ref={listRef} className="divide-y divide-light-border border-b border-light-border">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `${baseId}-panel-${index}`;
        const triggerId = `${baseId}-trigger-${index}`;

        return (
          <div
            key={item.question}
            data-faq-row
            data-flip-id={`faq-${index}`}
            className="py-3 first:pt-0"
          >
            <button
              id={triggerId}
              type="button"
              onClick={() => handleToggle(index)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="group flex min-h-[44px] w-full items-center justify-between gap-4 rounded-lg py-2 text-left touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-light-section cursor-pointer"
            >
              <span className="text-base font-medium text-light-section-text transition-colors duration-150 group-hover:text-primary">
                {item.question}
              </span>
              <svg
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                className={cn(
                  'h-4 w-4 shrink-0 text-light-muted transition-transform duration-200',
                  isOpen && 'rotate-180 text-light-section-text'
                )}
              >
                <path
                  d="M5 7.5L10 12.5L15 7.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {isOpen ? (
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                ref={(el) => {
                  panelRefs.current[index] = el;
                }}
              >
                <p className="pt-1 pb-3 pr-8 text-sm leading-relaxed text-pretty text-light-muted">
                  {item.answer}
                </p>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
