import type { Metadata } from 'next';
import { Footer } from '@/_components/layout/Footer';
import { Navbar } from '@/_components/layout/Navbar';
import { Container } from '@/_components/layout/Container';
import { ServicesSection } from '@/_components/sections/ServicesSection';
import { ProcessSection } from '@/_components/sections/ProcessSection';
import { CtaSection } from '@/_components/sections/CtaSection';

export const metadata: Metadata = {
  title: 'Services | Evoruno | Websites, Apps & Online Growth',
  description:
    'Business websites, mobile apps, online stores, and Google ranking services built to bring you more customers.',
};

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main id="main-content" className="flex-1">
        <section className="py-16 sm:py-20">
          <Container>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
              OUR SERVICES
            </p>
            <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-[1.1] tracking-tight text-balance text-foreground sm:text-5xl">
              Websites, Apps &amp; Tools That Help You Sell More.
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base">
              We take care of the design, building, and Google setup so you can
              focus on running your business while new customers find you online.
            </p>
          </Container>
        </section>
        <ServicesSection />
        <ProcessSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
