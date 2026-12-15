<template>
  <v-sheet id="belastungsplan-zaehlstelle">
    <kreuzung-belastungsplan
      :style="{ width: size }"
      :size.prop="size"
      :showNorthArrow.prop="true"
      :metadata.prop="metadata"
      :legend.prop="legend"
      :scale.prop="scale"
      :arm1.prop="arms[0]"
      :arm2.prop="arms[1]"
      :arm3.prop="arms[2]"
      :arm4.prop="arms[3]"
      :arm5.prop="arms[4]"
      :arm6.prop="arms[5]"
      :arm7.prop="arms[6]"
      :arm8.prop="arms[7]"
      @print="handlePrint"
    />
  </v-sheet>
</template>

<script setup lang="ts">
import type {
  BelastungsplanDataDTO,
  LadeBelastungsplanDTO,
} from "@/api/client";

import { KNOTENARM_NUMBERS } from "belastungsplan/kreuzung";
import { computed, watch } from "vue";
import { useDisplay } from "vuetify";

import { Zaehldauer, Zeitblock } from "@/api/client";
import { BelastungsplanConstants } from "@/components/zaehlstelle/charts/BelastungsplanConstants";
import { useZaehlstelleStore } from "@/store/ZaehlstelleStore";
import Zeitauswahl from "@/types/enum/Zeitauswahl";
import {
  zeitblockInfo,
  zeitblockStuendlichInfo,
} from "@/types/enum/ZeitblockText";
import { useBelastungsplanAnzeigeUtils } from "@/util/BelastungsplanAnzeigeUtils";
import { useDateUtils } from "@/util/DateUtils";
import { useStrassennameUtils } from "@/util/StrassennameUtils";

const props = withDefaults(
  defineProps<{ data: LadeBelastungsplanDTO; dimension?: string }>(),
  { dimension: "60vh" }
);
const emit = defineEmits<{ (event: "print", blob: Blob): void }>();
const store = useZaehlstelleStore();
const display = useDisplay();
const anzeige = useBelastungsplanAnzeigeUtils();
const dateUtils = useDateUtils();
const strassenname = useStrassennameUtils();
const zaehlung = computed(() => store.getAktiveZaehlung);
const optionen = computed(() => store.getFilteroptions);
const minSize = computed(() => {
  const dimension = props.dimension.trim();
  const value = parseFloat(dimension);
  if (!Number.isFinite(value) || value <= 0) return display.height.value * 0.6;
  if (dimension.endsWith("vh")) return (value * display.height.value) / 100;
  if (dimension.endsWith("vw")) return (value * display.width.value) / 100;
  return value;
});
const maxSize = computed(() => {
  if (!display.height.value) return minSize.value;
  return Math.max(
    minSize.value,
    (minSize.value * display.width.value) / display.height.value
  );
});
const size = computed(
  () => `${Math.max(store.getSizeBelastungsplanSvg || 0, minSize.value)}px`
);

const zaehlzeit = computed(() => {
  switch (optionen.value.zeitauswahl) {
    case Zeitauswahl.TAGESWERT:
      return zaehlung.value.zaehldauer === Zaehldauer.Dauer24Stunden
        ? (zeitblockInfo.get(Zeitblock.Zb0024)?.title ?? "")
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
  const index = nummer - 1;
  const lines = strassenname.getStreetLines({
    ...knotenarm,
    strassenname: props.data.streets?.[index] || knotenarm.strassenname,
  });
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
        color: selected
          ? store.isBlackprintMode
            ? BelastungsplanConstants.blackPrintColor
            : BelastungsplanConstants.farben.get(nummer)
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

const arms = computed(() => KNOTENARM_NUMBERS.map(createArm));
const metadata = computed(() => ({
  zaehlstelle: {
    text: `Zählstelle ${store.getZaehlstelleHeader.nummer}`,
    bold: true,
  },
  stadtbezirk: store.getZaehlstelleHeader.stadtbezirkNummer
    ? `Stadtbezirk ${store.getZaehlstelleHeader.stadtbezirkNummer}`
    : "",
  datum: dateUtils.getShortVersionOfDate(new Date(zaehlung.value.datum)),
}));
const legend = computed(() => {
  const labels = [props.data.value1, props.data.value2, props.data.value3]
    .filter((value) => value.filled)
    .map((value) => value.label);
  const formeln: Record<string, string> = {
    KFZ: "KFZ = Pkw + Lkw + Lz + Bus + Krad",
    SV: "SV = Lkw + Lz + Bus",
    GV: "GV = Lkw + Lz",
  };
  return {
    zeitraum: {
      text: anzeige
        .zeitauswahlAndAdditionalZeitblockWhenSpitzenstundeIsChosenForZaehlstelle
        .value,
      bold: true,
    },
    zaehlwert: zaehlzeit.value,
    verkehrsart: labels.join(" / "),
    verkehrsartFormel1: formeln[labels[0]],
    verkehrsartFormel2: formeln[labels[1]],
    verkehrsartFormel3: formeln[labels[2]],
  };
});
const scale = computed(() => {
  const max = Math.max(
    0,
    ...arms.value.flatMap((arm) =>
      (arm?.movements ?? []).map((movement) => movement.trafficCount.kfz ?? 0)
    )
  );
  return max > 0 ? { half: max / 2, max } : undefined;
});

watch(
  [minSize, maxSize],
  ([min, max]) => {
    store.setMinSizeBelastungsplanSvg(min);
    store.setMaxSizeBelastungsplanSvg(max);
    if (store.getSizeBelastungsplanSvg < min) {
      store.setSizeBelastungsplanSvg(Math.ceil(min));
    }
  },
  { immediate: true }
);
</script>

<style scoped>
kreuzung-belastungsplan {
  display: block;
}
</style>
