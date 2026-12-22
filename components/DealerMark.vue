<script setup lang="ts">
// REPLACEABLE ASSET. Swap the placeholder with the official SEM Dealer Mark SVGs (never redraw).
// borderVersion = white-border artwork, used ONLY on SEM Blue. Otherwise standard artwork.
defineProps<{ borderVersion: boolean }>()
const { data: c } = await useCompany()
</script>
<template>
  <div class="mark" :data-version="borderVersion ? 'white-border' : 'standard'" role="img" aria-label="SEM Dealer Mark">
    <!-- <img :src="borderVersion ? '/brand/sem-dealer-white-border.svg' : '/brand/sem-dealer-standard.svg'" alt="SEM"> -->
    <span>LOGO PLACEHOLDER · {{ borderVersion ? 'white-border' : 'standard' }}</span>
    <small>{{ c.dealer_name ?? '[TBC: official dealer name]' }}</small>
  </div>
</template>
<style scoped>.mark{min-width:168px;height:44px;display:grid;place-content:center;padding:0 12px;border:1px dashed currentColor;font:600 10px/1.3 var(--f-sans);text-align:center}
small{font-weight:400;opacity:.8}</style>
