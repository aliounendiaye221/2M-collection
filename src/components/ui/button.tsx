import { VariantProps, cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import type { ButtonHTMLAttributes, AnchorHTMLAttributes, DetailedHTMLProps } from 'react';
import Link from 'next/link';
import React from 'react';

const buttonStyles = cva(
  'inline-flex items-center justify-center rounded-full text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-night disabled:cursor-not-allowed disabled:opacity-60',
  {
    variants: {
      variant: {
        primary: 'bg-night text-white hover:bg-night/90 shadow-lg shadow-night/10',
        secondary: 'bg-brand-500 text-white hover:bg-brand-600 shadow-md shadow-brand-500/20',
        ghost: 'bg-transparent text-night hover:bg-orange-50'
      },
      size: {
        sm: 'h-9 px-4',
        md: 'h-11 px-5'
      }
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md'
    }
  }
);

type ButtonAsChildProps = {
  asChild: true;
  children: React.ReactNode;
  className?: string;
};

type ButtonNativeProps = {
  asChild?: false;
} & DetailedHTMLProps<ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>;

type ButtonProps = VariantProps<typeof buttonStyles> & (ButtonAsChildProps | ButtonNativeProps);

export function Button(props: ButtonProps) {
  if ('asChild' in props && props.asChild) {
    const { variant, size, className, href, ...rest } = props;
    return (
      <Link href={href} className={cn(buttonStyles({ variant, size }), className)} {...rest}>
        {props.children}
      </Link>
    );
  }

  const { variant, size, className, ...rest } = props;
  return <button className={cn(buttonStyles({ variant, size }), className)} {...rest} />;
}
