import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { nextTick, reactive, ref } from "vue";

import BelastungsplanFjsSvg from "@/components/zaehlstelle/charts/BelastungsplanFjsSvg.vue";
import BelastungsplanTyp from "@/types/enum/BelastungsplanTyp";
import Bewegungsrichtung from "@/types/enum/Bewegungsrichtung";
import Himmelsrichtung from "@/types/enum/Himmelsrichtung";
import Zaehldauer from "@/types/enum/Zaehldauer";
import Zeitauswahl from "@/types/enum/Zeitauswahl";

vi.mock("vuetify", () => ({
  useDisplay: () => ({ height: ref(800), width: ref(1200) }),
}));
vi.mock("@/store/ZaehlstelleStore", () => ({
  useZaehlstelleStore: () => store,
}));
vi.mock("@/util/BelastungsplanAnzeigeUtils", () => ({
  useBelastungsplanAnzeigeUtils: () => ({
    zeitauswahlAndAdditionalZeitblockWhenSpitzenstundeIsChosenForZaehlstelle:
      ref("Tageswert"),
  }),
}));
vi.mock("@/util/DateUtils", () => ({
  useDateUtils: () => ({ getShortVersionOfDate: () => "26.11.2026" }),
}));

const movement = {
  knotenarm: 1,
  strassenseite: Himmelsrichtung.W,
  richtung: Bewegungsrichtung.EIN,
};
const store = reactive({
  getAktiveZaehlung: {
    datum: "2026-11-26",
    zaehldauer: Zaehldauer.DAUER_24_STUNDEN,
    knotenarme: [{ nummer: 1, strassenname: "Leopoldstraße" }],
    laengsverkehr: [movement],
  },
  getZaehlstelleHeader: { nummer: "26106", stadtbezirkNummer: 8 },
  getFilteroptions: {
    zeitauswahl: Zeitauswahl.TAGESWERT,
    chosenLaengsverkehre: [movement],
    radverkehr: true,
  },
  getSizeBelastungsplanSvg: 600,
  isBlackprintMode: false,
  setSizeBelastungsplanSvg: vi.fn(),
  setMaxSizeBelastungsplanSvg: vi.fn(),
  setMinSizeBelastungsplanSvg: vi.fn(),
});

describe("BelastungsplanFjsSvg", () => {
  afterEach(() => {
    document.body.innerHTML = "";
    delete (SVGElement.prototype as unknown as Record<string, unknown>).cx;
    delete (SVGElement.prototype as unknown as Record<string, unknown>).cy;
  });

  it("übergibt die Zähldaten und leitet den Blob des Web Components weiter", async () => {
    for (const attribute of ["cx", "cy"]) {
      Object.defineProperty(SVGElement.prototype, attribute, {
        configurable: true,
        get() {
          return { baseVal: { value: Number(this.getAttribute(attribute)) } };
        },
      });
    }
    const wrapper = mount(BelastungsplanFjsSvg, {
      attachTo: document.body,
      global: { stubs: { VSheet: { template: "<div><slot /></div>" } } },
      props: {
        data: {
          belastungsplanTyp: BelastungsplanTyp.FJS,
          value1: {
            valuesKnotenarme: [
              {
                knotenarm: 1,
                sumKnotenarm: 42,
                valuesStrassenseiten: [
                  {
                    strassenseite: Himmelsrichtung.W,
                    sumStrassenseite: 42,
                    valuesLaengsverkehre: [
                      { richtung: Bewegungsrichtung.EIN, value: 42 },
                    ],
                  },
                ],
              },
            ],
          },
        } as never,
      },
    });

    await vi.waitFor(() => {
      expect(wrapper.emitted("print")?.at(-1)?.[0]).toBeInstanceOf(Blob);
    });
    const plan = wrapper.find("fjs-belastungsplan").element as HTMLElement & {
      arm1: {
        totalTrafficCount: number;
        movements: { trafficCount: number }[];
      };
    };
    expect(plan.arm1.totalTrafficCount).toBe(42);
    expect(plan.arm1.movements[0].trafficCount).toBe(42);

    const printCount = wrapper.emitted("print")?.length ?? 0;
    store.getFilteroptions.chosenLaengsverkehre = [];
    await nextTick();
    await vi.waitFor(() => {
      expect((plan.arm1.movements[0] as { color?: string }).color).toBe(
        "#E0E0E0"
      );
    });
    await vi.waitFor(() => {
      expect(wrapper.emitted("print")!.length).toBeGreaterThan(printCount);
    });
    wrapper.unmount();
    store.getFilteroptions.chosenLaengsverkehre = [movement];
  });
});
