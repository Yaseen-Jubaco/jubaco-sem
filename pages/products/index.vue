<script setup lang="ts">
import { categories } from '~/data/company'
const lp = useLocalePath(); const { data: prods } = await useProducts(); const { data: cmsCategories } = await useSemCategories(); const sel = ref('')
const displayCategories = computed(() => cmsCategories.value.length
  ? cmsCategories.value.map((c:any) => {
      const product = prods.value.find((p:any) => p.category_slug === c.category_slug)
      return { slug:c.category_slug, name:c.category, image:product?.images?.[0]?.url }
    })
  : categories.map(c => ({ slug:c.slug, name:null as string|null, image:undefined as string|undefined }))
)
const items = computed(() => displayCategories.value.filter(c => !sel.value || c.slug === sel.value).flatMap(c => {
  const m = prods.value.filter((p:any) => (p.category_slug || p.category?.slug) === c.slug)
  return (m.length ? m : [null]).map(p => ({ p, slug:c.slug }))
}))
</script>
<template>
  <PageHero :title="$t('products.hero')" photo="Large cinematic SEM machinery, working site" layout="wide" :crumbs="[{label:$t('nav.products')}]"/>
  <section class="section wrap"><div class="cols"><CategoryCard v-for="k in displayCategories" :key="k.slug" :slug="k.slug" :title="k.name || $t(`cat.${(categories.find(c=>c.slug===k.slug)||{}).key}.name`)" :blurb="k.name ? '' : $t(`cat.${(categories.find(c=>c.slug===k.slug)||{}).key}.line`)" :photo="`SEM ${k.name || k.slug}`" :image="k.image"/></div></section>
  <section class="section grey"><div class="wrap">
    <div class="chips" role="group" :aria-label="$t('form.product_category')">
      <button v-for="k in displayCategories" :key="k.slug" class="chip" :aria-pressed="sel===k.slug" @click="sel = sel===k.slug ? '' : k.slug">{{ k.name || $t(`cat.${(categories.find(c=>c.slug===k.slug)||{}).key}.name`) }}</button>
      <button class="chip" @click="sel=''">{{ $t('ui.clear') }}</button></div>
    <p class="pend"><TbcField :label="$t('ui.pending')"/> {{ $t('form.application') }} · {{ $t('ui.search') }}</p>
    <p role="status" class="spec">{{ $t('ui.count',{n:items.length}) }}</p>
    <div class="cols"><ProductCard v-for="(it,i) in items" :key="i" :product="it.p" :slug="it.slug"/></div></div></section>
  <CtaBand :title="$t('home.finalTitle')" :label="$t('cta.quote')" :to="lp('/request-a-quote')"/>
</template>
<style scoped>.pend{margin:0 0 16px;opacity:.85}</style>
