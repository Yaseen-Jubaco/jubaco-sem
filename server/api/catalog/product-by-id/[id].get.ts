import { fetchProductById } from '../../../utils/directus'
import { normalizeProduct } from '../../../utils/catalog'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  if (!id) throw createError({ statusCode: 400, statusMessage: 'Product id is required' })
  const row = await fetchProductById(id)
  if (!row) throw createError({ statusCode: 404, statusMessage: 'Product not found' })
  const product = normalizeProduct(row)
  if (!product) throw createError({ statusCode: 404, statusMessage: 'Product not published' })
  return { data: [product] }
})
