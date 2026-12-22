<script setup lang="ts">const ks = ['sem','prod','parts','services','rental','used','quotes','general']; const q = ref(''); const { t } = useI18n()
const shown = computed(() => ks.filter(k => t(`fc.${k}`).toLowerCase().includes(q.value.toLowerCase())))</script>
<template>
  <PageHero :title="$t('faq.hero')" photo="Support team" layout="stack" :crumbs="[{label:'FAQ'}]"/>
  <section class="section wrap" style="max-width:880px"><FormField id="fq" v-model="q" :label="$t('ui.search')"/><p role="status" class="spec">{{ $t('ui.count',{n:shown.length}) }}</p><p v-if="!shown.length">{{ $t('ui.empty') }}</p>
    <details v-for="k in shown" :key="k"><summary>{{ $t(`fc.${k}`) }}</summary><p><TbcField :label="$t('ui.tbcAnswer')"/></p></details></section>
</template>
<style scoped>details{border-bottom:1px solid var(--line-light);padding:16px 0}summary{font:600 20px var(--f-sans);cursor:pointer;min-height:44px}details p{margin-top:12px}</style>
