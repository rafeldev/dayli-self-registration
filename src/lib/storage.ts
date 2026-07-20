import type { StressRecord } from '../types/stress-record'

const STORAGE_KEY = 'stress-records'

const isStressRecord = (value: unknown): value is StressRecord => {
  if (!value || typeof value !== 'object') {
    return false
  }

  const record = value as Partial<StressRecord>

  return [
    record.id,
    record.occurredAt,
    record.stressfulEvent,
    record.cognitiveResponse,
    record.physiologicalEmotionalResponse,
    record.motorBehavior,
    record.consequences,
    record.createdAt,
    record.updatedAt,
  ].every((field) => typeof field === 'string')
}

export const sortStressRecords = (records: StressRecord[]) =>
  records.toSorted(
    (left, right) =>
      right.occurredAt.localeCompare(left.occurredAt) ||
      right.updatedAt.localeCompare(left.updatedAt),
  )

export const loadStressRecords = () => {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const rawValue = window.localStorage.getItem(STORAGE_KEY)

    if (!rawValue) {
      return []
    }

    const parsed = JSON.parse(rawValue)

    if (!Array.isArray(parsed)) {
      return []
    }

    return sortStressRecords(parsed.filter(isStressRecord))
  } catch {
    return []
  }
}

export const saveStressRecords = (records: StressRecord[]) => {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records))
}
