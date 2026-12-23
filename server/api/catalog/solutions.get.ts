import { fetchAllPublished } from '../../utils/directus'
import { normalizeSolution } from '../../utils/catalog'

export default defineEventHandler(async (event) => {
  const result = await fetchAllPublished('sem_solutions',
    ['id','source_id','status','slug','name','application','product_usage','product_advantages','product_category_slugs','applicable_models','images'],
    normalizeSolution)
  setResponseHeader(event, 'Cache-Control', 'public, max-age=300, stale-while-revalidate=300')
  if (result.stale) setResponseHeader(event, 'X-Catalog-Stale', 'true')
  return result.data
})
