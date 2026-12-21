import * as T from '@radix-ui/react-tabs';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export const Tabs = T.Root;
export const TabsList = ({ className, ...p }: ComponentProps<typeof T.List>) => (
  <T.List className={cn('flex justify-center gap-2', className)} {...p} />
);
export const TabsTrigger = ({ className, ...p }: ComponentProps<typeof T.Trigger>) => (
  <T.Trigger
    className={cn(
      'relative px-5 py-2 font-heading text-lg font-bold text-faint transition-colors hover:text-foreground data-[state=active]:text-foreground',
      className,
    )}
    {...p}
  />
);
export const TabsContent = T.Content;
