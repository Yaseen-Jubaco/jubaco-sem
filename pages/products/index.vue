<script setup lang="ts">
type CatalogKeySpec = { label: string; value?: string; number?: number; numberMax?: number; unit?: string }
type CatalogProduct = {
  id: number
  sourceId?: string
  canonicalId?: string
  model: string
  name?: string
  categorySlug: string
  availability?: string
  keySpecs: CatalogKeySpec[]
  applications?: unknown[]
  images: { url?: string; alt?: string }[]
}
type CatalogCategory = { slug: string; name: string; productCount: number; activeProductCount: number }

const route = useRoute()
const router = useRouter()
const lp = useLocalePath()
const { locale } = useI18n()

const productsFetch = await useFetch<CatalogProduct[]>('/api/catalog/products', { key: 'catalog-products', server: true })
const categoriesFetch = await useFetch<CatalogCategory[]>('/api/catalog/categories', { key: 'catalog-categories', server: true })

const products = computed(() => productsFetch.data.value || [])
const categories = computed(() => categoriesFetch.data.value || [])
const drawerOpen = ref(false)

const search = ref(typeof route.query.q === 'string' ? route.query.q : '')
const category = ref(typeof route.query.category === 'string' ? route.query.category : '')
const application = ref(typeof route.query.application === 'string' ? route.query.application : '')
const sort = ref(typeof route.query.sort === 'string' ? route.query.sort : 'model')
const payloadMin = ref(typeof route.query.payloadMin === 'string' ? route.query.payloadMin : '')
const payloadMax = ref(typeof route.query.payloadMax === 'string' ? route.query.payloadMax : '')
const weightMin = ref(typeof route.query.weightMin === 'string' ? route.query.weightMin : '')
const weightMax = ref(typeof route.query.weightMax === 'string' ? route.query.weightMax : '')
const bucketMin = ref(typeof route.query.bucketMin === 'string' ? route.query.bucketMin : '')
const bucketMax = ref(typeof route.query.bucketMax === 'string' ? route.query.bucketMax : '')
const powerMin = ref(typeof route.query.powerMin === 'string' ? route.query.powerMin : '')
const powerMax = ref(typeof route.query.powerMax === 'string' ? route.query.powerMax : '')

const categoryName = (slug: string) => categories.value.find((item) => item.slug === slug)?.name || slug
const productCount = (slug: string) => products.value.filter((item) => item.categorySlug === slug).length

const applications = computed(() => {
  const values = new Set<string>()
  products.value.forEach((product) => {
    if (!category.value || product.categorySlug === category.value) {
      ;(product.applications || []).forEach((value) => {
        if (typeof value === 'string' && value.trim()) values.add(value.trim())
      })
    }
  })
  return [...values].sort((a, b) => a.localeCompare(b))
})

const numericSpec = (product: CatalogProduct, kind: 'payload' | 'weight' | 'bucket' | 'power') => {
  const label = kind === 'payload' ? /payload/i
    : kind === 'weight' ? /weight|mass/i
      : kind === 'bucket' ? /bucket|capacity/i
        : /power|engine/i
  const spec = product.keySpecs.find((item) => label.test(item.label))
  if (!spec?.number) return null
  const unit = (spec.unit || '').toLowerCase()
  let value = spec.number
  if (kind === 'payload' || kind === 'weight') {
    if (unit === 't') value *= 1000
    if (unit !== 'kg' && unit !== 't') return null
  }
  if (kind === 'bucket' && !['m3', 'l', 'm³'].includes(unit)) return null
  if (kind === 'power' && !['kw', 'hp'].includes(unit)) return null
  return value
}

const rangePass = (product: CatalogProduct, kind: 'payload' | 'weight' | 'bucket' | 'power', min: string, max: string) => {
  if (!min && !max) return true
  const value = numericSpec(product, kind)
  if (value === null) return false
  return (!min || value >= Number(min)) && (!max || value <= Number(max))
}

const filtered = computed(() => {
  const term = search.value.trim().toLowerCase()
  return products.value.filter((product) => {
    if (category.value && product.categorySlug !== category.value) return false
    if (term && !`${product.model} ${product.name || ''}`.toLowerCase().includes(term)) return false
    if (application.value && !(product.applications || []).includes(application.value)) return false
    if (!rangePass(product, 'payload', payloadMin.value, payloadMax.value)) return false
    if (!rangePass(product, 'weight', weightMin.value, weightMax.value)) return false
    if (!rangePass(product, 'bucket', bucketMin.value, bucketMax.value)) return false
    if (!rangePass(product, 'power', powerMin.value, powerMax.value)) return false
    return true
  }).sort((a, b) => {
    if (sort.value === 'payload') return (numericSpec(a, 'payload') ?? -1) - (numericSpec(b, 'payload') ?? -1)
    if (sort.value === 'weight') return (numericSpec(a, 'weight') ?? -1) - (numericSpec(b, 'weight') ?? -1)
    if (sort.value === 'power') return (numericSpec(a, 'power') ?? -1) - (numericSpec(b, 'power') ?? -1)
    return a.model.localeCompare(b.model)
  })
})

const syncUrl = () => {
  const query: Record<string, string> = {}
  if (search.value) query.q = search.value
  if (category.value) query.category = category.value
  if (application.value) query.application = application.value
  if (sort.value !== 'model') query.sort = sort.value
  if (payloadMin.value) query.payloadMin = payloadMin.value
  if (payloadMax.value) query.payloadMax = payloadMax.value
  if (weightMin.value) query.weightMin = weightMin.value
  if (weightMax.value) query.weightMax = weightMax.value
  if (bucketMin.value) query.bucketMin = bucketMin.value
  if (bucketMax.value) query.bucketMax = bucketMax.value
  if (powerMin.value) query.powerMin = powerMin.value
  if (powerMax.value) query.powerMax = powerMax.value
  router.replace({ query })
}

watch([search, category, application, sort, payloadMin, payloadMax, weightMin, weightMax, bucketMin, bucketMax, powerMin, powerMax], syncUrl)

const clearFilters = () => {
  search.value = ''
  category.value = ''
  application.value = ''
  sort.value = 'model'
  payloadMin.value = payloadMax.value = ''
  weightMin.value = weightMax.value = ''
  bucketMin.value = bucketMax.value = ''
  powerMin.value = powerMax.value = ''
}

const loading = computed(() => productsFetch.pending.value || categoriesFetch.pending.value)
const failed = computed(() => !!productsFetch.error.value || !!categoriesFetch.error.value)

onMounted(() => {
  if (window.matchMedia('(min-width: 768px)').matches) drawerOpen.value = true
})

useHead({
  title: locale.value === 'ar' ? 'آليات SEM | جوباكو' : 'SEM Machines | Jubaco',
  meta: [{ name: 'description', content: locale.value === 'ar' ? 'تصفح آليات SEM المتاحة وقارن المواصفات.' : 'Browse SEM machines and compare specifications.' }]
})
</script>

<template>
  <main id="main">
    <section class="catalog-heading">
      <div class="wrap heading-inner">
        <nav aria-label="Breadcrumb" class="breadcrumb">
          <NuxtLink :to="lp('/')">{{ $t('nav.home') }}</NuxtLink>
          <span aria-hidden="true">/</span>
          <span>{{ $t('nav.products') }}</span>
        </nav>
        <h1>{{ $t('products.hero') }}</h1>
      </div>
    </section>

    <section class="catalog">
      <div class="wrap">
        <div v-if="loading" class="loading" role="status" aria-live="polite">
          <div v-for="n in 6" :key="n" class="skeleton-card"></div>
        </div>

        <div v-else-if="failed" class="state error-state" role="alert">
          <h2>{{ locale === 'ar' ? 'تعذر تحميل الآليات' : 'Could not load machines' }}</h2>
          <button type="button" class="secondary-button" @click="productsFetch.refresh(); categoriesFetch.refresh()">
            {{ locale === 'ar' ? 'إعادة المحاولة' : 'Try again' }}
          </button>
        </div>

        <template v-else>
          <div class="toolbar">
            <label class="search">
              <span class="sr-only">{{ $t('ui.search') }}</span>
              <input v-model="search" type="search" :placeholder="$t('ui.search')" />
            </label>
            <button type="button" class="filter-button" aria-haspopup="dialog" :aria-expanded="drawerOpen" @click="drawerOpen = true">
              {{ locale === 'ar' ? 'الفلاتر' : 'Filters' }}
              <span v-if="category || application || payloadMin || payloadMax || weightMin || weightMax || bucketMin || bucketMax || powerMin || powerMax">•</span>
            </button>
            <label class="sort">
              <span>{{ locale === 'ar' ? 'ترتيب' : 'Sort' }}</span>
              <select v-model="sort">
                <option value="model">{{ locale === 'ar' ? 'حسب الطراز' : 'Model' }}</option>
                <option value="payload">{{ locale === 'ar' ? 'حمولة التصنيف' : 'Rated payload' }}</option>
                <option value="weight">{{ locale === 'ar' ? 'الوزن التشغيلي' : 'Operating weight' }}</option>
                <option value="power">{{ locale === 'ar' ? 'قوة المحرك' : 'Engine power' }}</option>
              </select>
            </label>
          </div>

          <div class="category-chips" role="group" :aria-label="$t('form.product_category')">
            <button type="button" class="chip" :aria-pressed="!category" @click="category = ''">
              {{ locale === 'ar' ? 'الكل' : 'All' }} <span>{{ products.length }}</span>
            </button>
            <button v-for="item in categories" :key="item.slug" type="button" class="chip" :aria-pressed="category === item.slug" @click="category = category === item.slug ? '' : item.slug">
              {{ item.name }} <span>{{ productCount(item.slug) }}</span>
            </button>
          </div>

          <p class="result-count" role="status">{{ filtered.length }} {{ locale === 'ar' ? 'آلة' : 'machines' }}</p>

          <div v-if="filtered.length" class="catalog-grid">
            <ProductCard v-for="product in filtered" :key="product.sourceId || product.id" :product="product" :slug="product.categorySlug" />
          </div>
          <div v-else class="state empty-state">
            <h2>{{ locale === 'ar' ? 'لا توجد آليات مطابقة' : 'No matching machines' }}</h2>
            <p>{{ locale === 'ar' ? 'جرّب توسيع نطاق البحث أو مسح الفلاتر.' : 'Try widening the search or clearing filters.' }}</p>
            <button type="button" class="secondary-button" @click="clearFilters">{{ $t('ui.clear') }}</button>
          </div>
        </template>
      </div>
    </section>

    <div v-if="drawerOpen" class="drawer-backdrop" @click.self="drawerOpen = false">
      <aside class="filter-drawer" role="dialog" aria-modal="true" :aria-label="locale === 'ar' ? 'فلاتر الآليات' : 'Machine filters'">
        <div class="drawer-header">
          <h2>{{ locale === 'ar' ? 'الفلاتر' : 'Filters' }}</h2>
          <button type="button" class="icon-button" :aria-label="locale === 'ar' ? 'إغلاق' : 'Close'" @click="drawerOpen = false">×</button>
        </div>
        <div class="drawer-body">
          <fieldset>
            <legend>{{ $t('form.product_category') }}</legend>
            <label v-for="item in categories" :key="item.slug" class="check-row">
              <input v-model="category" type="radio" name="category" :value="item.slug" />
              <span>{{ item.name }}</span>
            </label>
            <label class="check-row"><input v-model="category" type="radio" name="category" value="" /><span>{{ locale === 'ar' ? 'الكل' : 'All categories' }}</span></label>
          </fieldset>
          <label v-if="applications.length" class="field">
            <span>{{ $t('form.application') }}</span>
            <select v-model="application"><option value="">{{ locale === 'ar' ? 'الكل' : 'All applications' }}</option><option v-for="item in applications" :key="item" :value="item">{{ item }}</option></select>
          </label>
          <div class="range-grid">
            <label class="field"><span>{{ locale === 'ar' ? 'الحمولة الدنيا كجم' : 'Payload min (kg)' }}</span><input v-model="payloadMin" inputmode="numeric" type="number" min="0" /></label>
            <label class="field"><span>{{ locale === 'ar' ? 'الحمولة القصوى كجم' : 'Payload max (kg)' }}</span><input v-model="payloadMax" inputmode="numeric" type="number" min="0" /></label>
            <label class="field"><span>{{ locale === 'ar' ? 'الوزن الأدنى كجم' : 'Weight min (kg)' }}</span><input v-model="weightMin" inputmode="numeric" type="number" min="0" /></label>
            <label class="field"><span>{{ locale === 'ar' ? 'الوزن الأقصى كجم' : 'Weight max (kg)' }}</span><input v-model="weightMax" inputmode="numeric" type="number" min="0" /></label>
            <label class="field"><span>{{ locale === 'ar' ? 'سعة الدلو م³' : 'Bucket min (m³)' }}</span><input v-model="bucketMin" inputmode="decimal" type="number" min="0" step="0.1" /></label>
            <label class="field"><span>{{ locale === 'ar' ? 'أقصى سعة م³' : 'Bucket max (m³)' }}</span><input v-model="bucketMax" inputmode="decimal" type="number" min="0" step="0.1" /></label>
            <label class="field"><span>{{ locale === 'ar' ? 'الطاقة الدنيا kW' : 'Power min (kW)' }}</span><input v-model="powerMin" inputmode="decimal" type="number" min="0" /></label>
            <label class="field"><span>{{ locale === 'ar' ? 'الطاقة القصوى kW' : 'Power max (kW)' }}</span><input v-model="powerMax" inputmode="decimal" type="number" min="0" /></label>
          </div>
        </div>
        <div class="drawer-footer">
          <button type="button" class="secondary-button" @click="clearFilters">{{ $t('ui.clear') }}</button>
          <button type="button" class="primary-button" @click="drawerOpen = false">{{ locale === 'ar' ? 'عرض النتائج' : 'Show results' }} ({{ filtered.length }})</button>
        </div>
      </aside>
    </div>

    <CtaBand :title="$t('home.finalTitle')" :label="$t('cta.quote')" :to="lp('/request-a-quote')" />
  </main>
</template>

<style scoped>
.wrap{width:min(1180px,calc(100% - 32px));margin-inline:auto}
.catalog-heading{border-bottom:1px solid #dde3ea;background:#fff}
.heading-inner{padding-block:24px}
.breadcrumb{display:flex;gap:8px;align-items:center;font-size:13px;color:#687387;margin-bottom:12px}
.breadcrumb a{color:inherit}
h1{margin:0;font-size:clamp(32px,6vw,56px);line-height:1.05}
.catalog{padding-block:24px 48px;background:#f5f7fa}
.toolbar{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:end}
.search{grid-column:1/-1}
.search input,.sort select,.field input,.field select{width:100%;min-height:44px;border:1px solid #b9c3d0;border-radius:8px;background:#fff;padding:10px 12px;color:#17202a}
.filter-button,.secondary-button,.primary-button{min-height:44px;border-radius:8px;padding:10px 14px;font-weight:700;cursor:pointer}
.filter-button,.secondary-button{border:1px solid #aeb8c5;background:#fff;color:#17202a}
.primary-button{border:1px solid #0b4b78;background:#0b4b78;color:#fff}
.sort{display:grid;gap:6px}
.sort span,.field span{font-size:13px;font-weight:700}
.category-chips{display:flex;gap:8px;overflow-x:auto;padding-block:16px 8px}
.chip{border:1px solid #c1c9d4;border-radius:999px;background:#fff;color:#17202a;min-height:40px;padding:8px 12px;white-space:nowrap}
.chip[aria-pressed=true]{border-color:#0b4b78;background:#0b4b78;color:#fff}
.chip span{display:inline-grid;place-items:center;margin-inline-start:5px;min-width:22px;height:22px;border-radius:999px;background:rgba(128,128,128,.15)}
.result-count{margin:12px 0;font-size:14px;color:#687387}
.catalog-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:16px}
.loading{display:grid;grid-template-columns:minmax(0,1fr);gap:16px}
.skeleton-card{height:390px;border-radius:12px;background:linear-gradient(90deg,#edf0f4 25%,#f8f9fb 50%,#edf0f4 75%);background-size:200% 100%;animation:shimmer 1.4s infinite}
.state{padding:48px 20px;text-align:center;border:1px solid #dde3ea;border-radius:12px;background:#fff}
.state h2{margin:0 0 8px}
.error-state{border-block-start:4px solid #b42318}
.drawer-backdrop{position:fixed;z-index:1000;inset:0;background:rgba(17,24,39,.55);display:flex;justify-content:flex-end}
.filter-drawer{width:min(390px,92vw);height:100%;background:#fff;display:grid;grid-template-rows:auto 1fr auto}
.drawer-header{display:flex;align-items:center;justify-content:space-between;padding:16px;border-bottom:1px solid #dde3ea}
.drawer-header h2{margin:0}
.icon-button{border:0;background:transparent;font-size:32px;line-height:1;width:44px;height:44px}
.drawer-body{overflow-y:auto;padding:16px}
.drawer-body fieldset{border:0;padding:0;margin:0 0 20px}
.drawer-body legend,.field{font-weight:700}
.check-row{display:flex;align-items:center;gap:10px;min-height:44px;font-weight:400}
.check-row input{width:20px;height:20px}
.field{display:grid;gap:6px;margin-block:12px}
.range-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.drawer-footer{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:12px 16px;border-top:1px solid #dde3ea}
@keyframes shimmer{to{background-position:-200% 0}}
@media(prefers-reduced-motion:reduce){.skeleton-card{animation:none}}
@media(min-width:768px){
  .wrap{width:min(1180px,calc(100% - 48px))}
  .catalog{padding-block:32px 64px}
  .toolbar{grid-template-columns:minmax(260px,1fr) auto;align-items:end}
  .search{grid-column:auto}
  .filter-button{display:none}
  .sort{grid-template-columns:auto 160px;align-items:center}
  .catalog-grid,.loading{grid-template-columns:repeat(2,minmax(0,1fr))}
  .drawer-backdrop{position:static;background:transparent;display:block;margin-block:16px}
  .filter-drawer{position:static;width:100%;height:auto;display:grid;grid-template-rows:auto auto;border:1px solid #dde3ea;border-radius:12px}
  .drawer-header,.drawer-footer{display:none}
  .drawer-body{display:grid;grid-template-columns:220px 180px 1fr;gap:16px;overflow:visible}
  .drawer-body fieldset{margin:0}
  .range-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
}
@media(min-width:1100px){.catalog-grid,.loading{grid-template-columns:repeat(3,minmax(0,1fr))}}
[dir="rtl"] .breadcrumb,[dir="rtl"] .range-grid{text-align:right}
</style>
