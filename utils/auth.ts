import { createClient } from '@supabase/supabase-js'
const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)

export async function getUser(req): Promise<any> {
  const token = req.headers.authorization?.split(' ')[1]
  if (!token) return null
  const { data: { user } } = await supabase.auth.getUser(token)
  return user
}