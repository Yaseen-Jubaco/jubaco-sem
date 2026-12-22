<script setup lang="ts">
import { categories, industries } from '~/data/company'
const lp = useLocalePath(); const { data: c } = await useCompany()
const { data: cmsCategories } = await useSemCategories()
const { data: prods } = await useProducts()
const { data: solutions } = await useSolutions()
const displayCategories = computed(() => cmsCategories.value.length
  ? cmsCategories.value.map((c:any) => {
      const product = prods.value.find((p:any) => p.category_slug === c.category_slug)
      return { slug:c.category_slug, name:c.category, image:product?.images?.[0]?.url }
    })
  : categories.map(c => ({ slug:c.slug, name:null as string|null, key:c.key, image:undefined as string|undefined }))
)
const ratios = ['4/5','1/1','1/1','4/5']
const heroProductImage = computed(() => prods.value.find((p:any) => p.category_slug === 'wheel-loader')?.images?.find((i:any) => i.role !== 'logo')?.url)
const solutionImage = (slug:string) => solutions.value.find((s:any) => s.slug === slug)?.images?.find((i:any) => i.role === 'hero')?.url || solutions.value.find((s:any) => s.slug === slug)?.images?.[0]?.url
</script>
<template>
  <!-- 1 HERO: bg 0 → machine 300 → brand 900 → headline 1100 (+80/line) → text 1700 → CTAs 2000 -->
  <section class="hero on-dark">
    <div class="bg seq" style="--d:0ms"/>
    <div class="machine seq" style="--d:300ms"><PhotoPh label="SEM wheel loader, front three-quarter, active quarry site, low sun" :src="heroProductImage" ratio="16/9"/></div>
    <div class="wrap copy">
      <p class="brand seq" style="--d:900ms">SEM™ · {{ $t('sem.hero') }}</p>
      <h1><span class="mask" style="--i:0"><span>{{ $t('home.heroL1') }}</span></span><span class="mask" style="--i:1"><span>{{ $t('home.heroL2') }}</span></span></h1>
      <p class="lead seq" style="--d:1700ms">{{ $t('home.heroText') }}</p>
      <div class="row seq" style="--d:2000ms"><BaseButton :to="lp('/products')">{{ $t('cta.explore') }}</BaseButton><BaseButton variant="secondary-dark" :to="lp('/contact')">{{ $t('cta.talk') }}</BaseButton></div>
    </div>
  </section>
  <!-- 2 BRAND -->
  <section class="section wrap split"><div><h2 class="hd">{{ $t('home.brandTitle') }}</h2><p class="lead">{{ $t('home.brandText') }}</p><br/><BaseButton variant="secondary" :to="lp('/sem')">{{ $t('mega.aboutSem') }}</BaseButton></div>
    <PhotoPh label="SEM machine working on a construction site, wide, golden hour" ratio="4/5"/></section>
  <!-- 3 CATEGORIES: asymmetrical editorial grid -->
  <section class="section wrap"><h2 class="hd">{{ $t('home.categoriesTitle') }}</h2>
    <div class="ed"><CategoryCard v-for="(k,i) in displayCategories" :key="k.slug" :class="`e${i}`" :slug="k.slug" :title="k.name || $t(`cat.${(categories.find(c=>c.slug===k.slug)||{}).key}.name`)" :blurb="k.name ? '' : $t(`cat.${(categories.find(c=>c.slug===k.slug)||{}).key}.line`)" :ratio="ratios[i]" :photo="`SEM ${k.name || k.slug}, working environment`" :image="k.image"/></div></section>
  <!-- 4 WHY -->
  <section class="section on-dark"><div class="wrap"><h2 class="hd">{{ $t('home.whyTitle') }}</h2>
    <div class="why"><article v-for="(p,i) in prods.slice(0,4)" :key="p.id"><PhotoPh :label="p.name || p.model" :src="p.images?.find((x:any)=>x.role!==`logo`)?.url || p.images?.[0]?.url" ratio="3/4"/><h3>{{ p.name || p.model }}</h3></article></div></div></section>
  <!-- 5 INDUSTRIES -->
  <section class="section wrap"><h2 class="hd">{{ $t('home.indTitle') }}</h2>
    <div class="ind"><NuxtLink v-for="(i,n) in industries" :key="i.k" :to="lp(`/industries#${i.k}`)" :class="`i${n}`"><PhotoPh :label="`${i.k} site, SEM machinery at work`" ratio="auto"/><span>{{ $t(`ind.${i.k}.name`) }}</span></NuxtLink></div></section>
  <!-- 6 ADVANTAGE -->
  <section class="section grey"><div class="wrap split"><div><h2 class="hd">{{ $t('home.advTitle') }}</h2><p class="lead">{{ $t('home.advText') }}</p></div><PhotoPh label="Jubaco team and equipment, Damascus" ratio="3/2"/></div></section>
  <!-- 7 PARTS & SUPPORT -->
  <section class="section on-dark"><div class="wrap"><h2 class="hd">{{ $t('home.partsTitle') }}</h2>
    <div class="cols"><div><h3>{{ $t('home.p1') }}</h3><br/><BaseButton variant="secondary-dark" :to="lp('/parts')">{{ $t('cta.parts') }}</BaseButton></div>
      <div><h3>{{ $t('home.p2') }}</h3><br/><BaseButton variant="secondary-dark" :to="lp('/services/support')">{{ $t('cta.service') }}</BaseButton></div>
      <div><h3>{{ $t('home.p3') }}</h3><br/><BaseButton variant="secondary-dark" :to="lp('/contact')">{{ $t('cta.contact') }}</BaseButton></div></div></div></section>
  <!-- 8 NEWS (editable placeholders) -->
  <section class="section wrap"><h2 class="hd">{{ $t('home.newsTitle') }}</h2>
    <div class="news"><article v-for="n in 3" :key="n" :class="{ f: n===1 }"><PhotoPh label="article image" :ratio="n===1?'16/10':'16/9'"/><p class="spec"><TbcField label="date"/> <TbcField label="category"/></p><h3><TbcField label="article headline"/></h3><NuxtLink :to="lp('/news')">{{ $t('cta.readMore') }}</NuxtLink></article></div></section>
  <!-- 9 FINAL CTA -->
  <CtaBand :title="$t('home.finalTitle')" :text="$t('home.finalText')" :label="$t('cta.quote')" :to="lp('/request-a-quote')"/>
</template>
<style scoped>
.hero{position:relative;min-height:100svh;display:grid;align-items:end;overflow:hidden;padding-block:var(--s9) var(--s7)}
.bg,.machine{position:absolute;inset:0}.bg{background:radial-gradient(120% 90% at 70% 20%,#0d2a4a,var(--deep-navy) 70%)}
.machine :deep(.ph){height:100%;aspect-ratio:auto!important;opacity:.55;border-radius:0}
.copy{position:relative}h1{font-size:var(--t-display);max-width:12ch;margin:8px 0 24px;letter-spacing:-.02em}.brand{font:600 13px var(--f-sans);letter-spacing:.08em;color:var(--sem-yellow)}:lang(ar) .brand{letter-spacing:0}
.lead{margin-bottom:32px;opacity:.92}.row{display:flex;gap:16px;flex-wrap:wrap}
.ed{display:grid;gap:24px}@media(min-width:768px){.ed{grid-template-columns:repeat(12,1fr)}.e0{grid-column:1/8}.e1{grid-column:8/13;margin-top:96px}.e2{grid-column:1/6}.e3{grid-column:6/13;margin-top:-64px}}
.why{display:grid;gap:24px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}.why h3{margin-top:16px}
.ind{display:grid;gap:16px}@media(min-width:768px){.ind{grid-template-columns:repeat(6,1fr);grid-auto-rows:240px}.i0{grid-column:span 3;grid-row:span 2}.i1,.i2{grid-column:span 3}.i3{grid-column:span 2}.i4{grid-column:span 2}.i5{grid-column:span 2}}
.ind a{position:relative;display:block;min-height:200px;overflow:hidden;border-radius:var(--radius);text-decoration:none;color:#fff}.ind :deep(.ph){position:absolute;inset:0;aspect-ratio:auto!important;transition:scale var(--dur-ui) var(--ease-out)}.ind a:hover :deep(.ph){scale:1.04}
.ind span{position:absolute;inset:auto 0 0;padding:24px 20px 16px;background:linear-gradient(to top,rgb(7 21 38/.6),transparent);font:700 22px var(--f-sans)}
.news{display:grid;gap:32px}@media(min-width:1024px){.news{grid-template-columns:1.6fr 1fr 1fr}}.news article{display:grid;gap:12px;align-content:start}
</style>
