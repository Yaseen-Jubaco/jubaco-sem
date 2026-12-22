<script setup lang="ts">import { categories } from '~/data/company'; const lp = useLocalePath()</script>
<template>
  <PageHero :title="$t('sem.hero')" :lead="$t('sem.intro')" photo="SEM machinery, powerful hero composition (SEM Dealer Mark sits on SEM Blue, never on the photo)" :crumbs="[{label:'SEM'}]"/>
  <section class="section wrap"><div class="cols"><NuxtLink v-for="k in categories" :key="k.slug" :to="lp(`/products/${k.slug}`)"><h3>{{ $t(`cat.${k.key}.name`) }}</h3><p>{{ $t(`cat.${k.key}.line`) }}</p></NuxtLink></div></section>
  <section class="section grey"><div class="wrap"><p class="lead">{{ $t('sem.dealer') }}</p><br/><BaseButton :to="lp('/products')">{{ $t('cta.exploreSem') }}</BaseButton></div></section>
</template>
