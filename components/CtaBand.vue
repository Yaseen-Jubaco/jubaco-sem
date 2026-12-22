<script setup lang="ts">defineProps<{ title:string; text?:string; label:string; to:string }>()</script>
<template><section class="section on-dark"><div class="wrap"><h2 class="hd">{{ title }}</h2><p v-if="text" class="lead" style="margin:-16px 0 32px">{{ text }}</p><BaseButton :to="to">{{ label }}</BaseButton></div></section></template>
