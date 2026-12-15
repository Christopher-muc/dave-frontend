import { z } from 'zod';

declare const BelastungsplanLegendeSchema: z.ZodObject<{
    zeitraum: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
        text: z.ZodOptional<z.ZodString>;
        bold: z.ZodOptional<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>]>>;
    zaehlwert: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
        text: z.ZodOptional<z.ZodString>;
        bold: z.ZodOptional<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>]>>;
    verkehrsart: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
        text: z.ZodOptional<z.ZodString>;
        bold: z.ZodOptional<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>]>>;
}, z.core.$strict>;

declare const BelastungsplanMetadataSchema: z.ZodObject<{
    zaehlstelle: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
        text: z.ZodOptional<z.ZodString>;
        bold: z.ZodOptional<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>]>>;
    stadtbezirk: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
        text: z.ZodOptional<z.ZodString>;
        bold: z.ZodOptional<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>]>>;
    datum: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
        text: z.ZodOptional<z.ZodString>;
        bold: z.ZodOptional<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>]>>;
}, z.core.$strict>;

declare type BelastungsplanProps = z.input<typeof BelastungsplanSchema>;

declare const BelastungsplanSchema: z.ZodObject<{
    metadata: z.ZodDefault<z.ZodObject<{
        zaehlstelle: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        stadtbezirk: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        datum: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
    }, z.core.$strict>>;
    legend: z.ZodDefault<z.ZodObject<{
        zeitraum: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        zaehlwert: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        verkehrsart: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
    }, z.core.$strict>>;
    showNorthArrow: z.ZodDefault<z.ZodBoolean>;
    size: z.ZodDefault<z.ZodString>;
}, z.core.$strict>;

export declare type QjsArmPair = z.input<typeof QjsArmPairSchema>;

/**
 * Zulässige gegenüberliegende Knotenarm-Paare im QJS.
 *
 * Die Reihenfolge ist fachlich festgelegt:
 *
 * - 1 gegenüber 3
 * - 2 gegenüber 4
 * - 5 gegenüber 7
 * - 6 gegenüber 8
 */
export declare const QjsArmPairSchema: z.ZodUnion<readonly [z.ZodObject<{
    first: z.ZodLiteral<1>;
    second: z.ZodLiteral<3>;
}, z.core.$strict>, z.ZodObject<{
    first: z.ZodLiteral<2>;
    second: z.ZodLiteral<4>;
}, z.core.$strict>, z.ZodObject<{
    first: z.ZodLiteral<5>;
    second: z.ZodLiteral<7>;
}, z.core.$strict>, z.ZodObject<{
    first: z.ZodLiteral<6>;
    second: z.ZodLiteral<8>;
}, z.core.$strict>]>;

export declare type QjsArrow = z.input<typeof QjsArrowSchema>;

export declare type QjsArrowClickDetail = z.output<typeof QjsArrowClickDetailSchema>;

/**
 * Detaildaten des Events "arrow-click".
 *
 * Die verwendende Anwendung entscheidet über den Auswahlzustand.
 */
export declare const QjsArrowClickDetailSchema: z.ZodObject<{
    number: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
}, z.core.$strict>;

export declare type QjsArrowNumber = z.input<typeof QjsArrowNumberSchema>;

/**
 * Feste Positionen der QJS-Pfeile im SVG.
 */
declare const QjsArrowNumberSchema: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;

/**
 * Verkehrsrichtungs-Pfeil im QJS.
 */
declare const QjsArrowSchema: z.ZodObject<{
    number: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
    visible: z.ZodDefault<z.ZodBoolean>;
    color: z.ZodOptional<z.ZodString>;
    trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
        text: z.ZodOptional<z.ZodNumber>;
        bold: z.ZodOptional<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>]>>;
}, z.core.$strict>;

export declare type QjsArrowValue = SvgNumberText;

export declare interface QjsBelastungsplanElement extends HTMLElement, BelastungsplanProps {
    streetName?: Street;
    arrows?: QjsArrow[];
    sums?: QjsSums;
    scale?: QjsScale;
    exportSvg(): Blob;
}

export declare interface QjsBelastungsplanEventMap {
    print: CustomEvent<[Blob]>;
    "validation-error": CustomEvent<[QjsValidationError_2[]]>;
}

export declare type QjsClickableArrow = z.input<typeof QjsClickableArrowSchema>;

/**
 * Pfeil der klickbaren QJS-Variante.
 *
 * Erweitert den normalen QJS-Pfeil um einen von der verwendenden
 * Anwendung verwalteten Auswahlzustand.
 */
export declare const QjsClickableArrowSchema: z.ZodObject<{
    number: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
    visible: z.ZodDefault<z.ZodBoolean>;
    color: z.ZodOptional<z.ZodString>;
    trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
        text: z.ZodOptional<z.ZodNumber>;
        bold: z.ZodOptional<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>]>>;
    selected: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strict>;

export declare interface QjsClickableBelastungsplanElement extends HTMLElement, QjsClickableBelastungsplanProps {
    exportSvg(): Blob;
}

export declare interface QjsClickableBelastungsplanEventMap {
    print: CustomEvent<[Blob]>;
    "arrow-click": CustomEvent<[QjsArrowClickDetail]>;
    "validation-error": CustomEvent<[QjsValidationError_2[]]>;
}

export declare type QjsClickableBelastungsplanProps = z.input<typeof QjsClickableSchema>;

/**
 * Props für <qjs-belastungsplan-clickable>.
 *
 * Die klickbare Variante verwendet eigene Pfeile und seitliche statt
 * zentraler Straßennamen. Die Rotation wird ausschließlich aus armPair
 * abgeleitet.
 */
export declare const QjsClickableSchema: z.ZodObject<{
    metadata: z.ZodDefault<z.ZodObject<{
        zaehlstelle: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        stadtbezirk: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        datum: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
    }, z.core.$strict>>;
    legend: z.ZodDefault<z.ZodObject<{
        zeitraum: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        zaehlwert: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        verkehrsart: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
    }, z.core.$strict>>;
    showNorthArrow: z.ZodDefault<z.ZodBoolean>;
    size: z.ZodDefault<z.ZodString>;
    streetNames: z.ZodOptional<z.ZodObject<{
        left: z.ZodOptional<z.ZodObject<{
            above: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
                text: z.ZodOptional<z.ZodString>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            middle: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
                text: z.ZodOptional<z.ZodString>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            below: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
                text: z.ZodOptional<z.ZodString>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        right: z.ZodOptional<z.ZodObject<{
            above: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
                text: z.ZodOptional<z.ZodString>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            middle: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
                text: z.ZodOptional<z.ZodString>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            below: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
                text: z.ZodOptional<z.ZodString>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    armPair: z.ZodUnion<readonly [z.ZodObject<{
        first: z.ZodLiteral<1>;
        second: z.ZodLiteral<3>;
    }, z.core.$strict>, z.ZodObject<{
        first: z.ZodLiteral<2>;
        second: z.ZodLiteral<4>;
    }, z.core.$strict>, z.ZodObject<{
        first: z.ZodLiteral<5>;
        second: z.ZodLiteral<7>;
    }, z.core.$strict>, z.ZodObject<{
        first: z.ZodLiteral<6>;
        second: z.ZodLiteral<8>;
    }, z.core.$strict>]>;
    clickable: z.ZodDefault<z.ZodBoolean>;
    arrows: z.ZodDefault<z.ZodArray<z.ZodObject<{
        number: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
        visible: z.ZodDefault<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
        trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        selected: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strict>>>;
    inactiveArrowColor: z.ZodDefault<z.ZodString>;
    sums: z.ZodOptional<z.ZodObject<{
        arrows1And2: z.ZodOptional<z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        arrows3And4: z.ZodOptional<z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        svgLeft: z.ZodOptional<z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        svgRight: z.ZodOptional<z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    scale: z.ZodOptional<z.ZodObject<{
        half: z.ZodNumber;
        max: z.ZodNumber;
    }, z.core.$strict>>;
}, z.core.$strict>;

export declare type QjsLegend = z.input<typeof BelastungsplanLegendeSchema>;

export declare type QjsMetadata = z.input<typeof BelastungsplanMetadataSchema>;

export declare type QjsScale = z.input<typeof QjsScaleSchema>;

/**
 * Linienbreiten-Maßstab des Belastungsplans.
 *
 * Der Maßstab wird angezeigt, wenn diese Property gesetzt ist.
 */
declare const QjsScaleSchema: z.ZodObject<{
    half: z.ZodNumber;
    max: z.ZodNumber;
}, z.core.$strict>;

export declare type QjsStreetNames = z.input<typeof QjsStreetNamesSchema>;

/**
 * Seitliche Straßennamen des klickbaren QJS.
 */
declare const QjsStreetNamesSchema: z.ZodObject<{
    left: z.ZodOptional<z.ZodObject<{
        above: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        middle: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        below: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
    }, z.core.$strict>>;
    right: z.ZodOptional<z.ZodObject<{
        above: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        middle: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        below: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
    }, z.core.$strict>>;
}, z.core.$strict>;

export declare type QjsSum = z.input<typeof QjsSumSchema>;

export declare type QjsSums = z.input<typeof QjsSumsSchema>;

/**
 * Darzustellender Summenwert im QJS.
 */
declare const QjsSumSchema: z.ZodObject<{
    visible: z.ZodDefault<z.ZodBoolean>;
    trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
        text: z.ZodOptional<z.ZodNumber>;
        bold: z.ZodOptional<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>]>>;
}, z.core.$strict>;

/**
 * Summen im QJS-Querschnitt.
 */
declare const QjsSumsSchema: z.ZodObject<{
    arrows1And2: z.ZodOptional<z.ZodObject<{
        visible: z.ZodDefault<z.ZodBoolean>;
        trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
    }, z.core.$strict>>;
    arrows3And4: z.ZodOptional<z.ZodObject<{
        visible: z.ZodDefault<z.ZodBoolean>;
        trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
    }, z.core.$strict>>;
    svgLeft: z.ZodOptional<z.ZodObject<{
        visible: z.ZodDefault<z.ZodBoolean>;
        trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
    }, z.core.$strict>>;
    svgRight: z.ZodOptional<z.ZodObject<{
        visible: z.ZodDefault<z.ZodBoolean>;
        trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
    }, z.core.$strict>>;
}, z.core.$strict>;

export declare type QjsText<T extends string | number = string | number> = T | SvgTextConfig<T>;

export declare interface QjsValidationError {
    field: string;
    message: string;
}

declare type QjsValidationError_2 = QjsValidationError;

export declare type Street = z.input<typeof StreetSchema>;

declare const StreetSchema: z.ZodObject<{
    above: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
        text: z.ZodOptional<z.ZodString>;
        bold: z.ZodOptional<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>]>>;
    middle: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
        text: z.ZodOptional<z.ZodString>;
        bold: z.ZodOptional<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>]>>;
    below: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
        text: z.ZodOptional<z.ZodString>;
        bold: z.ZodOptional<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>]>>;
}, z.core.$strict>;

declare type SvgNumberText = QjsText<number>;

declare interface SvgTextConfig<T extends string | number> {
    text?: T;
    bold?: boolean;
    color?: string;
}

export { }


declare global {
    interface HTMLElementTagNameMap {
        "qjs-belastungsplan": QjsBelastungsplanElement;
        "qjs-belastungsplan-clickable": QjsClickableBelastungsplanElement;
    }
}
