<template>
  <v-sheet id="belastungsplan-zaehlstelle">
    <kreuzung-belastungsplan
      ref="planRef"
      @print="handlePrint"
    />
  </v-sheet>
</template>

<script setup lang="ts">
import type BelastungsplanDataDTO from "@/types/zaehlung/zaehldaten/BelastungsplanDataDTO";
import type LadeBelastungsplanDTO from "@/types/zaehlung/zaehldaten/LadeBelastungsplanDTO";
import type { KreuzungBelastungsplan } from "belastungsplan/kreuzung";

import { KNOTENARM_NUMBERS } from "belastungsplan/kreuzung";
import { computed, onBeforeUnmount, onMounted, ref, watchEffect } from "vue";
import { useDisplay } from "vuetify";

import { BelastungsplanConstants } from "@/components/zaehlstelle/charts/BelastungsplanConstants";
import { useZaehlstelleStore } from "@/store/ZaehlstelleStore";
import Zaehldauer from "@/types/enum/Zaehldauer";
import Zeitauswahl from "@/types/enum/Zeitauswahl";
import Zeitblock, { zeitblockInfo } from "@/types/enum/Zeitblock";
import { zeitblockStuendlichInfo } from "@/types/enum/ZeitblockStuendlich";
import { useBelastungsplanAnzeigeUtils } from "@/util/BelastungsplanAnzeigeUtils";
import { useDateUtils } from "@/util/DateUtils";
import { useStrassennameUtils } from "@/util/StrassennameUtils";

const props = withDefaults(
  defineProps<{ data: LadeBelastungsplanDTO; dimension?: string }>(),
  { dimension: "600vh" }
);
const emit = defineEmits<{ (event: "print", blob: Blob): void }>();
const store = useZaehlstelleStore();
const display = useDisplay();
const anzeige = useBelastungsplanAnzeigeUtils();
const dateUtils = useDateUtils();
const strassenname = useStrassennameUtils();
const planRef = ref<KreuzungBelastungsplan | null>(null);
const ready = ref(false);
const zaehlung = computed(() => store.getAktiveZaehlung);
const optionen = computed(() => store.getFilteroptions);
const minSize = computed(
  () => (parseInt(props.dimension) * display.height.value) / 100
);
const maxSize = computed(
  () => (parseInt(props.dimension) * display.width.value) / 100
);
const size = computed(
  () => `${store.getSizeBelastungsplanSvg || minSize.value}px`
);

const zaehlzeit = computed(() => {
  switch (optionen.value.zeitauswahl) {
    case Zeitauswahl.TAGESWERT:
      return zaehlung.value.zaehldauer === Zaehldauer.DAUER_24_STUNDEN
        ? (zeitblockInfo.get(Zeitblock.ZB_00_24)?.title ?? "")
        : "hochgerechnet";
    case Zeitauswahl.BLOCK:
      return zeitblockInfo.get(optionen.value.zeitblock)?.title ?? "";
    case Zeitauswahl.STUNDE:
      return zeitblockStuendlichInfo.get(optionen.value.zeitblock)?.title ?? "";
    case Zeitauswahl.SPITZENSTUNDE_KFZ:
    case Zeitauswahl.SPITZENSTUNDE_RAD:
    case Zeitauswahl.SPITZENSTUNDE_FUSS: {
      const intervall = store.getStartEndeUhrzeitIntervalls;
      return `${intervall.startUhrzeitIntervalls} - ${intervall.endeUhrzeitIntervalls} Uhr`;
    }
    default:
      return "";
  }
});

function counts(getValue: (data: BelastungsplanDataDTO) => number | undefined) {
  return {
    kfz: props.data.value1.filled ? getValue(props.data.value1) : undefined,
    sv: props.data.value2.filled ? getValue(props.data.value2) : undefined,
    gv: props.data.value3.filled ? getValue(props.data.value3) : undefined,
  };
}

function createArm(nummer: (typeof KNOTENARM_NUMBERS)[number]) {
  const knotenarm = zaehlung.value.knotenarme.find(
    (arm) => arm.nummer === nummer
  );
  if (!knotenarm) return undefined;
  const lines = strassenname.getStreetLines(knotenarm);
  const index = nummer - 1;
  const targets = new Set<number>();
  const movements = zaehlung.value.verkehrsbeziehungen
    .filter((item) => {
      if (
        item.von !== nummer ||
        !KNOTENARM_NUMBERS.some((n) => n === item.nach) ||
        targets.has(item.nach)
      )
        return false;
      targets.add(item.nach);
      return true;
    })
    .map((item) => {
      const selected =
        optionen.value.vonIds.length === 0 ||
        (optionen.value.vonIds.includes(item.von) &&
          optionen.value.nachIds.includes(item.nach)) ||
        (optionen.value.beideRichtungen &&
          optionen.value.vonIds.includes(item.nach) &&
          optionen.value.nachIds.includes(item.von));
      return {
        to: item.nach as (typeof KNOTENARM_NUMBERS)[number],
        color: store.isBlackprintMode
          ? BelastungsplanConstants.blackPrintColor
          : selected
            ? BelastungsplanConstants.farben.get(nummer)
            : BelastungsplanConstants.inaktivColor,
        trafficCount: counts((data) => data.values[index]?.[item.nach - 1]),
      };
    });
  return {
    streetName:
      lines.length === 1
        ? { middle: lines[0] }
        : { above: lines[0], below: lines[1] },
    totalTrafficCount: counts((data) => data.sum[index]),
    incomingTrafficCount: counts((data) => data.sumOut[index]),
    outgoingTrafficCount: counts((data) => data.sumIn[index]),
    movements,
  };
}

function handlePrint(event: Event) {
  emit("print", (event as CustomEvent<[Blob]>).detail[0]);
}

watchEffect(() => {
  const plan = planRef.value;
  if (!ready.value || !plan) return;
  plan.size = size.value;
  plan.showNorthArrow = true;
  plan.metadata = {
    zaehlstelle: {
      text: `Zählstelle ${store.getZaehlstelleHeader.nummer}`,
      bold: true,
    },
    stadtbezirk: store.getZaehlstelleHeader.stadtbezirkNummer
      ? `Stadtbezirk ${store.getZaehlstelleHeader.stadtbezirkNummer}`
      : "",
    datum: dateUtils.getShortVersionOfDate(new Date(zaehlung.value.datum)),
  };
  const labels = [props.data.value1, props.data.value2, props.data.value3]
    .filter((value) => value.filled)
    .map((value) => value.label);
  plan.legend = {
    zeitraum: {
      text: anzeige
        .zeitauswahlAndAdditionalZeitblockWhenSpitzenstundeIsChosenForZaehlstelle
        .value,
      bold: true,
    },
    zaehlwert: zaehlzeit.value,
    verkehrsart: labels.join(" / "),
  };
  for (const nummer of KNOTENARM_NUMBERS)
    Reflect.set(plan, `arm${nummer}`, createArm(nummer));
});

let unmounted = false;
onMounted(async () => {
  store.setSizeBelastungsplanSvg(parseInt(size.value));
  store.setMaxSizeBelastungsplanSvg(maxSize.value);
  store.setMinSizeBelastungsplanSvg(minSize.value);
  await customElements.whenDefined("kreuzung-belastungsplan");
  if (!unmounted) ready.value = true;
});
onBeforeUnmount(() => {
  unmounted = true;
});
</script>

<style scoped>
kreuzung-belastungsplan {
  display: block;
}
</style>
