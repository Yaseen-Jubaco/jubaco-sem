<script setup lang="ts">
import { categories } from '~/data/company'
const localePath = useLocalePath(); const { data: c } = await useCompany()
</script>
<template>
  <footer class="ft on-dark">
    <div class="band"><div class="wrap"><!-- SEM Blue brand band: white-border version stays legible on Navy --><DealerMark :border-version="true"/></div></div>
    <div class="wrap grid section">
      <div><h4>Jubaco</h4><p>{{ $t('footer.about') }}</p></div>
      <div><h4>{{ $t('nav.products') }}</h4><NuxtLink v-for="k in categories" :key="k.slug" :to="localePath(`/products/${k.slug}`)">{{ $t(`cat.${k.key}.name`) }}</NuxtLink></div>
      <div><h4>{{ $t('nav.parts') }}</h4><NuxtLink :to="localePath('/parts')">{{ $t('nav.parts') }}</NuxtLink><NuxtLink :to="localePath('/services/used-equipment')">{{ $t('footer.used') }}</NuxtLink><NuxtLink :to="localePath('/services/rental')">{{ $t('footer.rental') }}</NuxtLink><NuxtLink :to="localePath('/faq')">FAQ</NuxtLink></div>
      <address><h4>{{ $t('nav.contact') }}</h4>
        <a class="ltr spec" :href="`tel:${c.phone.replace(/\s/g,'')}`">{{ c.phone }}</a>
        <a class="ltr spec" :href="`https://wa.me/${c.whatsapp.replace(/\D/g,'')}`">WhatsApp {{ c.whatsapp }}</a>
        <a class="ltr" :href="`mailto:${c.email}`">{{ c.email }}</a><p>{{ c.address }}</p><p>{{ c.hours }}</p></address>
    </div>
    <div class="wrap legal"><span>© {{ new Date().getFullYear() }} Jubaco</span><NuxtLink :to="localePath('/privacy')">{{ $t('footer.privacy') }}</NuxtLink></div>
  </footer>
</template>
<style scoped>
.band{background:var(--sem-blue);padding-block:24px}
.grid{display:grid;gap:40px;grid-template-columns:1fr} @media(min-width:768px){.grid{grid-template-columns:repeat(2,1fr)}} @media(min-width:1024px){.grid{grid-template-columns:1.2fr 1fr 1fr 1.4fr}}
h4{font-size:14px;margin-bottom:16px;color:var(--sem-yellow)} a{display:block;padding:6px 0;text-decoration:none;opacity:.88} a:hover{opacity:1;text-decoration:underline} address{font-style:normal} p{opacity:.8;margin-top:8px}
.legal{display:flex;justify-content:space-between;padding-block:24px;border-top:1px solid var(--line-dark);font-size:14px}
</style>
