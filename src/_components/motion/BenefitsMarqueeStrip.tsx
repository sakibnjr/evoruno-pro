'use client';

import { useEffect, useRef } from 'react';
import {
  EasyManageIcon,
  GoogleRankIcon,
  MobileFriendlyIcon,
  SecureShieldIcon,
  SpeedIcon,
  SupportIcon,
} from '@/_components/icons/TechIcons';
import { HERO_BENEFITS } from '@/data/landing';
import { gsap } from '@/lib/gsap';

const BENEFIT_ICON_MAP = {
  speed: SpeedIcon,
  mobile: MobileFriendlyIcon,
  google: GoogleRankIcon,
  manage: EasyManageIcon,
  secure: SecureShieldIcon,
  support: SupportIcon,
} as const;

export function BenefitsMarqueeStrip() {
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tween = gsap.to(track, {
        xPercent: -50,
        duration: 24,
        ease: 'none',
        repeat: -1,
      });
      tweenRef.current = tween;

      return () => {
        tween.kill();
        tweenRef.current = null;
      };
    });

    return () => mm.revert();
  }, []);

  const renderGroup = (isDuplicate: boolean) => (
    <div
      aria-hidden={isDuplicate}
      className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12"
    >
      {HERO_BENEFITS.map((benefit) => {
        const Icon = BENEFIT_ICON_MAP[benefit.key];
        return (
          <div
            key={`${isDuplicate ? 'dup' : 'main'}-${benefit.key}`}
            className="inline-flex shrink-0 items-center gap-2.5 text-light-section-text"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-light-icon-bg text-primary">
              <Icon className="h-3.5 w-3.5" />
            </span>
            <span className="whitespace-nowrap text-[13px] font-medium tracking-tight text-light-section-text">
              {benefit.name}
            </span>
            <span aria-hidden="true" className="ml-5 h-1 w-1 rounded-full bg-light-border sm:ml-8" />
          </div>
        );
      })}
    </div>
  );

  return (
    <div
      onMouseEnter={() => tweenRef.current?.pause()}
      onMouseLeave={() => tweenRef.current?.play()}
      className="relative w-full overflow-hidden border-y border-light-border bg-light-card/95 py-4"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-light-section to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-light-section to-transparent sm:w-28"
      />

      <div ref={trackRef} className="flex w-max items-center will-change-transform">
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </div>
  );
}
