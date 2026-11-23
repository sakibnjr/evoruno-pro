import { Container } from '@/_components/layout/Container';
import { ScrollStagger } from '@/_components/motion/ScrollStagger';

export function ProblemSection() {
  return (
    <section className="relative overflow-hidden bg-background py-24 text-foreground sm:py-28">
      <ScrollStagger>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 lg:block"
        >
          <div className="absolute inset-0 z-10 bg-gradient-to-r from-background via-background/45 to-transparent" />
          <div
            data-parallax-y="22"
            className="absolute right-10 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-primary/12 blur-3xl"
          />

          <div
            data-parallax-y="-20"
            className="absolute right-24 top-14 z-10"
          >
            <div
              data-float-node
              className="rounded-lg border border-border/70 bg-card/75 px-3 py-1.5 text-[11px] font-medium text-muted-foreground backdrop-blur-sm"
            >
              Customer Trust <span className="ml-1 text-accent">Instant</span>
            </div>
          </div>
          <div
            data-parallax-y="18"
            className="absolute right-14 bottom-16 z-10"
          >
            <div
              data-float-node
              className="rounded-lg border border-border/70 bg-card/75 px-3 py-1.5 text-[11px] font-medium text-muted-foreground backdrop-blur-sm"
            >
              Google Visibility <span className="ml-1 text-primary">Top Results</span>
            </div>
          </div>

          <svg
            data-parallax-y="-12"
            viewBox="0 0 560 380"
            fill="none"
            className="h-full w-full object-cover opacity-90"
          >
            <g className="stroke-muted-foreground/20" strokeWidth="1" strokeDasharray="3 4">
              <path d="M290 85H365L395 110" />
              <path d="M350 145C385 130 430 135 468 152" />
              <path d="M380 205H455" />
              <path d="M360 265L445 250" />
              <circle cx="430" cy="95" r="18" />
              <rect x="448" y="175" width="54" height="30" rx="6" />
            </g>

            <g className="fill-muted-foreground/25 font-sans text-[11px]">
              <text x="385" y="138">Easy on Phones</text>
              <text x="454" y="194">Fast</text>
              <text x="396" y="246">More Sales</text>
            </g>

            <path
              d="M275 380C275 322 292 276 318 248C307 232 302 206 306 184C293 176 286 164 289 152C291 143 299 138 302 128C298 106 308 82 332 72C358 61 392 68 408 92C424 116 420 152 404 176C395 190 386 206 385 224C415 244 438 294 446 380H275Z"
              className="fill-card/95 stroke-primary/35"
              strokeWidth="1.2"
            />
            <path
              d="M312 186C304 198 295 218 302 238C307 252 323 255 334 246"
              className="stroke-primary/45"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <Container className="relative z-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p
                data-stagger-item
                className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground"
              >
                WHY IT MATTERS
              </p>
              <h2
                data-split-heading
                className="mt-3 font-display text-3xl font-semibold leading-[1.15] tracking-[-0.02em] text-balance text-foreground sm:text-4xl"
              >
                Is Your Old Website
                <br />
                Costing You
                <br />
                New Customers?
              </h2>
            </div>

            <p
              data-scrub-words
              className="text-sm leading-relaxed text-pretty text-foreground/90 lg:col-span-5 lg:col-start-8"
            >
              If your website is slow, hard to read on a phone, or invisible on
              Google, people leave and buy from your competitors instead. We fix
              that by giving your business a modern, trustworthy website that
              turns visitors into real customers.
            </p>
          </div>
        </Container>
      </ScrollStagger>
    </section>
  );
}
