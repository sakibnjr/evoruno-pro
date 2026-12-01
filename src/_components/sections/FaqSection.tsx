import { Container } from '@/_components/layout/Container';
import { ScrollStagger } from '@/_components/motion/ScrollStagger';
import { Accordion } from '@/_ui/accordion';
import { SectionEyebrow } from '@/_ui/eyebrow';
import { FAQS } from '@/data/landing';

export function FaqSection() {
  return (
    <section className="bg-light-section py-20 text-light-section-text sm:py-24">
      <Container>
        <ScrollStagger>
          <div className="border-b border-light-border pb-8">
            <div data-stagger-item>
              <SectionEyebrow label="COMMON QUESTIONS" tone="light" />
            </div>
            <h2
              data-split-heading
              className="mt-4 w-full font-display text-3xl font-semibold leading-[1.15] tracking-[-0.02em] text-light-section-text sm:text-4xl"
            >
              Got Questions? Simple Answers.
            </h2>
            <p
              data-stagger-item
              className="mt-3 w-full text-sm leading-relaxed text-light-muted sm:text-[15px]"
            >
              Clear answers about pricing, timelines, updates, and ongoing
              support so you know exactly what to expect before starting.
            </p>
          </div>

          <div data-stagger-item className="mt-8">
            <Accordion items={FAQS} />
          </div>
        </ScrollStagger>
      </Container>
    </section>
  );
}
