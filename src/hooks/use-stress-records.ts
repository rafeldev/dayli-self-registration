import { useCallback, useEffect, useState } from 'react'
import { migrateLocalRecordsIfNeeded } from '../lib/migrate-local-records'
import { sortStressRecords } from '../lib/storage'
import { mapInputToRow, mapRowToRecord, supabase, type StressRecordRow } from '../lib/supabase'
import type { StressRecord, StressRecordInput } from '../types/stress-record'

type UseStressRecordsOptions = {
  userId: string | undefined
}

export const useStressRecords = ({ userId }: UseStressRecordsOptions) => {
  const [records, setRecords] = useState<StressRecord[]>([])
  const [isLoading, setIsLoading] = useState(Boolean(userId))
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [migrationNotice, setMigrationNotice] = useState<string | null>(null)

  const refreshRecords = useCallback(async () => {
    if (!userId) {
      setRecords([])
      setIsLoading(false)
      setMigrationNotice(null)
      return
    }

    setIsLoading(true)
    setErrorMessage(null)

    try {
      const migration = await migrateLocalRecordsIfNeeded(userId)

      const { data, error } = await supabase
        .from('stress_records')
        .select('*')
        .eq('user_id', userId)
        .order('occurred_at', { ascending: false })

      if (error) {
        throw error
      }

      setRecords(sortStressRecords((data as StressRecordRow[]).map(mapRowToRecord)))

      if (migration.migrated > 0) {
        setMigrationNotice(`Se migraron ${migration.migrated} registros locales a tu cuenta.`)
      }

      return migration
    } catch (error) {
      const message = error instanceof Error ? error.message : 'No se pudieron cargar los registros.'
      setErrorMessage(message)
      setRecords([])
      return undefined
    } finally {
      setIsLoading(false)
    }
  }, [userId])

  useEffect(() => {
    void refreshRecords()
  }, [refreshRecords])

  const createRecord = async (input: StressRecordInput) => {
    if (!userId) {
      throw new Error('Debes iniciar sesión para guardar registros.')
    }

    const now = new Date().toISOString()
    const { data, error } = await supabase
      .from('stress_records')
      .insert({
        ...mapInputToRow(input, userId),
        created_at: now,
        updated_at: now,
      })
      .select('*')
      .single()

    if (error) {
      throw error
    }

    const newRecord = mapRowToRecord(data as StressRecordRow)
    setRecords((current) => sortStressRecords([newRecord, ...current]))

    return newRecord
  }

  const updateRecord = async (recordId: string, input: StressRecordInput) => {
    if (!userId) {
      throw new Error('Debes iniciar sesión para editar registros.')
    }

    const { data, error } = await supabase
      .from('stress_records')
      .update({
        ...mapInputToRow(input, userId),
        updated_at: new Date().toISOString(),
      })
      .eq('id', recordId)
      .eq('user_id', userId)
      .select('*')
      .single()

    if (error) {
      throw error
    }

    const updatedRecord = mapRowToRecord(data as StressRecordRow)
    setRecords((current) =>
      sortStressRecords(current.map((record) => (record.id === recordId ? updatedRecord : record))),
    )

    return updatedRecord
  }

  const deleteRecord = async (recordId: string) => {
    if (!userId) {
      throw new Error('Debes iniciar sesión para eliminar registros.')
    }

    const { error } = await supabase
      .from('stress_records')
      .delete()
      .eq('id', recordId)
      .eq('user_id', userId)

    if (error) {
      throw error
    }

    setRecords((current) => current.filter((record) => record.id !== recordId))
  }

  return {
    records,
    isLoading,
    errorMessage,
    migrationNotice,
    refreshRecords,
    createRecord,
    updateRecord,
    deleteRecord,
  }
}
