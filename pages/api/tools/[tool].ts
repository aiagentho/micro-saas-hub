import { tools } from '@/tools'
import { NextApiRequest, NextApiResponse } from 'next'
import { getUser } from '@/utils/auth'
import { chargeCredit, hasCredits } from '@/utils/credits'
import { logUsage } from '@/utils/log'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const toolId = req.query.tool as string
  const tool = tools[toolId]
  if (!tool) return res.status(404).json({ error: 'Tool not found' })

  try {
    const user = await getUser(req)
    if (!user) return res.status(401).json({ error: 'Unauthorized' })

    if (!(await hasCredits(user.id))) return res.status(402).json({ error: 'No credits left' })

    const input = tool.inputSchema.parse(req.body)
    const output = await tool.handler(input)

    await chargeCredit(user.id)
    await logUsage({ userId: user.id, toolId, input })

    res.status(200).json(output)
  } catch (e: any) {
    res.status(400).json({ error: e.message })
  }
}