import type { HTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

export const Card = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cn(
        'rounded-[28px] border border-[var(--border)] bg-[var(--surface)] shadow-[0_24px_60px_-36px_rgba(15,23,42,0.28)]',
        className,
      )}
      {...props}
    />
  )
}

export const CardHeader = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => {
  return <div className={cn('space-y-1.5 p-5', className)} {...props} />
}

export const CardTitle = ({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) => {
  return <h2 className={cn('text-base font-semibold text-[var(--foreground)]', className)} {...props} />
}

export const CardDescription = ({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) => {
  return <p className={cn('text-sm leading-6 text-[var(--muted-foreground)]', className)} {...props} />
}

export const CardContent = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => {
  return <div className={cn('p-5 pt-0', className)} {...props} />
}
