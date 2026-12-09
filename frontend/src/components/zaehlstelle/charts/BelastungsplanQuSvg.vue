<template>
  <v-sheet id="belastungsplan-zaehlung-qu">
    <qu-belastungsplan
      ref="planRef"
      @print="handlePrint"
    />
  </v-sheet>
</template>

<script setup lang="ts">
import type LadeBelastungsplanQuDTO from "@/types/zaehlung/zaehldaten/LadeBelastungsplanQuDTO";
import type { QuBelastungsplan } from "belastungsplan/qu";

import { KNOTENARM_NUMBERS, QU_ALLOWED_MOVEMENTS } from "belastungsplan/qu";
import { computed, onBeforeUnmount, onMounted, ref, watchEffect } from "vue";
import { useDisplay } from "vuetify";

import { BelastungsplanConstants } from "@/components/zaehlstelle/charts/BelastungsplanConstants";
import { useZaehlstelleStore } from "@/store/ZaehlstelleStore";
import Himmelsrichtung from "@/types/enum/Himmelsrichtung";
import Zaehldauer from "@/types/enum/Zaehldauer";
import Zeitauswahl from "@/types/enum/Zeitauswahl";
import Zeitblock, { zeitblockInfo } from "@/types/enum/Zeitblock";
import { zeitblockStuendlichInfo } from "@/types/enum/ZeitblockStuendlich";
import { useBelastungsplanAnzeigeUtils } from "@/util/BelastungsplanAnzeigeUtils";
import { useDateUtils } from "@/util/DateUtils";
import { useQu } from "@/util/QuUtils";
import { useStrassennameUtils } from "@/util/StrassennameUtils";

const props = withDefaults(
  defineProps<{ data: LadeBelastungsplanQuDTO; dimension?: string }>(),
  { dimension: "600vh" }
);
const emit = defineEmits<{ (event: "print", blob: Blob): void }>();
const store = useZaehlstelleStore();
const display = useDisplay();
const dateUtils = useDateUtils();
const anzeige = useBelastungsplanAnzeigeUtils();
const strassenname = useStrassennameUtils();
const qu = useQu();
const planRef = ref<QuBelastungsplan | null>(null);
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
    case Zeitauswahl.SPITZENSTUNDE_RAD:
    case Zeitauswahl.SPITZENSTUNDE_FUSS: {
      const intervall = store.getStartEndeUhrzeitIntervalls;
      return `${intervall.startUhrzeitIntervalls} - ${intervall.endeUhrzeitIntervalls} Uhr`;
    }
    default:
      return "";
  }
});

function createArm(nummer: (typeof KNOTENARM_NUMBERS)[number]) {
  const knotenarm = zaehlung.value.knotenarme.find(
    (arm) => arm.nummer === nummer
  );
  const values = props.data.value1?.valuesKnotenarme?.find(
    (arm) => arm.knotenarm === nummer
  );
  const lines = strassenname.getStreetLines(knotenarm);
  return {
    visible: !!knotenarm,
    streetName:
      lines.length === 1
        ? { middle: lines[0] }
        : { above: lines[0], below: lines[1] },
    totalTrafficCount: values?.sumKnotenarm ?? 0,
    movements: QU_ALLOWED_MOVEMENTS[nummer].map(([from, to]) => {
      const direction = to as Himmelsrichtung;
      const selected = qu.existsQuerungsverkehr(
        optionen.value.chosenQuerungsverkehre,
        nummer,
        direction
      );
      return {
        from,
        to,
        visible: qu.existsQuerungsverkehr(
          zaehlung.value.querungsverkehr,
          nummer,
          direction
        ),
        stroke: selected
          ? store.isBlackprintMode
            ? BelastungsplanConstants.blackPrintColor
            : (BelastungsplanConstants.farben.get(nummer) ??
              BelastungsplanConstants.inaktivColor)
          : BelastungsplanConstants.inaktivColor,
        trafficCount:
          values?.valuesQuerungsverkehre.find(
            (value) => value.richtung === direction
          )?.value ?? 0,
      };
    }),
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
  plan.legend = {
    zeitraum: {
      text: anzeige
        .zeitauswahlAndAdditionalZeitblockWhenSpitzenstundeIsChosenForZaehlstelle
        .value,
      bold: true,
    },
    zaehlwert: zaehlzeit.value,
    verkehrsart: {
      text: optionen.value.radverkehr ? "RAD" : "FUSS",
      bold: true,
    },
  };
  for (const nummer of KNOTENARM_NUMBERS)
    Reflect.set(plan, `arm${nummer}`, createArm(nummer));
});

let unmounted = false;
onMounted(async () => {
  store.setSizeBelastungsplanSvg(parseInt(size.value));
  store.setMaxSizeBelastungsplanSvg(maxSize.value);
  store.setMinSizeBelastungsplanSvg(minSize.value);
  await customElements.whenDefined("qu-belastungsplan");
  if (!unmounted) ready.value = true;
});
onBeforeUnmount(() => {
  unmounted = true;
});
</script>

<style scoped>
qu-belastungsplan {
  display: block;
}
</style>
