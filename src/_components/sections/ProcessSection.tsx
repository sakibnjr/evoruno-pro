import { Container } from '@/_components/layout/Container';
import { ProcessMotion } from '@/_components/motion/ProcessMotion';
import {
  BuildIcon,
  DiscoverIcon,
  LaunchIcon,
  PlanIcon,
} from '@/_components/icons/UiIcons';
import { SectionEyebrow } from '@/_ui/eyebrow';
import { PROCESS_STEPS } from '@/data/landing';

const PROCESS_ICON_MAP = {
  discover: DiscoverIcon,
  plan: PlanIcon,
  build: BuildIcon,
  launch: LaunchIcon,
} as const;

export function ProcessSection() {
  return (
    <section className="bg-background py-24 text-foreground sm:py-28">
      <Container>
        <ProcessMotion>
          <div className="border-b border-border/60 pb-8">
            <SectionEyebrow
              label="HOW IT WORKS"
              tone="dark"
              morphId="data-process-morph"
              autoMorph={false}
            />
            <h2
              data-process-heading
              className="mt-4 w-full font-display text-3xl font-semibold leading-[1.15] tracking-[-0.02em] text-foreground sm:text-4xl"
            >
              Four Simple Steps to Launch.
            </h2>
            <p className="mt-3 w-full text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
              No confusing tech talk or hidden costs. We guide you step by step
              from your first idea to launch day and beyond.
            </p>
          </div>

          <div className="relative mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            <div
              data-process-line
              aria-hidden="true"
              className="process-connector pointer-events-none absolute top-7 right-16 left-7 hidden h-px overflow-visible lg:block"
            >
              <span
                data-process-pulse
                className="absolute -top-[3px] h-1.5 w-8 -translate-x-1/2 rounded-full bg-gradient-to-r from-transparent via-accent to-primary blur-[1px]"
              />
            </div>

            {PROCESS_STEPS.map((item) => {
              const Icon = PROCESS_ICON_MAP[item.icon];
              return (
                <div key={item.step} data-process-step className="relative">
                  <div className="relative z-10 flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="hidden text-xs tracking-tighter text-muted-foreground/50 lg:inline"
                    >
                      &raquo;
                    </span>
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-primary/40 bg-card shadow-lg shadow-primary/10 ring-4 ring-background transition-transform duration-200 hover:scale-105">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                  </div>

                  <h3 className="mt-6 font-display text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-[230px] text-[13px] leading-relaxed text-pretty text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </ProcessMotion>
      </Container>
    </section>
  );
}
