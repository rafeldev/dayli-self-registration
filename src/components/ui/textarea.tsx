import type { TextareaHTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>

export const Textarea = ({ className, ...props }: TextareaProps) => {
  return (
    <textarea
      className={cn(
        'flex min-h-40 w-full rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-base leading-7 text-[var(--foreground)] shadow-sm outline-none transition-colors placeholder:text-[var(--muted-foreground)] focus:border-[var(--ring)] focus:ring-4 focus:ring-[var(--ring-soft)]',
        className,
      )}
      {...props}
    />
  )
}
