import Link from 'next/link';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="Evoruno Home"
      className={cn(
        'inline-flex min-h-[44px] items-center gap-2.5 rounded-lg pr-1 touch-manipulation transition-opacity duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        className
      )}
    >
      <svg
        viewBox="0 0 36 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-7 w-8 shrink-0"
        aria-hidden="true"
      >
        <path
          d="M6.5 4.5L27.5 4.5L23.5 10.5H10.5L6.5 4.5Z"
          className="fill-accent"
        />
        <path
          d="M2 15.8L9.5 4.5L13.2 10.5L8.2 18.2L22.5 18.2L19.2 23.2L6.8 23.2L2 15.8Z"
          className="fill-primary"
        />
        <path
          d="M6.8 23.2H27.8L23.8 28.5H4.8L6.8 23.2Z"
          className="fill-secondary"
        />
        <path
          d="M11 13.5H24.5L21.5 18.2H8.2L11 13.5Z"
          className="fill-primary opacity-90"
        />
      </svg>
      <span
        translate="no"
        className="font-display text-base font-bold tracking-[0.14em] text-foreground"
      >
        EVORUNO
      </span>
    </Link>
  );
}
