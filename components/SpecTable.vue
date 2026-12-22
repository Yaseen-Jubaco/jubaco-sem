<script setup lang="ts">
// Rows render ONLY when verified. Modules: operating_weight, engine_power, rated_payload, bucket_capacity, dimensions, performance
const props = defineProps<{ rows?: { key:string; value?:string; unit?:string; verified?:boolean }[] }>()
const shown = computed(() => (props.rows||[]).filter(r => r.verified && r.value))
</script>
<template>
  <table v-if="shown.length" class="spec"><tbody><tr v-for="r in shown" :key="r.key"><th scope="row">{{ r.key.replace(/_/g,' ') }}</th><td>{{ r.value }} {{ r.unit }}</td></tr></tbody></table>
  <p v-else><TbcField label="verified technical specifications"/></p>
</template>
<style scoped>table{border-collapse:collapse;width:100%}th,td{padding-block:14px;border-bottom:1px solid var(--line-light);text-align:start;text-transform:capitalize}td{font-weight:600}</style>
