import { useEffect, useMemo, useState } from 'react'
import { BookHeart, CalendarRange, Plus, Rows3 } from 'lucide-react'
import { LoginScreen } from './components/auth/login-screen'
import { SessionHeader } from './components/auth/session-header'
import { DayGroup } from './components/records/day-group'
import { DeleteRecordDialog } from './components/records/delete-record-dialog'
import { RecordCard } from './components/records/record-card'
import { RecordStepper } from './components/records/record-stepper'
import { Button } from './components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs'
import { useAuth } from './hooks/use-auth'
import { useStressRecords } from './hooks/use-stress-records'
import { getCurrentDateTimeLocal, getDateKey, groupRecordsByDay } from './lib/date'
import type { StressRecord, StressRecordInput } from './types/stress-record'

function App() {
  const { user, isLoading: isAuthLoading, signInWithGoogle, signOut } = useAuth()
  const {
    records,
    isLoading: isRecordsLoading,
    errorMessage: recordsError,
    migrationNotice,
    createRecord,
    updateRecord,
    deleteRecord,
  } = useStressRecords({ userId: user?.id })
  const [activeView, setActiveView] = useState('by-day')
  const [editingRecord, setEditingRecord] = useState<StressRecord | null>(null)
  const [isStepperOpen, setIsStepperOpen] = useState(false)
  const [recordToDelete, setRecordToDelete] = useState<StressRecord | null>(null)
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (migrationNotice) {
      setFeedbackMessage(migrationNotice)
    }
  }, [migrationNotice])

  useEffect(() => {
    if (!feedbackMessage) {
      return undefined
    }

    const timeoutId = window.setTimeout(() => setFeedbackMessage(null), 2600)

    return () => window.clearTimeout(timeoutId)
  }, [feedbackMessage])

  const groupedRecords = useMemo(() => groupRecordsByDay(records), [records])
  const todayKey = getDateKey(getCurrentDateTimeLocal())
  const todayCount = records.filter((record) => getDateKey(record.occurredAt) === todayKey).length
  const trackedDays = new Set(records.map((record) => getDateKey(record.occurredAt))).size
  const displayName =
    (typeof user?.user_metadata?.full_name === 'string' && user.user_metadata.full_name) ||
    (typeof user?.user_metadata?.name === 'string' && user.user_metadata.name) ||
    user?.email ||
    'Cuenta'
  const avatarUrl =
    typeof user?.user_metadata?.avatar_url === 'string' ? user.user_metadata.avatar_url : null

  const openCreateFlow = () => {
    setEditingRecord(null)
    setIsStepperOpen(true)
  }

  const openEditFlow = (record: StressRecord) => {
    setEditingRecord(record)
    setIsStepperOpen(true)
  }

  const closeStepper = () => {
    setIsStepperOpen(false)
    setEditingRecord(null)
  }

  const handleSaveRecord = async (input: StressRecordInput) => {
    setIsSaving(true)

    try {
      if (editingRecord) {
        await updateRecord(editingRecord.id, input)
        setFeedbackMessage('Registro actualizado correctamente.')
      } else {
        await createRecord(input)
        setFeedbackMessage('Registro guardado correctamente.')
      }

      closeStepper()
    } catch (error) {
      const message = error instanceof Error ? error.message : 'No se pudo guardar el registro.'
      setFeedbackMessage(message)
    } finally {
      setIsSaving(false)
    }
  }

  const handleConfirmDelete = async (recordId: string) => {
    try {
      await deleteRecord(recordId)
      setRecordToDelete(null)
      setFeedbackMessage('Registro eliminado.')
    } catch (error) {
      const message = error instanceof Error ? error.message : 'No se pudo eliminar el registro.'
      setFeedbackMessage(message)
    }
  }

  const handleSignOut = async () => {
    try {
      await signOut()
    } catch (error) {
      const message = error instanceof Error ? error.message : 'No se pudo cerrar la sesión.'
      setFeedbackMessage(message)
    }
  }

  if (isAuthLoading) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[var(--background)] px-4 text-sm text-[var(--muted-foreground)]">
        Cargando sesión…
      </div>
    )
  }

  if (!user) {
    return <LoginScreen onSignIn={signInWithGoogle} />
  }

  return (
    <div className="min-h-dvh bg-[var(--background)] text-[var(--foreground)]">
      <SessionHeader
        displayName={displayName}
        avatarUrl={avatarUrl}
        onSignOut={handleSignOut}
      />

      <main className="mx-auto flex w-full max-w-md flex-col px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-3 sm:px-5 sm:pt-4">
        <Card className="overflow-hidden">
          <CardHeader className="border-b border-[var(--border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(255,255,255,0.72))] p-4 sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 space-y-2.5">
                <span className="inline-flex items-center rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-strong)]">
                  Autorregistro diario
                </span>
                <div className="space-y-1.5">
                  <CardTitle className="text-[1.35rem] leading-7 sm:text-[1.55rem] sm:leading-8">
                    Conductas frente al estrés
                  </CardTitle>
                  <CardDescription className="text-[13px] leading-5 sm:text-sm sm:leading-6">
                    Registra lo que ocurrió, cómo lo pensaste, cómo lo sentiste y cómo reaccionaste.
                  </CardDescription>
                </div>
              </div>
              <div className="shrink-0 rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-2.5 sm:rounded-[24px] sm:p-3">
                <BookHeart className="size-5 text-[var(--accent-strong)] sm:size-6" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 p-4 sm:space-y-5 sm:p-5">
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              <div className="rounded-[20px] bg-[var(--surface-soft)] p-2.5 sm:rounded-[24px] sm:p-3">
                <p className="text-[11px] font-medium text-[var(--muted-foreground)] sm:text-xs">Hoy</p>
                <p className="mt-1.5 text-xl font-semibold sm:mt-2 sm:text-2xl">{todayCount}</p>
              </div>
              <div className="rounded-[20px] bg-[var(--surface-soft)] p-2.5 sm:rounded-[24px] sm:p-3">
                <p className="text-[11px] font-medium text-[var(--muted-foreground)] sm:text-xs">Total</p>
                <p className="mt-1.5 text-xl font-semibold sm:mt-2 sm:text-2xl">{records.length}</p>
              </div>
              <div className="rounded-[20px] bg-[var(--surface-soft)] p-2.5 sm:rounded-[24px] sm:p-3">
                <p className="text-[11px] font-medium text-[var(--muted-foreground)] sm:text-xs">Días</p>
                <p className="mt-1.5 text-xl font-semibold sm:mt-2 sm:text-2xl">{trackedDays}</p>
              </div>
            </div>

            <Button className="w-full" type="button" onClick={openCreateFlow} disabled={isSaving}>
              <Plus className="size-4" />
              Nuevo registro
            </Button>

            {isRecordsLoading ? (
              <p className="rounded-[20px] bg-[var(--surface-soft)] px-4 py-3 text-sm text-[var(--muted-foreground)]" role="status">
                Sincronizando registros…
              </p>
            ) : null}

            {recordsError ? (
              <p className="rounded-[20px] bg-[rgba(220,38,38,0.08)] px-4 py-3 text-sm text-[var(--danger-strong)]" role="alert">
                {recordsError}
              </p>
            ) : null}

            {feedbackMessage ? (
              <p className="rounded-[20px] bg-[var(--accent-soft)] px-4 py-3 text-sm text-[var(--accent-strong)]" role="status">
                {feedbackMessage}
              </p>
            ) : null}
          </CardContent>
        </Card>

        <Tabs className="mt-5 flex-1" value={activeView} onValueChange={setActiveView}>
          <TabsList>
            <TabsTrigger value="by-day">
              <CalendarRange className="size-4" />
              Por día
            </TabsTrigger>
            <TabsTrigger value="all">
              <Rows3 className="size-4" />
              Ver todos
            </TabsTrigger>
          </TabsList>

          <TabsContent value="by-day">
            {groupedRecords.length > 0 ? (
              <div className="space-y-5 pb-6">
                {groupedRecords.map((group) => (
                  <DayGroup
                    key={group.dateKey}
                    dateKey={group.dateKey}
                    records={group.records}
                    onEdit={openEditFlow}
                    onDelete={setRecordToDelete}
                  />
                ))}
              </div>
            ) : (
              <Card className="mt-4">
                <CardContent className="space-y-3 p-5 text-center">
                  <p className="text-base font-semibold text-[var(--foreground)]">
                    {isRecordsLoading ? 'Cargando…' : 'Aún no hay registros'}
                  </p>
                  {!isRecordsLoading ? (
                    <>
                      <p className="text-sm leading-6 text-[var(--muted-foreground)]">
                        Empieza con tu primer registro para llevar un seguimiento diario de los
                        acontecimientos estresantes.
                      </p>
                      <Button type="button" onClick={openCreateFlow}>
                        Crear primer registro
                      </Button>
                    </>
                  ) : null}
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="all">
            {records.length > 0 ? (
              <div className="space-y-3 pb-6">
                {records.map((record) => (
                  <RecordCard
                    key={record.id}
                    record={record}
                    onEdit={openEditFlow}
                    onDelete={setRecordToDelete}
                  />
                ))}
              </div>
            ) : (
              <Card className="mt-4">
                <CardContent className="p-5 text-center text-sm leading-6 text-[var(--muted-foreground)]">
                  {isRecordsLoading
                    ? 'Cargando registros…'
                    : 'Todavía no existen registros para mostrar en esta vista.'}
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </main>

      {isStepperOpen ? (
        <RecordStepper record={editingRecord} onClose={closeStepper} onSave={handleSaveRecord} />
      ) : null}

      <DeleteRecordDialog
        record={recordToDelete}
        onClose={() => setRecordToDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}

export default App
