import { useState } from 'react'
import { loadStressRecords, saveStressRecords, sortStressRecords } from '../lib/storage'
import type { StressRecord, StressRecordInput } from '../types/stress-record'

export const useStressRecords = () => {
  const [records, setRecords] = useState<StressRecord[]>(() => loadStressRecords())

  const commit = (updater: (currentRecords: StressRecord[]) => StressRecord[]) => {
    setRecords((currentRecords) => {
      const nextRecords = sortStressRecords(updater(currentRecords))
      saveStressRecords(nextRecords)

      return nextRecords
    })
  }

  const createRecord = (input: StressRecordInput) => {
    const now = new Date().toISOString()
    const newRecord: StressRecord = {
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
      ...input,
    }

    commit((currentRecords) => [newRecord, ...currentRecords])

    return newRecord
  }

  const updateRecord = (recordId: string, input: StressRecordInput) => {
    let updatedRecord: StressRecord | null = null

    commit((currentRecords) =>
      currentRecords.map((record) => {
        if (record.id !== recordId) {
          return record
        }

        updatedRecord = {
          ...record,
          ...input,
          updatedAt: new Date().toISOString(),
        }

        return updatedRecord
      }),
    )

    return updatedRecord
  }

  const deleteRecord = (recordId: string) => {
    commit((currentRecords) => currentRecords.filter((record) => record.id !== recordId))
  }

  return {
    records,
    createRecord,
    updateRecord,
    deleteRecord,
  }
}
