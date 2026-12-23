import { $fetch } from 'ofetch'

export interface DirectusEnvelope<T = Record<string, unknown>> {
  data: T[]
  meta?: { filter_count?: number }
}

const cache = new Map<string, { data: unknown[]; at: number }>()
const ttl = 5 * 60 * 1000

export async function fetchAllPublished(
  collection: string,
  fields: string[],
  normalizer: (row: Record<string, unknown>) => unknown | null
): Promise<{ data: unknown[]; stale: boolean }> {
  const key = collection
  const cached = cache.get(key)
  if (cached && Date.now() - cached.at < ttl) return { data: cached.data, stale: false }

  const config = useRuntimeConfig()
  if (!config.directusUrl || !config.directusReadToken) {
    if (cached) return { data: cached.data, stale: true }
    throw createError({ statusCode: 503, statusMessage: 'Catalog data source is not configured' })
  }

  try {
    const limit = 100
    const rows: unknown[] = []
    for (let page = 1; ; page++) {
      const envelope = await $fetch<DirectusEnvelope>(`/items/${collection}`, {
        baseURL: String(config.directusUrl).replace(/\/$/, ''),
        headers: { Authorization: `Bearer ${config.directusReadToken}` },
        query: {
          limit,
          page,
          fields: fields.join(','),
          'filter[status][_eq]': 'published'
        }
      })
      const batch = Array.isArray(envelope.data) ? envelope.data : []
      rows.push(...batch.flatMap((row) => {
        const normalized = normalizer(row)
        return normalized ? [normalized] : []
      }))
      if (batch.length < limit) break
      if (page > 1000) throw new Error(`Pagination limit exceeded for ${collection}`)
    }
    cache.set(key, { data: rows, at: Date.now() })
    return { data: rows, stale: false }
  } catch (error) {
    console.error(`[catalog] Failed to refresh ${collection}`, error)
    if (cached) return { data: cached.data, stale: true }
    throw createError({ statusCode: 502, statusMessage: `Failed to load ${collection}` })
  }
}

export async function fetchProductById(id: number | string): Promise<Record<string, unknown> | null> {
  const config = useRuntimeConfig()
  if (!config.directusUrl || !config.directusReadToken) return null
  const fields = /^\d+$/.test(String(id)) ? ['id'] : ['canonical_id','source_id','model']
  for (const field of fields) {
    const envelope = await $fetch<DirectusEnvelope>(`/items/sem_products`, {
      baseURL: String(config.directusUrl).replace(/\/$/, ''),
      headers: { Authorization: `Bearer ${config.directusReadToken}` },
      query: { limit: 1, fields: '*', [`filter[${field}][_eq]`]: String(id), 'filter[status][_eq]': 'published' }
    })
    if (envelope.data?.[0]) return envelope.data[0]
  }
  return null
}

export function clearCatalogCache() {
  cache.clear()
}
