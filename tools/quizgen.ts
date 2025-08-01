import { z } from 'zod'
import { callGemini } from '@/utils/gemini'

export const quizgen = {
  id: 'quizgen',
  description: 'Generates a quiz from a topic',
  inputSchema: z.object({
    topic: z.string().min(1),
  }),
  handler: async ({ topic }: { topic: string }) => {
    const prompt = `Create a 5-question multiple-choice quiz on the topic: ${topic}`
    const result = await callGemini(prompt)
    return { result }
  },
}