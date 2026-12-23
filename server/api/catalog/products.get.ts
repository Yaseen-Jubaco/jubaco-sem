import { fetchAllPublished } from '../../utils/directus'
import { normalizeProduct } from '../../utils/catalog'

export default defineEventHandler(async (event) => {
  const result = await fetchAllPublished('sem_products',
    ['id','source_id','canonical_id','status','availability','model','name','category_slug','description','key_specs','variants','advantages','applications','features','options','images','brochures','videos','media_360','regional_availability'],
    normalizeProduct)
  setResponseHeader(event, 'Cache-Control', result.stale
    ? 'public, max-age=60, stale-while-revalidate=300'
    : 'public, max-age=300, stale-while-revalidate=300')
  if (result.stale) setResponseHeader(event, 'X-Catalog-Stale', 'true')
  return result.data
})
