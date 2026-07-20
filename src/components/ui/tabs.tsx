import * as TabsPrimitive from '@radix-ui/react-tabs'
import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '../../lib/utils'

export const Tabs = TabsPrimitive.Root

export const TabsList = ({ className, ...props }: ComponentPropsWithoutRef<typeof TabsPrimitive.List>) => {
  return (
    <TabsPrimitive.List
      className={cn('grid grid-cols-2 gap-2 rounded-[24px] bg-[var(--surface-muted)] p-1', className)}
      {...props}
    />
  )
}

export const TabsTrigger = ({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>) => {
  return (
    <TabsPrimitive.Trigger
      className={cn(
        'inline-flex h-11 items-center justify-center rounded-[20px] px-4 text-sm font-medium text-[var(--muted-foreground)] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-muted)] data-[state=active]:bg-[var(--surface)] data-[state=active]:text-[var(--foreground)] data-[state=active]:shadow-[0_12px_30px_-22px_rgba(15,23,42,0.34)]',
        className,
      )}
      {...props}
    />
  )
}

export const TabsContent = ({ className, ...props }: ComponentPropsWithoutRef<typeof TabsPrimitive.Content>) => {
  return <TabsPrimitive.Content className={cn('mt-4 outline-none', className)} {...props} />
}
