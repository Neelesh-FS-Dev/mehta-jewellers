import { supabase } from '@/lib/supabase'
import type { GoldRate, GoldRateInsert } from '@/types/models'

/** Latest active rates, one row per metal+purity (most recent effective_date). */
export async function getLatestGoldRates(): Promise<GoldRate[]> {
  const { data, error } = await supabase
    .from('gold_rates')
    .select('*')
    .eq('is_active', true)
    .order('effective_date', { ascending: false })
    .order('created_at', { ascending: false })
  if (error) throw error

  // De-duplicate by metal+purity, keeping the most recent.
  const seen = new Set<string>()
  const latest: GoldRate[] = []
  for (const rate of data ?? []) {
    const key = `${rate.metal}-${rate.purity}`
    if (!seen.has(key)) {
      seen.add(key)
      latest.push(rate)
    }
  }
  return latest
}

export async function getAllGoldRates(): Promise<GoldRate[]> {
  const { data, error } = await supabase
    .from('gold_rates')
    .select('*')
    .order('effective_date', { ascending: false })
    .order('metal', { ascending: true })
  if (error) throw error
  return data ?? []
}

export async function createGoldRate(
  payload: GoldRateInsert,
): Promise<GoldRate> {
  const { data, error } = await supabase
    .from('gold_rates')
    .insert(payload)
    .select('*')
    .single()
  if (error) throw error
  return data
}

export async function updateGoldRate(
  id: string,
  payload: Partial<GoldRateInsert>,
): Promise<GoldRate> {
  const { data, error } = await supabase
    .from('gold_rates')
    .update(payload)
    .eq('id', id)
    .select('*')
    .single()
  if (error) throw error
  return data
}

export async function deleteGoldRate(id: string): Promise<void> {
  const { error } = await supabase.from('gold_rates').delete().eq('id', id)
  if (error) throw error
}
