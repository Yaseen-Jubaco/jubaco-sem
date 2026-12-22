import { createDirectus, rest, staticToken, createItem } from '@directus/sdk'
export default defineEventHandler(async (event) => {
  const b = await readBody(event)
  if (b.website) return { ok: true }                         // honeypot
  if (!b.consent || !b.kind) throw createError({ statusCode: 400, statusMessage: 'Invalid enquiry' })
  const cfg = useRuntimeConfig()
  if (!cfg.public.directusUrl) return { ok: true, dev: true } // no CMS configured: dev mode
  const { kind, consent, locale, website, ...rest_ } = b
  const d = createDirectus(cfg.public.directusUrl).with(rest()).with(staticToken(cfg.directusServerToken))
  await d.request(createItem('enquiries', { type: kind, ...rest_, details: rest_.details || rest_.message || rest_.requirements, payload: rest_, locale, consent: !!consent, status: 'new' }))
  return { ok: true }
})
