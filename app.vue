<script setup lang="ts">
const { locale, locales } = useI18n()

const direction = computed(() =>
  (locales.value.find((item) => item.code === locale.value) as { dir?: 'ltr' | 'rtl' } | undefined)?.dir || 'ltr'
)

useHead({
  htmlAttrs: {
    lang: locale,
    dir: direction
  }
})

watch([locale, direction], ([currentLocale, currentDirection]) => {
  if (!import.meta.client) return
  document.documentElement.lang = currentLocale
  document.documentElement.dir = currentDirection
}, { immediate: true })
</script>

<template><NuxtLayout><NuxtPage/></NuxtLayout></template>
