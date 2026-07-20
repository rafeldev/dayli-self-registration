import { useState } from 'react'
import { Brain, CalendarClock, ChevronDown, HeartPulse, PencilLine, Trash2, UserRound } from 'lucide-react'
import { formatDateTime, formatTime, getExcerpt } from '../../lib/date'
import type { StressRecord } from '../../types/stress-record'
import { Button } from '../ui/button'
import { Card, CardContent } from '../ui/card'

type RecordCardProps = {
  record: StressRecord
  onEdit: (record: StressRecord) => void
  onDelete: (record: StressRecord) => void
}

const detailSections = [
  {
    key: 'cognitiveResponse',
    label: 'Conducta cognitiva',
    icon: Brain,
  },
  {
    key: 'physiologicalEmotionalResponse',
    label: 'Respuesta fisiológica-emocional',
    icon: HeartPulse,
  },
  {
    key: 'motorBehavior',
    label: 'Conducta motora',
    icon: UserRound,
  },
] as const

export const RecordCard = ({ record, onEdit, onDelete }: RecordCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-0">
        <button
          type="button"
          onClick={() => setIsExpanded((currentValue) => !currentValue)}
          className="flex w-full items-start gap-4 px-5 py-5 text-left transition-colors hover:bg-[var(--surface-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-inset"
          aria-expanded={isExpanded}
        >
          <div className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-strong)]">
            {formatTime(record.occurredAt)}
          </div>
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex items-center gap-2 text-xs text-[var(--muted-foreground)]">
              <CalendarClock className="size-3.5" />
              <span>{formatDateTime(record.occurredAt)}</span>
            </div>
            <p className="text-sm font-medium leading-6 text-[var(--foreground)]">
              {getExcerpt(record.stressfulEvent)}
            </p>
          </div>
          <ChevronDown
            className={`mt-1 size-4 shrink-0 text-[var(--muted-foreground)] transition-transform ${isExpanded ? 'rotate-180' : ''}`}
          />
        </button>

        {isExpanded ? (
          <div className="space-y-5 border-t border-[var(--border)] bg-[var(--surface-soft)] px-5 py-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
                Acontecimiento estresante
              </p>
              <p className="text-sm leading-7 text-[var(--foreground)]">{record.stressfulEvent}</p>
            </div>

            {detailSections.map(({ icon: Icon, key, label }) => (
              <div key={key} className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
                  <Icon className="size-3.5" />
                  <span>{label}</span>
                </div>
                <p className="text-sm leading-7 text-[var(--foreground)]">{record[key]}</p>
              </div>
            ))}

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
                Consecuencias
              </p>
              <p className="text-sm leading-7 text-[var(--foreground)]">{record.consequences}</p>
            </div>

            <div className="flex gap-3 pt-1">
              <Button className="flex-1" type="button" variant="secondary" onClick={() => onEdit(record)}>
                <PencilLine className="size-4" />
                Editar
              </Button>
              <Button className="flex-1" type="button" variant="ghost" onClick={() => onDelete(record)}>
                <Trash2 className="size-4" />
                Eliminar
              </Button>
            </div>
          </div>
        ) : null}
      </CardContent>
    </Card>
  )
}
