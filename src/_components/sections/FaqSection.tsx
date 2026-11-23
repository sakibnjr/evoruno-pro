import { Container } from '@/_components/layout/Container';
import { ScrollStagger } from '@/_components/motion/ScrollStagger';
import { Accordion } from '@/_ui/accordion';
import { FAQS } from '@/data/landing';

export function FaqSection() {
  return (
    <section className="bg-light-section py-20 text-light-section-text sm:py-24">
      <Container>
        <ScrollStagger>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p
                data-stagger-item
                className="text-xs font-medium uppercase tracking-[0.2em] text-light-muted"
              >
                COMMON QUESTIONS
              </p>
              <h2
                data-split-heading
                className="mt-3 font-display text-3xl font-semibold leading-[1.15] tracking-[-0.02em] text-balance text-light-section-text sm:text-4xl"
              >
                Got Questions?
                <br />
                Simple Answers.
              </h2>
            </div>

            <div data-stagger-item className="lg:col-span-6 lg:col-start-7">
              <Accordion items={FAQS} />
            </div>
          </div>
        </ScrollStagger>
      </Container>
    </section>
  );
}
