<script setup lang="ts">const lp = useLocalePath(); const cats = ['company','sem','machinery','insights','apps','maint']; const sel = ref(''); const q = ref('')</script>
<template>
  <PageHero :title="$t('news.hero')" photo="Industry insights, editorial machinery image" :crumbs="[{label:$t('nav.news')}]"/>
  <section class="section wrap"><div class="chips"><button v-for="c in cats" :key="c" class="chip" :aria-pressed="sel===c" @click="sel=sel===c?'':c">{{ $t(`nc.${c}`) }}</button><button class="chip" @click="sel='';q=''">{{ $t('ui.clear') }}</button></div>
    <FormField id="nq" v-model="q" :label="$t('ui.search')"/><p role="status" class="spec">{{ $t('ui.count',{n:q?0:3}) }}</p>
    <p v-if="q" class="e">{{ $t('ui.empty') }}</p>
    <div v-else class="cols"><article v-for="n in 3" :key="n"><PhotoPh label="article image" ratio="16/9"/><p class="spec"><TbcField label="date"/></p><h3><TbcField label="article headline"/></h3><NuxtLink :to="lp('/news/tbc')">{{ $t('cta.readMore') }}</NuxtLink></article></div></section>
</template>
