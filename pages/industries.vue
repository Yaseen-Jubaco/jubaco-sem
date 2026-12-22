<script setup lang="ts">import { categories, industries } from '~/data/company'; const lp = useLocalePath()
const { data: solutions } = await useSolutions()
const solutionFor = (key:string) => solutions.value.find((s:any) => s.slug === key || s.slug === ({construction:'municipalconstruction',road:'railways',mining:'quarry',quarry:'quarry',handling:'port',industrial:'municipalconstruction'} as any)[key])
const name = (s:string) => categories.find(c => c.slug === s)!</script>
<template>
  <PageHero :title="$t('industries.hero')" photo="Industrial environments collage, SEM machinery" :crumbs="[{label:$t('nav.industries')}]"/>
  <section v-for="(i,n) in industries" :id="i.k" :key="i.k" class="section" :class="n%2?'grey':''"><div class="wrap split">
    <PhotoPh :label="`${solutionFor(i.k)?.name || i.k}, large industrial photograph`" :src="solutionFor(i.k)?.images?.find((x:any)=>x.role==='hero')?.url || solutionFor(i.k)?.images?.[0]?.url" ratio="4/3" :style="n%2?{order:2}:{}"/>
    <div><h2 class="hd">{{ $t(`ind.${i.k}.name`) }}</h2><p class="lead">{{ $t(`ind.${i.k}.intro`) }}</p><h3>{{ $t('industries.cats') }}</h3>
      <p class="links"><NuxtLink v-for="s in i.cats" :key="s" :to="lp(`/products/${s}`)">{{ $t(`cat.${name(s).key}.name`) }}</NuxtLink></p>
      <BaseButton :to="lp(`/request-a-quote?category=${i.cats[0]}&industry=${i.k}`)">{{ $t('cta.quote') }}</BaseButton></div></div></section>
</template>
<style scoped>.links{display:flex;flex-wrap:wrap;gap:16px;margin:12px 0 24px}.links a{font-weight:600;color:var(--sem-blue)}</style>
