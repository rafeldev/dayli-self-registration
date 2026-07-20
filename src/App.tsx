import { useEffect, useMemo, useState } from 'react'
import { BookHeart, CalendarRange, Plus, Rows3 } from 'lucide-react'
import { DayGroup } from './components/records/day-group'
import { DeleteRecordDialog } from './components/records/delete-record-dialog'
import { RecordCard } from './components/records/record-card'
import { RecordStepper } from './components/records/record-stepper'
import { Button } from './components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs'
import { useStressRecords } from './hooks/use-stress-records'
import { getCurrentDateTimeLocal, getDateKey, groupRecordsByDay } from './lib/date'
import type { StressRecord, StressRecordInput } from './types/stress-record'

function App() {
  const { records, createRecord, updateRecord, deleteRecord } = useStressRecords()
  const [activeView, setActiveView] = useState('by-day')
  const [editingRecord, setEditingRecord] = useState<StressRecord | null>(null)
  const [isStepperOpen, setIsStepperOpen] = useState(false)
  const [recordToDelete, setRecordToDelete] = useState<StressRecord | null>(null)
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null)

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

  const handleSaveRecord = (input: StressRecordInput) => {
    if (editingRecord) {
      updateRecord(editingRecord.id, input)
      setFeedbackMessage('Registro actualizado correctamente.')
    } else {
      createRecord(input)
      setFeedbackMessage('Registro guardado correctamente.')
    }

    closeStepper()
  }

  const handleConfirmDelete = (recordId: string) => {
    deleteRecord(recordId)
    setRecordToDelete(null)
    setFeedbackMessage('Registro eliminado.')
  }

  return (
    <div className="min-h-dvh bg-[var(--background)] text-[var(--foreground)]">
      <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 pb-8 pt-4 sm:px-6">
        <Card className="overflow-hidden">
          <CardHeader className="border-b border-[var(--border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(255,255,255,0.72))]">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-3">
                <span className="inline-flex items-center rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-strong)]">
                  Autorregistro diario
                </span>
                <div className="space-y-2">
                  <CardTitle className="text-[1.55rem] leading-8">Conductas frente al estrés</CardTitle>
                  <CardDescription>
                    Registra lo que ocurrió, cómo lo pensaste, cómo lo sentiste y cómo reaccionaste.
                  </CardDescription>
                </div>
              </div>
              <div className="rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-3">
                <BookHeart className="size-6 text-[var(--accent-strong)]" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-5 p-5">
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-[24px] bg-[var(--surface-soft)] p-3">
                <p className="text-xs font-medium text-[var(--muted-foreground)]">Hoy</p>
                <p className="mt-2 text-2xl font-semibold">{todayCount}</p>
              </div>
              <div className="rounded-[24px] bg-[var(--surface-soft)] p-3">
                <p className="text-xs font-medium text-[var(--muted-foreground)]">Total</p>
                <p className="mt-2 text-2xl font-semibold">{records.length}</p>
              </div>
              <div className="rounded-[24px] bg-[var(--surface-soft)] p-3">
                <p className="text-xs font-medium text-[var(--muted-foreground)]">Días</p>
                <p className="mt-2 text-2xl font-semibold">{trackedDays}</p>
              </div>
            </div>

            <Button className="w-full" type="button" onClick={openCreateFlow}>
              <Plus className="size-4" />
              Nuevo registro
            </Button>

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
                  <p className="text-base font-semibold text-[var(--foreground)]">Aún no hay registros</p>
                  <p className="text-sm leading-6 text-[var(--muted-foreground)]">
                    Empieza con tu primer registro para llevar un seguimiento diario de los acontecimientos estresantes.
                  </p>
                  <Button type="button" onClick={openCreateFlow}>
                    Crear primer registro
                  </Button>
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
                  Todavía no existen registros para mostrar en esta vista.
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
