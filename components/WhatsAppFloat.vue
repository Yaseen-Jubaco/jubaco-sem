<script setup lang="ts">const { data: c } = await useCompany(); const num = computed(()=>c.value.whatsapp.replace(/\D/g,''))</script>
<template><a class="wa" :href="`https://wa.me/${num}`" target="_blank" rel="noopener" :aria-label="$t('cta.whatsapp')">WhatsApp</a></template>
<style scoped>.wa{position:fixed;inset-block-end:calc(16px + env(safe-area-inset-bottom,0px));inset-inline-end:16px;z-index:40;min-height:48px;display:grid;place-content:center;padding:0 20px;background:#128C4A;color:#fff;font-weight:600;border-radius:var(--radius);text-decoration:none}
@media(min-width:1024px){.wa{display:none}}</style>
