<script setup lang="ts">
import { categories } from '~/data/company'
const route = useRoute(); const lp = useLocalePath(); const fallback = categories.find(c =>
  c.slug === route.params.category ||
  c.slug.replace(/-loaders$/,'-loader') === route.params.category ||
  c.slug.replace(/-graders$/,'-grader') === route.params.category ||
  c.slug.replace(/-tractors$/,'-tractor') === route.params.category ||
  c.slug.replace(/-compactors$/,'-compactor') === route.params.category
)
const oldCategorySlugs: Record<string,string> = {
  'wheel-loaders':'wheel-loader',
  'track-type-tractors':'track-type-tractor',
  'motor-graders':'motor-grader',
  'soil-compactors':'soil-compactor'
}
const oldCategory = oldCategorySlugs[String(route.params.category)]
if (oldCategory) await navigateTo(`/products/${oldCategory}/${encodeURIComponent(String(route.params.id))}`, { redirectCode: 301 })
if (/^\d+$/.test(String(route.params.id))) {
  const numeric = await $fetch<{ data: any[] }>(`/api/catalog/product-by-id/${encodeURIComponent(String(route.params.id))}`)
  const model = numeric.data?.[0]?.model
  if (model) await navigateTo(`/products/${encodeURIComponent(String(route.params.category))}/${encodeURIComponent(model)}`, { redirectCode: 301 })
}
const { t } = useI18n()
const { data: cmsCategories } = await useSemCategories()
const cmsCategory = cmsCategories.value.find((c:any) => c.category_slug === route.params.category)
const k = computed(() => cmsCategory ? { slug:cmsCategory.category_slug, key:fallback?.key || 'wheelLoaders', name:cmsCategory.category } :
  fallback ? { ...fallback, name:null as string|null } :
  (['wheel-loader','motor-grader','track-type-tractor','soil-compactor'].includes(String(route.params.category))
    ? { slug:String(route.params.category), key:'wheelLoaders', name:null as string|null }
    : null))
if (!k.value) throw createError({ statusCode: 404, fatal: true })
const { data: productData } = await useAsyncData(`product-${route.params.category}-${route.params.id}`, async () => {
  const body = await $fetch<{data:any[]}>(`/api/catalog/product-by-id/${encodeURIComponent(String(route.params.id))}`)
  return body.data?.[0] || null
}, { default: () => null })
const product = computed(() => productData.value)
const name = computed(() => product.value?.name || product.value?.model || (k.value?.name || t(`cat.${k.value?.key || 'wheelLoaders'}.name`)))
const heroImage = computed(() => product.value?.images?.find((i:any) => i.role !== 'logo')?.url || product.value?.images?.[0]?.url)
const gallery = computed(() => (product.value?.images || []).filter((i:any) => i?.url).slice(0, 12))
const keySpecs = computed(() => product.value?.key_specs || [])
const brochure = computed(() => product.value?.brochures?.find((b:any) => b?.url)?.url)
const features = computed(() => product.value?.features || [])
</script>
<template>
  <PageHero :title="name" :photo="`SEM ${name}`" :image="heroImage" :crumbs="[{label:$t('nav.products'),to:'/products'}, {label:k.name || $t(`cat.${k.key}.name`),to:`/products/${k.slug}`},{label:name}]">
    <p v-if="product?.description" class="lead">{{ product.description }}</p><br/>
    <div style="display:flex;gap:12px;flex-wrap:wrap"><BaseButton :to="lp(`/request-a-quote?category=${k.slug}`)">{{ $t('cta.quote') }}</BaseButton><BaseButton v-if="brochure" variant="secondary-dark" :href="brochure">{{ $t('cta.brochure') }}</BaseButton></div></PageHero>
  <section class="section wrap"><h2 class="hd">{{ $t('detail.gallery') }}</h2><ul v-if="gallery.length" class="g" tabindex="0" aria-label="gallery"><li v-for="(image,i) in gallery" :key="i"><PhotoPh :label="`${name} gallery ${i+1}`" :src="image.url" ratio="4/3"/></li></ul></section>
  <section class="section grey"><div class="wrap split"><div><h2 class="hd">{{ $t('detail.specs') }}</h2><table v-if="keySpecs.length" class="spec-table"><tbody><tr v-for="(spec,i) in keySpecs" :key="i"><th>{{ spec.label }}</th><td>{{ spec.value }}</td></tr></tbody></table><SpecTable v-else/></div><div><h2 class="hd">{{ $t('detail.apps') }}</h2><p v-if="product?.applications?.length" class="lead">{{ product.applications.join(' · ') }}</p><p v-else class="lead">{{ k.name ? '' : $t(`cat.${k.key}.apps`) }}</p></div></div></section>
  <section v-if="features.length" class="section wrap"><h2 class="hd">{{ $t('detail.benefits') }}</h2><article v-for="(feature,i) in features" :key="i" class="feature"><h3>{{ feature.title }}</h3><ul><li v-for="(bullet,j) in feature.bullets" :key="j">{{ bullet }}</li></ul></article></section>
  <CtaBand :title="$t('detail.final')" :text="$t('detail.finalText')" :label="$t('cta.quote')" :to="lp(`/request-a-quote?category=${k.slug}`)"/>
</template>
<style scoped>.g{list-style:none;padding:0;display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory}.g li{flex:0 0 min(80%,520px);scroll-snap-align:start}.spec-table{border-collapse:collapse;width:100%}.spec-table th,.spec-table td{padding:14px 8px;border-bottom:1px solid var(--line-light);text-align:start}.spec-table th{font-weight:500}.spec-table td{font-weight:700}.feature{padding:24px;border:1px solid var(--line-light);border-radius:var(--radius);margin-top:16px}.feature ul{margin-top:12px;padding-inline-start:24px}.feature li{margin-top:8px}</style>
