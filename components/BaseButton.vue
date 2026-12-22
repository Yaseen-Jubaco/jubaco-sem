<script setup lang="ts">
const p = withDefaults(defineProps<{ variant?:'primary'|'secondary'|'secondary-dark'; to?:string; href?:string; loading?:boolean; disabled?:boolean }>(), { variant:'primary' })
const tag = computed(() => p.to ? resolveComponent('NuxtLink') : p.href ? 'a' : 'button')
</script>
<template>
  <component :is="tag" :to="to" :href="href" class="btn" :class="`btn--${variant}`" :disabled="disabled||loading||undefined" :aria-busy="loading||undefined">
    <span class="spin" v-if="loading" aria-hidden="true"/><slot/><span class="arr" aria-hidden="true">→</span>
  </component>
</template>
<style scoped>
.btn{display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:48px;padding-inline:24px;border:1px solid transparent;border-radius:var(--radius);font:600 15px/1.25 var(--f-sans);white-space:nowrap;text-decoration:none;cursor:pointer;transition:background var(--dur-micro) var(--ease-std),color var(--dur-micro),transform var(--dur-micro)}
.btn--primary{background:var(--sem-yellow);color:var(--deep-navy)} .btn--primary:hover{background:#ffe033}
.btn--secondary{border-color:var(--sem-blue);color:var(--sem-blue)} .btn--secondary:hover{background:var(--sem-blue);color:#fff}
.btn--secondary-dark{border-color:#fff;color:#fff} .btn--secondary-dark:hover{background:#fff;color:var(--deep-navy)}
.arr{transition:transform var(--dur-micro) var(--ease-out)} .btn:hover .arr{transform:translateX(4px)}
html[dir=rtl] .arr{transform:scaleX(-1)} html[dir=rtl] .btn:hover .arr{transform:scaleX(-1) translateX(-4px)}
.btn:active{transform:translateY(1px)} .btn:disabled{opacity:.45;cursor:not-allowed}
.spin{width:14px;height:14px;border:2px solid currentColor;border-top-color:transparent;border-radius:50%;animation:s .8s linear infinite}@keyframes s{to{rotate:360deg}}
</style>
