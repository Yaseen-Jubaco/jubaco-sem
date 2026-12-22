<script setup lang="ts">const localePath = useLocalePath(); defineProps<{ slug:string; title:string; blurb:string; photo:string; ratio?:string; image?:string }>()</script>
<template>
  <NuxtLink :to="localePath(`/products/${slug}`)" class="card">
    <PhotoPh :label="photo" :src="image" :ratio="ratio||'4/5'"/>
    <div class="body"><h3>{{ title }}</h3><p>{{ blurb }}</p><span class="more">{{ $t('cta.exploreRange') }} <i class="rtl-flip" aria-hidden="true">→</i></span></div>
  </NuxtLink>
</template>
<style scoped>
.card{display:block;text-decoration:none;background:var(--grey-100);border:1px solid var(--line-light);border-radius:var(--radius);overflow:hidden;transition:background var(--dur-ui) var(--ease-std)}
.card:hover{background:#fff} .ph{transition:scale var(--dur-ui) var(--ease-out)}
.card:hover .ph{scale:1.03} .body{padding:24px} h3{font-size:24px;margin-bottom:8px} .more{font-weight:600;color:var(--sem-blue)}
i{display:inline-block;font-style:normal;transition:transform var(--dur-micro)} .card:hover i{transform:translateX(4px)}
html[dir=rtl] i{transform:scaleX(-1)} html[dir=rtl] .card:hover i{transform:scaleX(-1) translateX(4px)}
</style>
