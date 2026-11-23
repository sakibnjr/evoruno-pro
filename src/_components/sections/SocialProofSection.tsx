import { Container } from '@/_components/layout/Container';
import { BenefitsMarqueeStrip } from '@/_components/motion/BenefitsMarqueeStrip';
import { ScrollStagger } from '@/_components/motion/ScrollStagger';
import { HeroBottomPreview } from '@/_components/sections/HeroBottomPreview';
import { ProjectsCarousel } from '@/_components/sections/ProjectsCarousel';
import { METRICS, PROJECTS } from '@/data/landing';

export function SocialProofSection() {
  return (
    <section
      id="work"
      className="relative scroll-mt-24 bg-light-section pt-6 text-light-section-text"
    >
      <Container>
        <HeroBottomPreview />

        <ScrollStagger className="pb-20 sm:pb-24">
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p
                data-stagger-item
                className="text-xs font-medium uppercase tracking-[0.2em] text-light-muted"
              >
                OUR RECENT WORK
              </p>
              <h2
                data-split-heading
                className="mt-3 font-display text-3xl font-semibold leading-[1.14] tracking-[-0.02em] text-balance text-light-section-text sm:text-4xl"
              >
                Real Businesses.
                <br />
                Real Results.
              </h2>
            </div>

            <p
              data-stagger-item
              className="text-sm leading-relaxed text-pretty text-light-muted lg:col-span-5 lg:col-start-8 lg:pt-6"
            >
              From local shops to growing companies, we build websites and apps
              that look great, work smoothly, and help our clients win more
              customers.
            </p>
          </div>

          <ProjectsCarousel metrics={METRICS} projects={PROJECTS} />
        </ScrollStagger>
      </Container>

      <BenefitsMarqueeStrip />
    </section>
  );
}
