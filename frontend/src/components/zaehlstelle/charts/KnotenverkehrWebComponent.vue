<template>
  <v-sheet
    :height="height"
    :max-height="height"
    color="transparent"
    class="d-flex justify-center overflow-y-auto"
  >
    <fjs-belastungsplan-clickable
      v-if="isFjs"
      ref="planRef"
      :style="planStyle"
      @element-click="handleClick"
      @print="handlePrint"
    />
    <qu-belastungsplan-clickable
      v-else
      ref="planRef"
      :style="planStyle"
      @element-click="handleClick"
      @print="handlePrint"
    />
  </v-sheet>
</template>

<script setup lang="ts">
import type ZaehlstelleOptionsDTO from "@/types/zaehlung/ZaehlstelleOptionsDTO";
import type { FjsClickableBelastungsplan } from "belastungsplan/fjs";
import type { QuClickableBelastungsplan } from "belastungsplan/qu";

import { FJS_ALLOWED_SIDES, FjsDirection } from "belastungsplan/fjs";

import "belastungsplan/fjs/clickable";

import { KNOTENARM_NUMBERS, QU_ALLOWED_MOVEMENTS } from "belastungsplan/qu";

import "belastungsplan/qu/clickable";

import { computed, onBeforeUnmount, onMounted, ref, watchEffect } from "vue";

import { useZaehlstelleStore } from "@/store/ZaehlstelleStore";
import Bewegungsrichtung from "@/types/enum/Bewegungsrichtung";
import Himmelsrichtung from "@/types/enum/Himmelsrichtung";
import Zaehlart from "@/types/enum/Zaehlart";

const props = withDefaults(
  defineProps<{
    height: string;
    modelValue: ZaehlstelleOptionsDTO;
    interactive?: boolean;
    schematic?: boolean;
  }>(),
  { interactive: true, schematic: false }
);
const emit = defineEmits<{
  (event: "update:modelValue", value: ZaehlstelleOptionsDTO): void;
  (event: "print", blob: Blob): void;
}>();
const store = useZaehlstelleStore();
const zaehlung = computed(() => store.getAktiveZaehlung);
const isFjs = computed(() => zaehlung.value.zaehlart === Zaehlart.FJS);
const planRef = ref<
  FjsClickableBelastungsplan | QuClickableBelastungsplan | null
>(null);
const ready = ref(false);
const planStyle = computed(() => ({
  display: "block",
  width: /^\d+(\.\d+)?$/.test(props.height)
    ? `${props.height}px`
    : props.height,
  maxWidth: "100%",
}));

function hasLaengsverkehr(nummer: number, side: string, direction: string) {
  return (zaehlung.value.laengsverkehr ?? []).some(
    (item) =>
      item.knotenarm === nummer &&
      item.strassenseite === side &&
      item.richtung === direction
  );
}
function selectedLaengsverkehr(
  nummer: number,
  side: string,
  direction: string
) {
  return (props.modelValue.chosenLaengsverkehre ?? []).some(
    (item) =>
      item.knotenarm === nummer &&
      item.strassenseite === side &&
      item.richtung === direction
  );
}
function hasQuerung(nummer: number, direction: string) {
  return (zaehlung.value.querungsverkehr ?? []).some(
    (item) => item.knotenarm === nummer && item.richtung === direction
  );
}
function selectedQuerung(nummer: number, direction: string) {
  return (props.modelValue.chosenQuerungsverkehre ?? []).some(
    (item) => item.knotenarm === nummer && item.richtung === direction
  );
}

watchEffect(() => {
  const plan = planRef.value;
  if (!ready.value || !plan) return;
  plan.size = "100%";
  plan.armColor = props.schematic ? "#ececec" : "#1565C0";
  plan.inactiveArmColor = props.schematic ? "#ececec" : "#EEEEEE";
  plan.activeMovementColor = props.schematic ? "#000000" : "#D50000";
  plan.inactiveMovementColor = props.schematic ? "#E0E0E0" : "#9E9E9E";
  for (const nummer of KNOTENARM_NUMBERS) {
    const available = zaehlung.value.knotenarme.some(
      (arm) => arm.nummer === nummer
    );
    const movements = isFjs.value
      ? FJS_ALLOWED_SIDES[nummer].flatMap((side) =>
          [FjsDirection.Incoming, FjsDirection.Outgoing].map((direction) => ({
            compassDirection: side,
            direction,
            visible: available && hasLaengsverkehr(nummer, side, direction),
            active: selectedLaengsverkehr(nummer, side, direction),
          }))
        )
      : QU_ALLOWED_MOVEMENTS[nummer].map(([from, to]) => ({
          from,
          to,
          visible: available && hasQuerung(nummer, to),
          active: selectedQuerung(nummer, to),
        }));
    Reflect.set(plan, `arm${nummer}`, {
      visible: props.schematic ? available : true,
      active: available,
      movements,
    });
  }
});

function handleClick(event: Event) {
  if (!props.interactive) return;
  const [id] = (event as CustomEvent<[string]>).detail;
  const arm =
    /^knotenarm([1-8])_(?:outer_number|inner_number(?:_text|_circle)?|surface)$/.exec(
      id
    );
  if (arm) {
    const nummer = Number(arm[1]);
    if (!zaehlung.value.knotenarme.some((item) => item.nummer === nummer))
      return;
    if (isFjs.value) {
      const selected = props.modelValue.chosenLaengsverkehre ?? [];
      const remaining = selected.filter((item) => item.knotenarm !== nummer);
      emit("update:modelValue", {
        ...props.modelValue,
        chosenLaengsverkehre:
          selected.length === remaining.length
            ? [
                ...remaining,
                ...zaehlung.value.laengsverkehr.filter(
                  (item) => item.knotenarm === nummer
                ),
              ]
            : remaining,
      });
    } else {
      const selected = props.modelValue.chosenQuerungsverkehre ?? [];
      const remaining = selected.filter((item) => item.knotenarm !== nummer);
      emit("update:modelValue", {
        ...props.modelValue,
        chosenQuerungsverkehre:
          selected.length === remaining.length
            ? [
                ...remaining,
                ...zaehlung.value.querungsverkehr.filter(
                  (item) => item.knotenarm === nummer
                ),
              ]
            : remaining,
      });
    }
    return;
  }
  const fjs = /^arrow_knotenarm([1-8])_(N|S|O|W|NW|NO|SW|SO)_(EIN|AUS)$/.exec(
    id
  );
  if (isFjs.value && fjs) {
    const nummer = Number(fjs[1]);
    const side = fjs[2] as Himmelsrichtung;
    const direction = fjs[3] as Bewegungsrichtung;
    const item = zaehlung.value.laengsverkehr.find(
      (entry) =>
        entry.knotenarm === nummer &&
        entry.strassenseite === side &&
        entry.richtung === direction
    );
    if (!item) return;
    const selected = props.modelValue.chosenLaengsverkehre ?? [];
    const remaining = selected.filter(
      (entry) =>
        !(
          entry.knotenarm === nummer &&
          entry.strassenseite === side &&
          entry.richtung === direction
        )
    );
    emit("update:modelValue", {
      ...props.modelValue,
      chosenLaengsverkehre:
        selected.length === remaining.length ? [...remaining, item] : remaining,
    });
  }
  const qu =
    /^arrow_knotenarm([1-8])_crossing_(N|S|O|W|NW|NO|SW|SO)_to_(N|S|O|W|NW|NO|SW|SO)$/.exec(
      id
    );
  if (!isFjs.value && qu) {
    const nummer = Number(qu[1]);
    const direction = qu[3] as Himmelsrichtung;
    const item = zaehlung.value.querungsverkehr.find(
      (entry) => entry.knotenarm === nummer && entry.richtung === direction
    );
    if (!item) return;
    const selected = props.modelValue.chosenQuerungsverkehre ?? [];
    const remaining = selected.filter(
      (entry) => !(entry.knotenarm === nummer && entry.richtung === direction)
    );
    emit("update:modelValue", {
      ...props.modelValue,
      chosenQuerungsverkehre:
        selected.length === remaining.length ? [...remaining, item] : remaining,
    });
  }
}
function handlePrint(event: Event) {
  emit("print", (event as CustomEvent<[Blob]>).detail[0]);
}
let unmounted = false;
onMounted(async () => {
  await Promise.all([
    customElements.whenDefined("fjs-belastungsplan-clickable"),
    customElements.whenDefined("qu-belastungsplan-clickable"),
  ]);
  if (!unmounted) ready.value = true;
});
onBeforeUnmount(() => {
  unmounted = true;
});
</script>
