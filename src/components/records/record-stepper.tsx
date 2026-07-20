import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { getCurrentDateTimeLocal } from '../../lib/date'
import type { StressRecord, StressRecordInput } from '../../types/stress-record'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'

type RecordStepperProps = {
  record: StressRecord | null
  onClose: () => void
  onSave: (input: StressRecordInput) => void | Promise<void>
}

const createInitialForm = (record: StressRecord | null): StressRecordInput => ({
  occurredAt: record?.occurredAt ?? getCurrentDateTimeLocal(),
  stressfulEvent: record?.stressfulEvent ?? '',
  cognitiveResponse: record?.cognitiveResponse ?? '',
  physiologicalEmotionalResponse: record?.physiologicalEmotionalResponse ?? '',
  motorBehavior: record?.motorBehavior ?? '',
  consequences: record?.consequences ?? '',
})

const steps = [
  {
    field: 'occurredAt',
    title: 'Fecha y hora',
    description: 'Registra cuándo ocurrió la situación para ordenar tus eventos por día.',
    prompt: 'Selecciona la fecha y hora del acontecimiento.',
  },
  {
    field: 'stressfulEvent',
    title: 'Acontecimiento estresante',
    description: '¿Qué sucedió, con quiénes estabas y en qué lugar ocurrió?',
    prompt: 'Describe el contexto con el mayor detalle que recuerdes.',
  },
  {
    field: 'cognitiveResponse',
    title: 'Conducta cognitiva',
    description: '¿Cuál fue tu primer pensamiento y qué otras ideas aparecieron?',
    prompt: 'Incluye lo que pensaste sobre ti mismo o sobre la situación.',
  },
  {
    field: 'physiologicalEmotionalResponse',
    title: 'Respuestas fisiológicas-emocionales',
    description: '¿Cómo te sentiste y qué reacciones físicas notaste?',
    prompt: 'Describe emociones, sensaciones corporales y cambios fisiológicos.',
  },
  {
    field: 'motorBehavior',
    title: 'Conducta motora',
    description: '¿Qué hiciste, qué dijiste, a dónde fuiste o cómo reaccionaste?',
    prompt: 'Describe tu acción o conducta observable.',
  },
  {
    field: 'consequences',
    title: 'Consecuencias',
    description: '¿Qué ocurrió después, cómo reaccionaron los demás y cómo te sentiste luego?',
    prompt: 'Cierra el registro con lo que pasó tras tu reacción.',
  },
] as const

export const RecordStepper = ({ record, onClose, onSave }: RecordStepperProps) => {
  const [currentStep, setCurrentStep] = useState(0)
  const [form, setForm] = useState<StressRecordInput>(() => createInitialForm(record))

  const initialForm = useMemo(() => createInitialForm(record), [record])
  const activeStep = steps[currentStep]

  const isDirty = JSON.stringify(form) !== JSON.stringify(initialForm)
  const currentValue = form[activeStep.field]
  const isCurrentStepValid = currentValue.trim().length > 0
  const progress = ((currentStep + 1) / steps.length) * 100
  const isLastStep = currentStep === steps.length - 1

  const handleClose = () => {
    if (isDirty && !window.confirm('Se perderán los cambios no guardados. ¿Deseas cerrar?')) {
      return
    }

    onClose()
  }

  const handleFieldChange = (field: keyof StressRecordInput, value: string) => {
    setForm((currentForm) => ({
      ...currentForm,
      [field]: value,
    }))
  }

  const handleNext = () => {
    if (!isCurrentStepValid || isLastStep) {
      return
    }

    setCurrentStep((currentValue) => currentValue + 1)
  }

  const handlePrevious = () => {
    if (currentStep === 0) {
      return
    }

    setCurrentStep((currentValue) => currentValue - 1)
  }

  const handleSubmit = () => {
    const isFormValid = steps.every((step) => form[step.field].trim().length > 0)

    if (!isFormValid) {
      return
    }

    onSave(form)
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm">
      <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-[var(--background)]">
        <div className="flex items-center justify-between border-b border-[var(--border)] px-4 pb-4 pt-[max(1rem,env(safe-area-inset-top))] sm:px-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
              {record ? 'Editar registro' : 'Nuevo registro'}
            </p>
            <h2 className="mt-1 text-lg font-semibold text-[var(--foreground)]">{activeStep.title}</h2>
          </div>
          <Button type="button" variant="ghost" size="sm" onClick={handleClose} aria-label="Cerrar formulario">
            <X className="size-4" />
          </Button>
        </div>

        <div className="px-4 py-4 sm:px-6">
          <div className="flex items-center justify-between text-xs font-medium text-[var(--muted-foreground)]">
            <span>
              Paso {currentStep + 1} de {steps.length}
            </span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="mt-3 h-2 rounded-full bg-[var(--surface-muted)]">
            <div
              className="h-2 rounded-full bg-[var(--accent)] transition-[width] duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 pb-6 sm:px-6">
          <div className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_24px_60px_-36px_rgba(15,23,42,0.28)]">
            <p className="text-sm leading-7 text-[var(--muted-foreground)]">{activeStep.description}</p>
            <label className="mt-5 block space-y-3">
              <span className="text-sm font-semibold text-[var(--foreground)]">{activeStep.prompt}</span>
              {activeStep.field === 'occurredAt' ? (
                <Input
                  type="datetime-local"
                  value={form.occurredAt}
                  onChange={(event) => handleFieldChange('occurredAt', event.target.value)}
                />
              ) : (
                <Textarea
                  value={form[activeStep.field]}
                  onChange={(event) => handleFieldChange(activeStep.field, event.target.value)}
                  placeholder="Escribe tu respuesta aquí..."
                />
              )}
            </label>
          </div>
        </div>

        <div className="sticky bottom-0 border-t border-[var(--border)] bg-[var(--background)] px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-4 sm:px-6">
          <div className="flex gap-3">
            <Button
              className="flex-1"
              type="button"
              variant="secondary"
              onClick={handlePrevious}
              disabled={currentStep === 0}
            >
              <ChevronLeft className="size-4" />
              Anterior
            </Button>

            {isLastStep ? (
              <Button className="flex-1" type="button" onClick={handleSubmit} disabled={!isCurrentStepValid}>
                Guardar
              </Button>
            ) : (
              <Button className="flex-1" type="button" onClick={handleNext} disabled={!isCurrentStepValid}>
                Siguiente
                <ChevronRight className="size-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
