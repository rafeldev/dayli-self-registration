import { cva, type VariantProps } from 'class-variance-authority'
import type { ButtonHTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)] cursor-pointer',
  {
    variants: {
      variant: {
        primary: 'bg-[var(--accent)] text-white shadow-[0_16px_40px_-24px_rgba(15,23,42,0.6)] hover:bg-[var(--accent-strong)]',
        secondary: 'bg-[var(--surface-muted)] text-[var(--foreground)] hover:bg-[var(--surface-strong)]',
        ghost: 'bg-transparent text-[var(--foreground)] hover:bg-[var(--surface-muted)]',
        danger: 'bg-[var(--danger)] text-white hover:bg-[var(--danger-strong)]',
      },
      size: {
        default: 'h-11 min-h-11 px-4',
        sm: 'h-10 min-h-10 px-3 text-xs',
        icon: 'size-11 min-h-11 min-w-11 shrink-0 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  },
)

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants>

export const Button = ({ className, size, variant, ...props }: ButtonProps) => {
  return <button className={cn(buttonVariants({ className, size, variant }))} {...props} />
}
