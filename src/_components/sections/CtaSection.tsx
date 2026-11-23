import { ArrowRightIcon } from '@/_components/icons/UiIcons';
import { Container } from '@/_components/layout/Container';
import { CtaMotion } from '@/_components/motion/CtaMotion';
import { Magnetic } from '@/_components/motion/Magnetic';
import { LinkButton } from '@/_ui/button';

export function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-light-section">
      <CtaMotion className="relative overflow-hidden bg-background pt-28 pb-16 text-foreground sm:pt-36 sm:pb-20">
        <svg
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute -top-px left-0 z-10 h-28 w-full sm:h-40 lg:h-48"
        >
          <defs>
            <linearGradient id="ctaRimGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--background)" stopOpacity="0" />
              <stop offset="26%" stopColor="var(--primary)" stopOpacity="0.35" />
              <stop offset="58%" stopColor="var(--accent)" stopOpacity="0.95" />
              <stop offset="82%" stopColor="var(--primary)" stopOpacity="0.9" />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.5" />
            </linearGradient>
            <linearGradient id="ctaWaveSubGlow" x1="35%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity="0" />
              <stop offset="45%" stopColor="var(--primary)" stopOpacity="0.42" />
              <stop offset="78%" stopColor="var(--accent)" stopOpacity="0.24" />
              <stop offset="100%" stopColor="var(--secondary)" stopOpacity="0.18" />
            </linearGradient>
          </defs>

          <path
            data-cta-wave-fill
            d="M0,0 L1440,0 L1440,52 C1260,82 1080,126 890,128 C680,130 470,58 260,42 C140,32 55,48 0,68 Z"
            className="fill-light-section"
          />

          <path
            data-cta-wave-glow
            d="M360,28 C540,78 720,192 940,186 C1130,180 1295,104 1440,34 L1440,220 L360,220 Z"
            fill="url(#ctaWaveSubGlow)"
          />

          <path
            data-cta-wave-stroke
            d="M0,68 C55,48 140,32 260,42 C470,58 680,130 890,128 C1080,126 1260,82 1440,52"
            fill="none"
            stroke="url(#ctaRimGrad)"
            strokeWidth="3"
          />
        </svg>

        <div aria-hidden="true" className="cta-wave-glow pointer-events-none absolute inset-0" />

        <div
          data-cta-aurora
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-12 h-80 w-[62%] rounded-full bg-gradient-to-tr from-primary/40 via-primary/25 to-accent/20 blur-3xl"
        />

        <Container className="relative z-20 pt-6 sm:pt-10">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p
                data-cta-item
                className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground"
              >
                READY TO GROW YOUR BUSINESS?
              </p>
              <h2
                data-cta-split
                className="mt-3.5 font-display text-3xl font-medium leading-[1.16] tracking-[-0.02em] text-balance text-foreground sm:text-4xl lg:text-[42px]"
              >
                Let&rsquo;s Build Something
                <br />
                Your Customers Will Love.
              </h2>
            </div>

            <div data-cta-item className="lg:col-span-5 lg:col-start-8 lg:pt-12">
              <p className="max-w-md text-xs leading-relaxed text-pretty text-muted-foreground sm:text-[13px]">
                Tell us what you want to build or improve. No technical
                knowledge needed. We&rsquo;ll guide you to the right solution in
                plain, simple steps.
              </p>

              <div className="mt-6">
                <Magnetic strength={0.22}>
                  <LinkButton href="/contact" variant="primary" size="md" className="pr-2.5 pl-5">
                    <span className="text-xs font-medium sm:text-[13px]">
                      Talk About Your Project
                    </span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border border-primary-foreground/35 bg-primary-foreground/10 transition-transform duration-200 group-hover:translate-x-[3px]">
                      <ArrowRightIcon className="h-3 w-3" />
                    </span>
                  </LinkButton>
                </Magnetic>
              </div>
            </div>
          </div>
        </Container>
      </CtaMotion>
    </section>
  );
}
