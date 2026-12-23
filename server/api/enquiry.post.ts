import { createDirectus, rest, staticToken, createItem } from '@directus/sdk'

const allowedKinds = new Set(['contact','parts','rental'])
const fieldLimits: Record<string, number> = {
  kind: 20, full_name: 120, company: 160, phone: 40, email: 254,
  enquiry_type: 40, product_category: 80, message: 2000,
  machine_brand: 40, machine_model: 120, serial_number: 120, part: 160,
  details: 3000, equipment: 120, project_location: 160, duration: 80,
  start_date: 20, application: 500, requirements: 2000, locale: 10
}
const allowedFields = Object.keys(fieldLimits).filter((field) => field !== 'kind' && field !== 'locale')
const rateBuckets = new Map<string, { count: number; reset: number }>()

export default defineEventHandler(async (event) => {
  const body = await readBody<Record<string, unknown>>(event)
  if (body.website) return { ok: true }

  const ip = getRequestHeader(event, 'x-forwarded-for')?.split(',')[0]?.trim()
    || getRequestHeader(event, 'x-real-ip')
    || event.node.req.socket.remoteAddress
    || 'unknown'
  const now = Date.now()
  const bucket = rateBuckets.get(ip) || { count: 0, reset: now + 60_000 }
  if (now > bucket.reset) { bucket.count = 0; bucket.reset = now + 60_000 }
  bucket.count++
  rateBuckets.set(ip, bucket)
  if (bucket.count > 5) throw createError({ statusCode: 429, statusMessage: 'Too many enquiries' })

  const kind = typeof body.kind === 'string' ? body.kind : ''
  if (!allowedKinds.has(kind) || body.consent !== true) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid enquiry' })
  }
  const cleaned: Record<string, string | boolean> = {}
  for (const field of allowedFields) {
    const value = body[field]
    if (typeof value === 'string') {
      const trimmed = value.trim()
      if (trimmed.length > fieldLimits[field]) {
        throw createError({ statusCode: 400, statusMessage: `Invalid ${field}` })
      }
      if (trimmed) cleaned[field] = trimmed
    }
  }
  const requiredByKind: Record<string, string[]> = {
    contact: ['full_name', 'phone'],
    parts: ['full_name', 'phone', 'machine_brand'],
    rental: ['equipment', 'project_location', 'duration', 'full_name', 'phone']
  }
  for (const field of requiredByKind[kind] || []) {
    if (!cleaned[field]) throw createError({ statusCode: 400, statusMessage: `Missing ${field}` })
  }
  const locale = typeof body.locale === 'string' && ['en','ar'].includes(body.locale) ? body.locale : 'en'
  const cfg = useRuntimeConfig()
  if (!cfg.directusUrl || !cfg.directusCreateToken) return { ok: true, dev: true }
  const d = createDirectus(String(cfg.directusUrl)).with(rest()).with(staticToken(String(cfg.directusCreateToken)))
  await d.request(createItem('enquiries', {
    type: kind,
    ...cleaned,
    details: cleaned.details || cleaned.message || cleaned.requirements || '',
    payload: cleaned,
    locale,
    consent: true,
    status: 'new'
  }))
  return { ok: true }
})
