import Link from 'next/link';
import { Logo } from '@/_components/branding/Logo';
import { Container } from '@/_components/layout/Container';
import { ScrollStagger } from '@/_components/motion/ScrollStagger';
import { NAV_ITEMS } from '@/data/landing';

const LINK_CLASSES =
  'inline-flex min-h-[44px] items-center rounded-md px-1.5 text-xs font-normal text-muted-foreground/90 touch-manipulation transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary';

const SOCIAL_CLASSES =
  'inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground/85 touch-manipulation transition-[color,transform] duration-150 hover:-translate-y-0.5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary';

export function Footer() {
  return (
    <footer className="bg-background pt-4 pb-10 text-foreground">
      <Container>
        <ScrollStagger stagger={0.08} yOffset={16}>
          <div
            data-stagger-item
            className="flex flex-col items-start justify-between gap-6 pb-7 md:flex-row md:items-center"
          >
            <Logo />

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-6 sm:gap-8"
            >
              {NAV_ITEMS.map((item) => (
                <Link key={item.label} href={item.href} className={LINK_CLASSES}>
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2.5">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Evoruno on LinkedIn"
                className={`${SOCIAL_CLASSES} text-xs font-semibold`}
              >
                in
              </a>
              <a
                href="https://behance.net"
                target="_blank"
                rel="noreferrer"
                aria-label="Evoruno on Behance"
                className={`${SOCIAL_CLASSES} text-xs font-semibold`}
              >
                Bē
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Evoruno on X"
                className={SOCIAL_CLASSES}
              >
                <svg viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
                  <path d="M16.9 5.9c-.5.2-1.1.4-1.7.5.6-.4 1.1-.9 1.3-1.6-.6.3-1.2.6-1.9.7a3 3 0 0 0-5.1 2.7A8.5 8.5 0 0 1 3.3 5.1a3 3 0 0 0 .9 4c-.5 0-1-.1-1.4-.4v.1a3 3 0 0 0 2.4 2.9c-.4.1-.9.1-1.4 0a3 3 0 0 0 2.8 2.1A6 6 0 0 1 2.9 15a8.5 8.5 0 0 0 13.1-7.2v-.4c.4-.3.7-.9.9-1.5Z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Evoruno on Instagram"
                className={SOCIAL_CLASSES}
              >
                <svg viewBox="0 0 20 20" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
                  <rect x="3.5" y="3.5" width="13" height="13" rx="3.5" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="14" cy="6" r="0.8" fill="currentColor" />
                </svg>
              </a>
            </div>
          </div>

          <div
            data-stagger-item
            className="flex flex-col items-start justify-between gap-3 border-t border-border/40 pt-6 text-[11px] text-dim sm:flex-row sm:items-center"
          >
            <p>&copy; 2025 Evoruno. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link
                href="/contact"
                className="inline-flex min-h-[36px] items-center rounded transition-colors hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Privacy Policy
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-[36px] items-center rounded transition-colors hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </ScrollStagger>
      </Container>
    </footer>
  );
}
