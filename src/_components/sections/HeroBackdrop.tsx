export function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="hero-grid-pattern absolute inset-0 opacity-75" />
      <div className="hero-radial-glow absolute inset-0" />

      <div className="absolute -top-24 -left-24 h-[460px] w-[420px] rotate-[28deg] rounded-full bg-gradient-to-b from-primary/25 via-primary/10 to-transparent blur-3xl" />
      <div className="absolute -top-24 -right-24 h-[460px] w-[420px] -rotate-[28deg] rounded-full bg-gradient-to-b from-accent/20 via-primary/10 to-transparent blur-3xl" />

      <svg
        viewBox="0 0 1440 620"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-80"
      >
        <defs>
          <linearGradient id="circuitLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.08" />
            <stop offset="55%" stopColor="var(--primary)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.65" />
          </linearGradient>
          <linearGradient id="circuitRight" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.08" />
            <stop offset="55%" stopColor="var(--primary)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.65" />
          </linearGradient>
        </defs>

        <path
          d="M0 95 L540 240 L720 620"
          stroke="url(#circuitLeft)"
          strokeWidth="1"
          opacity="0.3"
        />
        <path
          d="M1440 95 L900 240 L720 620"
          stroke="url(#circuitRight)"
          strokeWidth="1"
          opacity="0.3"
        />

        <path
          d="M140 310 C280 310, 340 460, 560 495"
          className="stroke-border/60"
          strokeWidth="1.2"
        />
        <path
          data-circuit-pulse="left"
          d="M140 310 C280 310, 340 460, 560 495"
          stroke="url(#circuitLeft)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <path
          d="M1300 310 C1160 310, 1100 460, 880 495"
          className="stroke-border/60"
          strokeWidth="1.2"
        />
        <path
          data-circuit-pulse="right"
          d="M1300 310 C1160 310, 1100 460, 880 495"
          stroke="url(#circuitRight)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      <div
        data-hero-bottom-glow
        className="hero-bottom-aurora absolute inset-x-0 bottom-0 h-80 sm:h-96"
      />
    </div>
  );
}
