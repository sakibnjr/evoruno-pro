'use client';

import { useRef, useState, type FormEvent } from 'react';
import { ArrowRightIcon, CheckIcon } from '@/_components/icons/UiIcons';
import { Button } from '@/_ui/button';

interface FieldErrors {
  name?: string;
  email?: string;
  details?: string;
}

const INPUT_CLASS =
  'mt-2 min-h-[44px] w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-dim focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40';

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const detailsRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const details = String(formData.get('details') ?? '').trim();

    const nextErrors: FieldErrors = {};
    if (!name) nextErrors.name = 'Please enter your name.';
    if (!email || !email.includes('@')) nextErrors.email = 'Please enter a valid email address with an @.';
    if (!details) nextErrors.details = 'Please share a few words about what you need.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else detailsRef.current?.focus();
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div role="status" aria-live="polite" className="rounded-2xl border border-primary/30 bg-card p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 text-primary">
          <CheckIcon className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-display text-xl font-semibold text-foreground">We Got Your Message!</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Thanks for reaching out. We will read your message and get back to you within 24 hours.
        </p>
        <Button variant="outline-dark" size="md" className="mt-6" onClick={() => setSubmitted(false)}>
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-border bg-card p-7 sm:p-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-xs font-medium text-muted-foreground">Your Name</label>
          <input
            ref={nameRef}
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            placeholder="Alex Morgan…"
            className={INPUT_CLASS}
          />
          {errors.name ? <p id="name-error" className="mt-1.5 text-xs text-accent">{errors.name}</p> : null}
        </div>
        <div>
          <label htmlFor="email" className="block text-xs font-medium text-muted-foreground">Your Email</label>
          <input
            ref={emailRef}
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            spellCheck={false}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            placeholder="alex@company.com…"
            className={INPUT_CLASS}
          />
          {errors.email ? <p id="email-error" className="mt-1.5 text-xs text-accent">{errors.email}</p> : null}
        </div>
      </div>

      <div>
        <label htmlFor="service" className="block text-xs font-medium text-muted-foreground">What Do You Need Help With?</label>
        <select id="service" name="service" className={INPUT_CLASS}>
          <option value="website">Business Website</option>
          <option value="mobile">Mobile App (iPhone &amp; Android)</option>
          <option value="seo">Google Ranking (SEO)</option>
          <option value="design">Website Redesign &amp; Look</option>
          <option value="ecommerce">Online Store (E-commerce)</option>
          <option value="ai">Smart Chat &amp; Automation</option>
          <option value="custom">Not Sure Yet (Help Me Decide)</option>
        </select>
      </div>

      <div>
        <label htmlFor="details" className="block text-xs font-medium text-muted-foreground">Tell Us About Your Project</label>
        <textarea
          ref={detailsRef}
          id="details"
          name="details"
          rows={4}
          aria-invalid={Boolean(errors.details)}
          aria-describedby={errors.details ? 'details-error' : undefined}
          placeholder="Tell us about your business and what you want to build…"
          className={INPUT_CLASS}
        />
        {errors.details ? <p id="details-error" className="mt-1.5 text-xs text-accent">{errors.details}</p> : null}
      </div>

      <Button type="submit" variant="primary" size="lg" className="w-full">
        <span>Send Message</span>
        <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-[3px]" />
      </Button>
    </form>
  );
}
