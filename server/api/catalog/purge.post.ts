import { clearCatalogCache } from '../../utils/directus'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  if (!config.cachePurgeSecret) throw createError({ statusCode: 503, statusMessage: 'Purge endpoint is not configured' })
  const authorization = getHeader(event, 'authorization') || ''
  const secret = authorization.startsWith('Bearer ') ? authorization.slice(7) : ''
  if (secret !== config.cachePurgeSecret) throw createError({ statusCode: 401, statusMessage: 'Unauthorized' })
  clearCatalogCache()
  return { ok: true }
})
