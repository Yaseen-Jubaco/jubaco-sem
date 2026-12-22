<script setup lang="ts">
const localeHead = useLocaleHead({ addSeoAttributes: true })
useHead(() => ({
  link: localeHead.value.link,
  meta: localeHead.value.meta
}))
</script>
<template><a href="#main" class="sr-only">{{ $t('nav.skip') }}</a><AppHeader/><main id="main"><slot/></main><AppFooter/><WhatsAppFloat/></template>
