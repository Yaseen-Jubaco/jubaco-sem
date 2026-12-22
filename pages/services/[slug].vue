<script setup lang="ts">
const route = useRoute(); const lp = useLocalePath(); const s = String(route.params.slug)
if (!['support','used-equipment','rental'].includes(s)) throw createError({ statusCode: 404, fatal: true })
const hero = ({ support:'support.hero','used-equipment':'used.hero',rental:'rental.hero' } as any)[s]
const lab = ({ support:'nav.services','used-equipment':'footer.used',rental:'footer.rental' } as any)[s]
const sel = ref('')
</script>
<template>
  <PageHero :title="$t(hero)" photo="Professional industrial service photography" :crumbs="[{label:$t('nav.services')},{label:$t(lab)}]"/>
  <section v-if="s==='support'" class="section wrap"><div class="cols"><div v-for="k in ['intro','maint','repair','tech','process']" :key="k"><h3>{{ $t(`svc.${k}`) }}</h3><p><TbcField label="SEM-specific service capability, pending confirmation"/></p></div></div><br/><BaseButton :to="lp('/contact')">{{ $t('cta.service') }}</BaseButton></section>
  <section v-else-if="s==='used-equipment'" class="section wrap"><p><TbcField :label="$t('ui.pending')"/></p><p role="status" class="spec">{{ $t('ui.count',{n:0}) }}</p><p>{{ $t('ui.empty') }}</p>
    <article class="card"><PhotoPh label="listing photograph" ratio="4/3"/><p class="spec"><TbcField label="brand"/> <TbcField label="model"/> <TbcField label="year"/> <TbcField label="operating hours"/> <TbcField label="condition"/> <TbcField label="location"/></p><BaseButton variant="secondary" :to="lp('/contact')">{{ $t('cta.requestInfo') }}</BaseButton></article></section>
  <section v-else class="section wrap"><p class="lead">{{ $t('cat.wheelLoaders.apps') }}</p><br/><EnquiryForm kind="rental"/></section>
</template>
<style scoped>.card{max-width:420px;margin-top:24px;display:grid;gap:12px}</style>
