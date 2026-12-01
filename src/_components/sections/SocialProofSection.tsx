import { Container } from '@/_components/layout/Container';
import { ScrollStagger } from '@/_components/motion/ScrollStagger';
import { HeroBottomPreview } from '@/_components/sections/HeroBottomPreview';
import { ProjectsCarousel } from '@/_components/sections/ProjectsCarousel';
import { SectionEyebrow } from '@/_ui/eyebrow';
import { METRICS, PROJECTS } from '@/data/landing';

export function SocialProofSection() {
  return (
    <section
      id="work"
      className="relative scroll-mt-24 bg-light-section pt-6 pb-20 text-light-section-text sm:pb-24"
    >
      <Container>
        <HeroBottomPreview />

        <ScrollStagger>
          <div className="border-b border-light-border pb-8">
            <div data-stagger-item>
              <SectionEyebrow label="OUR RECENT WORK" tone="light" />
            </div>
            <h2
              data-split-heading
              className="mt-4 w-full font-display text-3xl font-semibold leading-[1.14] tracking-[-0.02em] text-light-section-text sm:text-4xl"
            >
              Real Businesses. Real Results.
            </h2>
            <p
              data-stagger-item
              className="mt-3 w-full text-sm leading-relaxed text-light-muted sm:text-[15px]"
            >
              From local shops to growing companies, we build websites and apps
              that look great, work smoothly, and help our clients win more
              customers.
            </p>
          </div>

          <ProjectsCarousel metrics={METRICS} projects={PROJECTS} />
        </ScrollStagger>
      </Container>
    </section>
  );
}
