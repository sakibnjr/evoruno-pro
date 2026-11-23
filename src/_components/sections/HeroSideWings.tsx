import { CheckIcon } from '@/_components/icons/UiIcons';

export function HeroSideWings() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 hidden overflow-hidden xl:block"
    >
      <div
        data-hero-wing-left
        className="hero-3d-stage absolute top-32 left-6 2xl:left-14"
      >
        <div
          className="hero-3d-card w-60 rounded-2xl border border-primary/35 border-t-accent/45 bg-card/85 p-3.5 text-foreground backdrop-blur-xl"
          style={{ transform: 'rotateY(16deg) rotateX(6deg)' }}
        >
          <div className="flex items-center justify-between border-b border-border/70 pb-2">
            <div className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-muted-foreground/50" />
              <span className="h-2 w-2 rounded-full bg-muted-foreground/50" />
              <span className="h-2 w-2 rounded-full bg-primary/80" />
            </div>
            <span className="text-[10px] text-muted-foreground">Business Website</span>
          </div>

          <div className="mt-3 rounded-xl border border-border/70 bg-background/80 p-3">
            <span className="inline-block rounded-full bg-primary/20 px-2 py-0.5 text-[9px] font-semibold text-accent">
              Fast &amp; Mobile Ready
            </span>
            <p className="mt-2 font-display text-xs font-semibold leading-snug text-foreground">
              Get More Calls &amp; Bookings
            </p>
            <div className="mt-2.5 flex items-center justify-between">
              <span className="rounded-full bg-primary px-2.5 py-0.5 text-[9px] font-semibold text-primary-foreground">
                Book Now
              </span>
              <span className="text-[10px] font-medium text-accent">0.8s Load</span>
            </div>
          </div>

          <div className="mt-2.5 flex items-center justify-between px-1 text-[10px] text-muted-foreground">
            <span>Google Ready</span>
            <span className="font-semibold text-primary">Page 1</span>
          </div>
        </div>
      </div>

      <div
        data-hero-wing-right
        className="hero-3d-stage absolute top-28 right-6 2xl:right-14"
      >
        <div
          className="hero-3d-card w-48 rounded-[24px] border border-primary/40 border-t-accent/50 bg-card/85 p-3 text-foreground backdrop-blur-xl"
          style={{ transform: 'rotateY(-16deg) rotateX(6deg)' }}
        >
          <div className="flex items-center justify-between px-1 pb-2">
            <span className="text-[9px] font-semibold text-muted-foreground">9:41</span>
            <span className="h-1.5 w-10 rounded-full bg-muted" />
            <span className="h-2 w-2 rounded-full bg-accent" />
          </div>

          <div className="rounded-xl border border-primary/30 bg-background/85 p-3 text-foreground">
            <span className="inline-block rounded-full bg-primary/20 px-2 py-0.5 text-[9px] font-semibold text-accent">
              Mobile App
            </span>
            <p className="mt-2 font-display text-xs font-semibold leading-snug text-foreground">
              1-Tap Orders &amp; Alerts
            </p>
            <div className="mt-2.5 inline-flex items-center gap-1 rounded-full border border-border/70 bg-card px-2 py-0.5 text-[9px] text-muted-foreground">
              <CheckIcon className="h-2.5 w-2.5 text-accent" />
              <span>24/7 Active</span>
            </div>
          </div>

          <div className="mt-2.5 space-y-1.5">
            <div className="flex items-center justify-between rounded-lg border border-border/70 bg-background/80 px-2.5 py-1.5 text-[10px]">
              <span className="text-muted-foreground">iOS &amp; Android</span>
              <span className="font-semibold text-accent">Live</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border/70 bg-background/80 px-2.5 py-1.5 text-[10px]">
              <span className="text-muted-foreground">Rating</span>
              <span className="font-semibold text-primary">4.9 ★</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
