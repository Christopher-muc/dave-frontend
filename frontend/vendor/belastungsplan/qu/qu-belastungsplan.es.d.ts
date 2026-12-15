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

export declare const KNOTENARM_NUMBERS: readonly [1, 2, 3, 4, 5, 6, 7, 8];

export declare const QU_ALLOWED_MOVEMENTS: {
    readonly 1: readonly [readonly ["W", "O"], readonly ["O", "W"]];
    readonly 2: readonly [readonly ["N", "S"], readonly ["S", "N"]];
    readonly 3: readonly [readonly ["W", "O"], readonly ["O", "W"]];
    readonly 4: readonly [readonly ["N", "S"], readonly ["S", "N"]];
    readonly 5: readonly [readonly ["NW", "SO"], readonly ["SO", "NW"]];
    readonly 6: readonly [readonly ["NO", "SW"], readonly ["SW", "NO"]];
    readonly 7: readonly [readonly ["NW", "SO"], readonly ["SO", "NW"]];
    readonly 8: readonly [readonly ["NO", "SW"], readonly ["SW", "NO"]];
};

export declare interface QuBelastungsplan extends HTMLElement, z.input<typeof QuSchema> {
    exportSvg(): Blob;
}

export declare interface QuClickableBelastungsplan extends HTMLElement, z.input<typeof QuClickableSchema> {
    exportSvg(): Blob;
    setColor(id: string, color: string): void;
    setActive(id: string, active: boolean, activeColor: string, inactiveColor: string): void;
}

export declare const QuClickableSchema: z.ZodObject<{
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
        movements: z.ZodPrefault<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            active: z.ZodDefault<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
            from: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
            to: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
        }, z.core.$strict>, z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            active: z.ZodDefault<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
            from: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
            to: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
        }, z.core.$strict>]>>>;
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
        movements: z.ZodPrefault<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            active: z.ZodDefault<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
            from: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
            to: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
        }, z.core.$strict>, z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            active: z.ZodDefault<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
            from: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
            to: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
        }, z.core.$strict>]>>>;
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
        movements: z.ZodPrefault<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            active: z.ZodDefault<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
            from: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
            to: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
        }, z.core.$strict>, z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            active: z.ZodDefault<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
            from: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
            to: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
        }, z.core.$strict>]>>>;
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
        movements: z.ZodPrefault<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            active: z.ZodDefault<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
            from: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
            to: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
        }, z.core.$strict>, z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            active: z.ZodDefault<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
            from: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
            to: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
        }, z.core.$strict>]>>>;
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
        movements: z.ZodPrefault<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            active: z.ZodDefault<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
            from: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
            to: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
        }, z.core.$strict>, z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            active: z.ZodDefault<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
            from: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
            to: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
        }, z.core.$strict>]>>>;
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
        movements: z.ZodPrefault<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            active: z.ZodDefault<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
            from: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
            to: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
        }, z.core.$strict>, z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            active: z.ZodDefault<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
            from: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
            to: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
        }, z.core.$strict>]>>>;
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
        movements: z.ZodPrefault<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            active: z.ZodDefault<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
            from: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
            to: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
        }, z.core.$strict>, z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            active: z.ZodDefault<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
            from: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
            to: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
        }, z.core.$strict>]>>>;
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
        movements: z.ZodPrefault<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            active: z.ZodDefault<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
            from: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
            to: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
        }, z.core.$strict>, z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            active: z.ZodDefault<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
            from: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
            to: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
        }, z.core.$strict>]>>>;
    }, z.core.$strict>>;
}, z.core.$strict>;

export declare const QuSchema: z.ZodObject<{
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
        totalTrafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        movements: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            stroke: z.ZodOptional<z.ZodString>;
            trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            from: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
            to: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
        }, z.core.$strict>, z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            stroke: z.ZodOptional<z.ZodString>;
            trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            from: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
            to: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
        }, z.core.$strict>]>>;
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
        totalTrafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        movements: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            stroke: z.ZodOptional<z.ZodString>;
            trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            from: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
            to: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
        }, z.core.$strict>, z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            stroke: z.ZodOptional<z.ZodString>;
            trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            from: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
            to: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
        }, z.core.$strict>]>>;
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
        totalTrafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        movements: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            stroke: z.ZodOptional<z.ZodString>;
            trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            from: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
            to: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
        }, z.core.$strict>, z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            stroke: z.ZodOptional<z.ZodString>;
            trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            from: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
            to: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
        }, z.core.$strict>]>>;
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
        totalTrafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        movements: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            stroke: z.ZodOptional<z.ZodString>;
            trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            from: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
            to: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
        }, z.core.$strict>, z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            stroke: z.ZodOptional<z.ZodString>;
            trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            from: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
            to: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
        }, z.core.$strict>]>>;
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
        totalTrafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        movements: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            stroke: z.ZodOptional<z.ZodString>;
            trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            from: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
            to: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
        }, z.core.$strict>, z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            stroke: z.ZodOptional<z.ZodString>;
            trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            from: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
            to: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
        }, z.core.$strict>]>>;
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
        totalTrafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        movements: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            stroke: z.ZodOptional<z.ZodString>;
            trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            from: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
            to: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
        }, z.core.$strict>, z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            stroke: z.ZodOptional<z.ZodString>;
            trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            from: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
            to: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
        }, z.core.$strict>]>>;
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
        totalTrafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        movements: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            stroke: z.ZodOptional<z.ZodString>;
            trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            from: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
            to: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
        }, z.core.$strict>, z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            stroke: z.ZodOptional<z.ZodString>;
            trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            from: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
            to: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
        }, z.core.$strict>]>>;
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
        totalTrafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
            text: z.ZodOptional<z.ZodNumber>;
            bold: z.ZodOptional<z.ZodBoolean>;
            color: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>>;
        movements: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            stroke: z.ZodOptional<z.ZodString>;
            trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            from: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
            to: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
        }, z.core.$strict>, z.ZodObject<{
            visible: z.ZodDefault<z.ZodBoolean>;
            stroke: z.ZodOptional<z.ZodString>;
            trafficCount: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodObject<{
                text: z.ZodOptional<z.ZodNumber>;
                bold: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>]>>;
            from: z.ZodLiteral<"S" | "O" | "SW" | "SO">;
            to: z.ZodLiteral<"N" | "W" | "NW" | "NO">;
        }, z.core.$strict>]>>;
    }, z.core.$strict>>;
}, z.core.$strict>;

export { }


declare global {
    interface HTMLElementTagNameMap {
        "qu-belastungsplan": QuBelastungsplan;
        "qu-belastungsplan-clickable": QuClickableBelastungsplan;
    }
}
