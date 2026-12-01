import Link from 'next/link';
import { ServiceCard } from '@/_components/cards/ServiceCard';
import { ArrowRightIcon } from '@/_components/icons/UiIcons';
import { Container } from '@/_components/layout/Container';
import { BenefitsMarqueeStrip } from '@/_components/motion/BenefitsMarqueeStrip';
import { ServicesScrollMotion } from '@/_components/motion/ServicesScrollMotion';
import { SectionEyebrow } from '@/_ui/eyebrow';
import { SERVICES } from '@/data/landing';

export function ServicesSection() {
  return (
    <section
      id="services"
      className="scroll-mt-24 bg-light-section text-light-section-text"
    >
      <ServicesScrollMotion className="pt-20 pb-14 sm:pt-24 sm:pb-16">
        <Container>
          <div className="border-b border-light-border pb-8">
            <div
              data-services-header
              className="flex flex-wrap items-center justify-between gap-4"
            >
              <SectionEyebrow label="HOW WE HELP YOU" tone="light" />

              <div className="flex items-center gap-5">
                <div className="hidden items-center gap-3 sm:flex">
                  <span
                    data-services-count
                    className="text-xs font-semibold tabular-nums text-light-section-text"
                  >
                    03 / 06
                  </span>
                  <div className="h-1 w-28 overflow-hidden rounded-full bg-light-border">
                    <div
                      data-services-progress
                      className="h-full w-full origin-left scale-x-0 rounded-full bg-primary"
                    />
                  </div>
                </div>

                <Link
                  href="/services"
                  className="group inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-primary transition-colors duration-150 hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>See all services</span>
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-[3px]" />
                </Link>
              </div>
            </div>

            <h2
              data-services-heading
              className="mt-4 w-full font-display text-3xl font-semibold leading-[1.14] tracking-[-0.02em] text-light-section-text sm:text-4xl"
            >
              All the Services Built to Grow Your Business.
            </h2>

            <p
              data-services-header
              className="mt-3 w-full text-sm leading-relaxed text-light-muted sm:text-[15px]"
            >
              Whether you need a brand-new website, a mobile app for your
              customers, or more visitors from Google, we handle everything for
              you from start to finish.
            </p>
          </div>

          <div data-services-viewport className="mt-8 overflow-hidden py-4">
            <div
              data-services-track
              className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:flex lg:flex-nowrap"
            >
              {SERVICES.map((service) => (
                <div
                  key={service.id}
                  data-service-card
                  className="h-full lg:w-[calc((100%-3rem)/3)] lg:shrink-0"
                >
                  <ServiceCard service={service} />
                </div>
              ))}
            </div>
          </div>
        </Container>

        <div className="mt-10">
          <BenefitsMarqueeStrip />
        </div>
      </ServicesScrollMotion>
    </section>
  );
}
