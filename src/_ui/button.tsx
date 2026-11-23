import Link from 'next/link';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'outline-dark' | 'ghost-dark' | 'icon-primary' | 'icon-light';
type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement>;

interface LinkButtonProps extends BaseProps {
  href: string;
  target?: AnchorHTMLAttributes<HTMLAnchorElement>['target'];
  rel?: string;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-to-r from-primary to-primary-hover text-primary-foreground shadow-lg shadow-primary/25 hover:-translate-y-px hover:brightness-110 active:translate-y-0 active:scale-[0.985]',
  'outline-dark':
    'border border-border bg-card/60 text-foreground hover:-translate-y-px hover:border-primary/60 hover:bg-card active:scale-[0.985]',
  'ghost-dark':
    'text-foreground hover:text-primary active:scale-[0.985]',
  'icon-primary':
    'bg-primary text-primary-foreground hover:bg-primary-hover shadow-md shadow-primary/25 active:scale-[0.96]',
  'icon-light':
    'border border-light-border bg-light-card text-light-section-text hover:border-primary/50 hover:text-primary active:scale-[0.96]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[44px] px-4 text-xs font-medium rounded-full',
  md: 'min-h-[44px] px-5 text-sm font-medium rounded-full',
  lg: 'h-12 px-6 text-sm font-medium rounded-full',
  icon: 'h-11 w-11 rounded-full p-0',
};

const BASE_CLASSES =
  'group inline-flex items-center justify-center gap-2.5 touch-manipulation transition-[transform,background-color,border-color,color,box-shadow,filter] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 cursor-pointer';

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(BASE_CLASSES, VARIANT_CLASSES[variant], SIZE_CLASSES[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}

export function LinkButton({
  href,
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: LinkButtonProps) {
  return (
    <Link
      href={href}
      className={cn(BASE_CLASSES, VARIANT_CLASSES[variant], SIZE_CLASSES[size], className)}
      {...props}
    >
      {children}
    </Link>
  );
}
