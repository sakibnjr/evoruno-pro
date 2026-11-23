import Link from 'next/link';
import type { ServiceItem } from '@/data/landing';
import {
  AiIcon,
  DesignIcon,
  EcommerceIcon,
  MobileIcon,
  SeoIcon,
  WebsiteIcon,
} from '@/_components/icons/ServiceIcons';
import { ArrowRightIcon, CheckIcon } from '@/_components/icons/UiIcons';
import { Magnetic } from '@/_components/motion/Magnetic';

interface ServiceCardProps {
  service: ServiceItem;
}

const SERVICE_ICON_MAP = {
  website: WebsiteIcon,
  mobile: MobileIcon,
  seo: SeoIcon,
  design: DesignIcon,
  ecommerce: EcommerceIcon,
  ai: AiIcon,
} as const;

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = SERVICE_ICON_MAP[service.icon];

  return (
    <article
      id={service.id}
      className="group relative flex h-full scroll-mt-24 flex-col justify-between rounded-2xl border border-light-border bg-light-card p-8 card-shadow-light transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-primary/35"
    >
      <div>
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light-icon-bg text-primary transition-transform duration-200 group-hover:scale-105">
          <Icon className="h-6 w-6" />
        </div>

        <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-light-section-text">
          {service.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-pretty text-light-muted">
          {service.description}
        </p>

        <ul className="mt-6 space-y-2.5 pb-8">
          {service.features.map((feature) => (
            <li
              key={feature}
              className="flex items-center gap-2.5 text-[13px] font-medium text-light-section-text/85"
            >
              <CheckIcon className="h-3.5 w-3.5 shrink-0 text-primary" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex justify-end">
        <Magnetic strength={0.32}>
          <Link
            href={service.href}
            aria-label={`Explore ${service.title}`}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md shadow-primary/25 touch-manipulation transition-[transform,background-color] duration-200 hover:scale-105 hover:bg-primary-hover active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-light-card"
          >
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </Magnetic>
      </div>
    </article>
  );
}
