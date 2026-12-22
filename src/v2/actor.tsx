import React, { createContext, useContext } from "react";
import { useCurrentFrame } from "remotion";

// Actor plátano: calcado de la imagen de la marca (medidas 1020×2274) y articulado:
// brazos y piernas con codo/rodilla, manos con dedos, cejas, párpados, mirada y boca por letra.
// Con el mismo esqueleto salen los demás personajes (abuelo, cronista, diseñador, retro, morro, mamador).

const B = "#15110d";
/** Desfase del reloj de los movimientos continuos (en la última toma vale -D: así el final empalma con el inicio). */
export const RelojCtx = createContext(0);
/** Bocas de la voz del reel, cuadro por cuadro (las hace utilidades/bocas.py). */
export type Bocas = { b: number[][]; v: number[] };
export const BocasCtx = createContext<Bocas>({ b: [[0, .6, 0]], v: [0] });
export type Animo = "picaro" | "feliz" | "sorpresa" | "enojado" | "asco" | "triste" | "risa" | "mareado" | "dormido" | "dolor" | "serio";
export type Mano = "puno" | "abierta" | "apunta" | "pulgar" | "agarra" | "palma";
export type Tipo = "marca" | "abuelo" | "cronista" | "disenador" | "retro" | "morro" | "mamador";

/** Todo en medidas del dibujo. Manos y pies: a dónde llegan (el codo y la rodilla se doblan solos). */
export type Pose = {
  mi: [number, number]; md: [number, number]; pi: [number, number]; pd: [number, number];
  ri: number; rd: number;            // giro de cada mano (grados, 0 = dedos arriba)
  cab: number; tor: number;          // cabeza y torso (grados)
  giro: number;                      // cara: -1 izquierda … 1 derecha
  mx: number; my: number;            // mirada
  dy: number; sq: number;            // salto y aplastado
  codoI: number; codoD: number;      // hacia dónde dobla cada codo (1 / -1)
};
export const BASE: Pose = {
  mi: [150, 1430], md: [880, 1430], pi: [285, 2060], pd: [690, 2060], ri: 180, rd: 180, cab: 0, tor: 0, giro: 0, mx: 0, my: 0, dy: 0, sq: 0, codoI: 1, codoD: 1,
};
type Clave = [number, Partial<Pose>];
const suave = (t: number) => { const c = 1.4; const u = t - 1; return t <= 0 ? 0 : t >= 1 ? 1 : 1 + (c + 1) * u * u * u + c * u * u; };
/** Pose en el cuadro f: claves [cuadro en que empieza el movimiento, pose]. Tarda `dur` cuadros en llegar, con rebote. */
export const actua = (f: number, claves: Clave[], dur = 9): Pose => {
  let p: Pose = { ...BASE, ...claves[0][1] };
  for (const [t0, meta] of claves.slice(1)) {
    const k = suave((f - t0) / dur);
    if (k === 0) continue;
    const q: Pose = { ...p };
    for (const c of Object.keys(meta) as (keyof Pose)[]) {
      const a = p[c] as number | [number, number], b = meta[c] as number | [number, number];
      (q as Record<string, unknown>)[c] = Array.isArray(a) ? [a[0] + ((b as number[])[0] - a[0]) * k, a[1] + ((b as number[])[1] - a[1]) * k] : a + ((b as number) - a) * k;
    }
    p = q;
  }
  return p;
};

type Piel = { base: string; som: string; luz: string; som2: string };
const PIEL: Record<Tipo, Piel> = {
  marca: { base: "#fbcf22", som: "#e59a14", luz: "#ffe768", som2: "#c4750d" },
  abuelo: { base: "#e8b53a", som: "#bb7a1f", luz: "#f4d272", som2: "#8f5614" },
  cronista: { base: "#f7c62b", som: "#d98d17", luz: "#ffe06a", som2: "#b56c10" },
  disenador: { base: "#ffdc62", som: "#e3a736", luz: "#fff0a4", som2: "#c1832a" },
  retro: { base: "#d9c23c", som: "#a68c1d", luz: "#efe07c", som2: "#7d6a14" },
  morro: { base: "#ffd93b", som: "#eaa421", luz: "#fff08a", som2: "#cc8316" },
  mamador: { base: "#c9d154", som: "#93a02c", luz: "#e4ea92", som2: "#6f7b1c" },
};
type Ropa = { torso: string; torsoS: string; torsoL: string; manga: string; puno: string; larga: boolean; short: string; shortS: string; largo: number; zapato: string; zapatoS: string; vivo: string };
const ROPA: Record<Tipo, Ropa> = {
  marca: { torso: "#f7e27c", torsoS: "#d3ad48", torsoL: "#fff2a8", manga: "#f7e27c", puno: "#1d3d63", larga: false, short: "#1d3d63", shortS: "#122743", largo: .42, zapato: "#f7f5ef", zapatoS: "#c9c6bd", vivo: "#d5a021" },
  abuelo: { torso: "#8a5a3c", torsoS: "#5f3a25", torsoL: "#a9744f", manga: "#8a5a3c", puno: "#5f3a25", larga: true, short: "#5b5f6b", shortS: "#3e414b", largo: .93, zapato: "#7b3b2a", zapatoS: "#542519", vivo: "#e6c9a0" },
  cronista: { torso: "#27457c", torsoS: "#172b52", torsoL: "#3a60a3", manga: "#27457c", puno: "#f3f3f3", larga: true, short: "#27457c", shortS: "#172b52", largo: .95, zapato: "#2a1c16", zapatoS: "#120b08", vivo: "#5a4034" },
  disenador: { torso: "#2c2f36", torsoS: "#16181c", torsoL: "#4a4e59", manga: "#2c2f36", puno: "#16181c", larga: true, short: "#8e8f94", shortS: "#64656a", largo: .95, zapato: "#f1f1f1", zapatoS: "#bdbdbd", vivo: "#2c2f36" },
  retro: { torso: "#b3362b", torsoS: "#7c1f18", torsoL: "#d3594b", manga: "#b3362b", puno: "#f0e2c0", larga: true, short: "#efe3c6", shortS: "#c0ae86", largo: .62, zapato: "#5b3517", zapatoS: "#3a200c", vivo: "#8d5a2c" },
  morro: { torso: "#d8322f", torsoS: "#97191b", torsoL: "#f36358", manga: "#d8322f", puno: "#fff", larga: false, short: "#2f6db3", shortS: "#1d4a80", largo: .45, zapato: "#ffffff", zapatoS: "#c7c7c7", vivo: "#d8322f" },
  mamador: { torso: "#c9b293", torsoS: "#978060", torsoL: "#e2cfb3", manga: "#c9b293", puno: "#978060", larga: true, short: "#4a3f55", shortS: "#322a3b", largo: .95, zapato: "#6b4a2f", zapatoS: "#432c19", vivo: "#c9b293" },
};

/** Codo/rodilla: punto medio de un brazo de largos l1 y l2 que va de A a la mano P. */
const doblez = (A: number[], P: number[], l1: number, l2: number, lado: number): { c: number[]; p: number[] } => {
  let dx = P[0] - A[0], dy = P[1] - A[1]; const D = Math.max(1, Math.hypot(dx, dy)); const m = Math.min(D, (l1 + l2) * .995);
  dx /= D; dy /= D; const p = [A[0] + dx * m, A[1] + dy * m];
  const a = (l1 * l1 - l2 * l2 + m * m) / (2 * m), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  return { c: [A[0] + dx * a - dy * h * lado, A[1] + dy * a + dx * h * lado], p };
};
const L = (a: number[], b: number[]) => `M${a[0]} ${a[1]} L${b[0]} ${b[1]}`;
const mez = (a: number[], b: number[], t: number) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/** Dedos como cápsulas: primero todo el contorno y luego todo el relleno, así queda una sola silueta. */
const DEDOS: Record<Mano, [number, number, number, number, number][]> = {
  abierta: [[-40, -62, -74, -150, 34], [-14, -72, -26, -176, 36], [18, -72, 26, -172, 36], [44, -56, 74, -138, 34], [44, -26, 104, -58, 36]],
  palma: [[-38, -62, -48, -146, 35], [-12, -72, -14, -166, 36], [16, -72, 20, -162, 36], [42, -58, 54, -136, 34], [42, -24, 98, -20, 36]],
  apunta: [[-22, -66, -22, -186, 38], [10, -60, 10, -92, 40], [40, -48, 40, -78, 38], [36, -20, -8, -34, 38]],
  pulgar: [[-46, -50, -40, -62, 36], [-6, -64, -2, -66, 40], [30, -58, 32, -60, 38], [40, -44, 58, -146, 42]],
  puno: [[-36, -58, -36, -78, 38], [-6, -64, -6, -88, 40], [26, -60, 26, -82, 38], [48, -30, 2, -34, 40]],
  agarra: [[-44, -50, -58, -112, 36], [-18, -66, -30, -138, 38], [14, -66, 2, -134, 38], [44, -30, 72, -96, 40]],
};
const ManoD: React.FC<{ tipo: Mano; p: Piel }> = ({ tipo, p }) => {
  const d = DEDOS[tipo];
  return (
    <g strokeLinecap="round" fill="none">
      {d.map(([a, b, c, e, w], i) => <path key={i} d={L([a, b], [c, e])} stroke={B} strokeWidth={w + 20} />)}
      <ellipse cx={0} cy={-38} rx={64} ry={56} fill={B} />
      <ellipse cx={0} cy={-38} rx={54} ry={46} fill={p.base} />
      {d.map(([a, b, c, e, w], i) => <g key={i}>
        {(tipo === "puno" || tipo === "apunta" || tipo === "pulgar") && <path d={L([a, b], [c, e])} stroke={p.som2} strokeWidth={w + 7} />}
        <path d={L([a, b], [c, e])} stroke={p.base} strokeWidth={w} /><path d={L([a - w * .2, b], [c - w * .2, e])} stroke={p.luz} strokeWidth={w * .28} opacity={.8} /></g>)}
      <path d="M-34 -8 Q4 14 42 -10" stroke={p.som} strokeWidth={12} opacity={.7} />
    </g>
  );
};

const Miembro: React.FC<{ a: number[]; c: number[]; p: number[]; w1: number; w2: number; col: string; som: string; luz: string }> = ({ a, c, p, w1, w2, col, som, luz }) => {
  const i1 = mez(a, c, .74), i2 = mez(c, p, .26);
  const d = `M${a[0]} ${a[1]} L${i1[0]} ${i1[1]} Q${c[0]} ${c[1]} ${i2[0]} ${i2[1]} L${p[0]} ${p[1]}`;
  const w = (w1 + w2) / 2;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={B} strokeWidth={w + 24} />
      <path d={d} stroke={som} strokeWidth={w} />
      <path d={d} stroke={col} strokeWidth={w * .72} transform={`translate(${-w * .1} ${-w * .05})`} />
      <path d={d} stroke={luz} strokeWidth={w * .16} transform={`translate(${-w * .24} ${-w * .08})`} opacity={.75} />
    </g>
  );
};

// ---------- cara ----------
const GESTO: Record<Animo, { ab: [number, number]; ce: [number, number, number, number]; son: number; pup: number }> = {
  // ab: qué tan abierto cada ojo · ce: cejas [y izq, giro izq, y der, giro der] · son: sonrisa · pup: tamaño del iris
  picaro: { ab: [.62, .74], ce: [0, 0, -6, 0], son: 1, pup: 1 },
  serio: { ab: [.6, .6], ce: [4, 4, 8, -2], son: .15, pup: 1 },
  feliz: { ab: [.95, .95], ce: [-34, -22, -34, 22], son: 1.35, pup: 1.08 },
  sorpresa: { ab: [1.55, 1.55], ce: [-66, -26, -66, 26], son: .1, pup: .74 },
  enojado: { ab: [.62, .62], ce: [22, 16, 24, -14], son: -1, pup: .9 },
  asco: { ab: [.42, .7], ce: [18, 10, -26, 8], son: -.9, pup: .9 },
  triste: { ab: [.8, .8], ce: [-20, -42, -20, 42], son: -.8, pup: 1.1 },
  risa: { ab: [0, 0], ce: [-34, -20, -34, 20], son: 1.5, pup: 1 },
  mareado: { ab: [1.4, 1.4], ce: [-44, -30, -20, 34], son: -.4, pup: 1 },
  dormido: { ab: [0, 0], ce: [-2, -14, -2, 14], son: .1, pup: 1 },
  dolor: { ab: [0, 0], ce: [22, 18, 22, -18], son: -1.2, pup: 1 },
};

const Ojo: React.FC<{ x: number; y: number; w: number; ab: number; lado: number; mx: number; my: number; pup: number; animo: Animo; p: Piel; f: number }> = ({ x, y, w, ab, lado, mx, my, pup, animo, p, f }) => {
  const id = "o" + React.useId().replace(/:/g, "");
  const h = 46 * ab;
  if (animo === "mareado") return (
    <g transform={`translate(${x} ${y})`}><ellipse rx={w * .95} ry={62} fill="#fff" stroke={B} strokeWidth={10} />
      <path d={Array.from({ length: 34 }, (_, i) => { const a = i * .55 + f * .35 * lado, r = 4 + i * 1.45; return `${i ? "L" : "M"}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join(" ")} fill="none" stroke={B} strokeWidth={7} strokeLinecap="round" /></g>
  );
  if (ab < .12) return animo === "risa"
    ? <path d={`M${x - w} ${y + 14} Q${x} ${y - 44} ${x + w} ${y + 14}`} fill="none" stroke={B} strokeWidth={15} strokeLinecap="round" />
    : animo === "dolor"
      ? <path d={lado < 0 ? `M${x - w} ${y - 30} L${x + w * .7} ${y} L${x - w} ${y + 30}` : `M${x + w} ${y - 30} L${x - w * .7} ${y} L${x + w} ${y + 30}`} fill="none" stroke={B} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      : <path d={`M${x - w} ${y} Q${x} ${y + 28} ${x + w} ${y}`} fill="none" stroke={B} strokeWidth={14} strokeLinecap="round" />;
  const forma = `M${x - w} ${y + 2} Q${x - w * .5} ${y - h * 1.15} ${x + w * .15} ${y - h} Q${x + w * .9} ${y - h * .8} ${x + w} ${y - 2} Q${x + w * .8} ${y + 32 * Math.min(1.5, .45 + ab * .6)} ${x} ${y + 36 * Math.min(1.5, .45 + ab * .6)} Q${x - w * .8} ${y + 30 * Math.min(1.5, .45 + ab * .6)} ${x - w} ${y + 2} Z`;
  const ix = x + mx * w * .46, iy = y - h * .16 + my * 22;
  return (
    <g>
      <path d={`M${x - w * 1.02} ${y + 30} Q${x} ${y + 72 * Math.min(1.35, .6 + ab * .5)} ${x + w} ${y + 26}`} fill="none" stroke={p.som2} strokeWidth={7} strokeLinecap="round" opacity={.75} />
      <clipPath id={id}><path d={forma} /></clipPath>
      <path d={forma} fill="#fffdf6" stroke={B} strokeWidth={9} strokeLinejoin="round" />
      <g clipPath={`url(#${id})`}>
        <circle cx={ix} cy={iy} r={31 * pup} fill="#6d3a14" stroke={B} strokeWidth={6} />
        <path d={`M${ix - 24 * pup} ${iy + 6} A${25 * pup} ${25 * pup} 0 0 0 ${ix + 24 * pup} ${iy + 6} Z`} fill="#a9622a" />
        <circle cx={ix} cy={iy} r={15 * pup} fill="#120a05" />
        <circle cx={ix - 10} cy={iy - 13} r={9} fill="#fff" /><circle cx={ix + 11} cy={iy + 10} r={4.5} fill="#fff" opacity={.8} />
        <path d={`M${x - w} ${y - h * 1.3} L${x + w} ${y - h * 1.3} L${x + w} ${y - h * .55} Q${x} ${y - h * .85} ${x - w} ${y - h * .4} Z`} fill="#8a6a4a" opacity={.35} />
      </g>
      <path d={`M${x - w - 6} ${y + 4} Q${x - w * .5} ${y - h * 1.15} ${x + w * .15} ${y - h} Q${x + w * .9} ${y - h * .8} ${x + w + 7} ${y - 4}`} fill="none" stroke={B} strokeWidth={15} strokeLinecap="round" />
    </g>
  );
};

const Boca: React.FC<{ x: number; y: number; ab: number; an: number; re: number; son: number; p: Piel; diente?: boolean }> = ({ x, y, ab, an, re, son, p, diente }) => {
  const id = "b" + React.useId().replace(/:/g, "");
  const w = 58 + an * 44 - re * 26;
  const cl = son * 12, cr = son * 34; // la comisura derecha sube más: sonrisa pícara
  const xi = x - w, xd = x + w * 1.06, yi = y - cl, yd = y - cr;
  if (ab < .09) return (
    <g fill="none" strokeLinecap="round">
      <path d={`M${xi - 8} ${yi} Q${x - 8} ${y + son * 24} ${xd + 8} ${yd}`} stroke={B} strokeWidth={12} />
      <path d={`M${xi - 16} ${yi - 12} Q${xi - 12} ${yi + 4} ${xi - 2} ${yi + 8}`} stroke={B} strokeWidth={8} />
      <path d={`M${xd - 6} ${yd - 14} Q${xd + 14} ${yd - 8} ${xd + 12} ${yd + 12}`} stroke={B} strokeWidth={8} />
      <path d={`M${x - 24} ${y + 40} Q${x + 6} ${y + 52} ${x + 36} ${y + 36}`} stroke={p.som} strokeWidth={9} />
    </g>
  );
  const h = 20 + ab * 104 * (1 - re * .12), up = 8 + re * 18 + ab * 6;
  const d = `M${xi} ${yi} Q${x - w * .2} ${y - up - son * 2} ${x + w * .1} ${y - up - son * 6} Q${x + w * .8} ${y - up * .8 - son * 14} ${xd} ${yd} Q${x + w * (1.02 + re * .1)} ${y + h * .8} ${x} ${y + h} Q${x - w * (1 + re * .1)} ${y + h * .8} ${xi} ${yi} Z`;
  return (
    <g>
      <clipPath id={id}><path d={d} /></clipPath>
      <path d={d} fill="#4a0d14" />
      <g clipPath={`url(#${id})`}>
        <ellipse cx={x + 4} cy={y + h * 1.02} rx={w * .72} ry={h * .42} fill="#e2566a" /><path d={`M${x + 4} ${y + h * .72} L${x + 4} ${y + h}`} stroke="#b53a50" strokeWidth={6} />
        <path d={`M${xi - 10} ${yi - 60} L${xd + 10} ${yd - 70} L${xd} ${yd + 14 + ab * 14} Q${x} ${y + 8 + ab * 18} ${xi} ${yi + 12 + ab * 12} Z`} fill="#fffdf3" stroke="#c9c2ae" strokeWidth={4} />
        {diente && <rect x={x - 6} y={y - 40} width={24} height={70} fill="#4a0d14" />}
      </g>
      <path d={d} fill="none" stroke={B} strokeWidth={12} strokeLinejoin="round" />
      <path d={`M${x - 28} ${y + h + 20} Q${x + 4} ${y + h + 32} ${x + 34} ${y + h + 17}`} stroke={p.som} strokeWidth={9} fill="none" strokeLinecap="round" />
    </g>
  );
};

const CABEZA = "M282 285 C284 420 262 560 270 672 Q286 716 346 772 L432 836 Q560 772 650 690 L692 640 C692 520 660 380 636 262 C560 180 380 170 282 285 Z";
const MANCHAS: [number, number, number, number][] = [[335, 330, 5, 9], [350, 350, 4, 5], [505, 300, 8, 13], [520, 325, 5, 8], [496, 330, 4, 6], [410, 560, 4, 4], [570, 610, 5, 9], [590, 690, 6, 10], [525, 730, 5, 9], [535, 705, 4, 5], [365, 725, 5, 9], [330, 690, 4, 5], [595, 560, 4, 5], [310, 600, 5, 6]];

const espejo = (flip: boolean | undefined, x: number) => (flip ? `translate(${2 * x} 0) scale(-1 1)` : undefined); // las letras no se leen al revés
const Sombrero: React.FC<{ tipo: Tipo; p: Piel; flip?: boolean }> = ({ tipo, p, flip }) => {
  switch (tipo) {
    case "marca": return (
      <g strokeLinejoin="round">
        <path d="M630 268 Q742 296 768 352 Q772 388 724 396 Q690 402 652 398 Z" fill="#c98a1c" stroke={B} strokeWidth={13} />
        <path d="M640 282 Q740 306 760 350 Q700 330 646 330 Z" fill="#8a5a10" opacity={.55} />
        <path d="M264 302 C258 210 262 150 296 112 Q352 52 432 46 Q520 44 580 82 Q632 122 636 190 L642 284 Q560 240 482 246 L478 206 C470 140 420 126 388 132 Q328 142 322 206 L318 264 Q284 276 264 302 Z" fill="#1d3d63" stroke={B} strokeWidth={14} />
        <path d="M284 270 C276 190 288 140 324 108 Q372 70 420 62 Q340 100 322 150 Q296 180 296 262 Z" fill="#35618f" opacity={.8} />
        <path d="M560 84 Q618 130 622 200 L628 262 Q600 250 570 246 Q592 160 560 84 Z" fill="#122743" opacity={.75} />
        <path d="M418 58 Q392 90 388 130 M440 58 Q520 92 548 240" stroke="#0f213a" strokeWidth={5} fill="none" />
        <path d="M318 222 L436 204 Q446 224 436 246 L318 264 Z M436 204 L478 206 L482 246 L436 246 Z" fill="#dba52c" stroke={B} strokeWidth={8} />
        {[338, 362, 386, 410].map((x, i) => <circle key={x} cx={x} cy={240 - i * 3.4} r={5} fill={B} />)}
        <path d="M402 48 Q432 28 462 48 L456 58 L408 58 Z" fill="#1d3d63" stroke={B} strokeWidth={9} />
        <circle cx={540} cy={200} r={28} fill="#f4d34e" stroke={B} strokeWidth={7} />
        <text transform={espejo(flip, 540)} x={540} y={213} textAnchor="middle" fontFamily="Montserrat, Arial Black" fontWeight={900} fontSize={36} fill="#1d3d63">K</text>
      </g>);
    case "abuelo": return (
      <g strokeLinejoin="round"><path d="M236 296 Q214 190 320 128 Q470 60 610 130 Q706 186 692 268 Q560 214 440 222 Q320 232 236 296 Z" fill="#6d6257" stroke={B} strokeWidth={14} />
        <path d="M262 250 Q276 176 360 140 Q300 190 296 250 Z" fill="#8d8175" /><path d="M224 296 Q330 218 470 214 Q420 262 300 296 Q250 316 224 296 Z" fill="#54493f" stroke={B} strokeWidth={12} />
        <path d="M340 150 L380 210 M430 118 L450 205 M530 118 L530 210 M620 150 L600 226" stroke="#54493f" strokeWidth={5} opacity={.7} /></g>);
    case "cronista": return (
      <g strokeLinejoin="round"><path d="M268 340 Q240 190 330 130 Q470 60 600 130 Q676 190 654 350 Q640 280 610 250 Q500 268 400 210 Q340 250 300 262 Q276 290 268 340 Z" fill="#2b1b14" stroke={B} strokeWidth={13} />
        <path d="M330 170 Q440 110 560 160" stroke="#6a4a3a" strokeWidth={12} fill="none" strokeLinecap="round" />
        <path d="M250 440 Q230 70 460 66 Q700 70 684 430" stroke={B} strokeWidth={36} fill="none" /><path d="M250 440 Q230 70 460 66 Q700 70 684 430" stroke="#7d828c" strokeWidth={16} fill="none" />
        <rect x={214} y={410} width={72} height={136} rx={30} fill="#33363d" stroke={B} strokeWidth={12} /><rect x={648} y={400} width={72} height={136} rx={30} fill="#33363d" stroke={B} strokeWidth={12} /></g>);
    case "disenador": return (
      <g strokeLinejoin="round"><path d="M262 330 Q236 180 340 116 Q420 60 560 92 Q690 120 656 330 Q640 250 590 220 Q600 180 560 200 Q420 260 330 232 Q290 270 262 330 Z" fill="#e9d9a2" stroke={B} strokeWidth={13} />
        <path d="M330 200 Q430 210 560 130 M320 160 Q420 160 500 110" stroke="#bfa765" strokeWidth={8} fill="none" /></g>);
    case "retro": return (
      <g strokeLinejoin="round"><path d="M268 330 Q250 190 340 140 Q400 110 446 150 Q500 104 580 136 Q668 180 648 330 Q620 250 560 220 Q490 220 446 172 Q400 226 340 232 Q290 256 268 330 Z" fill="#4a2a14" stroke={B} strokeWidth={13} />
        <path d="M330 190 Q380 160 430 172 M470 172 Q540 160 590 200" stroke="#7d5130" strokeWidth={9} fill="none" strokeLinecap="round" /></g>);
    case "morro": return (
      <path d="M266 330 L246 220 L306 236 L300 120 L372 186 L402 70 L464 164 L530 72 L552 176 L634 118 L620 224 L676 230 L646 324 Q560 226 440 236 Q330 240 266 330 Z" fill="#33211a" stroke={B} strokeWidth={13} strokeLinejoin="round" />);
    case "mamador": return (
      <g strokeLinejoin="round"><path d="M226 268 Q170 170 320 104 Q520 30 660 120 Q780 200 690 262 Q560 200 440 208 Q320 216 226 268 Z" fill="#7a2740" stroke={B} strokeWidth={14} /><path d="M430 74 L440 34" stroke={B} strokeWidth={18} strokeLinecap="round" />
        <path d="M260 220 Q260 160 360 126" stroke="#a5475f" strokeWidth={16} fill="none" strokeLinecap="round" /></g>);
  }
  return <path d="" fill={p.base} />;
};

const Torso: React.FC<{ tipo: Tipo; r: Ropa; id: string; flip?: boolean }> = ({ tipo, r, id, flip }) => {
  const forma = "M262 700 Q200 740 150 800 Q176 900 214 940 Q226 1140 208 1344 Q430 1424 644 1390 Q640 1160 716 1000 Q744 900 836 820 Q770 740 690 676 Z";
  return (
    <g strokeLinejoin="round">
      <clipPath id={`t${id}`}><path d={forma} /></clipPath>
      <path d={forma} fill={r.torso} stroke={B} strokeWidth={15} />
      <g clipPath={`url(#t${id})`}>
        {tipo === "retro" && [0, 1, 2, 3].map((i) => <rect key={i} x={100} y={860 + i * 150} width={800} height={72} fill="#f0e2c0" />)}
        <path d="M640 760 Q600 1050 660 1420 L900 1420 L900 700 Z" fill={r.torsoS} opacity={.62} />
        <path d="M200 1290 Q420 1370 680 1330 L680 1440 L180 1440 Z" fill={r.torsoS} opacity={.5} />
        <path d="M250 900 Q230 1100 262 1290" stroke={r.torsoL} strokeWidth={26} fill="none" opacity={.8} strokeLinecap="round" />
        <path d="M320 1210 Q420 1262 560 1236 M600 1050 Q640 1010 690 990 M560 1130 Q610 1120 650 1090" stroke={r.torsoS} strokeWidth={9} fill="none" strokeLinecap="round" opacity={.8} />
        {tipo === "marca" && <>
          <path d="M120 690 L262 690 L432 842 L700 660 L860 700 L850 850 L760 760 L690 850 L640 806 Q520 880 432 902 Q340 870 262 800 L236 858 L170 790 L130 860 Z" fill="#1d3d63" />
          <path d="M150 800 L222 760 L236 858 Z M690 850 L740 806 L800 850 Z" fill="#d3222a" /><path d="M170 770 L230 760 L200 796 Z M716 750 L820 780 L760 796 Z" fill="#f7e27c" />
          <path d="M214 1336 Q430 1410 644 1378" stroke="#d3ad48" strokeWidth={8} fill="none" />
        </>}
        {tipo === "abuelo" && <><path d="M330 700 L440 1010 L600 690 Z" fill="#f4efe2" stroke={B} strokeWidth={9} /><path d="M440 1000 L436 1430" stroke={B} strokeWidth={9} /><path d="M330 700 L440 1010 L600 690" fill="none" stroke="#a9744f" strokeWidth={34} />
          {[1080, 1180, 1280].map((y) => <circle key={y} cx={466} cy={y} r={14} fill="#e6c9a0" stroke={B} strokeWidth={6} />)}
          {[270, 330, 560, 620].map((x) => <path key={x} d={`M${x} 960 L${x} 1400`} stroke="#6f452c" strokeWidth={8} opacity={.6} />)}</>}
        {(tipo === "cronista") && <><path d="M300 690 L436 1100 L640 680 Z" fill="#f7f7f7" stroke={B} strokeWidth={9} /><path d="M414 846 L462 846 L476 1060 L438 1110 L400 1060 Z" fill="#c9272d" stroke={B} strokeWidth={8} /><path d="M410 822 L466 822 L456 868 L420 868 Z" fill="#a01b20" stroke={B} strokeWidth={8} />
          <path d="M270 700 L300 930 L436 1110 M690 690 L620 930 L436 1110" fill="none" stroke={B} strokeWidth={10} /><path d="M436 1110 L432 1430" stroke={B} strokeWidth={9} /><circle cx={468} cy={1190} r={13} fill="#d5a021" stroke={B} strokeWidth={5} /></>}
        {(tipo === "disenador" || tipo === "mamador") && <path d="M280 700 Q300 860 440 890 Q600 860 690 680 L640 640 L300 640 Z" fill={r.torsoL} stroke={B} strokeWidth={10} />}
        {tipo === "mamador" && <path d="M440 890 L436 1430 M300 830 L420 1110 M620 820 L450 1110" stroke={B} strokeWidth={9} fill="none" />}
        {tipo === "morro" && <text transform={espejo(flip, 420)} x={420} y={1180} textAnchor="middle" fontFamily="Montserrat, Arial Black" fontWeight={900} fontSize={230} fill="#fff" stroke={B} strokeWidth={10} paintOrder="stroke">10</text>}
        {tipo === "retro" && <><path d="M330 700 L440 960 L600 690 Z" fill="#f0e2c0" stroke={B} strokeWidth={9} />{[830, 890].map((y) => <path key={y} d={`M${400 + (y - 830) * .3} ${y} L480 ${y + 22} M480 ${y} L${400 + (y - 830) * .3} ${y + 22}`} stroke="#5b3517" strokeWidth={8} />)}</>}
      </g>
      <path d={forma} fill="none" stroke={B} strokeWidth={15} />
      {tipo === "marca" && <>
        <circle cx={606} cy={950} r={56} fill="#1d3d63" stroke={B} strokeWidth={9} /><circle cx={606} cy={950} r={44} fill="none" stroke="#f4d34e" strokeWidth={6} />
        <text transform={espejo(flip, 606)} x={606} y={975} textAnchor="middle" fontFamily="Montserrat, Arial Black" fontWeight={900} fontSize={68} fill="#f4d34e">K</text>
        <text transform={espejo(flip, 432)} x={432} y={1186} textAnchor="middle" fontFamily="Montserrat, Arial Black" fontWeight={900} fontSize={88} fill="#1d3d63" letterSpacing={2}>KAIBIL</text>
      </>}
    </g>
  );
};
const Cadenas: React.FC<{ f: number }> = ({ f }) => {
  const m = Math.sin(f / 9) * 5;
  return (
    <g fill="none" strokeLinecap="round">
      {[`M256 660 Q300 860 ${424 + m} 900 Q600 850 694 620`, `M262 690 Q300 920 ${432 + m} 950 Q620 880 698 650`].map((d, i) => <g key={i}>
        <path d={d} stroke={B} strokeWidth={34} /><path d={d} stroke="#9a6d1c" strokeWidth={23} /><path d={d} stroke="#efc24a" strokeWidth={21} strokeDasharray="13 8" /><path d={d} stroke="#fff0b0" strokeWidth={6} strokeDasharray="6 15" /></g>)}
      <g transform={`translate(${432 + m} 962) rotate(${m * 1.6})`} strokeLinejoin="round">
        <circle cy={-6} r={18} fill="#efc24a" stroke={B} strokeWidth={8} />
        <path d="M0 6 L22 26 Q60 4 86 6 Q82 58 40 76 L16 82 L0 112 L-16 82 L-40 76 Q-82 58 -86 6 Q-60 4 -22 26 Z" fill="#e0aa33" stroke={B} strokeWidth={9} />
        <path d="M-72 18 Q-52 50 -20 56 M72 18 Q52 50 20 56 M-58 16 Q-40 36 -16 40 M58 16 Q40 36 16 40" stroke="#8a5f14" strokeWidth={5} />
      </g>
    </g>
  );
};

const Zapato: React.FC<{ x: number; y: number; dir: number; g: number; r: Ropa }> = ({ x, y, dir, g, r }) => (
  <g transform={`translate(${x} ${y}) rotate(${g}) scale(${dir} 1)`} strokeLinejoin="round">
    <path d="M-58 -52 Q-66 0 -62 66 L-62 116 Q60 148 226 126 Q244 96 214 62 Q160 24 84 -6 L62 -62 Q0 -86 -58 -52 Z" fill={r.zapato} stroke={B} strokeWidth={14} />
    <path d="M-52 60 Q60 96 222 84 L226 122 Q80 144 -58 112 Z" fill={r.zapatoS} />
    <path d="M-58 22 L-6 -2 L18 60 L-44 58 Z" fill={r.vivo} stroke={B} strokeWidth={6} /><path d="M20 12 L48 -2 L70 60 L38 62 Z" fill={r.vivo} stroke={B} strokeWidth={6} />
    <path d="M60 -30 L104 -4 M76 -50 L124 18 M96 -16 L148 32" stroke={B} strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M-62 84 Q80 116 232 96 L228 126 Q80 150 -62 118 Z" fill="#fff" stroke={B} strokeWidth={9} opacity={r.zapato === "#7b3b2a" ? 0 : 1} />
  </g>
);

export type PropsActor = {
  tipo?: Tipo; pose: Pose; animo?: Animo; manoI?: Mano; manoD?: Mano; habla?: boolean; boca?: number;
  /** pies en (x, y) de la pantalla, alto = px desde la gorra hasta el piso */
  x: number; y: number; alto: number; flip?: boolean; semilla?: number; sombra?: boolean; luz?: string;
  enManoI?: React.ReactNode; enManoD?: React.ReactNode; atrasBrazos?: "i" | "d" | "id"; frente?: React.ReactNode; manchado?: boolean; mojado?: boolean;
  /** ceja que brinca en palabras fuertes (0-1) */
  fuerte?: number; estilo?: React.CSSProperties;
};

export const Actor: React.FC<PropsActor> = ({
  tipo = "marca", pose, animo = "picaro", manoI = "puno", manoD = "puno", habla = false, boca, x, y, alto, flip, semilla = 1, sombra = true, luz,
  enManoI, enManoD, atrasBrazos = "", frente, mojado, fuerte = 0, estilo,
}) => {
  const fr = useCurrentFrame(), f = fr + useContext(RelojCtx);
  const uid = React.useId().replace(/:/g, "");
  const p = PIEL[tipo], r = ROPA[tipo], g = GESTO[animo];
  const bs = useContext(BocasCtx);
  const bc = habla ? bs.b[Math.min(fr, bs.b.length - 1)] : [boca ?? 0, .6, 0];
  const v = habla ? bs.v[Math.min(fr, bs.v.length - 1)] : 0;
  const s = alto / 2200;
  const resp = Math.sin(f / 13 + semilla * 2) * .5 + .5;
  const ciclo = (((f + semilla * 37) % 88) + 88) % 88, parp = ciclo < 5 ? 1 - Math.abs(ciclo - 2) / 2.5 : 0;

  const cab = pose.cab + Math.sin(f / 19 + semilla) * 1.1 + v * 1.6 * Math.sin(f / 4.1), tor = pose.tor + Math.sin(f / 27 + semilla) * .5;
  const deriva = (k: number) => Math.sin(f / 11 + k + semilla) * 6;
  const HI = [196, 862], HD = [806, 872];
  // el codo sale siempre hacia afuera del cuerpo (y al cruzar la horizontal pasa por el brazo estirado)
  const fuera = (A: number[], P: number[]) => Math.max(-1, Math.min(1, (P[1] - A[1]) / Math.max(1, Math.hypot(P[0] - A[0], P[1] - A[1])) * 3.2));
  const PI_ = [pose.mi[0] + deriva(0), pose.mi[1] + deriva(1.4) - v * 10], PD_ = [pose.md[0] + deriva(2), pose.md[1] + deriva(3.3) - v * 10];
  const ai = doblez(HI, PI_, 300, 300, fuera(HI, PI_) * pose.codoI);
  const ad = doblez(HD, PD_, 300, 300, -fuera(HD, PD_) * pose.codoD);
  const dyC = pose.dy + resp * 7; // al respirar baja un poco el cuerpo
  const CI = [325, 1480 + dyC], CD = [612, 1490 + dyC];
  const li = doblez(CI, pose.pi, 330, 330, .25), ld = doblez(CD, pose.pd, 330, 330, -.25);

  const Brazo = (lado: "i" | "d") => {
    const A = lado === "i" ? HI : HD, q = lado === "i" ? ai : ad, rot = lado === "i" ? pose.ri : pose.rd, tm = lado === "i" ? manoI : manoD, cosa = lado === "i" ? enManoI : enManoD;
    const cuffA = mez(q.c, q.p, .82), an = Math.atan2(q.c[1] - A[1], q.c[0] - A[0]) * 180 / Math.PI;
    return (
      <g key={lado}>
        <Miembro a={A} c={q.c} p={q.p} w1={118} w2={96} col={r.larga ? r.manga : p.base} som={r.larga ? r.torsoS : p.som} luz={r.larga ? r.torsoL : p.luz} />
        {r.larga && <g strokeLinecap="butt" fill="none"><path d={L(cuffA, q.p)} stroke={B} strokeWidth={144} /><path d={L(mez(q.c, q.p, .85), mez(q.c, q.p, .97))} stroke={r.puno} strokeWidth={122} /></g>}
        <g transform={`translate(${q.p[0]} ${q.p[1]}) rotate(${rot}) scale(${lado === "i" ? 1 : -1} 1)`}>{cosa}<ManoD tipo={tm} p={p} /></g>
        {!r.larga && <g transform={`translate(${A[0]} ${A[1]}) rotate(${an})`} strokeLinejoin="round">
          <path d="M-66 -70 Q70 -108 190 -84 Q206 0 190 84 Q70 108 -56 78 Q-92 0 -66 -70 Z" fill={r.manga} stroke={B} strokeWidth={14} />
          <path d={lado === "i" ? "M-40 40 Q90 60 186 46 L188 80 Q70 102 -50 74 Z" : "M-40 -20 Q80 0 186 -6 L188 80 Q70 102 -50 74 Z"} fill={r.torsoS} opacity={.55} />
          <path d="M152 -92 Q172 0 152 92 L190 84 Q206 0 190 -84 Z" fill={r.puno} stroke={B} strokeWidth={9} />
          {tipo === "marca" && <path d="M-64 -66 L46 -92 L10 -34 L-34 -48 L-80 6 Z" fill="#1d3d63" />}
        </g>}
      </g>
    );
  };
  const giro = pose.giro * 34, ce = fuerte * 22;
  const yo = 500, by = 616;
  const ojoAb = (k: number) => g.ab[k] * (g.ab[k] > .12 ? 1 - parp : 1);
  const enTorso = `rotate(${tor} 430 1380) translate(0 ${dyC})`;

  return (
    <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", ...estilo }}>
      {sombra && <g transform={`translate(${x} ${y})`}>
        <ellipse cx={0} cy={-4} rx={alto * .3 * (1 + Math.min(0, pose.dy) / 900)} ry={alto * .035} fill="#000" opacity={.42 + Math.min(0, pose.dy) / 1400} style={{ filter: `blur(${alto * .008}px)` }} /></g>}
      <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s * (1 - pose.sq)}) scale(${1 + pose.sq * .5} 1) translate(-470 -2190)`} style={luz ? { filter: `drop-shadow(0 0 ${10 * s + 2}px ${luz})` } : undefined}>
        {atrasBrazos.includes("i") && <g transform={enTorso}>{Brazo("i")}</g>}
        {atrasBrazos.includes("d") && <g transform={enTorso}>{Brazo("d")}</g>}
        {/* piernas */}
        {([[CI, li, -1, pose.pi], [CD, ld, 1, pose.pd]] as const).map(([C, l, dir], i) => {
          const an = Math.atan2(l.p[1] - l.c[1], l.p[0] - l.c[0]) * 180 / Math.PI - 90;
          return (
            <g key={i}>
              <Miembro a={C} c={l.c} p={l.p} w1={110} w2={90} col={p.base} som={p.som} luz={p.luz} />
              <Zapato x={l.p[0]} y={l.p[1]} dir={dir} g={an * .55} r={r} />
            </g>
          );
        })}
        {(() => {
          const W = r.largo < .7 ? 232 : 164, pel = `M206 ${1330 + dyC} Q430 ${1420 + dyC} 650 ${1370 + dyC} L${690} ${1470 + dyC} Q600 ${1530 + dyC} 468 ${1520 + dyC} Q330 ${1530 + dyC} 212 ${1470 + dyC} Z`;
          const ps = ([[CI, li, -1], [CD, ld, 1]] as const).map(([C, l, dir]) => {
            const fin = r.largo < .5 ? mez(C, l.c, r.largo * 1.9) : r.largo < .7 ? mez(l.c, l.p, .18) : mez(l.c, l.p, .8), ref = r.largo < .5 ? C : l.c;
            const k = Math.max(1, Math.hypot(fin[0] - ref[0], fin[1] - ref[1])), ext = [fin[0] + (fin[0] - ref[0]) / k * 13, fin[1] + (fin[1] - ref[1]) / k * 13], cor = mez(fin, ref, .1);
            const via = (q: number[]) => r.largo < .5 ? L(C, q) : `M${C[0]} ${C[1]} Q${l.c[0]} ${l.c[1]} ${q[0]} ${q[1]}`;
            return { d: via(fin), e: via(ext), c: via(cor), dir };
          });
          return (
            <g fill="none" strokeLinecap="butt" strokeLinejoin="round">
              {ps.map((q, i) => <path key={i} d={q.e} stroke={B} strokeWidth={W + 28} />)}<path d={pel} fill={B} stroke={B} strokeWidth={28} />
              {ps.map((q, i) => <path key={i} d={q.d} stroke={r.short} strokeWidth={W} />)}<path d={pel} fill={r.short} />
              {ps.map((q, i) => <g key={i}><path d={q.c} stroke={r.shortS} strokeWidth={W * .3} transform={`translate(${W * .3} 0)`} opacity={.75} />
                {tipo === "marca" && <path d={q.c} stroke="#f7e27c" strokeWidth={13} transform={`translate(${q.dir * W * .4} 0)`} />}</g>)}
              <path d={`M468 ${1420 + dyC} L468 ${1530 + dyC}`} stroke={B} strokeWidth={12} strokeLinecap="round" />
              <path d={`M396 ${1412 + dyC} Q386 ${1470 + dyC} 398 ${1520 + dyC} M430 ${1416 + dyC} Q438 ${1460 + dyC} 430 ${1534 + dyC}`} stroke={tipo === "marca" ? "#f7e27c" : B} strokeWidth={7} strokeLinecap="round" />
            </g>
          );
        })()}
        <g transform={enTorso}>
          <Torso tipo={tipo} r={r} id={uid} flip={flip} />
          {tipo === "marca" && <Cadenas f={f} />}
          {/* cabeza */}
          <g transform={`rotate(${cab} 450 770)`}>
            <clipPath id={`c${uid}`}><path d={CABEZA} /></clipPath>
            <linearGradient id={`ira${uid}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#e0301e" stopOpacity=".5" /><stop offset="1" stopColor="#e0301e" stopOpacity="0" /></linearGradient>
            <linearGradient id={`asc${uid}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#6fae2a" stopOpacity="0" /><stop offset="1" stopColor="#5f9e1f" stopOpacity=".55" /></linearGradient>
            {tipo === "marca" && <path d="M300 300 L306 150 Q390 90 490 150 L500 280 Z" fill={p.som} />}
            <path d={CABEZA} fill={p.base} stroke={B} strokeWidth={15} strokeLinejoin="round" />
            <g clipPath={`url(#c${uid})`}>
              <path d={`M200 200 L${408 + giro * .5} 200 Q${420 + giro} 560 432 840 L200 760 Z`} fill={p.som} opacity={.42} />
              <path d={`M${408 + giro * .5} 200 Q${420 + giro} 560 432 840 Q520 800 ${600 + giro * .6} 720 Q${606 + giro} 460 ${556 + giro * .4} 200 Z`} fill={p.luz} opacity={.6} />
              <path d={`M${560 + giro * .5} 200 Q${618 + giro} 460 ${612 + giro * .5} 730 L760 700 L720 200 Z`} fill={p.som} opacity={.72} />
              <path d="M262 300 Q250 560 262 690 L300 740 Q284 560 306 300 Z" fill={p.som2} opacity={.42} />
              <path d={`M${410 + giro * .5} 260 Q${424 + giro} 560 432 832`} stroke={p.som} strokeWidth={6} fill="none" />
              <path d={`M${556 + giro * .4} 250 Q${616 + giro} 460 ${611 + giro * .5} 716`} stroke={p.som2} strokeWidth={7} fill="none" />
              <path d="M250 650 Q300 760 432 836 Q600 770 700 630 L700 860 L240 860 Z" fill={p.som2} opacity={.28} />
              {[...MANCHAS, ...(tipo === "abuelo" ? [[330, 420, 16, 22], [600, 380, 20, 28], [640, 520, 14, 24], [300, 540, 14, 18], [470, 770, 22, 13], [560, 330, 14, 10], [380, 330, 12, 16]] as [number, number, number, number][] : [])].map(([a, b, c, d], i) => <ellipse key={i} cx={a + giro * .4} cy={b} rx={c} ry={d} fill="#8a4d0c" opacity={tipo === "abuelo" ? .62 : .5} />)}
              {(animo === "feliz" || animo === "risa" || tipo === "morro") && <><ellipse cx={300 + giro} cy={600} rx={36} ry={22} fill="#f0683c" opacity={.38} /><ellipse cx={602 + giro} cy={584} rx={38} ry={22} fill="#f0683c" opacity={.38} /></>}
              {animo === "enojado" && <rect x={200} y={200} width={560} height={420} fill={`url(#ira${uid})`} />}
              {animo === "asco" && <rect x={200} y={380} width={560} height={480} fill={`url(#asc${uid})`} />}
            </g>
            <Ojo x={340 + giro} y={yo + 6} w={50} ab={ojoAb(0)} lado={-1} mx={pose.mx} my={pose.my} pup={g.pup} animo={animo} p={p} f={f} />
            <Ojo x={524 + giro} y={yo - 18} w={56} ab={ojoAb(1)} lado={1} mx={pose.mx} my={pose.my} pup={g.pup} animo={animo} p={p} f={f} />
            {(tipo === "abuelo" || tipo === "disenador" || tipo === "mamador") && <g fill="rgba(210,235,255,.22)" stroke={tipo === "abuelo" ? "#3b2a1c" : B} strokeWidth={13}><circle cx={338 + giro} cy={yo + 2} r={76} /><circle cx={528 + giro} cy={yo - 14} r={80} /><path d={`M${412 + giro} ${yo - 14} Q${432 + giro} ${yo - 30} ${450 + giro} ${yo - 20} M${606 + giro} ${yo - 26} L668 ${yo - 46}`} fill="none" />
              <path d={`M${296 + giro} ${yo - 36} L${330 + giro} ${yo - 60} M${486 + giro} ${yo - 54} L${520 + giro} ${yo - 78}`} stroke="#fff" strokeWidth={9} opacity={.8} strokeLinecap="round" /></g>}
            {/* cejas */}
            <g fill={tipo === "abuelo" ? "#f2eee6" : tipo === "disenador" ? "#c9b06a" : "#4a2513"} stroke={B} strokeWidth={7} strokeLinejoin="round">
              <path transform={`translate(${336 + giro} ${446 + g.ce[0] - ce}) rotate(${g.ce[1]})`} d="M-62 -6 Q-30 -26 4 -10 L56 14 L52 32 Q6 16 -22 10 Q-46 6 -58 14 Z" />
              <path transform={`translate(${520 + giro} ${430 + g.ce[2] - ce * 1.35}) rotate(${g.ce[3]})`} d="M-82 26 Q-20 8 22 -26 Q48 -38 70 -10 L62 0 Q40 -10 22 0 Q-24 34 -76 44 Z" />
            </g>
            <path d={`M${432 + giro * 1.25} ${yo + 48} Q${444 + giro * 1.3} ${yo + 70} ${424 + giro * 1.3} ${yo + 74}`} stroke={p.som2} strokeWidth={8} fill="none" strokeLinecap="round" />
            <Boca x={444 + giro * 1.1} y={by + 14} ab={bc[0]} an={bc[1]} re={bc[2]} son={g.son * (1 - bc[0] * .35)} p={p} diente={tipo === "morro"} />
            {(tipo === "abuelo" || tipo === "retro" || tipo === "cronista") && <path transform={`translate(${440 + giro * 1.15} ${by - 16 - bc[0] * 12})`}
              d={tipo === "cronista" ? "M-74 10 Q-40 -20 0 -6 Q40 -24 80 2 Q40 8 0 10 Q-40 12 -74 10 Z" : tipo === "retro" ? "M0 -16 Q50 -40 98 -4 Q128 14 142 -26 Q150 34 98 36 Q46 38 0 10 Q-46 42 -98 40 Q-148 38 -142 -20 Q-128 18 -98 0 Q-50 -38 0 -16 Z" : "M0 -22 Q60 -34 100 10 Q112 48 88 62 Q50 30 0 26 Q-50 34 -84 66 Q-112 50 -98 14 Q-60 -30 0 -22 Z"}
              fill={tipo === "abuelo" ? "#f6f2ea" : "#3a2010"} stroke={B} strokeWidth={9} strokeLinejoin="round" />}
            <Sombrero tipo={tipo} p={p} flip={flip} />
            {animo === "triste" && <path d={`M${318 + giro} ${540 + (f * 5) % 130} q-18 34 0 40 q18 -6 0 -40 Z`} fill="#8fd4ff" stroke={B} strokeWidth={5} />}
            {mojado && [[300, 420], [600, 460], [500, 700], [350, 640]].map(([a, b], i) => <path key={i} d={`M${a} ${b + (f * 6 + i * 40) % 150} q-13 26 0 32 q13 -6 0 -32 Z`} fill="#bfe6ff" stroke="#3a7ca8" strokeWidth={4} opacity={.9} />)}
          </g>
          {!atrasBrazos.includes("i") && Brazo("i")}
          {!atrasBrazos.includes("d") && Brazo("d")}
          {frente}
        </g>
      </g>
    </svg>
  );
};
