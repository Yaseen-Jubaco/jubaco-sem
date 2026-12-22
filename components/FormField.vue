<script setup lang="ts">
const props = defineProps<{ id:string; label:string; modelValue?:string; type?:string; required?:boolean; error?:string; options?:{value:string;label:string}[] }>()
defineEmits<{ 'update:modelValue':[string] }>()
</script>
<template>
  <div class="f" :class="{ bad: error }">
    <label :for="id">{{ label }}<b v-if="required" aria-hidden="true"> *</b></label>
    <select v-if="options" :id="id" :value="modelValue" :required="required" :aria-invalid="!!error" :aria-describedby="error?id+'-e':undefined" @change="$emit('update:modelValue',($event.target as HTMLSelectElement).value)">
      <option value="" disabled>—</option><option v-for="o in options" :key="o.value" :value="o.value">{{ o.label }}</option></select>
    <textarea v-else-if="type==='textarea'" :id="id" rows="4" :value="modelValue" :aria-invalid="!!error" :aria-describedby="error?id+'-e':undefined" @input="$emit('update:modelValue',($event.target as HTMLTextAreaElement).value)"/>
    <input v-else :id="id" :type="type||'text'" :value="modelValue" :required="required" :aria-invalid="!!error" :aria-describedby="error?id+'-e':undefined" :dir="type==='tel'||type==='email'?'ltr':undefined" @input="$emit('update:modelValue',($event.target as HTMLInputElement).value)"/>
    <p v-if="error" :id="id+'-e'" class="err" role="alert"><span aria-hidden="true">⚠</span> {{ error }}</p>
  </div>
</template>
<style scoped>
.f{display:grid;gap:8px} label{font:600 14px/1.2 var(--f-sans);unicode-bidi:plaintext}
input,select,textarea{min-height:48px;padding:12px 14px;border:1px solid var(--line-light);border-radius:var(--radius);font:inherit;background:#fff;color:inherit;transition:border-color var(--dur-micro)}
input:focus,select:focus,textarea:focus{border-color:var(--sem-blue);outline:2px solid var(--sem-blue);outline-offset:1px}
.bad :is(input,select,textarea){border-color:#B00020;border-width:2px} .err{color:#B00020;font-size:14px;display:flex;gap:6px}
</style>
