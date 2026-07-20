import { LogOut } from 'lucide-react'
import { Button } from '../ui/button'

type SessionHeaderProps = {
  displayName: string
  avatarUrl?: string | null
  onSignOut: () => void | Promise<void>
}

const getInitial = (displayName: string) => {
  const trimmed = displayName.trim()

  return trimmed ? trimmed.charAt(0).toUpperCase() : '?'
}

export const SessionHeader = ({ displayName, avatarUrl, onSignOut }: SessionHeaderProps) => {
  const initial = getInitial(displayName)

  return (
    <header className="sticky top-0 z-20 border-b border-[var(--border)] bg-[rgba(246,243,251,0.92)] pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-md items-center justify-between gap-3 px-4 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt=""
              width={36}
              height={36}
              className="size-9 shrink-0 rounded-full object-cover"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-sm font-semibold text-[var(--accent-strong)]"
            >
              {initial}
            </div>
          )}
          <div className="min-w-0">
            <p className="text-[11px] font-medium leading-none text-[var(--muted-foreground)]">Sesión</p>
            <p className="mt-1 truncate text-sm font-semibold leading-tight text-[var(--foreground)]">
              {displayName}
            </p>
          </div>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="shrink-0 sm:h-10 sm:w-auto sm:px-3 sm:gap-2"
          onClick={onSignOut}
          aria-label="Cerrar sesión"
        >
          <LogOut className="size-4" />
          <span className="hidden sm:inline">Salir</span>
        </Button>
      </div>
    </header>
  )
}
