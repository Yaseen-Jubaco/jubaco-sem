<script setup lang="ts">defineProps<{ label: string }>()</script>
<template><span class="tbc">[TBC: {{ label }}]<small>PLACEHOLDER</small></span></template>
<style scoped>.tbc{display:inline-flex;gap:8px;align-items:center;padding:2px 8px;border:1px dashed currentColor;border-radius:2px;opacity:.85}
small{font:600 11px/1 var(--f-sans);letter-spacing:.08em;background:var(--sem-yellow);color:var(--deep-navy);padding:3px 5px}</style>
