<script setup lang="ts">
import { categories } from '~/data/company'
const route = useRoute(); const lp = useLocalePath(); const { data: cmsCategories } = await useSemCategories()
const oldCategorySlugs: Record<string,string> = {
  'wheel-loaders':'wheel-loader',
  'track-type-tractors':'track-type-tractor',
  'motor-graders':'motor-grader',
  'soil-compactors':'soil-compactor'
}
const oldCategory = oldCategorySlugs[String(route.params.category)]
if (oldCategory) await navigateTo(`/products/${oldCategory}`, { redirectCode: 301 })
const fallback = categories.find(c =>
  c.slug === route.params.category ||
  c.slug.replace(/-loaders$/,'-loader') === route.params.category ||
  c.slug.replace(/-graders$/,'-grader') === route.params.category ||
  c.slug.replace(/-tractors$/,'-tractor') === route.params.category ||
  c.slug.replace(/-compactors$/,'-compactor') === route.params.category
)
const cms = cmsCategories.value.find((c:any) => c.category_slug === route.params.category)
const k = computed(() => cms ? { slug:cms.category_slug, key:fallback?.key || 'wheelLoaders', name:cms.category } :
  fallback ? { ...fallback, name:null as string|null } :
  (['wheel-loader','motor-grader','track-type-tractor','soil-compactor'].includes(String(route.params.category))
    ? { slug:String(route.params.category), key:'wheelLoaders', name:null as string|null }
    : null))
if (!k.value) throw createError({ statusCode: 404, fatal: true })
const { data: prods } = await useProducts(); const mine = computed(() => prods.value.filter((p:any) => (p.category_slug || p.category?.slug) === k.value?.slug))
const segments = String(route.path).replace(/^\/(?:ar\/)?/, '').split('/').filter(Boolean)
const isDetail = segments[0] === 'products' && /^\d+$/.test(segments[segments.length - 1])
const detailId = isDetail ? segments[segments.length - 1] : ''
const { data: detailProduct } = await useAsyncData(`detail-${detailId}`, async () => {
  if (!isDetail || !import.meta.client) return null
  const body = await $fetch<{ data: any[] }>(`/api/catalog/product-by-id/${encodeURIComponent(detailId)}`)
  return body.data?.[0] || null
}, { default: () => null })
const detailName = computed(() => detailProduct.value?.name || detailProduct.value?.model)
const detailImage = computed(() => detailProduct.value?.images?.find((i:any) => i.role !== 'logo')?.url || detailProduct.value?.images?.[0]?.url)
const categoryImage = computed(() => mine.value[0]?.images?.find((i:any) => i.role !== 'logo')?.url || mine.value[0]?.images?.[0]?.url)
</script>
<template>
  <template v-if="isDetail">
    <PageHero :title="detailName || k.name || $t(`cat.${k.key}.name`)" :photo="`SEM ${detailName || k.slug}`" :image="detailImage" :crumbs="[{label:$t('nav.products'),to:'/products'}, {label:k.name || $t(`cat.${k.key}.name`),to:`/products/${k.slug}`}, {label:detailName || 'Product'}]">
      <p v-if="detailProduct?.description" class="lead">{{ detailProduct.description }}</p><br/>
      <div style="display:flex;gap:12px;flex-wrap:wrap"><BaseButton :to="lp(`/request-a-quote?category=${k.slug}`)">{{ $t('cta.quote') }}</BaseButton><BaseButton v-if="detailProduct?.brochures?.[0]?.url" variant="secondary-dark" :href="detailProduct.brochures[0].url">{{ $t('cta.brochure') }}</BaseButton></div>
    </PageHero>
    <section v-if="detailProduct?.images?.length" class="section wrap"><h2 class="hd">{{ $t('detail.gallery') }}</h2><ul class="g" tabindex="0" aria-label="gallery"><li v-for="(image,i) in detailProduct.images.slice(0,12)" :key="i"><PhotoPh :label="`${detailName} gallery ${i+1}`" :src="image.url" ratio="4/3"/></li></ul></section>
    <section v-if="detailProduct" class="section grey"><div class="wrap split"><div><h2 class="hd">{{ $t('detail.specs') }}</h2><table v-if="detailProduct.key_specs?.length" class="spec-table"><tbody><tr v-for="(spec,i) in detailProduct.key_specs" :key="i"><th>{{ spec.label }}</th><td>{{ spec.value }}</td></tr></tbody></table><SpecTable v-if="!detailProduct.key_specs?.length"/></div><div><h2 class="hd">{{ $t('detail.apps') }}</h2><p class="lead">{{ detailProduct.applications?.join(' · ') || '' }}</p></div></div></section>
    <section v-if="detailProduct?.features?.length" class="section wrap"><h2 class="hd">{{ $t('detail.benefits') }}</h2><article v-for="(feature,i) in detailProduct.features" :key="i" class="feature"><h3>{{ feature.title }}</h3><ul><li v-for="(bullet,j) in feature.bullets" :key="j">{{ bullet }}</li></ul></article></section>
  </template>
  <template v-if="!isDetail">
  <PageHero :title="k.name || $t(`catHero.${k.key}`)" :lead="k.name ? '' : $t(`cat.${k.key}.line`)" :photo="`SEM ${k.name || k.slug}, hero, working environment`" :image="categoryImage" :layout="({ 'wheel-loader':'split', 'track-type-tractor':'split-rev', 'motor-grader':'wide', 'soil-compactor':'stack' } as any)[k.slug]" :crumbs="[{label:$t('nav.products'),to:'/products'}, {label:k.name || $t(`cat.${k.key}.name`)}]"/>
  <section class="section wrap"><h2 class="hd">{{ $t('detail.apps') }}</h2><p class="lead">{{ k.name ? '' : $t(`cat.${k.key}.apps`) }}</p></section>
  <section class="section grey"><div class="wrap"><div class="cols"><ProductCard v-for="(p,i) in (mine.length?mine:[null])" :key="i" :product="p" :slug="k.slug"/></div></div></section>
  <section class="section wrap"><h2 class="hd">{{ $t('detail.benefits') }}</h2><TbcField label="verified product benefits"/><br/><br/><h2 class="hd">{{ $t('detail.specs') }}</h2><SpecTable/></section>
  <section class="section grey"><div class="wrap"><h2 class="hd">{{ $t('detail.related') }}</h2><div class="cols"><NuxtLink v-for="o in categories.filter(c=>c.slug!==k.slug)" :key="o.slug" :to="lp(`/products/${o.slug}`)"><h3>{{ $t(`cat.${o.key}.name`) }}</h3></NuxtLink></div></div></section>
  <CtaBand :title="$t('cta.quoteFor',{name:k.name || $t(`cat.${k.key}.name`)})" :label="$t('cta.quote')" :to="lp(`/request-a-quote?category=${k.slug}`)"/>
  </template>
</template>
