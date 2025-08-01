import { supabase } from './supabase'

export async function hasCredits(userId: string): Promise<boolean> {
  const { data } = await supabase.from('users').select('credits').eq('id', userId).single()
  return data?.credits > 0
}

export async function chargeCredit(userId: string): Promise<void> {
  await supabase.rpc('decrement_credit', { user_id: userId })
}