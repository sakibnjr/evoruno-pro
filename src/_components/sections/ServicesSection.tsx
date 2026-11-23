import { ServiceCard } from '@/_components/cards/ServiceCard';
import { Container } from '@/_components/layout/Container';
import { ServicesScrollMotion } from '@/_components/motion/ServicesScrollMotion';
import { SERVICES } from '@/data/landing';

export function ServicesSection() {
  return (
    <section
      id="services"
      className="scroll-mt-24 bg-light-section text-light-section-text"
    >
      <ServicesScrollMotion className="py-20 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p
                data-services-header
                className="text-xs font-medium uppercase tracking-[0.2em] text-light-muted"
              >
                HOW WE HELP YOU
              </p>
              <h2
                data-services-heading
                className="mt-3 font-display text-3xl font-semibold leading-[1.14] tracking-[-0.02em] text-balance text-light-section-text sm:text-4xl"
              >
                Everything You Need
                <br />
                to Grow Online.
              </h2>
            </div>

            <div
              data-services-header
              className="lg:col-span-5 lg:col-start-8 lg:pt-6"
            >
              <p className="text-sm leading-relaxed text-pretty text-light-muted">
                Whether you need a brand-new website, a mobile app for your
                customers, or more visitors from Google, we handle
                everything for you from start to finish.
              </p>

              <div className="mt-4 hidden items-center gap-3 lg:flex">
                <div className="h-1 flex-1 overflow-hidden rounded-full bg-light-border">
                  <div
                    data-services-progress
                    className="h-full w-full origin-left scale-x-0 rounded-full bg-primary"
                  />
                </div>
                <span
                  data-services-count
                  className="text-[11px] font-semibold tabular-nums text-primary"
                >
                  03 / 06
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-light-muted">
                  Scroll for more
                </span>
              </div>
            </div>
          </div>

          <div
            data-services-viewport
            className="-mx-3 mt-10 overflow-hidden px-3 py-3"
          >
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
      </ServicesScrollMotion>
    </section>
  );
}
