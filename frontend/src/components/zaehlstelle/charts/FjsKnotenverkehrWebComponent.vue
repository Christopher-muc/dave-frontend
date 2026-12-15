<template>
  <v-sheet
    :height="height"
    :max-height="height"
    color="transparent"
    class="d-flex justify-center overflow-y-auto"
  >
    <fjs-belastungsplan-clickable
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
import type { Bewegungsrichtung, Himmelsrichtung } from "@/api/client";
import type Options from "@/types/zaehlung/Options";

import { FJS_ALLOWED_SIDES, FjsDirection } from "belastungsplan/fjs";

import "belastungsplan/fjs/clickable";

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
  ([1, 2, 3, 4, 5, 6, 7, 8] as const).map((nummer) => {
    const available = zaehlung.value.knotenarme.some(
      (arm) => arm.nummer === nummer
    );
    return {
      visible: props.schematic ? available : true,
      active: available,
      movements: FJS_ALLOWED_SIDES[nummer].flatMap((side) =>
        [FjsDirection.Incoming, FjsDirection.Outgoing].map((direction) => ({
          compassDirection: side,
          direction,
          visible:
            available &&
            (zaehlung.value.laengsverkehr ?? []).some(
              (item) =>
                item.knotenarm === nummer &&
                item.strassenseite === side &&
                item.richtung === direction
            ),
          active: (options.value.chosenLaengsverkehre ?? []).some(
            (item) =>
              item.knotenarm === nummer &&
              item.strassenseite === side &&
              item.richtung === direction
          ),
        }))
      ),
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
  const arrow = /^arrow_knotenarm([1-8])_(N|S|O|W|NW|NO|SW|SO)_(EIN|AUS)$/.exec(
    id
  );
  if (!arm && !arrow) return;
  const nummer = Number((arm ?? arrow)![1]);
  if (!zaehlung.value.knotenarme.some((item) => item.nummer === nummer)) return;
  const side = arrow?.[2] as Himmelsrichtung | undefined;
  const direction = arrow?.[3] as Bewegungsrichtung | undefined;
  const matches = (item: Options["chosenLaengsverkehre"][number]) =>
    item.knotenarm === nummer &&
    (!arrow || (item.strassenseite === side && item.richtung === direction));
  const selected = options.value.chosenLaengsverkehre ?? [];
  const remaining = selected.filter((item) => !matches(item));
  const available = (zaehlung.value.laengsverkehr ?? []).filter(matches);
  if (!available.length) return;
  options.value = {
    ...options.value,
    chosenLaengsverkehre:
      selected.length === remaining.length
        ? [...remaining, ...available]
        : remaining,
  };
}
</script>
