import type { Metadata } from 'next';
import { Footer } from '@/_components/layout/Footer';
import { Navbar } from '@/_components/layout/Navbar';
import { Container } from '@/_components/layout/Container';
import { CtaSection } from '@/_components/sections/CtaSection';
import { EVORUNO_PILLARS } from '@/data/landing';

export const metadata: Metadata = {
  title: 'About | Evoruno | Websites, Apps & Online Growth',
  description:
    'We help businesses look professional online, attract more customers, and grow with easy-to-use websites and mobile apps.',
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main id="main-content" className="flex-1">
        <section className="py-16 sm:py-20">
          <Container>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
              ABOUT EVORUNO
            </p>
            <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-[1.1] tracking-tight text-balance text-foreground sm:text-5xl">
              Helping Good Businesses Win More Customers Online.
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base">
              We started Evoruno with one simple goal: make it easy for any
              business to get a fast, modern website or mobile app that people
              actually enjoy using.
            </p>

            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {EVORUNO_PILLARS.map((pillar) => (
                <div
                  key={pillar.word}
                  className="rounded-2xl border border-border bg-card p-6"
                >
                  <span className="font-display text-2xl font-bold text-primary">
                    {pillar.letter}
                  </span>
                  <h2 className="mt-2 font-display text-base font-semibold text-foreground">
                    {pillar.word}
                  </h2>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-pretty text-muted-foreground">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
