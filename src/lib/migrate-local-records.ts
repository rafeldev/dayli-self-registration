import { loadStressRecords } from './storage'
import { mapInputToRow, supabase } from './supabase'

const migrationKey = (userId: string) => `stress-records-migrated:${userId}`

export const migrateLocalRecordsIfNeeded = async (userId: string) => {
  if (window.localStorage.getItem(migrationKey(userId)) === '1') {
    return { migrated: 0, skipped: true as const }
  }

  const localRecords = loadStressRecords()

  if (localRecords.length === 0) {
    window.localStorage.setItem(migrationKey(userId), '1')
    return { migrated: 0, skipped: false as const }
  }

  const { count, error: countError } = await supabase
    .from('stress_records')
    .select('id', { count: 'exact', head: true })

  if (countError) {
    throw countError
  }

  if ((count ?? 0) > 0) {
    window.localStorage.setItem(migrationKey(userId), '1')
    return { migrated: 0, skipped: false as const }
  }

  const payload = localRecords.map((record) => ({
    id: record.id,
    ...mapInputToRow(record, userId),
    created_at: record.createdAt,
    updated_at: record.updatedAt,
  }))

  const { error } = await supabase.from('stress_records').insert(payload)

  if (error) {
    throw error
  }

  window.localStorage.setItem(migrationKey(userId), '1')

  return { migrated: payload.length, skipped: false as const }
}
