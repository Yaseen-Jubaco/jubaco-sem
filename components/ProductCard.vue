<script setup lang="ts">
const p = defineProps<{ product?: any; slug: string }>(); const lp = useLocalePath()
const name = computed(() => p.product?.name || p.product?.model || (p.product?.verified?.name ? p.product.translations?.[0]?.name : null))
const model = computed(() => p.product?.model)
const image = computed(() => p.product?.images?.find((i:any) => i?.role !== 'logo')?.url || p.product?.images?.[0]?.url)
</script>
<template>
  <article class="pc"><PhotoPh :label="`SEM ${name || slug}, professional equipment shot`" :src="image" ratio="4/5"/>
    <div class="b"><h3><template v-if="name">{{ name }}</template><TbcField v-else label="product name"/></h3>
      <p class="spec">{{ $t(`cat.${(categories.find(c=>c.slug===slug)||{}).key}.name`) }}</p>
      <div class="r"><BaseButton variant="secondary" :to="lp(`/products/${slug}/${encodeURIComponent(model || 'unknown')}`)">{{ $t('cta.viewDetails') }}</BaseButton>
        <BaseButton variant="secondary" :to="lp(`/request-a-quote?category=${slug}`)">{{ $t('cta.requestInfo') }}</BaseButton></div></div></article>
</template>
<script lang="ts">import { categories } from '~/data/company'; export default { methods: {} }; </script>
<style scoped>.pc{border:1px solid var(--line-light);border-radius:var(--radius);overflow:hidden;background:#fff}.b{padding:20px;display:grid;gap:12px}.r{display:flex;gap:8px;flex-wrap:wrap}h3{font-size:20px}</style>
