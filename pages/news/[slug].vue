<script setup lang="ts">const lp = useLocalePath()</script>
<template><PageHero :title="'[TBC: article headline]'" photo="featured image" :crumbs="[{label:$t('nav.news'),to:'/news'},{label:'[TBC]'}]"><p class="spec"><TbcField label="publication date"/> <TbcField label="category"/></p></PageHero>
  <section class="section wrap"><TbcField label="article body"/></section><CtaBand :title="$t('contact.hero')" :label="$t('cta.contact')" :to="lp('/contact')"/></template>
