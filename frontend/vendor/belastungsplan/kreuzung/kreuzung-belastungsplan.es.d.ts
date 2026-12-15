import { z } from 'zod';

export declare const KNOTENARM_NUMBERS: readonly [1, 2, 3, 4, 5, 6, 7, 8];

export declare interface KreuzungBelastungsplan extends HTMLElement, z.input<typeof KreuzungSchema> {
    exportSvg(): Blob;
}

/**
 * Eine einzelne Bewegung zwischen zwei Knotenarmen.
 *
 * trafficCount enthält die Zählwerte für diese ausgehende Bewegung.
 */
export declare const KreuzungBewegungsbeziehungSchema: z.ZodObject<{
    to: z.ZodLiteral<4 | 6 | 2 | 1 | 3 | 5 | 7 | 8>;
    color: z.ZodOptional<z.ZodString>;
    lineWidth: z.ZodOptional<z.ZodNumber>;
    opacity: z.ZodOptional<z.ZodNumber>;
    showShadow: z.ZodOptional<z.ZodBoolean>;
    shadowWidth: z.ZodOptional<z.ZodNumber>;
    shadowColor: z.ZodOptional<z.ZodString>;
    shadowOpacity: z.ZodOptional<z.ZodNumber>;
    trafficCount: z.ZodObject<{
        kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
    }, z.core.$strict>;
}, z.core.$strict>;

/**
 * Die Werte werden vollständig über die Props geliefert.
 *
 * Ein nicht vorhandener Wert wird nicht dargestellt.
 * Ein Wert von 0 wird dargestellt.
 */
export declare const KreuzungCountsSchema: z.ZodObject<{
    kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
        text: z.ZodOptional<z.ZodNumber>;
        bold: z.ZodOptional<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>]>>;
    sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
        text: z.ZodOptional<z.ZodNumber>;
        bold: z.ZodOptional<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>]>>;
    gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
        text: z.ZodOptional<z.ZodNumber>;
        bold: z.ZodOptional<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>]>>;
}, z.core.$strict>;

/**
 * Ein Knotenarm mit Straßenname, eigenen Gesamtwerten
 * und den Zählwerten je ausgehender Bewegung.
 */
export declare const KreuzungKnotenarmSchema: z.ZodObject<{
    streetName: z.ZodOptional<z.ZodObject<{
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
    totalTrafficCount: z.ZodOptional<z.ZodObject<{
        kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
    }, z.core.$strict>>;
    incomingTrafficCount: z.ZodOptional<z.ZodObject<{
        kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
    }, z.core.$strict>>;
    outgoingTrafficCount: z.ZodOptional<z.ZodObject<{
        kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
    }, z.core.$strict>>;
    movements: z.ZodArray<z.ZodObject<{
        to: z.ZodLiteral<4 | 6 | 2 | 1 | 3 | 5 | 7 | 8>;
        color: z.ZodOptional<z.ZodString>;
        lineWidth: z.ZodOptional<z.ZodNumber>;
        opacity: z.ZodOptional<z.ZodNumber>;
        showShadow: z.ZodOptional<z.ZodBoolean>;
        shadowWidth: z.ZodOptional<z.ZodNumber>;
        shadowColor: z.ZodOptional<z.ZodString>;
        shadowOpacity: z.ZodOptional<z.ZodNumber>;
        trafficCount: z.ZodObject<{
            kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>;
    }, z.core.$strict>>;
}, z.core.$strict>;

export declare const KreuzungSchema: z.ZodObject<{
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
    showNorthArrow: z.ZodDefault<z.ZodBoolean>;
    size: z.ZodDefault<z.ZodString>;
    arm1: z.ZodOptional<z.ZodObject<{
        streetName: z.ZodOptional<z.ZodObject<{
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
        totalTrafficCount: z.ZodOptional<z.ZodObject<{
            kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        incomingTrafficCount: z.ZodOptional<z.ZodObject<{
            kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        outgoingTrafficCount: z.ZodOptional<z.ZodObject<{
            kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        movements: z.ZodArray<z.ZodObject<{
            to: z.ZodLiteral<4 | 6 | 2 | 1 | 3 | 5 | 7 | 8>;
            color: z.ZodOptional<z.ZodString>;
            lineWidth: z.ZodOptional<z.ZodNumber>;
            opacity: z.ZodOptional<z.ZodNumber>;
            showShadow: z.ZodOptional<z.ZodBoolean>;
            shadowWidth: z.ZodOptional<z.ZodNumber>;
            shadowColor: z.ZodOptional<z.ZodString>;
            shadowOpacity: z.ZodOptional<z.ZodNumber>;
            trafficCount: z.ZodObject<{
                kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                    text: z.ZodOptional<z.ZodNumber>;
                    bold: z.ZodOptional<z.ZodBoolean>;
                    color: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>]>>;
                sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                    text: z.ZodOptional<z.ZodNumber>;
                    bold: z.ZodOptional<z.ZodBoolean>;
                    color: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>]>>;
                gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                    text: z.ZodOptional<z.ZodNumber>;
                    bold: z.ZodOptional<z.ZodBoolean>;
                    color: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>]>>;
            }, z.core.$strict>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    arm2: z.ZodOptional<z.ZodObject<{
        streetName: z.ZodOptional<z.ZodObject<{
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
        totalTrafficCount: z.ZodOptional<z.ZodObject<{
            kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        incomingTrafficCount: z.ZodOptional<z.ZodObject<{
            kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        outgoingTrafficCount: z.ZodOptional<z.ZodObject<{
            kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        movements: z.ZodArray<z.ZodObject<{
            to: z.ZodLiteral<4 | 6 | 2 | 1 | 3 | 5 | 7 | 8>;
            color: z.ZodOptional<z.ZodString>;
            lineWidth: z.ZodOptional<z.ZodNumber>;
            opacity: z.ZodOptional<z.ZodNumber>;
            showShadow: z.ZodOptional<z.ZodBoolean>;
            shadowWidth: z.ZodOptional<z.ZodNumber>;
            shadowColor: z.ZodOptional<z.ZodString>;
            shadowOpacity: z.ZodOptional<z.ZodNumber>;
            trafficCount: z.ZodObject<{
                kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                    text: z.ZodOptional<z.ZodNumber>;
                    bold: z.ZodOptional<z.ZodBoolean>;
                    color: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>]>>;
                sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                    text: z.ZodOptional<z.ZodNumber>;
                    bold: z.ZodOptional<z.ZodBoolean>;
                    color: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>]>>;
                gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                    text: z.ZodOptional<z.ZodNumber>;
                    bold: z.ZodOptional<z.ZodBoolean>;
                    color: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>]>>;
            }, z.core.$strict>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    arm3: z.ZodOptional<z.ZodObject<{
        streetName: z.ZodOptional<z.ZodObject<{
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
        totalTrafficCount: z.ZodOptional<z.ZodObject<{
            kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        incomingTrafficCount: z.ZodOptional<z.ZodObject<{
            kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        outgoingTrafficCount: z.ZodOptional<z.ZodObject<{
            kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        movements: z.ZodArray<z.ZodObject<{
            to: z.ZodLiteral<4 | 6 | 2 | 1 | 3 | 5 | 7 | 8>;
            color: z.ZodOptional<z.ZodString>;
            lineWidth: z.ZodOptional<z.ZodNumber>;
            opacity: z.ZodOptional<z.ZodNumber>;
            showShadow: z.ZodOptional<z.ZodBoolean>;
            shadowWidth: z.ZodOptional<z.ZodNumber>;
            shadowColor: z.ZodOptional<z.ZodString>;
            shadowOpacity: z.ZodOptional<z.ZodNumber>;
            trafficCount: z.ZodObject<{
                kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                    text: z.ZodOptional<z.ZodNumber>;
                    bold: z.ZodOptional<z.ZodBoolean>;
                    color: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>]>>;
                sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                    text: z.ZodOptional<z.ZodNumber>;
                    bold: z.ZodOptional<z.ZodBoolean>;
                    color: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>]>>;
                gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                    text: z.ZodOptional<z.ZodNumber>;
                    bold: z.ZodOptional<z.ZodBoolean>;
                    color: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>]>>;
            }, z.core.$strict>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    arm4: z.ZodOptional<z.ZodObject<{
        streetName: z.ZodOptional<z.ZodObject<{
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
        totalTrafficCount: z.ZodOptional<z.ZodObject<{
            kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        incomingTrafficCount: z.ZodOptional<z.ZodObject<{
            kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        outgoingTrafficCount: z.ZodOptional<z.ZodObject<{
            kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        movements: z.ZodArray<z.ZodObject<{
            to: z.ZodLiteral<4 | 6 | 2 | 1 | 3 | 5 | 7 | 8>;
            color: z.ZodOptional<z.ZodString>;
            lineWidth: z.ZodOptional<z.ZodNumber>;
            opacity: z.ZodOptional<z.ZodNumber>;
            showShadow: z.ZodOptional<z.ZodBoolean>;
            shadowWidth: z.ZodOptional<z.ZodNumber>;
            shadowColor: z.ZodOptional<z.ZodString>;
            shadowOpacity: z.ZodOptional<z.ZodNumber>;
            trafficCount: z.ZodObject<{
                kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                    text: z.ZodOptional<z.ZodNumber>;
                    bold: z.ZodOptional<z.ZodBoolean>;
                    color: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>]>>;
                sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                    text: z.ZodOptional<z.ZodNumber>;
                    bold: z.ZodOptional<z.ZodBoolean>;
                    color: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>]>>;
                gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                    text: z.ZodOptional<z.ZodNumber>;
                    bold: z.ZodOptional<z.ZodBoolean>;
                    color: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>]>>;
            }, z.core.$strict>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    arm5: z.ZodOptional<z.ZodObject<{
        streetName: z.ZodOptional<z.ZodObject<{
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
        totalTrafficCount: z.ZodOptional<z.ZodObject<{
            kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        incomingTrafficCount: z.ZodOptional<z.ZodObject<{
            kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        outgoingTrafficCount: z.ZodOptional<z.ZodObject<{
            kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        movements: z.ZodArray<z.ZodObject<{
            to: z.ZodLiteral<4 | 6 | 2 | 1 | 3 | 5 | 7 | 8>;
            color: z.ZodOptional<z.ZodString>;
            lineWidth: z.ZodOptional<z.ZodNumber>;
            opacity: z.ZodOptional<z.ZodNumber>;
            showShadow: z.ZodOptional<z.ZodBoolean>;
            shadowWidth: z.ZodOptional<z.ZodNumber>;
            shadowColor: z.ZodOptional<z.ZodString>;
            shadowOpacity: z.ZodOptional<z.ZodNumber>;
            trafficCount: z.ZodObject<{
                kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                    text: z.ZodOptional<z.ZodNumber>;
                    bold: z.ZodOptional<z.ZodBoolean>;
                    color: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>]>>;
                sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                    text: z.ZodOptional<z.ZodNumber>;
                    bold: z.ZodOptional<z.ZodBoolean>;
                    color: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>]>>;
                gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                    text: z.ZodOptional<z.ZodNumber>;
                    bold: z.ZodOptional<z.ZodBoolean>;
                    color: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>]>>;
            }, z.core.$strict>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    arm6: z.ZodOptional<z.ZodObject<{
        streetName: z.ZodOptional<z.ZodObject<{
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
        totalTrafficCount: z.ZodOptional<z.ZodObject<{
            kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        incomingTrafficCount: z.ZodOptional<z.ZodObject<{
            kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        outgoingTrafficCount: z.ZodOptional<z.ZodObject<{
            kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        movements: z.ZodArray<z.ZodObject<{
            to: z.ZodLiteral<4 | 6 | 2 | 1 | 3 | 5 | 7 | 8>;
            color: z.ZodOptional<z.ZodString>;
            lineWidth: z.ZodOptional<z.ZodNumber>;
            opacity: z.ZodOptional<z.ZodNumber>;
            showShadow: z.ZodOptional<z.ZodBoolean>;
            shadowWidth: z.ZodOptional<z.ZodNumber>;
            shadowColor: z.ZodOptional<z.ZodString>;
            shadowOpacity: z.ZodOptional<z.ZodNumber>;
            trafficCount: z.ZodObject<{
                kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                    text: z.ZodOptional<z.ZodNumber>;
                    bold: z.ZodOptional<z.ZodBoolean>;
                    color: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>]>>;
                sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                    text: z.ZodOptional<z.ZodNumber>;
                    bold: z.ZodOptional<z.ZodBoolean>;
                    color: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>]>>;
                gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                    text: z.ZodOptional<z.ZodNumber>;
                    bold: z.ZodOptional<z.ZodBoolean>;
                    color: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>]>>;
            }, z.core.$strict>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    arm7: z.ZodOptional<z.ZodObject<{
        streetName: z.ZodOptional<z.ZodObject<{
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
        totalTrafficCount: z.ZodOptional<z.ZodObject<{
            kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        incomingTrafficCount: z.ZodOptional<z.ZodObject<{
            kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        outgoingTrafficCount: z.ZodOptional<z.ZodObject<{
            kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        movements: z.ZodArray<z.ZodObject<{
            to: z.ZodLiteral<4 | 6 | 2 | 1 | 3 | 5 | 7 | 8>;
            color: z.ZodOptional<z.ZodString>;
            lineWidth: z.ZodOptional<z.ZodNumber>;
            opacity: z.ZodOptional<z.ZodNumber>;
            showShadow: z.ZodOptional<z.ZodBoolean>;
            shadowWidth: z.ZodOptional<z.ZodNumber>;
            shadowColor: z.ZodOptional<z.ZodString>;
            shadowOpacity: z.ZodOptional<z.ZodNumber>;
            trafficCount: z.ZodObject<{
                kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                    text: z.ZodOptional<z.ZodNumber>;
                    bold: z.ZodOptional<z.ZodBoolean>;
                    color: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>]>>;
                sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                    text: z.ZodOptional<z.ZodNumber>;
                    bold: z.ZodOptional<z.ZodBoolean>;
                    color: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>]>>;
                gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                    text: z.ZodOptional<z.ZodNumber>;
                    bold: z.ZodOptional<z.ZodBoolean>;
                    color: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>]>>;
            }, z.core.$strict>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    arm8: z.ZodOptional<z.ZodObject<{
        streetName: z.ZodOptional<z.ZodObject<{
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
        totalTrafficCount: z.ZodOptional<z.ZodObject<{
            kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        incomingTrafficCount: z.ZodOptional<z.ZodObject<{
            kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        outgoingTrafficCount: z.ZodOptional<z.ZodObject<{
            kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        movements: z.ZodArray<z.ZodObject<{
            to: z.ZodLiteral<4 | 6 | 2 | 1 | 3 | 5 | 7 | 8>;
            color: z.ZodOptional<z.ZodString>;
            lineWidth: z.ZodOptional<z.ZodNumber>;
            opacity: z.ZodOptional<z.ZodNumber>;
            showShadow: z.ZodOptional<z.ZodBoolean>;
            shadowWidth: z.ZodOptional<z.ZodNumber>;
            shadowColor: z.ZodOptional<z.ZodString>;
            shadowOpacity: z.ZodOptional<z.ZodNumber>;
            trafficCount: z.ZodObject<{
                kfz: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                    text: z.ZodOptional<z.ZodNumber>;
                    bold: z.ZodOptional<z.ZodBoolean>;
                    color: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>]>>;
                sv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                    text: z.ZodOptional<z.ZodNumber>;
                    bold: z.ZodOptional<z.ZodBoolean>;
                    color: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>]>>;
                gv: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                    text: z.ZodOptional<z.ZodNumber>;
                    bold: z.ZodOptional<z.ZodBoolean>;
                    color: z.ZodOptional<z.ZodString>;
                }, z.core.$strict>]>>;
            }, z.core.$strict>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    scale: z.ZodOptional<z.ZodObject<{
        half: z.ZodNumber;
        max: z.ZodNumber;
    }, z.core.$strict>>;
    lineGap: z.ZodDefault<z.ZodNumber>;
    maxLineWidth: z.ZodDefault<z.ZodNumber>;
    defaultColor: z.ZodOptional<z.ZodString>;
    showShadow: z.ZodDefault<z.ZodBoolean>;
    shadowColor: z.ZodDefault<z.ZodString>;
    shadowOpacity: z.ZodDefault<z.ZodNumber>;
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
        verkehrsartFormel1: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        verkehrsartFormel2: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        verkehrsartFormel3: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
    }, z.core.$strict>>;
}, z.core.$strict>;

export { }


declare global {
    interface HTMLElementTagNameMap {
        "kreuzung-belastungsplan": KreuzungBelastungsplan;
    }
}
