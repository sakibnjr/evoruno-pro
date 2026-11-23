import type { ProjectItem } from '@/data/landing';

interface PreviewProps {
  project: ProjectItem;
}

function FoodPreview({ project }: PreviewProps) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-background p-4 text-foreground">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-950/80 via-background to-background" />
      <div className="relative z-10 flex items-center justify-between text-[7px] text-muted-foreground">
        <span className="font-semibold tracking-wider text-foreground">FRESHLY</span>
        <span className="rounded-full border border-border px-2 py-0.5">Menu</span>
      </div>
      <div className="relative z-10 my-auto max-w-[60%]">
        <p className="whitespace-pre-line font-display text-sm font-semibold leading-tight text-foreground">
          {project.headline}
        </p>
        <p className="mt-1.5 text-[7px] leading-snug text-muted-foreground">
          {project.subline}
        </p>
        <span className="mt-2.5 inline-block rounded-full bg-foreground px-2.5 py-0.5 text-[7px] font-semibold text-background">
          {project.ctaLabel}
        </span>
      </div>
      <svg
        viewBox="0 0 120 120"
        aria-hidden="true"
        className="pointer-events-none absolute -right-3 bottom-1 h-28 w-28"
      >
        <circle cx="72" cy="70" r="36" className="fill-emerald-500/20" />
        <ellipse cx="70" cy="72" rx="30" ry="20" className="fill-emerald-900/90 stroke-emerald-400/40" strokeWidth="1.5" />
        <circle cx="62" cy="64" r="10" className="fill-emerald-500/80" />
        <circle cx="77" cy="62" r="9" className="fill-lime-400/75" />
        <circle cx="71" cy="73" r="6" className="fill-rose-500/85" />
        <circle cx="56" cy="72" r="5" className="fill-amber-400/85" />
      </svg>
    </div>
  );
}

function FintechPreview({ project }: PreviewProps) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-light-card p-4 text-light-section-text">
      <div className="pointer-events-none absolute -right-6 -bottom-6 h-36 w-36 rounded-full bg-primary/15 blur-xl" />
      <div className="relative z-10 flex items-center justify-between text-[7px] text-light-muted">
        <span className="font-semibold text-primary">NOVAPAY</span>
        <span>Personal • Business</span>
      </div>
      <div className="relative z-10 my-auto max-w-[58%]">
        <p className="whitespace-pre-line font-display text-[13px] font-semibold leading-tight text-light-section-text">
          {project.headline}
        </p>
        <p className="mt-1.5 text-[7px] leading-snug text-light-muted">
          {project.subline}
        </p>
        <span className="mt-2.5 inline-block rounded-full bg-primary px-2.5 py-0.5 text-[7px] font-semibold text-primary-foreground">
          {project.ctaLabel}
        </span>
      </div>
      <div
        aria-hidden="true"
        className="absolute right-3 bottom-2 z-10 flex h-28 w-16 flex-col justify-between rounded-xl border border-light-border bg-background p-2 text-foreground shadow-lg"
      >
        <div className="flex items-center justify-between">
          <span className="h-1 w-4 rounded-full bg-muted" />
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        </div>
        <div className="rounded-lg bg-gradient-to-br from-primary to-secondary p-1.5">
          <p className="text-[5px] text-primary-foreground/80">Balance</p>
          <p className="text-[8px] font-bold text-primary-foreground">$24,850</p>
        </div>
        <div className="space-y-1">
          <div className="h-1.5 w-full rounded bg-muted" />
          <div className="h-1.5 w-3/4 rounded bg-muted" />
        </div>
      </div>
    </div>
  );
}

function ArchitecturePreview({ project }: PreviewProps) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-card p-4 text-foreground">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-background via-card to-amber-950/50" />
      <div className="relative z-10 flex items-center justify-between text-[7px] text-muted-foreground">
        <span className="font-semibold tracking-wider text-foreground">APEX EST.</span>
        <span>Portfolio</span>
      </div>
      <div className="relative z-10 my-auto max-w-[58%]">
        <p className="whitespace-pre-line font-display text-[13px] font-semibold leading-tight text-foreground">
          {project.headline}
        </p>
        <span className="mt-2.5 inline-block rounded-full border border-border bg-background/70 px-2.5 py-0.5 text-[7px] font-medium text-foreground">
          {project.ctaLabel}
        </span>
      </div>
      <svg
        viewBox="0 0 110 120"
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-32 w-28"
      >
        <polygon points="35,120 65,18 108,35 108,120" className="fill-background stroke-amber-400/35" strokeWidth="1" />
        <polygon points="65,18 65,120 108,120 108,35" className="fill-muted/70" />
        <line x1="72" y1="36" x2="100" y2="45" className="stroke-amber-300/60" strokeWidth="1.5" />
        <line x1="72" y1="52" x2="100" y2="60" className="stroke-amber-300/50" strokeWidth="1.5" />
        <line x1="72" y1="68" x2="100" y2="75" className="stroke-amber-300/45" strokeWidth="1.5" />
        <line x1="72" y1="84" x2="100" y2="90" className="stroke-amber-300/40" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

function HabitPreview({ project }: PreviewProps) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-light-card p-4 text-light-section-text">
      <div className="pointer-events-none absolute right-0 bottom-0 h-28 w-24 rounded-tl-3xl bg-primary" />
      <div className="relative z-10 flex items-center justify-between text-[7px] text-light-muted">
        <span className="font-semibold text-light-section-text">HABITFLOW</span>
        <span>iOS • Android</span>
      </div>
      <div className="relative z-10 my-auto max-w-[56%]">
        <p className="whitespace-pre-line font-display text-[13px] font-semibold leading-tight text-light-section-text">
          {project.headline}
        </p>
        <p className="mt-1.5 text-[7px] leading-snug text-light-muted">
          {project.subline}
        </p>
      </div>
      <div
        aria-hidden="true"
        className="absolute right-3 bottom-2 z-10 flex h-28 w-16 flex-col justify-between rounded-xl border border-light-border bg-light-card p-2 shadow-xl"
      >
        <div className="flex items-center justify-between">
          <span className="text-[6px] font-semibold text-light-section-text">Today</span>
          <span className="rounded bg-primary/15 px-1 text-[5px] font-bold text-primary">87%</span>
        </div>
        <div className="space-y-1.5">
          <div className="flex items-center gap-1 rounded bg-light-section px-1 py-0.5">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            <span className="h-1 w-7 rounded bg-light-muted/30" />
          </div>
          <div className="flex items-center gap-1 rounded bg-light-section px-1 py-0.5">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            <span className="h-1 w-6 rounded bg-light-muted/30" />
          </div>
          <div className="flex items-center gap-1 rounded bg-light-section px-1 py-0.5">
            <span className="h-1.5 w-1.5 rounded-full bg-light-border" />
            <span className="h-1 w-8 rounded bg-light-muted/25" />
          </div>
        </div>
        <div className="h-2 w-full rounded-full bg-primary/15">
          <div className="h-full w-4/5 rounded-full bg-primary" />
        </div>
      </div>
    </div>
  );
}

export function ProjectPreviewArtwork({ project }: PreviewProps) {
  switch (project.theme) {
    case 'food':
      return <FoodPreview project={project} />;
    case 'fintech':
      return <FintechPreview project={project} />;
    case 'architecture':
      return <ArchitecturePreview project={project} />;
    case 'habit':
      return <HabitPreview project={project} />;
  }
}
