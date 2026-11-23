import { Footer } from '@/_components/layout/Footer';
import { CtaSection } from '@/_components/sections/CtaSection';
import { FaqSection } from '@/_components/sections/FaqSection';
import { HeroSection } from '@/_components/sections/HeroSection';
import { ProblemSection } from '@/_components/sections/ProblemSection';
import { ProcessSection } from '@/_components/sections/ProcessSection';
import { ServicesSection } from '@/_components/sections/ServicesSection';
import { SocialProofSection } from '@/_components/sections/SocialProofSection';
import { JsonLd } from '@/_components/seo/JsonLd';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <JsonLd />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <SocialProofSection />
        <ProblemSection />
        <ServicesSection />
        <ProcessSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
