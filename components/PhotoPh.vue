<script setup lang="ts">
const props = defineProps<{ label: string; ratio?: string; src?: string }>()
</script>
<template>
  <div class="ph" :class="{ 'ph--image': src }" :style="{ aspectRatio: ratio || '4/3' }">
    <img v-if="src" :src="src" :alt="label" loading="lazy" decoding="async"/>
    <span v-else>PHOTO: {{ label }}</span>
  </div>
</template>
