<script setup lang="ts">
const p = defineProps<{ title:string; lead?:string; photo:string; image?:string; crumbs?:{label:string;to?:string}[]; layout?:'split'|'split-rev'|'wide'|'stack' }>()
const lp = useLocalePath()
</script>
<template>
  <section class="h on-dark" :class="`h--${layout||'split'}`">
    <div class="wrap">
      <nav v-if="crumbs" class="crumbs" :aria-label="$t('nav.breadcrumb')"><ol>
        <li><NuxtLink :to="lp('/')">{{ $t('nav.home') }}</NuxtLink></li>
        <li v-for="(c,i) in crumbs" :key="i"><component :is="c.to?'NuxtLink':'span'" :to="c.to&&lp(c.to)" :aria-current="c.to?undefined:'page'">{{ c.label }}</component></li></ol></nav>
      <div class="g"><div><h1>{{ title }}</h1><p v-if="lead" class="lead">{{ lead }}</p><slot/></div><PhotoPh :label="photo" :src="image" :ratio="layout==='wide'?'21/9':'4/3'"/></div>
    </div>
  </section>
</template>
<style scoped>
.h{padding-block:var(--s6) var(--s8)} h1{font-size:var(--t-h1);max-width:16ch;margin-bottom:24px}
.crumbs ol{list-style:none;padding:0;display:flex;gap:8px;font-size:14px;margin-bottom:48px;opacity:.85}.crumbs li+li::before{content:'/';margin-inline-end:8px}.crumbs a{text-decoration:none}
.g{display:grid;gap:40px;align-items:end}@media(min-width:1024px){.g{grid-template-columns:1fr 1fr}.h--split-rev .g>:first-child{order:2}.h--wide .g,.h--stack .g{grid-template-columns:1fr}.h--stack{text-align:center}.h--stack h1,.h--stack .lead{margin-inline:auto}.h--wide .g>:first-child{order:2}}
</style>
