import { createClient } from '@supabase/supabase-js'
import type { StressRecord, StressRecordInput } from '../types/stress-record'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Faltan VITE_SUPABASE_URL o VITE_SUPABASE_ANON_KEY en el entorno.')
}

export type StressRecordRow = {
  id: string
  user_id: string
  occurred_at: string
  stressful_event: string
  cognitive_response: string
  physiological_emotional_response: string
  motor_behavior: string
  consequences: string
  created_at: string
  updated_at: string
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export const mapRowToRecord = (row: StressRecordRow): StressRecord => ({
  id: row.id,
  occurredAt: row.occurred_at,
  stressfulEvent: row.stressful_event,
  cognitiveResponse: row.cognitive_response,
  physiologicalEmotionalResponse: row.physiological_emotional_response,
  motorBehavior: row.motor_behavior,
  consequences: row.consequences,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
})

export const mapInputToRow = (input: StressRecordInput, userId: string) => ({
  user_id: userId,
  occurred_at: input.occurredAt,
  stressful_event: input.stressfulEvent,
  cognitive_response: input.cognitiveResponse,
  physiological_emotional_response: input.physiologicalEmotionalResponse,
  motor_behavior: input.motorBehavior,
  consequences: input.consequences,
})
