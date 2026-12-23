import { fetchAllPublished } from '../../utils/directus'
import { normalizeCategory } from '../../utils/catalog'

export default defineEventHandler(async (event) => {
  const result = await fetchAllPublished('sem_product_categories',
    ['id','status','category_slug','category','products_count','active_products_count','regional_availability'],
    normalizeCategory)
  setResponseHeader(event, 'Cache-Control', 'public, max-age=300, stale-while-revalidate=300')
  if (result.stale) setResponseHeader(event, 'X-Catalog-Stale', 'true')
  return result.data
})
