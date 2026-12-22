<script setup lang="ts">const lp = useLocalePath()</script>
<template>
  <PageHero :title="$t('parts.hero')" :lead="$t('parts.intro')" photo="Parts counter, genuine parts on shelves" :crumbs="[{label:$t('nav.parts')}]"/>
  <section class="section wrap split"><div><h2 class="hd">{{ $t('parts.why') }}</h2><p class="lead">{{ $t('parts.whyText') }}</p></div><div><h2 class="hd">{{ $t('parts.id') }}</h2><p class="lead">{{ $t('parts.idText') }}</p></div></section>
  <section class="section grey"><div class="wrap"><h2 class="hd">{{ $t('parts.process') }}</h2><ol class="cols"><li v-for="i in 3" :key="i"><h3>{{ $t(`parts.s${i}`) }}</h3></li></ol></div></section>
  <section class="section wrap"><EnquiryForm kind="parts"/></section>
</template>
