<script setup lang="ts">
type KeySpec = { label: string; value?: string; number?: number; numberMax?: number; unit?: string }
type Product = { model: string; name?: string; categorySlug: string; keySpecs?: KeySpec[]; images?: { url?: string; alt?: string }[] }

const props = defineProps<{ product: Product; slug: string }>()
const lp = useLocalePath()
const image = computed(() => props.product.images?.[0]?.url)
const figures = computed(() => (props.product.keySpecs || []).filter((spec) => spec.value).slice(0, 3))
</script>

<template>
  <NuxtLink class="machine-card" :to="lp(`/products/${slug}/${encodeURIComponent(product.model)}`)">
    <article>
      <div class="image-wrap">
        <img v-if="image" :src="image" :alt="product.images?.[0]?.alt || `SEM ${product.model}`" width="640" height="480" loading="lazy" decoding="async" />
        <div v-else class="image-fallback" aria-hidden="true"><span>SEM</span></div>
      </div>
      <div class="card-body">
        <p class="category">{{ product.categorySlug.replaceAll('-', ' ') }}</p>
        <h2>{{ product.model }}</h2>
        <dl v-if="figures.length" class="figures">
          <div v-for="spec in figures" :key="spec.label">
            <dt>{{ spec.label }}</dt>
            <dd>{{ spec.value }}</dd>
          </div>
        </dl>
      </div>
    </article>
  </NuxtLink>
</template>

<style scoped>
.machine-card{display:block;color:inherit;text-decoration:none;border:1px solid var(--line-light,#d8dee8);border-radius:12px;overflow:hidden;background:#fff;min-width:0}
.machine-card:focus-visible{outline:3px solid #4b76a8;outline-offset:3px}
.machine-card article{height:100%}
.image-wrap{aspect-ratio:4/3;overflow:hidden;background:#eef1f5}
.image-wrap img{width:100%;height:100%;object-fit:cover}
.image-fallback{height:100%;display:grid;place-items:center;color:#8791a0;font-weight:800;font-size:24px}
.card-body{padding:16px}
.category{text-transform:capitalize;color:#5a6472;margin:0 0 6px;font-size:13px}
h2{margin:0 0 14px;font-size:22px}
.figures{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:0}
.figures div{min-width:0;border-inline-start:1px solid #dde3ea;padding-inline-start:8px}
.figures div:first-child{border-inline-start:0;padding-inline-start:0}
dt{font-size:11px;color:#687387;line-height:1.25;min-height:28px}
dd{margin:4px 0 0;font-size:14px;font-weight:700;overflow-wrap:anywhere}
@media(max-width:767px){.figures{grid-template-columns:1fr}.figures div{border-inline-start:0;border-top:1px solid #e5e9ef;padding:8px 0 0}.figures div:first-child{border-top:0;padding-top:0}}
</style>
