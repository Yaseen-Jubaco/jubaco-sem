<script setup lang="ts">const { data: c } = await useCompany(); const lp = useLocalePath()</script>
<template>
  <PageHero :title="$t('contact.hero')" photo="Jubaco office and equipment, Damascus" :crumbs="[{label:$t('nav.contact')}]"/>
  <section class="section wrap split"><div>
    <a class="wa" :href="`https://wa.me/${c.whatsapp.replace(/\D/g,'')}`"><b>WhatsApp</b><span class="ltr spec">{{ c.whatsapp }}</span></a>
    <dl><dt>{{ $t('form.phone') }}</dt><dd class="ltr spec"><a :href="`tel:${c.phone.replace(/\s/g,'')}`">{{ c.phone }}</a></dd><dt>{{ $t('form.email') }}</dt><dd class="ltr"><a :href="`mailto:${c.email}`">{{ c.email }}</a></dd>
      <dt>{{ c.city }}</dt><dd>{{ c.address }}</dd><dd>{{ c.hours }}</dd></dl><NuxtLink :to="lp('/faq')">{{ $t('ui.faqq') }}</NuxtLink></div>
    <EnquiryForm kind="contact"/></section>
</template>
<style scoped>.wa{display:grid;gap:4px;padding:24px;background:#128C4A;color:#fff;text-decoration:none;border-radius:var(--radius);margin-bottom:32px;font-size:22px}dt{font-weight:600;margin-top:16px}dd{margin:0}</style>
