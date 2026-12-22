<script setup lang="ts">const lp = useLocalePath(); const { t } = useI18n()</script>
<template>
  <PageHero :title="$t('about.hero')" :lead="$t('about.intro')" photo="Machinery in a real industrial environment, cinematic" :crumbs="[{label:$t('nav.about')}]"/>
  <section class="section wrap"><h2 class="hd">{{ $t('about.journey') }}</h2>
    <ol class="tl"><li>{{ $t('about.m1') }}</li><li>{{ $t('about.m2') }}</li><li>{{ $t('about.m3') }} <TbcField label="SEM dealership date"/></li></ol></section>
  <section class="section grey"><div class="wrap"><h2 class="hd">{{ $t('about.brands') }}</h2>
    <div class="cols"><article class="b cat"><h3>CAT</h3><p>{{ $t('about.catText') }}</p></article><article class="b sem"><h3>SEM</h3><p>{{ $t('about.semText') }}</p><NuxtLink :to="lp('/sem')">{{ $t('mega.aboutSem') }}</NuxtLink></article></div></div></section>
  <section class="section wrap"><h2 class="hd">{{ $t('about.commit') }}</h2><ul class="cm"><li v-for="i in 5" :key="i">{{ $t(`about.c${i}`) }}</li></ul></section>
  <section class="section on-dark"><div class="wrap split"><h2 class="hd">{{ $t('about.market') }}</h2><PhotoPh label="Syrian infrastructure project, wide, SEM machinery" ratio="16/9"/></div></section>
  <CtaBand :title="$t('about.final')" :label="$t('cta.contact')" :to="lp('/contact')"/>
</template>
<style scoped>.tl{list-style:none;padding:0;display:grid;gap:0;border-inline-start:1px solid var(--sem-blue)}.tl li{padding-block:16px;padding-inline-start:24px;font-size:20px;font-weight:600;line-height:1.75}
.b{padding:32px;border:1px solid var(--line-light);background:#fff}.sem{background:var(--sem-blue);color:#fff}.sem a{color:#fff}.cm{list-style:none;padding:0;display:flex;flex-wrap:wrap;gap:12px}.cm li{padding:12px 20px;border:1px solid var(--line-light);font-weight:600}</style>
