import { Container } from '@/_components/layout/Container';
import { Navbar } from '@/_components/layout/Navbar';
import { HeroMotion } from '@/_components/motion/HeroMotion';
import { Magnetic } from '@/_components/motion/Magnetic';
import { HeroBackdrop } from '@/_components/sections/HeroBackdrop';
import { HeroSideWings } from '@/_components/sections/HeroSideWings';
import { LinkButton } from '@/_ui/button';
import { ArrowRightIcon } from '@/_components/icons/UiIcons';

const CLIENT_INITIALS = ['A', 'M', 'R', 'S'] as const;

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background text-foreground">
      <HeroMotion>
        <HeroBackdrop />
        <HeroSideWings />

        <Navbar />

        <Container className="relative z-20 pt-14 pb-44 sm:pt-20 sm:pb-48 lg:pt-24 lg:pb-52">
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <h1
              data-hero-split
              className="font-display text-4xl font-semibold leading-[1.08] tracking-[-0.025em] text-balance text-foreground sm:text-5xl lg:text-6xl"
            >
              Everything You Need
              <br />
              to Grow Online.
            </h1>

            <p
              data-hero-fade
              className="mt-5 max-w-xl text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base"
            >
              From websites, online stores, and mobile apps to Google ranking
              and smart automation, we build everything your business needs to
              get more calls, bookings, and sales.
            </p>

            <div
              data-hero-fade
              className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-5"
            >
              <Magnetic strength={0.22}>
                <LinkButton href="/contact" variant="primary" size="lg" className="pr-3">
                  <span>Start Your Project</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-primary-foreground/30 bg-primary-foreground/15 transition-transform duration-200 group-hover:translate-x-[3px]">
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </span>
                </LinkButton>
              </Magnetic>

              <LinkButton
                href="/#work"
                variant="ghost-dark"
                size="md"
                className="px-2 text-sm text-foreground/90"
              >
                <span>See Our Work</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card/60 transition-transform duration-200 group-hover:translate-x-[3px]">
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </span>
              </LinkButton>
            </div>

            <div
              data-hero-fade
              className="mt-7 flex flex-wrap items-center justify-center gap-3"
            >
              <div className="flex -space-x-2" aria-hidden="true">
                {CLIENT_INITIALS.map((initial) => (
                  <span
                    key={initial}
                    className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-background bg-muted text-[11px] font-semibold text-foreground"
                  >
                    {initial}
                  </span>
                ))}
              </div>
              <div className="text-xs">
                <span className="font-semibold text-accent">★★★★★ 5.0</span>
                <span className="ml-1.5 text-muted-foreground">
                  Trusted by 20+ happy business owners
                </span>
              </div>
            </div>
          </div>
        </Container>
      </HeroMotion>
    </section>
  );
}
