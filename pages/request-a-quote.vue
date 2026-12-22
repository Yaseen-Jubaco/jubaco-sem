<script setup lang="ts">
import { categories } from '~/data/company'
const { t, locale } = useI18n(); const route = useRoute(); const lp = useLocalePath(); const { data: c } = await useCompany()
const fromSlug = categories.find(x => x.slug === route.query.category)?.key || ''
const v = reactive<Record<string,string>>({ product_category: fromSlug, preferred_model:'', condition:'', industry:String(route.query.industry||''), application:'', project_location:'', requirements:'', full_name:'', company:'', phone:'', email:'' })
const step = ref(1), tried = ref(false), phase = ref<'edit'|'sending'|'done'|'failed'>('edit')
const steps: Record<number, { k:string; type?:string; req?:boolean; o?:string[]; tr?:string }[]> = {
  1: [{k:'product_category',req:true,o:categories.map(x=>x.key),tr:'cat'},{k:'preferred_model'},{k:'condition',req:true,o:['new','usedc'],tr:'enq'}],
  2: [{k:'industry',req:true,o:['construction','road','mining','quarry','handling','industrial'],tr:'ind'},{k:'application',req:true},{k:'project_location',req:true},{k:'requirements',type:'textarea'}],
  3: [{k:'full_name',req:true},{k:'company'},{k:'phone',type:'tel',req:true},{k:'email',type:'email'}] }
const lbl = (f:any,o:string) => f.tr==='cat' ? t(`cat.${o}.name`) : f.tr==='ind' ? t(`ind.${o}.name`) : t(`enq.${o}`)
const errs = (f:any) => tried.value && f.req && !v[f.k].trim() ? t('form.required') : tried.value && f.type==='email' && v[f.k] && !/^\S+@\S+\.\S+$/.test(v[f.k]) ? t('form.badEmail') : ''
const ok = () => (steps[step.value]||[]).every(f => !errs(f))
function next() { tried.value = true; if (!ok()) return; tried.value = false; step.value++ }
const back = () => { if (phase.value !== 'done' && step.value > 1) step.value-- }
async function send() { phase.value = 'sending'; try { await $fetch('/api/enquiry', { method:'POST', body:{ kind:'quote', ...v, consent:true, locale:locale.value } }); phase.value = 'done' } catch { phase.value = 'failed' } }
</script>
<template>
  <PageHero :title="$t('quote.hero')" photo="SEM machinery, project site" layout="stack" :crumbs="[{label:$t('cta.quote')}]"/>
  <section class="section wrap" style="max-width:760px">
    <ol class="prog" :aria-label="$t('cta.quote')"><li v-for="n in 4" :key="n" :aria-current="step===n?'step':undefined" :class="{on:step>=n}">{{ $t(`quote.s${n}`) }}</li></ol>
    <div v-if="phase==='done'" role="status" class="done"><h2>{{ $t('ui.ok') }}</h2><BaseButton variant="secondary" :href="`https://wa.me/${c.whatsapp.replace(/\D/g,'')}`">{{ $t('ui.wa') }}</BaseButton></div>
    <form v-else novalidate @submit.prevent="step<4 ? next() : send()">
      <div v-if="step<4" class="f"><FormField v-for="f in steps[step]" :key="f.k" :id="`q-${f.k}`" v-model="v[f.k]" :label="$t(`form.${f.k}`)" :type="f.type" :required="f.req" :error="errs(f)||undefined" :options="f.o?.map(o=>({value:o,label:lbl(f,o)}))"/></div>
      <dl v-else class="rev"><template v-for="(l,n) in steps" :key="n"><template v-for="f in l" :key="f.k"><dt>{{ $t(`form.${f.k}`) }}</dt><dd>{{ f.o && v[f.k] ? lbl(f,v[f.k]) : v[f.k] || '—' }}</dd></template></template></dl>
      <p v-if="phase==='failed'" class="e" role="alert"><span aria-hidden="true">⚠</span> {{ $t('ui.fail') }}</p>
      <div class="nav"><BaseButton variant="secondary" type="button" :disabled="step===1||phase==='sending'" @click="back">{{ $t('ui.back') }}</BaseButton>
        <BaseButton :loading="phase==='sending'">{{ step<3 ? $t('ui.next') : step===3 ? $t('ui.review') : $t('ui.send') }}</BaseButton></div>
    </form>
  </section>
</template>
<style scoped>
.prog{list-style:none;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:40px}.prog li{padding-top:12px;border-top:4px solid var(--line-light);font:600 14px var(--f-sans);opacity:.6}.prog li.on{border-color:var(--sem-blue);opacity:1}
.f{display:grid;gap:20px}.nav{display:flex;justify-content:space-between;margin-top:32px}.rev dt{font-weight:600;margin-top:16px}.rev dd{margin:0;border-bottom:1px solid var(--line-light);padding-bottom:8px}.e{color:#B00020}.done{display:grid;gap:16px}
</style>
