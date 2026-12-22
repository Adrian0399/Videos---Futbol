import React from "react";
import type { Datos } from "../comun/tipos";
import { Actor, actua, type Bocas, type Pose, type PropsActor } from "./actor";
import { ip, type Cam } from "./cosas";

// Lo que usan todas las tomas del motor v2 (estilo estándar de KaibilFootball).

/** f = cuadro dentro de la toma · d = duración · g(seg) = cuadro local de un segundo del audio · F = cuadro global · D = total */
export type K = { f: number; d: number; g: (seg: number) => number; F: number; D: number };
/** t = segundo del audio en que empieza · ent = cómo entra */
export type Toma = { t: number; ent?: "corte" | "latigo" | "zoom" | "flash"; r: (k: K) => React.ReactNode };
export type DefV2 = { id: string; datos: Datos; bocas: Bocas; tomas: Toma[]; /** audio ya mezclado, dentro de public/ */ mezcla: string };
export const TAU = Math.PI * 2;
export const M: React.FC<Omit<PropsActor, "pose"> & { pose?: Pose }> = (p) => <Actor habla {...p} pose={p.pose ?? actua(0, [[0, {}]])} />;
/** Cámara que va de `a` a `b` durante la toma. */
export const cam = (f: number, d: number, a: Partial<Cam>, b: Partial<Cam>): Cam => { const k = ip(f, [0, d], [0, 1], "lin"), q = { x: 0, y: 0, z: 1, r: 0 }; const u = { ...q, ...a }, v = { ...q, ...b }; return { x: u.x + (v.x - u.x) * k, y: u.y + (v.y - u.y) * k, z: u.z + (v.z - u.z) * k, r: u.r + (v.r - u.r) * k }; };
export const temblor = (f: number, a: number) => ({ sx: Math.sin(f * 2.9) * a, sy: Math.cos(f * 3.7) * a });
/** Correr en su lugar: pies y brazos alternados. */
export const corre = (f: number, v = .62): Partial<Pose> => { const a = Math.sin(f * v), b = Math.cos(f * v); return { pi: [325 - a * 190, 2060 - Math.max(0, b) * 190], pd: [620 + a * 190, 2060 - Math.max(0, -b) * 190], mi: [190 + a * 210, 1180 - Math.abs(a) * 120], md: [820 + a * 210, 1180 - Math.abs(a) * 120], tor: 7, dy: -Math.abs(b) * 46 }; };

