import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { reactive, ref } from "vue";

import BelastungsplanKreuzungWebComponent from "@/components/zaehlstelle/charts/BelastungsplanKreuzungWebComponent.vue";
import BelastungsplanQuSvg from "@/components/zaehlstelle/charts/BelastungsplanQuSvg.vue";
import KnotenverkehrWebComponent from "@/components/zaehlstelle/charts/KnotenverkehrWebComponent.vue";
import Bewegungsrichtung from "@/types/enum/Bewegungsrichtung";
import Himmelsrichtung from "@/types/enum/Himmelsrichtung";
import Zaehlart from "@/types/enum/Zaehlart";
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

const laengsverkehr = {
  knotenarm: 1,
  strassenseite: Himmelsrichtung.W,
  richtung: Bewegungsrichtung.EIN,
};
const querung = { knotenarm: 1, richtung: Himmelsrichtung.O };
const store = reactive({
  getAktiveZaehlung: {
    datum: "2026-11-26",
    zaehlart: Zaehlart.QU,
    zaehldauer: Zaehldauer.DAUER_24_STUNDEN,
    knotenarme: [
      { nummer: 1, strassenname: "Leopoldstraße" },
      { nummer: 2, strassenname: "Ring" },
    ],
    laengsverkehr: [laengsverkehr],
    querungsverkehr: [querung],
    verkehrsbeziehungen: [{ von: 1, nach: 2 }],
  },
  getZaehlstelleHeader: { nummer: "26106", stadtbezirkNummer: 8 },
  getFilteroptions: {
    zeitauswahl: Zeitauswahl.TAGESWERT,
    chosenLaengsverkehre: [laengsverkehr],
    chosenQuerungsverkehre: [querung],
    vonIds: [] as number[],
    nachIds: [] as number[],
    beideRichtungen: false,
    radverkehr: true,
  },
  getSizeBelastungsplanSvg: 600,
  isBlackprintMode: false,
  setSizeBelastungsplanSvg: vi.fn(),
  setMaxSizeBelastungsplanSvg: vi.fn(),
  setMinSizeBelastungsplanSvg: vi.fn(),
});

const global = { stubs: { VSheet: { template: "<div><slot /></div>" } } };

beforeEach(() => {
  Object.defineProperty(SVGSVGElement.prototype, "viewBox", {
    configurable: true,
    get() {
      const [x, y, width, height] = (
        this.getAttribute("viewBox") ?? "0 0 1400 1400"
      )
        .split(/[\s,]+/)
        .map(Number);
      return { baseVal: { x, y, width, height } };
    },
  });
  for (const attribute of ["cx", "cy"]) {
    Object.defineProperty(SVGElement.prototype, attribute, {
      configurable: true,
      get() {
        return { baseVal: { value: Number(this.getAttribute(attribute)) } };
      },
    });
  }
});
afterEach(() => {
  document.body.innerHTML = "";
  delete (SVGElement.prototype as unknown as Record<string, unknown>).cx;
  delete (SVGElement.prototype as unknown as Record<string, unknown>).cy;
  delete (SVGSVGElement.prototype as unknown as Record<string, unknown>)
    .viewBox;
  store.getAktiveZaehlung.zaehlart = Zaehlart.QU;
});

describe("Belastungsplan-Webkomponenten", () => {
  it("übergibt QU-Zählwerte und exportiert den Plan", async () => {
    const wrapper = mount(BelastungsplanQuSvg, {
      attachTo: document.body,
      global,
      props: {
        data: {
          value1: {
            valuesKnotenarme: [
              {
                knotenarm: 1,
                sumKnotenarm: 42,
                valuesQuerungsverkehre: [
                  { richtung: Himmelsrichtung.O, value: 42 },
                ],
              },
            ],
          },
        } as never,
      },
    });
    const plan = wrapper.find("qu-belastungsplan").element as HTMLElement & {
      arm1: {
        movements: { to: string; visible: boolean; trafficCount: number }[];
      };
    };
    await vi.waitFor(() =>
      expect(
        plan.arm1?.movements.find((item) => item.to === "O")?.trafficCount
      ).toBe(42)
    );
    expect(plan.arm1.movements.find((item) => item.to === "W")?.visible).toBe(
      false
    );
    await vi.waitFor(() =>
      expect(wrapper.emitted("print")?.at(-1)?.[0]).toBeInstanceOf(Blob)
    );
    wrapper.unmount();
  });

  it("übernimmt Klicks auf FJS- und QU-Bewegungen in die Filterauswahl", async () => {
    const wrapper = mount(KnotenverkehrWebComponent, {
      attachTo: document.body,
      global,
      props: { height: "500", modelValue: store.getFilteroptions as never },
    });
    let plan: HTMLElement = wrapper.find("qu-belastungsplan-clickable").element;
    await vi.waitFor(() =>
      expect(
        plan.shadowRoot?.querySelector("#arrow_knotenarm1_crossing_W_to_O")
      ).toBeTruthy()
    );
    plan
      .shadowRoot!.querySelector<SVGElement>(
        "#arrow_knotenarm1_crossing_W_to_O"
      )!
      .dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(
      (
        wrapper
          .emitted("update:modelValue")
          ?.at(-1)?.[0] as typeof store.getFilteroptions
      ).chosenQuerungsverkehre
    ).toEqual([]);
    store.getAktiveZaehlung.zaehlart = Zaehlart.FJS;
    await vi.waitFor(() =>
      expect(wrapper.find("fjs-belastungsplan-clickable").exists()).toBe(true)
    );
    plan = wrapper.find("fjs-belastungsplan-clickable").element;
    await vi.waitFor(() =>
      expect(
        plan.shadowRoot?.querySelector("#arrow_knotenarm1_W_EIN")
      ).toBeTruthy()
    );
    plan
      .shadowRoot!.querySelector<SVGElement>("#arrow_knotenarm1_W_EIN")!
      .dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(
      (
        wrapper
          .emitted("update:modelValue")
          ?.at(-1)?.[0] as typeof store.getFilteroptions
      ).chosenLaengsverkehre
    ).toEqual([]);
    wrapper.unmount();
  });

  it("exportiert die Auswahl als nicht interaktive schematische Übersicht", async () => {
    const wrapper = mount(KnotenverkehrWebComponent, {
      attachTo: document.body,
      global,
      props: {
        height: "500",
        modelValue: store.getFilteroptions as never,
        interactive: false,
        schematic: true,
      },
    });
    const plan = wrapper.find("qu-belastungsplan-clickable").element;
    await vi.waitFor(() => {
      const arrow = plan.shadowRoot?.querySelector<SVGElement>(
        "#arrow_knotenarm1_crossing_W_to_O"
      );
      expect(arrow?.style.fill).toBe("#000000");
      expect(wrapper.emitted("print")?.at(-1)?.[0]).toBeInstanceOf(Blob);
    });
    plan
      .shadowRoot!.querySelector<SVGElement>(
        "#arrow_knotenarm1_crossing_W_to_O"
      )!
      .dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(wrapper.emitted("update:modelValue")).toBeUndefined();
    wrapper.unmount();
  });

  it("übergibt Kreuzungswerte und exportiert den Plan", async () => {
    const value1 = {
      filled: true,
      label: "KFZ",
      percent: false,
      values: [
        [0, 42],
        [5, 0],
      ],
      sum: [47, 47],
      sumIn: [42, 5],
      sumOut: [5, 42],
    };
    const empty = {
      filled: false,
      label: "",
      percent: false,
      values: [],
      sum: [],
      sumIn: [],
      sumOut: [],
    };
    const wrapper = mount(BelastungsplanKreuzungWebComponent, {
      attachTo: document.body,
      global,
      props: { data: { value1, value2: empty, value3: empty } as never },
    });
    const plan = wrapper.find("kreuzung-belastungsplan")
      .element as HTMLElement & {
      arm1: { movements: { to: number; trafficCount: { kfz: number } }[] };
    };
    await vi.waitFor(() =>
      expect(plan.arm1?.movements[0]?.trafficCount.kfz).toBe(42)
    );
    expect(plan.arm1.movements[0].to).toBe(2);
    await vi.waitFor(() =>
      expect(wrapper.emitted("print")?.at(-1)?.[0]).toBeInstanceOf(Blob)
    );
    wrapper.unmount();
  });
});
