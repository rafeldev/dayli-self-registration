import type { StressRecord } from '../types/stress-record'

const longDateFormatter = new Intl.DateTimeFormat('es-ES', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

const shortDateTimeFormatter = new Intl.DateTimeFormat('es-ES', {
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
})

const timeFormatter = new Intl.DateTimeFormat('es-ES', {
  hour: '2-digit',
  minute: '2-digit',
})

const capitalize = (value: string) => value.charAt(0).toUpperCase() + value.slice(1)

export const parseLocalDateTime = (value: string) => {
  const [datePart, timePart = '00:00'] = value.split('T')
  const [year, month, day] = datePart.split('-').map(Number)
  const [hours, minutes] = timePart.split(':').map(Number)

  return new Date(year, month - 1, day, hours, minutes)
}

export const getCurrentDateTimeLocal = () => {
  const now = new Date()
  const offset = now.getTimezoneOffset()
  const localDate = new Date(now.getTime() - offset * 60_000)

  return localDate.toISOString().slice(0, 16)
}

export const getDateKey = (occurredAt: string) => occurredAt.split('T')[0]

export const formatDateHeading = (dateKey: string) => {
  const formatted = longDateFormatter.format(parseLocalDateTime(`${dateKey}T00:00`))

  return capitalize(formatted)
}

export const formatDateTime = (occurredAt: string) => {
  const formatted = shortDateTimeFormatter.format(parseLocalDateTime(occurredAt))

  return capitalize(formatted)
}

export const formatTime = (occurredAt: string) => timeFormatter.format(parseLocalDateTime(occurredAt))

export const getExcerpt = (value: string, maxLength = 110) => {
  if (value.length <= maxLength) {
    return value
  }

  return `${value.slice(0, maxLength).trimEnd()}...`
}

export const groupRecordsByDay = (records: StressRecord[]) => {
  const groups = new Map<string, StressRecord[]>()

  for (const record of records) {
    const dateKey = getDateKey(record.occurredAt)
    const existing = groups.get(dateKey)

    if (existing) {
      existing.push(record)
      continue
    }

    groups.set(dateKey, [record])
  }

  return Array.from(groups.entries()).map(([dateKey, dayRecords]) => ({
    dateKey,
    records: dayRecords,
  }))
}
