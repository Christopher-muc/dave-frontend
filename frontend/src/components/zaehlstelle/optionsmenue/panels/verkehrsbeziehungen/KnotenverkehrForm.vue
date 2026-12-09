<template>
  <knotenverkehr-web-component
    v-model="options"
    :height="height"
  />
</template>

<script setup lang="ts">
import type ZaehlstelleOptionsDTO from "@/types/zaehlung/ZaehlstelleOptionsDTO";

import KnotenverkehrWebComponent from "@/components/zaehlstelle/charts/KnotenverkehrWebComponent.vue";

defineProps<{ height: string }>();
const options = defineModel<ZaehlstelleOptionsDTO>({ required: true });
</script>
