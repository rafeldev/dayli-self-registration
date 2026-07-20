export type StressRecordInput = {
  occurredAt: string
  stressfulEvent: string
  cognitiveResponse: string
  physiologicalEmotionalResponse: string
  motorBehavior: string
  consequences: string
}

export type StressRecord = StressRecordInput & {
  id: string
  createdAt: string
  updatedAt: string
}
