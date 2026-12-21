import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

// primary = the site's original key button: coral → peach gradient
const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-full text-[0.92rem] font-semibold transition-transform duration-200 hover:-translate-y-0.5',
  {
    variants: {
      variant: {
        primary: 'bg-[linear-gradient(135deg,var(--accent),var(--accent-2))] px-[26px] py-3 text-[#1a1214]',
        ghost: 'size-11 text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:hover:translate-y-0',
      },
    },
    defaultVariants: { variant: 'primary' },
  },
);

export const Button = ({
  className, variant, asChild, ...p
}: ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) => {
  const C = asChild ? Slot : 'button';
  return <C className={cn(buttonVariants({ variant }), className)} {...p} />;
};
