<template>
  <v-sheet
    :height="height"
    :max-height="height"
    color="transparent"
    class="d-flex justify-center overflow-y-auto"
  >
    <qu-belastungsplan-clickable
      :style="{
        display: 'block',
        width: /^\d+(\.\d+)?$/.test(height) ? `${height}px` : height,
        maxWidth: '100%',
      }"
      :size.prop="'100%'"
      :armColor.prop="schematic ? '#ececec' : '#1565C0'"
      :inactiveArmColor.prop="schematic ? '#ececec' : '#EEEEEE'"
      :activeMovementColor.prop="schematic ? '#000000' : '#D50000'"
      :inactiveMovementColor.prop="schematic ? '#E0E0E0' : '#9E9E9E'"
      :arm1.prop="arms[0]"
      :arm2.prop="arms[1]"
      :arm3.prop="arms[2]"
      :arm4.prop="arms[3]"
      :arm5.prop="arms[4]"
      :arm6.prop="arms[5]"
      :arm7.prop="arms[6]"
      :arm8.prop="arms[7]"
      @element-click="handleClick"
      @print="emit('print', ($event as CustomEvent<[Blob]>).detail[0])"
    />
  </v-sheet>
</template>

<script setup lang="ts">
import type { Himmelsrichtung } from "@/api/client";
import type Options from "@/types/zaehlung/Options";

import { KNOTENARM_NUMBERS, QU_ALLOWED_MOVEMENTS } from "belastungsplan/qu";

import "belastungsplan/qu/clickable";

import { computed } from "vue";

import { useZaehlstelleStore } from "@/store/ZaehlstelleStore";

const props = withDefaults(
  defineProps<{ height: string; interactive?: boolean; schematic?: boolean }>(),
  { interactive: true, schematic: false }
);
const emit = defineEmits<{ (event: "print", blob: Blob): void }>();
const options = defineModel<Options>({ required: true });
const store = useZaehlstelleStore();
const zaehlung = computed(() => store.getAktiveZaehlung);
const arms = computed(() =>
  KNOTENARM_NUMBERS.map((nummer) => {
    const available = zaehlung.value.knotenarme.some(
      (arm) => arm.nummer === nummer
    );
    return {
      visible: props.schematic ? available : true,
      active: available,
      movements: QU_ALLOWED_MOVEMENTS[nummer].map(([from, to]) => ({
        from,
        to,
        visible:
          available &&
          (zaehlung.value.querungsverkehr ?? []).some(
            (item) => item.knotenarm === nummer && item.richtung === to
          ),
        active: (options.value.chosenQuerungsverkehre ?? []).some(
          (item) => item.knotenarm === nummer && item.richtung === to
        ),
      })),
    };
  })
);

function handleClick(event: Event) {
  if (!props.interactive) return;
  const [id] = (event as CustomEvent<[string]>).detail;
  const arm =
    /^knotenarm([1-8])_(?:outer_number|inner_number(?:_text|_circle)?|surface)$/.exec(
      id
    );
  const arrow =
    /^arrow_knotenarm([1-8])_crossing_(N|S|O|W|NW|NO|SW|SO)_to_(N|S|O|W|NW|NO|SW|SO)$/.exec(
      id
    );
  if (!arm && !arrow) return;
  const nummer = Number((arm ?? arrow)![1]);
  if (!zaehlung.value.knotenarme.some((item) => item.nummer === nummer)) return;
  const direction = arrow?.[3] as Himmelsrichtung | undefined;
  const matches = (item: Options["chosenQuerungsverkehre"][number]) =>
    item.knotenarm === nummer && (!arrow || item.richtung === direction);
  const selected = options.value.chosenQuerungsverkehre ?? [];
  const remaining = selected.filter((item) => !matches(item));
  const available = (zaehlung.value.querungsverkehr ?? []).filter(matches);
  if (!available.length) return;
  options.value = {
    ...options.value,
    chosenQuerungsverkehre:
      selected.length === remaining.length
        ? [...remaining, ...available]
        : remaining,
  };
}
</script>
