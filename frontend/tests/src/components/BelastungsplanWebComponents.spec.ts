import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { reactive, ref } from "vue";

import {
  Bewegungsrichtung,
  Himmelsrichtung,
  Zaehlart,
  Zaehldauer,
} from "@/api/client";
import BelastungsplanKreuzungWebComponent from "@/components/zaehlstelle/charts/BelastungsplanKreuzungWebComponent.vue";
import BelastungsplanQuSvg from "@/components/zaehlstelle/charts/BelastungsplanQuSvg.vue";
import BelastungsplanSchematischeUebersicht from "@/components/zaehlstelle/charts/BelastungsplanSchematischeUebersicht.vue";
import VerkehrsbeziehungenPanel from "@/components/zaehlstelle/optionsmenue/panels/VerkehrsbeziehungenPanel.vue";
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
  richtung: Bewegungsrichtung.Ein,
};
const querung = { knotenarm: 1, richtung: Himmelsrichtung.O };
const store = reactive({
  getAktiveZaehlung: {
    datum: "2026-11-26",
    zaehlart: Zaehlart.Qu as Zaehlart,
    zaehldauer: Zaehldauer.Dauer24Stunden,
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
  store.getAktiveZaehlung.zaehlart = Zaehlart.Qu;
  store.getSizeBelastungsplanSvg = 600;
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
    const wrapper = mount(VerkehrsbeziehungenPanel, {
      attachTo: document.body,
      global: {
        stubs: {
          ...global.stubs,
          VExpansionPanel: { template: "<div><slot /></div>" },
          VExpansionPanelTitle: { template: "<div><slot /></div>" },
          VExpansionPanelText: { template: "<div><slot /></div>" },
          VIcon: true,
          PanelHeader: true,
        },
      },
      props: { modelValue: store.getFilteroptions as never },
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
    store.getAktiveZaehlung.zaehlart = Zaehlart.Fjs;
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
    const wrapper = mount(BelastungsplanSchematischeUebersicht, {
      attachTo: document.body,
      global,
      props: {
        dimension: "500",
        data: { belastungsplanTyp: "QU" } as never,
        options: store.getFilteroptions as never,
        drawSchematischeUebersicht: true,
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
    await wrapper.setProps({ data: { belastungsplanTyp: "FJS" } as never });
    expect(wrapper.find("qu-belastungsplan-clickable").exists()).toBe(false);
    expect(wrapper.find("fjs-belastungsplan-clickable").exists()).toBe(true);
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
      props: {
        dimension: "80.5vh",
        data: {
          streets: ["Hauptweg", "Ring"],
          value1,
          value2: empty,
          value3: empty,
        } as never,
      },
    });
    const plan = wrapper.find("kreuzung-belastungsplan")
      .element as HTMLElement & {
      arm1: { movements: { to: number; trafficCount: { kfz: number } }[] };
      size: string;
      metadata: { zaehlstelle: { text: string } };
      scale: { half: number; max: number };
    };
    await vi.waitFor(() =>
      expect(plan.arm1?.movements[0]?.trafficCount.kfz).toBe(42)
    );
    expect(plan.arm1.movements[0].to).toBe(2);
    expect(plan.size).toBe("644px");
    expect(plan.style.width).toBe("644px");
    expect(store.setMinSizeBelastungsplanSvg).toHaveBeenCalledWith(644);
    expect(plan.metadata.zaehlstelle.text).toBe("Zählstelle 26106");
    expect(plan.scale).toEqual({ half: 21, max: 42 });
    await vi.waitFor(() =>
      expect(wrapper.emitted("print")?.at(-1)?.[0]).toBeInstanceOf(Blob)
    );
    expect(
      plan.shadowRoot?.querySelector("#kreuzung_movement_1_to_2_count_kfz")
        ?.textContent
    ).toBe("42");
    expect(
      plan.shadowRoot?.querySelector("#legend_zaehlstelle")?.textContent
    ).toBe("Zählstelle 26106");
    expect(
      plan.shadowRoot?.querySelector("#kreuzung_arm_1_street_name_middle")
        ?.textContent
    ).toBe("Hauptweg");
    store.getSizeBelastungsplanSvg = 800;
    await wrapper.setProps({
      data: {
        streets: ["Hauptweg", "Ring"],
        value1: {
          ...value1,
          values: [
            [0, 84],
            [5, 0],
          ],
        },
        value2: empty,
        value3: empty,
      } as never,
    });
    await vi.waitFor(() => {
      expect(plan.size).toBe("800px");
      expect(plan.scale).toEqual({ half: 42, max: 84 });
      expect(
        plan.shadowRoot?.querySelector("#kreuzung_movement_1_to_2_count_kfz")
          ?.textContent
      ).toBe("84");
    });
    wrapper.unmount();
  });
});
