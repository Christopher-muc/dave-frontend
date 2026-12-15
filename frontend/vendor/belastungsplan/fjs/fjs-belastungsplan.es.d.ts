import { z } from 'zod';

/** Benannte Himmelsrichtungen mit den bisherigen Kürzeln in den Props. */
export declare const CompassDirection: {
    readonly North: "N";
    readonly South: "S";
    readonly East: "O";
    readonly West: "W";
    readonly Northwest: "NW";
    readonly Northeast: "NO";
    readonly Southwest: "SW";
    readonly Southeast: "SO";
};

export declare type CompassDirection = (typeof CompassDirection)[keyof typeof CompassDirection];

export declare const FJS_ALLOWED_SIDES: {
    readonly 1: readonly ["W", "O"];
    readonly 2: readonly ["N", "S"];
    readonly 3: readonly ["W", "O"];
    readonly 4: readonly ["N", "S"];
    readonly 5: readonly ["NW", "SO"];
    readonly 6: readonly ["NO", "SW"];
    readonly 7: readonly ["NW", "SO"];
    readonly 8: readonly ["NO", "SW"];
};

export declare const FJS_DIRECTIONS: readonly [FjsDirection.Incoming, FjsDirection.Outgoing];

export declare interface FjsBelastungsplan extends HTMLElement, z.input<typeof FjsSchema> {
    exportSvg(): Blob;
}

export declare interface FjsClickableBelastungsplan extends HTMLElement, z.input<typeof FjsClickableSchema> {
    exportSvg(): Blob;
    setColor(id: string, color: string): void;
    setActive(id: string, active: boolean, activeColor: string, inactiveColor: string): void;
}

export declare const FjsClickableSchema: z.ZodObject<{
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
    size: z.ZodDefault<z.ZodString>;
    showNorthArrow: z.ZodDefault<z.ZodBoolean>;
    centerColor: z.ZodDefault<z.ZodString>;
    armColor: z.ZodDefault<z.ZodString>;
    inactiveArmColor: z.ZodDefault<z.ZodString>;
    activeMovementColor: z.ZodDefault<z.ZodString>;
    inactiveMovementColor: z.ZodDefault<z.ZodString>;
    arm1: z.ZodPrefault<z.ZodObject<{
        visible: z.ZodDefault<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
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
        active: z.ZodDefault<z.ZodBoolean>;
        movements: z.ZodPrefault<z.ZodArray<z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            active: z.ZodDefault<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
            compassDirection: z.ZodEnum<{
                O: "O";
                W: "W";
            }>;
            direction: z.ZodEnum<typeof FjsDirection>;
        }, z.core.$strict>>>;
    }, z.core.$strict>>;
    arm2: z.ZodPrefault<z.ZodObject<{
        visible: z.ZodDefault<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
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
        active: z.ZodDefault<z.ZodBoolean>;
        movements: z.ZodPrefault<z.ZodArray<z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            active: z.ZodDefault<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
            compassDirection: z.ZodEnum<{
                N: "N";
                S: "S";
            }>;
            direction: z.ZodEnum<typeof FjsDirection>;
        }, z.core.$strict>>>;
    }, z.core.$strict>>;
    arm3: z.ZodPrefault<z.ZodObject<{
        visible: z.ZodDefault<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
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
        active: z.ZodDefault<z.ZodBoolean>;
        movements: z.ZodPrefault<z.ZodArray<z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            active: z.ZodDefault<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
            compassDirection: z.ZodEnum<{
                O: "O";
                W: "W";
            }>;
            direction: z.ZodEnum<typeof FjsDirection>;
        }, z.core.$strict>>>;
    }, z.core.$strict>>;
    arm4: z.ZodPrefault<z.ZodObject<{
        visible: z.ZodDefault<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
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
        active: z.ZodDefault<z.ZodBoolean>;
        movements: z.ZodPrefault<z.ZodArray<z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            active: z.ZodDefault<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
            compassDirection: z.ZodEnum<{
                N: "N";
                S: "S";
            }>;
            direction: z.ZodEnum<typeof FjsDirection>;
        }, z.core.$strict>>>;
    }, z.core.$strict>>;
    arm5: z.ZodPrefault<z.ZodObject<{
        visible: z.ZodDefault<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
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
        active: z.ZodDefault<z.ZodBoolean>;
        movements: z.ZodPrefault<z.ZodArray<z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            active: z.ZodDefault<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
            compassDirection: z.ZodEnum<{
                NW: "NW";
                SO: "SO";
            }>;
            direction: z.ZodEnum<typeof FjsDirection>;
        }, z.core.$strict>>>;
    }, z.core.$strict>>;
    arm6: z.ZodPrefault<z.ZodObject<{
        visible: z.ZodDefault<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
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
        active: z.ZodDefault<z.ZodBoolean>;
        movements: z.ZodPrefault<z.ZodArray<z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            active: z.ZodDefault<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
            compassDirection: z.ZodEnum<{
                NO: "NO";
                SW: "SW";
            }>;
            direction: z.ZodEnum<typeof FjsDirection>;
        }, z.core.$strict>>>;
    }, z.core.$strict>>;
    arm7: z.ZodPrefault<z.ZodObject<{
        visible: z.ZodDefault<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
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
        active: z.ZodDefault<z.ZodBoolean>;
        movements: z.ZodPrefault<z.ZodArray<z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            active: z.ZodDefault<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
            compassDirection: z.ZodEnum<{
                NW: "NW";
                SO: "SO";
            }>;
            direction: z.ZodEnum<typeof FjsDirection>;
        }, z.core.$strict>>>;
    }, z.core.$strict>>;
    arm8: z.ZodPrefault<z.ZodObject<{
        visible: z.ZodDefault<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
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
        active: z.ZodDefault<z.ZodBoolean>;
        movements: z.ZodPrefault<z.ZodArray<z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            active: z.ZodDefault<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
            compassDirection: z.ZodEnum<{
                NO: "NO";
                SW: "SW";
            }>;
            direction: z.ZodEnum<typeof FjsDirection>;
        }, z.core.$strict>>>;
    }, z.core.$strict>>;
}, z.core.$strict>;

export declare enum FjsDirection {
    Incoming = "EIN",
    Outgoing = "AUS"
}

export declare const FjsSchema: z.ZodObject<{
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
    centerColor: z.ZodOptional<z.ZodString>;
    armColor: z.ZodOptional<z.ZodString>;
    arm1: z.ZodOptional<z.ZodObject<{
        visible: z.ZodDefault<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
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
        movements: z.ZodArray<z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            compassDirection: z.ZodEnum<{
                O: "O";
                W: "W";
            }>;
            direction: z.ZodEnum<typeof FjsDirection>;
            color: z.ZodOptional<z.ZodString>;
            trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        totalTrafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        trafficCountsBySide: z.ZodOptional<z.ZodRecord<z.ZodEnum<{
            O: "O";
            W: "W";
        }> & z.core.$partial, z.ZodNumber>>;
    }, z.core.$strict>>;
    arm2: z.ZodOptional<z.ZodObject<{
        visible: z.ZodDefault<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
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
        movements: z.ZodArray<z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            compassDirection: z.ZodEnum<{
                N: "N";
                S: "S";
            }>;
            direction: z.ZodEnum<typeof FjsDirection>;
            color: z.ZodOptional<z.ZodString>;
            trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        totalTrafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        trafficCountsBySide: z.ZodOptional<z.ZodRecord<z.ZodEnum<{
            N: "N";
            S: "S";
        }> & z.core.$partial, z.ZodNumber>>;
    }, z.core.$strict>>;
    arm3: z.ZodOptional<z.ZodObject<{
        visible: z.ZodDefault<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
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
        movements: z.ZodArray<z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            compassDirection: z.ZodEnum<{
                O: "O";
                W: "W";
            }>;
            direction: z.ZodEnum<typeof FjsDirection>;
            color: z.ZodOptional<z.ZodString>;
            trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        totalTrafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        trafficCountsBySide: z.ZodOptional<z.ZodRecord<z.ZodEnum<{
            O: "O";
            W: "W";
        }> & z.core.$partial, z.ZodNumber>>;
    }, z.core.$strict>>;
    arm4: z.ZodOptional<z.ZodObject<{
        visible: z.ZodDefault<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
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
        movements: z.ZodArray<z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            compassDirection: z.ZodEnum<{
                N: "N";
                S: "S";
            }>;
            direction: z.ZodEnum<typeof FjsDirection>;
            color: z.ZodOptional<z.ZodString>;
            trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        totalTrafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        trafficCountsBySide: z.ZodOptional<z.ZodRecord<z.ZodEnum<{
            N: "N";
            S: "S";
        }> & z.core.$partial, z.ZodNumber>>;
    }, z.core.$strict>>;
    arm5: z.ZodOptional<z.ZodObject<{
        visible: z.ZodDefault<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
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
        movements: z.ZodArray<z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            compassDirection: z.ZodEnum<{
                NW: "NW";
                SO: "SO";
            }>;
            direction: z.ZodEnum<typeof FjsDirection>;
            color: z.ZodOptional<z.ZodString>;
            trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        totalTrafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        trafficCountsBySide: z.ZodOptional<z.ZodRecord<z.ZodEnum<{
            NW: "NW";
            SO: "SO";
        }> & z.core.$partial, z.ZodNumber>>;
    }, z.core.$strict>>;
    arm6: z.ZodOptional<z.ZodObject<{
        visible: z.ZodDefault<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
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
        movements: z.ZodArray<z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            compassDirection: z.ZodEnum<{
                NO: "NO";
                SW: "SW";
            }>;
            direction: z.ZodEnum<typeof FjsDirection>;
            color: z.ZodOptional<z.ZodString>;
            trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        totalTrafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        trafficCountsBySide: z.ZodOptional<z.ZodRecord<z.ZodEnum<{
            NO: "NO";
            SW: "SW";
        }> & z.core.$partial, z.ZodNumber>>;
    }, z.core.$strict>>;
    arm7: z.ZodOptional<z.ZodObject<{
        visible: z.ZodDefault<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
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
        movements: z.ZodArray<z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            compassDirection: z.ZodEnum<{
                NW: "NW";
                SO: "SO";
            }>;
            direction: z.ZodEnum<typeof FjsDirection>;
            color: z.ZodOptional<z.ZodString>;
            trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        totalTrafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        trafficCountsBySide: z.ZodOptional<z.ZodRecord<z.ZodEnum<{
            NW: "NW";
            SO: "SO";
        }> & z.core.$partial, z.ZodNumber>>;
    }, z.core.$strict>>;
    arm8: z.ZodOptional<z.ZodObject<{
        visible: z.ZodDefault<z.ZodBoolean>;
        color: z.ZodOptional<z.ZodString>;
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
        movements: z.ZodArray<z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            compassDirection: z.ZodEnum<{
                NO: "NO";
                SW: "SW";
            }>;
            direction: z.ZodEnum<typeof FjsDirection>;
            color: z.ZodOptional<z.ZodString>;
            trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
        }, z.core.$strict>>;
        totalTrafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        trafficCountsBySide: z.ZodOptional<z.ZodRecord<z.ZodEnum<{
            NO: "NO";
            SW: "SW";
        }> & z.core.$partial, z.ZodNumber>>;
    }, z.core.$strict>>;
}, z.core.$strict>;

export { }


declare global {
    interface HTMLElementTagNameMap {
        "fjs-belastungsplan": FjsBelastungsplan;
        "fjs-belastungsplan-clickable": FjsClickableBelastungsplan;
    }
}
