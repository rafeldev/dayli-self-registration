import { CalendarDays } from 'lucide-react'
import { formatDateHeading } from '../../lib/date'
import type { StressRecord } from '../../types/stress-record'
import { RecordCard } from './record-card'

type DayGroupProps = {
  dateKey: string
  records: StressRecord[]
  onEdit: (record: StressRecord) => void
  onDelete: (record: StressRecord) => void
}

export const DayGroup = ({ dateKey, records, onEdit, onDelete }: DayGroupProps) => {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2 text-sm font-semibold text-[var(--foreground)]">
          <CalendarDays className="size-4 text-[var(--accent-strong)]" />
          <span>{formatDateHeading(dateKey)}</span>
        </div>
        <span className="rounded-full bg-[var(--surface-muted)] px-3 py-1 text-xs font-medium text-[var(--muted-foreground)]">
          {records.length} registro{records.length === 1 ? '' : 's'}
        </span>
      </div>

      <div className="space-y-3">
        {records.map((record) => (
          <RecordCard key={record.id} record={record} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </div>
    </section>
  )
}
