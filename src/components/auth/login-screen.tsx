import { useState } from 'react'
import { BookHeart } from 'lucide-react'
import { Button } from '../ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'

type LoginScreenProps = {
  onSignIn: () => Promise<void>
}

export const LoginScreen = ({ onSignIn }: LoginScreenProps) => {
  const [isSigningIn, setIsSigningIn] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handleSignIn = async () => {
    setIsSigningIn(true)
    setErrorMessage(null)

    try {
      await onSignIn()
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'No se pudo iniciar sesión con Google.'
      setErrorMessage(message)
      setIsSigningIn(false)
    }
  }

  return (
    <div className="min-h-dvh bg-[var(--background)] text-[var(--foreground)]">
      <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center px-4 py-8 sm:px-6">
        <Card className="overflow-hidden">
          <CardHeader className="border-b border-[var(--border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(255,255,255,0.72))]">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-3">
                <span className="inline-flex items-center rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-strong)]">
                  Autorregistro diario
                </span>
                <div className="space-y-2">
                  <CardTitle className="text-[1.55rem] leading-8">Entra con Google</CardTitle>
                  <CardDescription>
                    Guarda tus registros en la nube de forma segura y recupéralos en cualquier
                    dispositivo.
                  </CardDescription>
                </div>
              </div>
              <div className="rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-3">
                <BookHeart className="size-6 text-[var(--accent-strong)]" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 p-5">
            <Button className="w-full" type="button" disabled={isSigningIn} onClick={handleSignIn}>
              {isSigningIn ? 'Redirigiendo…' : 'Continuar con Google'}
            </Button>
            <p className="text-center text-sm leading-6 text-[var(--muted-foreground)]">
              Si ya tenías registros en este dispositivo, se migrarán automáticamente la primera
              vez que entres.
            </p>
            {errorMessage ? (
              <p className="rounded-[20px] bg-[rgba(220,38,38,0.08)] px-4 py-3 text-sm text-[var(--danger-strong)]" role="alert">
                {errorMessage}
              </p>
            ) : null}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
