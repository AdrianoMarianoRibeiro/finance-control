import { z } from 'zod'

export const submitTaskSchema = z.object({
  description: z.string().min(1).max(2000),
})

export type SubmitTaskBody = z.infer<typeof submitTaskSchema>
