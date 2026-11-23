import type { Metadata } from 'next';
import { ContactForm } from '@/_components/forms/ContactForm';
import { Container } from '@/_components/layout/Container';
import { Footer } from '@/_components/layout/Footer';
import { Navbar } from '@/_components/layout/Navbar';

export const metadata: Metadata = {
  title: 'Contact | Evoruno | Start Your Project',
  description:
    'Tell us about the website, online store, or mobile app you want to build.',
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main id="main-content" className="flex-1 py-16 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
                LET&rsquo;S TALK
              </p>
              <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.12] tracking-tight text-balance text-foreground sm:text-5xl">
                Tell Us What You Want to Build.
              </h1>
              <p className="mt-5 text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base">
                Share a few details about your business or idea. No technical
                terms needed. We&rsquo;ll reply within 24 hours with clear
                options and pricing.
              </p>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
