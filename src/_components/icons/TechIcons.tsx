import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

export function SpeedIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M13 3L5.5 13.5H12L11 21L18.5 10.5H12L13 3Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MobileFriendlyIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="7" y="3" width="10" height="18" rx="2.2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M10.5 6H13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="12" cy="17.8" r="0.9" fill="currentColor" />
    </svg>
  );
}

export function GoogleRankIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.7" />
      <path d="M15.5 15.5L20 20" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path
        d="M8.5 12L10.5 10L12 11.5L14 9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function EasyManageIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M4 7H20M4 12H20M4 17H20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="9" cy="7" r="2" className="fill-background" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="15" cy="12" r="2" className="fill-background" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="10" cy="17" r="2" className="fill-background" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function SecureShieldIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 3.5L19 6.5V12C19 16.5 16 19.8 12 21C8 19.8 5 16.5 5 12V6.5L12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M9.2 12.2L11.1 14.1L15 10.2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SupportIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M5 13V11C5 7.1 8.1 4 12 4C15.9 4 19 7.1 19 11V13"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <rect x="3.5" y="12.5" width="3.5" height="5.5" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <rect x="17" y="12.5" width="3.5" height="5.5" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M18.5 18C18.5 19.7 16.5 20.5 13.5 20.5H11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
