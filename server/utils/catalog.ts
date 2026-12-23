export type JsonRecord = Record<string, unknown>

export interface KeySpec {
  label: string
  value?: string
  number?: number
  numberMax?: number
  unit?: string
}

export interface CatalogProduct {
  id: number
  sourceId?: string
  canonicalId?: string
  status: string
  availability?: string
  model: string
  name?: string
  categorySlug: string
  description?: string
  keySpecs: KeySpec[]
  variants: JsonRecord[]
  advantages: unknown[]
  applications: unknown[]
  features: unknown[]
  options: unknown[]
  images: JsonRecord[]
  brochures: JsonRecord[]
  videos: JsonRecord[]
  media360: unknown[]
  regionalAvailability: JsonRecord
  missing: boolean
}

export interface CatalogCategory {
  id: number
  slug: string
  name: string
  productCount: number
  activeProductCount: number
  regionalAvailability: JsonRecord
  status: string
}

export interface CatalogSolution {
  id: number
  sourceId?: string
  slug: string
  name: string
  application?: string
  productUsage: unknown[]
  productAdvantages: unknown[]
  productCategorySlugs: string[]
  applicableModels: unknown[]
  images: JsonRecord[]
  status: string
}

const array = (value: unknown): unknown[] => Array.isArray(value) ? value : []
const object = (value: unknown): JsonRecord =>
  value && typeof value === 'object' && !Array.isArray(value) ? value as JsonRecord : {}
const text = (value: unknown): string | undefined =>
  typeof value === 'string' && value.trim() ? value.trim() : undefined
const numberValue = (value: unknown): number | undefined =>
  typeof value === 'number' ? value : undefined

export function normalizeProduct(row: JsonRecord): CatalogProduct | null {
  if (row.status !== 'published') return null
  const model = text(row.model)
  const categorySlug = text(row.category_slug)
  if (!model || !categorySlug) return null
  return {
    id: numberValue(row.id) ?? 0,
    sourceId: text(row.source_id),
    canonicalId: text(row.canonical_id),
    status: 'published',
    availability: text(row.availability),
    model,
    name: text(row.name),
    categorySlug,
    description: text(row.description),
    keySpecs: array(row.key_specs).flatMap((item) => {
      const spec = object(item)
      const label = text(spec.label)
      if (!label) return []
      return [{
        label,
        value: text(spec.value),
        number: numberValue(spec.number),
        numberMax: numberValue(spec.number_max),
        unit: text(spec.unit)
      }]
    }),
    variants: array(row.variants).map(object),
    advantages: array(row.advantages),
    applications: array(row.applications),
    features: array(row.features),
    options: array(row.options),
    images: array(row.images).map(object),
    brochures: array(row.brochures).map(object),
    videos: array(row.videos).map(object),
    media360: array(row.media_360),
    regionalAvailability: object(row.regional_availability),
    missing: row.availability === 'missing'
  }
}

export function normalizeCategory(row: JsonRecord): CatalogCategory | null {
  if (row.status !== 'published') return null
  const slug = text(row.category_slug)
  const name = text(row.category)
  if (!slug || !name) return null
  return {
    id: numberValue(row.id) ?? 0,
    slug,
    name,
    productCount: numberValue(row.products_count) ?? 0,
    activeProductCount: numberValue(row.active_products_count) ?? 0,
    regionalAvailability: object(row.regional_availability),
    status: 'published'
  }
}

export function normalizeSolution(row: JsonRecord): CatalogSolution | null {
  if (row.status !== 'published') return null
  const slug = text(row.slug)
  const name = text(row.name)
  if (!slug || !name) return null
  return {
    id: numberValue(row.id) ?? 0,
    sourceId: text(row.source_id),
    slug,
    name,
    application: text(row.application),
    productUsage: array(row.product_usage),
    productAdvantages: array(row.product_advantages),
    productCategorySlugs: array(row.product_category_slugs).flatMap((item) =>
      typeof item === 'string' && item.trim() ? [item.trim()] : []
    ),
    applicableModels: array(row.applicable_models),
    images: array(row.images).map(object),
    status: 'published'
  }
}

export function parseNumericSpec(value: unknown): { value: number; unit: string } | null {
  if (typeof value !== 'string') return null
  const match = value.trim().match(/(-?(?:\d+(?:[.,]\d*)?|[.,]\d+))\s*([a-zA-Zµ³]+(?:\/[a-zA-Zµ³]+)?)/u)
  if (!match) return null
  let number = Number(match[1].replace(',', '.'))
  if (!Number.isFinite(number)) return null
  const unit = normalizeUnit(match[2])
  if (unit === 'kg' && /^(t|ton|tonne|tons|tonnes)$/i.test(match[2])) number *= 1000
  return { value: number, unit }
}

export function normalizeUnit(unit: string): string {
  const normalized = unit.trim().toLowerCase().replace(/\s+/g, '')
  if (normalized === 'kg' || normalized === 'kilogram' || normalized === 'kilograms') return 'kg'
  if (normalized === 't' || normalized === 'ton' || normalized === 'tons' || normalized === 'tonne' || normalized === 'tonnes') return 'kg'
  if (normalized === 'kw' || normalized === 'kilowatt' || normalized === 'kilowatts') return 'kw'
  if (normalized === 'hp' || normalized === 'horsepower') return 'hp'
  if (normalized === 'l' || normalized === 'litre' || normalized === 'liter' || normalized === 'liters' || normalized === 'litres') return 'l'
  if (normalized === 'm³' || normalized === 'm3' || normalized === 'cbm') return 'm3'
  return normalized
}

export function matchesNumericRange(value: number | null, minimum?: string, maximum?: string): boolean {
  if (!minimum && !maximum) return true
  if (value === null) return false
  const min = minimum ? Number(minimum) : null
  const max = maximum ? Number(maximum) : null
  if (min !== null && !Number.isFinite(min)) return false
  if (max !== null && !Number.isFinite(max)) return false
  return (min === null || value >= min) && (max === null || value <= max)
}
