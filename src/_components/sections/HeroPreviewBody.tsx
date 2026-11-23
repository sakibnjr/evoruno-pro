const PREVIEW_STATS = [
  { label: 'Website Visitors', value: '18,450', delta: '+142%' },
  { label: 'Customer Calls', value: '320 / mo', delta: '+85%' },
  { label: 'Google Position', value: '#1 Page', delta: 'Top 3' },
  { label: 'Loading Speed', value: '0.8s', delta: 'Fast' },
] as const;

export function HeroPreviewBody() {
  return (
    <div className="p-4 pb-2 sm:p-6 sm:pb-3" style={{ transform: 'translateZ(20px)' }}>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {PREVIEW_STATS.map((stat) => (
          <div
            key={stat.label}
            className="hero-3d-stat rounded-xl border border-border/80 border-t-foreground/15 bg-gradient-to-b from-card/95 to-background/95 p-3.5 text-left"
          >
            <p className="text-[11px] text-muted-foreground">{stat.label}</p>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="font-display text-lg font-semibold tabular-nums text-foreground sm:text-xl">
                {stat.value}
              </span>
              <span className="text-[11px] font-semibold text-accent">
                {stat.delta}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="relative mt-4 h-14 w-full overflow-hidden sm:h-16" aria-hidden="true">
        <svg viewBox="0 0 800 72" preserveAspectRatio="none" className="h-full w-full">
          <defs>
            <linearGradient id="heroChartFill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.42" />
              <stop offset="100%" stopColor="var(--background)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="heroChartLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--primary)" />
              <stop offset="100%" stopColor="var(--accent)" />
            </linearGradient>
          </defs>
          <path
            d="M0,62 C90,56 150,42 240,46 C330,49 390,26 480,30 C560,33 640,14 800,8 L800,72 L0,72 Z"
            fill="url(#heroChartFill)"
          />
          <path
            d="M0,62 C90,56 150,42 240,46 C330,49 390,26 480,30 C560,33 640,14 800,8"
            fill="none"
            stroke="url(#heroChartLine)"
            strokeWidth="2.5"
          />
        </svg>
      </div>
    </div>
  );
}
