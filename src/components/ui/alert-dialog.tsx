import * as AlertDialogPrimitive from '@radix-ui/react-alert-dialog'
import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '../../lib/utils'
import { Button } from './button'

export const AlertDialog = AlertDialogPrimitive.Root
export const AlertDialogTitle = AlertDialogPrimitive.Title
export const AlertDialogDescription = AlertDialogPrimitive.Description
const AlertDialogPortal = AlertDialogPrimitive.Portal
const AlertDialogAction = AlertDialogPrimitive.Action
const AlertDialogCancel = AlertDialogPrimitive.Cancel

const AlertDialogOverlay = ({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Overlay>) => {
  return (
    <AlertDialogPrimitive.Overlay
      className={cn('fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm', className)}
      {...props}
    />
  )
}

export const AlertDialogContent = ({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Content>) => {
  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <AlertDialogPrimitive.Content
        className={cn(
          'fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_40px_100px_-48px_rgba(15,23,42,0.42)] outline-none',
          className,
        )}
        {...props}
      />
    </AlertDialogPortal>
  )
}

export const AlertDialogHeader = ({ className, ...props }: ComponentPropsWithoutRef<'div'>) => {
  return <div className={cn('space-y-2 text-left', className)} {...props} />
}

export const AlertDialogFooter = ({ className, ...props }: ComponentPropsWithoutRef<'div'>) => {
  return <div className={cn('mt-6 flex gap-3', className)} {...props} />
}

export const AlertDialogCancelButton = ({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Cancel>) => {
  return (
    <AlertDialogCancel asChild>
      <Button className={cn('flex-1', className)} type="button" variant="secondary" {...props} />
    </AlertDialogCancel>
  )
}

export const AlertDialogActionButton = ({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Action>) => {
  return (
    <AlertDialogAction asChild>
      <Button className={cn('flex-1', className)} type="button" variant="danger" {...props} />
    </AlertDialogAction>
  )
}
