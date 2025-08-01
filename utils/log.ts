import { supabase } from './supabase'

export async function logUsage({ userId, toolId, input }) {
  await supabase.from('usage_logs').insert({ user_id: userId, tool: toolId, input })
}