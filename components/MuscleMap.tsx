import { exercises } from "@/app/data/exercises";
import { workouts } from "@/app/data/workouts";
import React from "react";

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

export type MuscleId =
    | "chest"
    | "delts"
    | "upper_abs"
    | "lower_abs"
    | "obliques"
    | "biceps"
    | "forearms"
    | "quads"
    | "traps"
    | "upper_back"
    | "rear_delts"
    | "lats"
    | "lower_back"
    | "triceps"
    | "hamstrings"
    | "glutes"
    | "calves";

/**
 * Each muscle takes a single value 0–100.
 * 100 = deepest blue, 0 = unlit.
 * Both sides of bilateral muscles are filled identically.
 */
export interface MuscleMapProps {
    exerciseName?: string;
    preWorkout?: boolean;
    className?: string;
    style?: React.CSSProperties;
}

// ─────────────────────────────────────────────
// Config
// ─────────────────────────────────────────────

const LABELS: Record<MuscleId, string> = {
    chest: "Chest",
    delts: "Delts",
    upper_abs: "Upper Abs",
    lower_abs: "Lower Abs",
    obliques: "Obliques",
    biceps: "Biceps",
    forearms: "Forearms",
    quads: "Quads",
    traps: "Traps",
    upper_back: "Upper Back",
    rear_delts: "Rear Delts",
    lats: "Lats",
    lower_back: "Lower Back",
    triceps: "Triceps",
    hamstrings: "Hamstrings",
    glutes: "Glutes",
    calves: "Calves",
};

const FRONT_MUSCLES: MuscleId[] = [
    "chest", "delts", "upper_abs", "lower_abs",
    "obliques", "biceps", "forearms", "quads",
];

const BACK_MUSCLES: MuscleId[] = [
    "traps", "upper_back", "rear_delts", "lats",
    "lower_back", "triceps", "hamstrings", "glutes", "calves",
];

// ─────────────────────────────────────────────
// Color helpers
// ─────────────────────────────────────────────

function toFill(value: number | undefined): string {
    const v = Math.max(0, Math.min(100, value ?? 0));
    if (v === 0) return "rgba(255,255,255,0.05)";
    const alpha = 0.12 + (v / 100) * 0.82;
    const r = Math.round(30 + (1 - v / 100) * 40);
    const g = Math.round(100 + (v / 100) * 20);
    const b = Math.round(220 + (v / 100) * 35);
    return `rgba(${r},${g},${b},${alpha.toFixed(2)})`;
}

function getValues(name: string) {
    const nums = workouts.find(w => name in w)?.[name] ?? [];

    const muscleIds: Record<MuscleId, number> = {
        chest: 0,
        delts: 0,
        upper_abs: 0,
        lower_abs: 0,
        obliques: 0,
        biceps: 0,
        forearms: 0,
        quads: 0,
        traps: 0,
        upper_back: 0,
        rear_delts: 0,
        lats: 0,
        lower_back: 0,
        triceps: 0,
        hamstrings: 0,
        glutes: 0,
        calves: 0,
    };
    nums.forEach((num) => {
        exercises.forEach((exercise) => {
            if (exercise.id === num) {
                Object.entries(exercise.muscles).forEach(([muscle, value]) => {
                    if (muscle in muscleIds) {
                        muscleIds[muscle as MuscleId] = Math.min(
                            100,
                            muscleIds[muscle as MuscleId] + value * 20
                        );
                    }
                });
            }
        });
    });

    return muscleIds;
}

function toStroke(value: number | undefined): string {
    const v = Math.max(0, Math.min(100, value ?? 0));
    if (v === 0) return "rgba(255,255,255,0.18)";
    return `rgba(120,180,255,${0.4 + (v / 100) * 0.55})`;
}

// ─────────────────────────────────────────────
// Body silhouette  (viewBox 0 0 200 490)
// ─────────────────────────────────────────────

const BODY_SILHOUETTE =
    "M100,8 C88,8 78,18 78,30 C78,42 88,52 100,52 C112,52 122,42 122,30 C122,18 112,8 100,8 Z " +
    "M90,52 L88,68 L78,72 L46,78 C38,82 32,92 32,105 L34,130 C34,138 38,145 44,148 " +
    "L50,215 C50,230 56,240 65,242 L65,258 L80,262 L80,480 L90,480 L90,262 " +
    "L100,260 L110,262 L110,480 L120,480 L120,262 L135,258 L135,242 " +
    "C144,240 150,230 150,215 L156,148 C162,145 166,138 166,130 " +
    "L168,105 C168,92 162,82 154,78 L122,72 L112,68 L110,52 Z";

// ─────────────────────────────────────────────
// Front Muscles
// ─────────────────────────────────────────────

function FrontMuscles({ levels }: { levels: Partial<Record<MuscleId, number>> }) {
    const ml = levels;
    return (
        <g>
            {/* Chest */}
            <path d="M88,88 C74,84 54,96 50,118 C48,132 58,144 88,144 Z"
                fill={toFill(ml.chest)} stroke={toStroke(ml.chest)} strokeWidth="1" />
            <path d="M112,88 C126,84 146,96 150,118 C152,132 142,144 112,144 Z"
                fill={toFill(ml.chest)} stroke={toStroke(ml.chest)} strokeWidth="1" />

            {/* Delts (anterior) */}
            <path d="M52,74 C38,76 30,90 34,112 C38,126 50,128 58,118 C62,105 58,80 52,74 Z"
                fill={toFill(ml.delts)} stroke={toStroke(ml.delts)} strokeWidth="1" />
            <path d="M148,74 C162,76 170,90 166,112 C162,126 150,128 142,118 C138,105 142,80 148,74 Z"
                fill={toFill(ml.delts)} stroke={toStroke(ml.delts)} strokeWidth="1" />

            {/* Biceps */}
            <path d="M36,128 C28,132 24,156 28,178 C32,190 44,192 52,184 C58,174 56,150 50,134 C46,126 40,124 36,128 Z"
                fill={toFill(ml.biceps)} stroke={toStroke(ml.biceps)} strokeWidth="1" />
            <path d="M164,128 C172,132 176,156 172,178 C168,190 156,192 148,184 C142,174 144,150 150,134 C154,126 160,124 164,128 Z"
                fill={toFill(ml.biceps)} stroke={toStroke(ml.biceps)} strokeWidth="1" />

            {/* Forearms */}
            <path d="M30,182 C24,186 22,210 26,235 C29,248 38,250 46,244 C52,235 50,210 46,188 C42,178 34,178 30,182 Z"
                fill={toFill(ml.forearms)} stroke={toStroke(ml.forearms)} strokeWidth="1" />
            <path d="M170,182 C176,186 178,210 174,235 C171,248 162,250 154,244 C148,235 150,210 154,188 C158,178 166,178 170,182 Z"
                fill={toFill(ml.forearms)} stroke={toStroke(ml.forearms)} strokeWidth="1" />

            {/* Upper Abs */}
            <path d="M84,148 L116,148 L116,178 L84,178 Z"
                fill={toFill(ml.upper_abs)} stroke={toStroke(ml.upper_abs)} strokeWidth="1" />
            <line x1="100" y1="148" x2="100" y2="178" stroke="rgba(0,0,0,0.22)" strokeWidth="1" />

            {/* Lower Abs */}
            <path d="M84,179 L116,179 C116,179 118,192 116,202 C114,208 108,212 100,212 C92,212 86,208 84,202 C82,192 84,179 84,179 Z"
                fill={toFill(ml.lower_abs)} stroke={toStroke(ml.lower_abs)} strokeWidth="1" />
            <line x1="100" y1="179" x2="100" y2="212" stroke="rgba(0,0,0,0.22)" strokeWidth="1" />

            {/* Obliques */}
            <path d="M62,150 C54,155 50,172 52,200 C54,215 63,222 74,220 L80,202 L80,150 Z"
                fill={toFill(ml.obliques)} stroke={toStroke(ml.obliques)} strokeWidth="1" />
            <path d="M138,150 C146,155 150,172 148,200 C146,215 137,222 126,220 L120,202 L120,150 Z"
                fill={toFill(ml.obliques)} stroke={toStroke(ml.obliques)} strokeWidth="1" />

            {/* Quads */}
            <path d="M66,264 C58,268 54,292 56,338 C58,356 68,364 80,360 C90,356 92,336 90,308 C88,280 82,262 66,264 Z"
                fill={toFill(ml.quads)} stroke={toStroke(ml.quads)} strokeWidth="1" />
            <path d="M134,264 C142,268 146,292 144,338 C142,356 132,364 120,360 C110,356 108,336 110,308 C112,280 118,262 134,264 Z"
                fill={toFill(ml.quads)} stroke={toStroke(ml.quads)} strokeWidth="1" />

            {/* Ghost calves on front */}
            <path d="M68,368 C62,374 60,398 64,432 C66,445 74,448 82,444 C88,438 87,412 84,384 C81,370 74,364 68,368 Z"
                fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
            <path d="M132,368 C138,374 140,398 136,432 C134,445 126,448 118,444 C112,438 113,412 116,384 C119,370 126,364 132,368 Z"
                fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
        </g>
    );
}

// ─────────────────────────────────────────────
// Back Muscles
// ─────────────────────────────────────────────

function BackMuscles({ levels }: { levels: Partial<Record<MuscleId, number>> }) {
    const ml = levels;
    return (
        <g>
            {/* Traps */}
            <path d="M72,68 C58,74 46,86 46,108 C46,122 58,128 84,124 L100,130 L116,124 C142,128 154,122 154,108 C154,86 142,74 128,68 L100,58 Z"
                fill={toFill(ml.traps)} stroke={toStroke(ml.traps)} strokeWidth="1" />

            {/* Rear Delts */}
            <path d="M46,80 C32,84 28,102 34,124 C38,136 50,138 58,128 C64,116 60,88 46,80 Z"
                fill={toFill(ml.rear_delts)} stroke={toStroke(ml.rear_delts)} strokeWidth="1" />
            <path d="M154,80 C168,84 172,102 166,124 C162,136 150,138 142,128 C136,116 140,88 154,80 Z"
                fill={toFill(ml.rear_delts)} stroke={toStroke(ml.rear_delts)} strokeWidth="1" />

            {/* Triceps */}
            <path d="M36,130 C28,135 24,160 28,184 C32,196 44,198 52,190 C58,180 56,155 50,138 C46,128 40,126 36,130 Z"
                fill={toFill(ml.triceps)} stroke={toStroke(ml.triceps)} strokeWidth="1" />
            <path d="M164,130 C172,135 176,160 172,184 C168,196 156,198 148,190 C142,180 144,155 150,138 C154,128 160,126 164,130 Z"
                fill={toFill(ml.triceps)} stroke={toStroke(ml.triceps)} strokeWidth="1" />

            {/* Upper Back */}
            <path d="M84,128 C80,130 80,148 84,165 L100,168 L116,165 C120,148 120,130 116,128 Z"
                fill={toFill(ml.upper_back)} stroke={toStroke(ml.upper_back)} strokeWidth="1" />

            {/* Lats */}
            <path d="M54,112 C44,120 42,150 48,185 C52,200 64,206 78,200 L82,165 L82,112 Z"
                fill={toFill(ml.lats)} stroke={toStroke(ml.lats)} strokeWidth="1" />
            <path d="M146,112 C156,120 158,150 152,185 C148,200 136,206 122,200 L118,165 L118,112 Z"
                fill={toFill(ml.lats)} stroke={toStroke(ml.lats)} strokeWidth="1" />

            {/* Lower Back */}
            <path d="M86,170 C82,174 80,192 82,225 C83,234 90,238 100,238 C110,238 117,234 118,225 C120,192 118,174 114,170 Z"
                fill={toFill(ml.lower_back)} stroke={toStroke(ml.lower_back)} strokeWidth="1" />
            <line x1="100" y1="170" x2="100" y2="238" stroke="rgba(0,0,0,0.2)" strokeWidth="1" />

            {/* Glutes */}
            <path d="M66,244 C58,250 54,272 60,302 C64,318 76,324 90,318 L100,306 L100,252 C92,242 76,238 66,244 Z"
                fill={toFill(ml.glutes)} stroke={toStroke(ml.glutes)} strokeWidth="1" />
            <path d="M134,244 C142,250 146,272 140,302 C136,318 124,324 110,318 L100,306 L100,252 C108,242 124,238 134,244 Z"
                fill={toFill(ml.glutes)} stroke={toStroke(ml.glutes)} strokeWidth="1" />

            {/* Hamstrings */}
            <path d="M66,322 C58,328 55,355 60,390 C64,406 74,412 86,406 C94,398 93,370 90,346 C87,328 76,318 66,322 Z"
                fill={toFill(ml.hamstrings)} stroke={toStroke(ml.hamstrings)} strokeWidth="1" />
            <path d="M134,322 C142,328 145,355 140,390 C136,406 126,412 114,406 C106,398 107,370 110,346 C113,328 124,318 134,322 Z"
                fill={toFill(ml.hamstrings)} stroke={toStroke(ml.hamstrings)} strokeWidth="1" />

            {/* Calves */}
            <path d="M64,414 C58,422 56,448 62,468 C65,480 74,482 82,476 C88,468 87,442 84,420 C80,408 70,408 64,414 Z"
                fill={toFill(ml.calves)} stroke={toStroke(ml.calves)} strokeWidth="1" />
            <path d="M136,414 C142,422 144,448 138,468 C135,480 126,482 118,476 C112,468 113,442 116,420 C120,408 130,408 136,414 Z"
                fill={toFill(ml.calves)} stroke={toStroke(ml.calves)} strokeWidth="1" />
        </g>
    );
}

// ─────────────────────────────────────────────
// Level Badge
// ─────────────────────────────────────────────

function LevelBadge({ value }: { value: number }) {
    const v = Math.max(0, Math.min(100, value));
    const r = Math.round(30 + (1 - v / 100) * 40);
    const g = Math.round(100 + (v / 100) * 20);
    const b = Math.round(220 + (v / 100) * 35);
    const alpha = v === 0 ? 0.15 : 0.18 + (v / 100) * 0.82;
    return (
        <span style={{
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            minWidth: 38, height: 22, borderRadius: 4,
            background: v === 0 ? "rgba(255,255,255,0.07)" : `rgba(${r},${g},${b},${alpha})`,
            border: v === 0 ? "1px solid rgba(255,255,255,0.2)" : `1px solid rgba(${r},${g},${b},0.8)`,
            fontFamily: "'JetBrains Mono','Fira Mono','Courier New',monospace",
            fontSize: 11, fontWeight: 700,
            color: v === 0 ? "rgba(255,255,255,0.35)" : `rgba(${Math.min(r + 80, 255)},${Math.min(g + 60, 255)},255,1)`,
            letterSpacing: "0.03em", padding: "0 5px",
        }}>
            {v}
        </span>
    );
}

// ─────────────────────────────────────────────
// Muscle Row
// ─────────────────────────────────────────────

function MuscleRow({ id, value }: { id: MuscleId; value: number | undefined }) {
    const v = value ?? 0;
    return (
        <div style={{
            display: "flex", alignItems: "center", gap: 8,
            padding: "5px 10px", borderRadius: 6,
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.07)",
            minWidth: 180,
        }}>
            <span style={{
                width: 6, height: 6, borderRadius: "50%", flexShrink: 0,
                background: v > 0
                    ? `rgba(100,180,255,${0.3 + (v / 100) * 0.7})`
                    : "rgba(255,255,255,0.2)",
            }} />
            <span style={{
                fontFamily: "'DM Sans','Segoe UI',sans-serif",
                fontSize: 11, color: "rgba(255,255,255,0.55)",
                letterSpacing: "0.04em", textTransform: "uppercase",
                flex: 1,
            }}>
                {LABELS[id]}
            </span>
            <LevelBadge value={v} />
        </div>
    );
}

// ─────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────

export function MuscleMap({ exerciseName = "", className, style }: MuscleMapProps) {
    return (
        <div className={className} style={{
            display: "inline-flex", flexDirection: "column", gap: 20,
            background: "#0b0f1a", borderRadius: 16, padding: 24,
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 24px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(56,139,253,0.06)",
            fontFamily: "'DM Sans','Segoe UI',sans-serif",
            ...style,
        }}>

            {/* Header */}
            <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(255,255,255,0.85)" }}>
                    Muscle Map
                </span>
                <span style={{ fontSize: 10, letterSpacing: "0.08em", color: "rgba(100,160,255,0.6)", textTransform: "uppercase" }}>
                    Activation · 0–100
                </span>
            </div>

            {/* Body views */}
            <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                {(["Front", "Back"] as const).map((view) => (
                    <div key={view} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                        <span style={{ fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)" }}>
                            {view}
                        </span>
                        <svg viewBox="0 0 200 490" width={160} height={390} style={{ overflow: "visible" }} xmlns="http://www.w3.org/2000/svg">
                            <defs>
                                <filter id={`glow-${view}`}>
                                    <feGaussianBlur stdDeviation="2.5" result="blur" />
                                    <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                                </filter>
                            </defs>
                            <path d={BODY_SILHOUETTE} fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.2" />
                            <g filter={`url(#glow-${view})`}>
                                {view === "Front"
                                    ? <FrontMuscles levels={getValues(exerciseName)} />
                                    : <BackMuscles levels={getValues(exerciseName)} />}
                            </g>
                        </svg>
                    </div>
                ))}
            </div>

            {/* Divider */}
            <div style={{ height: 1, background: "rgba(255,255,255,0.07)", margin: "0 -4px" }} />

            {/* Muscle rows */}
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                {([
                    { label: "Front muscles", ids: FRONT_MUSCLES },
                    { label: "Back muscles", ids: BACK_MUSCLES },
                ] as const).map(({ label, ids }) => (
                    <div key={label}>
                        <div style={{ fontSize: 9, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(100,160,255,0.5)", marginBottom: 8, paddingLeft: 2 }}>
                            {label}
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 5 }}>
                            {ids.map((id) => <MuscleRow key={id} id={id} value={getValues(exerciseName)[id]} />)}
                        </div>
                    </div>
                ))}
            </div>

            {/* Legend */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, paddingTop: 4 }}>
                <div style={{ display: "flex", gap: 2, alignItems: "center" }}>
                    {[0, 20, 40, 60, 80, 100].map((v) => {
                        const r = Math.round(30 + (1 - v / 100) * 40);
                        const g = Math.round(100 + (v / 100) * 20);
                        const b = Math.round(220 + (v / 100) * 35);
                        const alpha = v === 0 ? 0.12 : 0.15 + (v / 100) * 0.8;
                        return <div key={v} style={{ width: 14, height: 8, borderRadius: 2, background: v === 0 ? "rgba(255,255,255,0.07)" : `rgba(${r},${g},${b},${alpha})` }} />;
                    })}
                </div>
                <span style={{ fontSize: 9, color: "rgba(255,255,255,0.25)", letterSpacing: "0.06em" }}>0 ──── 100 activation</span>
            </div>
        </div>
    );
}

export default MuscleMap;

// ─────────────────────────────────────────────
// Usage example
//
// import { MuscleMap } from './MuscleMap';
//
// <MuscleMap
//   muscleLevels={{
//
// />
// ─────────────────────────────────────────────