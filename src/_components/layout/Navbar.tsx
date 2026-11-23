import Link from 'next/link';
import { Logo } from '@/_components/branding/Logo';
import { ArrowRightIcon } from '@/_components/icons/UiIcons';
import { Container } from '@/_components/layout/Container';
import { MobileNav } from '@/_components/layout/MobileNav';
import { NavLinks } from '@/_components/layout/NavLinks';
import { Magnetic } from '@/_components/motion/Magnetic';

export function Navbar() {
  return (
    <header className="relative z-40 w-full">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2.5 focus:text-xs focus:font-medium focus:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-foreground"
      >
        Skip to main content
      </a>

      <Container className="flex h-20 items-center justify-between md:grid md:grid-cols-3">
        <div className="hidden md:flex md:justify-self-start">
          <NavLinks />
        </div>

        <div className="md:justify-self-center">
          <Logo />
        </div>

        <div className="flex items-center gap-3 md:justify-self-end">
          <Magnetic strength={0.22} className="hidden sm:inline-flex">
            <Link
              href="/contact"
              className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-border bg-card/70 py-1.5 pl-4 pr-1.5 text-xs font-medium text-foreground touch-manipulation transition-[border-color,background-color,transform] duration-200 hover:-translate-y-px hover:border-primary/60 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <span>Let&rsquo;s Talk</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </span>
            </Link>
          </Magnetic>

          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
