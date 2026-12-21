import * as D from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export const Dialog = D.Root;
export const DialogTitle = D.Title;
export const DialogDescription = D.Description;

export const DialogContent = ({ className, children, ...p }: ComponentProps<typeof D.Content>) => (
  <D.Portal>
    <D.Overlay className="fixed inset-0 z-[100] bg-black/80 data-[state=open]:animate-[fade-in_.25s_ease]" />
    <D.Content
      className={cn('fixed left-1/2 top-1/2 z-[101] -translate-x-1/2 -translate-y-1/2 outline-none data-[state=open]:animate-[pop-in_.35s_var(--ease)]', className)}
      {...p}
    >
      {children}
      <D.Close aria-label="Close" className="absolute -right-3 -top-3 grid size-10 place-items-center rounded-full bg-background text-foreground shadow-lg ring-2 ring-foreground/40 transition-colors hover:bg-foreground hover:text-background">
        <X className="size-5" />
      </D.Close>
    </D.Content>
  </D.Portal>
);
