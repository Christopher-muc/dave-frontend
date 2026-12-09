<template>
  <v-sheet id="belastungsplan-zaehlung-fjs">
    <fjs-belastungsplan
      ref="planRef"
      @print="handlePrint"
    />
  </v-sheet>
</template>

<script setup lang="ts">
import type { StartEndeUhrzeitIntervalls } from "@/types/zaehlung/StartEndeUhrzeitIntervalls";
import type LadeBelastungsplanFjsDTO from "@/types/zaehlung/zaehldaten/LadeBelastungsplanFjsDTO";
import type { FjsBelastungsplan } from "belastungsplan/fjs";

import { CompassDirection, FjsDirection } from "belastungsplan/fjs";
import { computed, onBeforeUnmount, onMounted, ref, watchEffect } from "vue";
import { useDisplay } from "vuetify";

import { BelastungsplanConstants } from "@/components/zaehlstelle/charts/BelastungsplanConstants";
import { useZaehlstelleStore } from "@/store/ZaehlstelleStore";
import Bewegungsrichtung from "@/types/enum/Bewegungsrichtung";
import Himmelsrichtung from "@/types/enum/Himmelsrichtung";
import Zaehldauer from "@/types/enum/Zaehldauer";
import Zeitauswahl from "@/types/enum/Zeitauswahl";
import Zeitblock, { zeitblockInfo } from "@/types/enum/Zeitblock";
import { zeitblockStuendlichInfo } from "@/types/enum/ZeitblockStuendlich";
import { useBelastungsplanAnzeigeUtils } from "@/util/BelastungsplanAnzeigeUtils";
import { useDateUtils } from "@/util/DateUtils";
import { useFjs } from "@/util/FjsUtils";
import { useStrassennameUtils } from "@/util/StrassennameUtils";

interface Props {
  data: LadeBelastungsplanFjsDTO;
  dimension?: string;
}

const props = withDefaults(defineProps<Props>(), { dimension: "600vh" });
const emits = defineEmits<{ (e: "print", v: Blob): void }>();

const zaehlstelleStore = useZaehlstelleStore();
const display = useDisplay();
const dateUtils = useDateUtils();
const fjs = useFjs();
const anzeigeUtils = useBelastungsplanAnzeigeUtils();
const strassennameUtils = useStrassennameUtils();
const planRef = ref<FjsBelastungsplan | null>(null);
const isDefined = ref(false);

const activeZaehlung = computed(() => zaehlstelleStore.getAktiveZaehlung);
const optionen = computed(() => zaehlstelleStore.getFilteroptions);
const minSize = computed(
  () =>
    (parseInt(props.dimension.trim().replace("vh", "")) *
      display.height.value) /
    100
);
const maxSize = computed(
  () =>
    (parseInt(props.dimension.trim().replace("vh", "")) * display.width.value) /
    100
);
const size = computed(
  () => `${zaehlstelleStore.getSizeBelastungsplanSvg || minSize.value}px`
);

const zaehlzeit = computed(() => {
  if (optionen.value.zeitauswahl === Zeitauswahl.TAGESWERT) {
    return activeZaehlung.value.zaehldauer === Zaehldauer.DAUER_24_STUNDEN
      ? zeitblockInfo.get(Zeitblock.ZB_00_24)?.title
      : "hochgerechnet";
  }
  if (optionen.value.zeitauswahl === Zeitauswahl.BLOCK) {
    return zeitblockInfo.get(optionen.value.zeitblock)?.title;
  }
  if (optionen.value.zeitauswahl === Zeitauswahl.STUNDE) {
    return zeitblockStuendlichInfo.get(optionen.value.zeitblock)?.title;
  }
  if (
    optionen.value.zeitauswahl === Zeitauswahl.SPITZENSTUNDE_RAD ||
    optionen.value.zeitauswahl === Zeitauswahl.SPITZENSTUNDE_FUSS
  ) {
    const intervall: StartEndeUhrzeitIntervalls =
      zaehlstelleStore.getStartEndeUhrzeitIntervalls;
    return `${intervall.startUhrzeitIntervalls} - ${intervall.endeUhrzeitIntervalls} Uhr`;
  }
  return "";
});

function toCompassDirection(side: Himmelsrichtung): CompassDirection {
  switch (side) {
    case Himmelsrichtung.N:
      return CompassDirection.North;
    case Himmelsrichtung.NO:
      return CompassDirection.Northeast;
    case Himmelsrichtung.O:
      return CompassDirection.East;
    case Himmelsrichtung.SO:
      return CompassDirection.Southeast;
    case Himmelsrichtung.S:
      return CompassDirection.South;
    case Himmelsrichtung.SW:
      return CompassDirection.Southwest;
    case Himmelsrichtung.W:
      return CompassDirection.West;
    case Himmelsrichtung.NW:
      return CompassDirection.Northwest;
  }
}

function createArm(nummer: number) {
  const knotenarm = activeZaehlung.value.knotenarme.find(
    (arm) => arm.nummer === nummer
  );
  const values = props.data.value1?.valuesKnotenarme?.find(
    (arm) => arm.knotenarm === nummer
  );
  const streetLines = strassennameUtils.getStreetLines(knotenarm);
  const laengsverkehre = (activeZaehlung.value.laengsverkehr ?? []).filter(
    (verkehr) => verkehr.knotenarm === nummer
  );
  const movements = laengsverkehre.map(({ strassenseite: side, richtung }) => {
    const selected = fjs.existsLaengsverkehr(
      optionen.value.chosenLaengsverkehre,
      nummer,
      side,
      richtung
    );
    const value =
      values?.valuesStrassenseiten
        .find((item) => item.strassenseite === side)
        ?.valuesLaengsverkehre.find((item) => item.richtung === richtung)
        ?.value ?? 0;
    return {
      compassDirection: toCompassDirection(side),
      direction:
        richtung === Bewegungsrichtung.EIN
          ? FjsDirection.Incoming
          : FjsDirection.Outgoing,
      visible: true,
      color: selected
        ? zaehlstelleStore.isBlackprintMode
          ? BelastungsplanConstants.blackPrintColor
          : (BelastungsplanConstants.farben.get(nummer) ??
            BelastungsplanConstants.inaktivColor)
        : BelastungsplanConstants.inaktivColor,
      trafficCount: value,
    };
  });
  const trafficCountsBySide = Object.fromEntries(
    Array.from(
      new Set(laengsverkehre.map((verkehr) => verkehr.strassenseite))
    ).map((side) => [
      toCompassDirection(side),
      values?.valuesStrassenseiten.find((item) => item.strassenseite === side)
        ?.sumStrassenseite ?? 0,
    ])
  );
  return {
    visible: !!knotenarm,
    streetName:
      streetLines.length === 1
        ? { middle: streetLines[0] }
        : { above: streetLines[0], below: streetLines[1] },
    totalTrafficCount: values?.sumKnotenarm ?? 0,
    movements,
    trafficCountsBySide,
  };
}

let unmounted = false;

function handlePrint(event: Event) {
  const [blob] = (event as CustomEvent<[Blob]>).detail;
  emits("print", blob);
}

watchEffect(() => {
  const plan = planRef.value;
  if (!isDefined.value || !plan) return;
  plan.size = size.value;
  plan.showNorthArrow = true;
  plan.metadata = {
    zaehlstelle: {
      text: `Zählstelle ${zaehlstelleStore.getZaehlstelleHeader.nummer}`,
      bold: true,
    },
    stadtbezirk: zaehlstelleStore.getZaehlstelleHeader.stadtbezirkNummer
      ? `Stadtbezirk ${zaehlstelleStore.getZaehlstelleHeader.stadtbezirkNummer}`
      : "",
    datum: dateUtils.getShortVersionOfDate(
      new Date(activeZaehlung.value.datum)
    ),
  };
  plan.legend = {
    zeitraum: {
      text: anzeigeUtils
        .zeitauswahlAndAdditionalZeitblockWhenSpitzenstundeIsChosenForZaehlstelle
        .value,
      bold: true,
    },
    zaehlwert: zaehlzeit.value ?? "",
    verkehrsart: {
      text: optionen.value.radverkehr ? "RAD" : "FUSS",
      bold: true,
    },
  };
  for (let nummer = 1; nummer <= 8; nummer++) {
    Reflect.set(plan, `arm${nummer}`, createArm(nummer));
  }
});

onMounted(async () => {
  zaehlstelleStore.setSizeBelastungsplanSvg(parseInt(size.value));
  zaehlstelleStore.setMaxSizeBelastungsplanSvg(maxSize.value);
  zaehlstelleStore.setMinSizeBelastungsplanSvg(minSize.value);
  await customElements.whenDefined("fjs-belastungsplan");
  if (unmounted || !planRef.value) return;
  isDefined.value = true;
});

onBeforeUnmount(() => {
  unmounted = true;
});
</script>

<style scoped>
fjs-belastungsplan {
  display: block;
}
</style>
