import * as A from '@radix-ui/react-accordion';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export const Accordion = A.Root;
export const AccordionItem = ({ className, ...p }: ComponentProps<typeof A.Item>) => <A.Item className={cn(className)} {...p} />;
export const AccordionHeader = A.Header;
export const AccordionTrigger = ({ className, ...p }: ComponentProps<typeof A.Trigger>) => (
  <A.Trigger className={cn('block w-full text-left', className)} {...p} />
);
export const AccordionContent = ({ className, ...p }: ComponentProps<typeof A.Content>) => (
  <A.Content className={cn('overflow-hidden data-[state=open]:animate-[acc-down_.4s_var(--ease)] data-[state=closed]:animate-[acc-up_.3s_var(--ease)]', className)} {...p} />
);
