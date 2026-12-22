<script setup lang="ts">
const props = defineProps<{ kind: 'contact'|'parts'|'rental' }>()
const { t, locale } = useI18n(); const { data: c } = await useCompany(); const lp = useLocalePath()
const cats = ['wheelLoaders','trackTypeTractors','motorGraders','soilCompactors'], enq = ['product','quote','parts','service','rental','used','general']
type F = { k:string; type?:string; req?:boolean; opts?:string[]; tr?:string }
const defs: Record<string,F[]> = {
  contact: [{k:'full_name',req:true},{k:'company'},{k:'phone',type:'tel',req:true},{k:'email',type:'email'},{k:'enquiry_type',req:true,opts:enq,tr:'enq'},{k:'product_category',opts:cats,tr:'cat'},{k:'message',type:'textarea'}],
  parts: [{k:'full_name',req:true},{k:'company'},{k:'phone',type:'tel',req:true},{k:'email',type:'email'},{k:'machine_brand',req:true,opts:['CAT','SEM']},{k:'machine_model'},{k:'serial_number'},{k:'part'},{k:'details',type:'textarea'}],
  rental: [{k:'equipment',req:true,opts:cats,tr:'cat'},{k:'project_location',req:true},{k:'duration',req:true},{k:'start_date',type:'date'},{k:'application'},{k:'full_name',req:true},{k:'phone',type:'tel',req:true},{k:'email',type:'email'}]
}
const fields = defs[props.kind]
const v = reactive<Record<string,string>>(Object.fromEntries(fields.map(f => [f.k, '']))); const consent = ref(false), hp = ref('')
const attempted = ref(false), touched = ref(false), phase = ref<'idle'|'submitting'|'success'|'failed'>('idle')
watch([v, consent], () => (touched.value = true), { deep: true })
const err = (f: F) => !attempted.value ? '' : f.req && !v[f.k].trim() ? t('form.required') : f.type==='email' && v[f.k] && !/^\S+@\S+\.\S+$/.test(v[f.k]) ? t('form.badEmail') : ''
const consentErr = computed(() => attempted.value && !consent.value ? t('form.required') : '')
const valid = computed(() => fields.every(f => !err({ ...f }) || !attempted.value) && fields.every(f => !(f.req && !v[f.k].trim())) && consent.value && !fields.some(f => f.type==='email' && v[f.k] && !/^\S+@\S+\.\S+$/.test(v[f.k])))
const state = computed(() => phase.value !== 'idle' ? phase.value : attempted.value && !valid.value ? 'invalid' : valid.value ? 'ready' : 'idle')
const opts = (f: F) => f.opts?.map(o => ({ value: o, label: f.tr==='enq' ? t(`enq.${o}`) : f.tr==='cat' ? t(`cat.${o}.name`) : o }))
async function submit() {
  attempted.value = true; if (!valid.value) return
  phase.value = 'submitting'
  try { await $fetch('/api/enquiry', { method:'POST', body:{ kind: props.kind, ...v, consent: consent.value, locale: locale.value, website: hp.value } }); phase.value = 'success' }
  catch { phase.value = 'failed' }
}
</script>
<template>
  <div v-if="phase==='success'" class="ok" role="status"><h3>{{ $t('ui.ok') }}</h3>
    <p v-if="kind==='parts'" class="spec">{{ $t('form.machine_brand') }}: <b>{{ v.machine_brand }}</b></p>
    <p>{{ $t('ui.next3') }}: {{ $t('ui.wa') }}.</p><BaseButton variant="secondary" :href="`https://wa.me/${c.whatsapp.replace(/\D/g,'')}`">{{ $t('ui.wa') }}</BaseButton></div>
  <form v-else class="form" :data-state="state" novalidate @submit.prevent="submit">
    <p v-if="state==='invalid'" class="sum" role="alert"><span aria-hidden="true">⚠</span> {{ $t('ui.fix') }}</p>
    <div class="fields"><FormField v-for="f in fields" :key="f.k" :id="`${kind}-${f.k}`" v-model="v[f.k]" :label="$t(`form.${f.k}`)" :type="f.type" :required="f.req" :options="opts(f)" :error="err(f)||undefined" :class="{ wide: f.type==='textarea' }"/></div>
    <input v-model="hp" name="website" class="sr-only" tabindex="-1" autocomplete="off" aria-hidden="true"/>
    <label class="cons"><input v-model="consent" type="checkbox"/> <span>{{ $t('ui.consent') }} <NuxtLink :to="lp('/privacy')">{{ $t('footer.privacy') }}</NuxtLink></span></label>
    <p v-if="consentErr" class="e" role="alert"><span aria-hidden="true">⚠</span> {{ consentErr }}</p>
    <p v-if="phase==='failed'" class="e" role="alert"><span aria-hidden="true">⚠</span> {{ $t('ui.fail') }}</p>
    <BaseButton :loading="phase==='submitting'">{{ phase==='submitting' ? $t('ui.sending') : $t(`form.submit_${kind}`) }}</BaseButton>
  </form>
</template>
<style scoped>
.form{display:grid;gap:20px;max-width:880px}.fields{display:grid;gap:20px}@media(min-width:768px){.fields{grid-template-columns:1fr 1fr}.wide{grid-column:1/-1}}
.cons{display:flex;gap:12px;align-items:flex-start}.cons input{width:24px;height:24px;margin-block-start:2px;flex:0 0 auto}.e,.sum{color:#B00020;display:flex;gap:6px;font-weight:600}.ok{padding:32px;border:1px solid var(--line-light);border-inline-start:4px solid var(--sem-blue);display:grid;gap:16px;max-width:640px}
</style>
