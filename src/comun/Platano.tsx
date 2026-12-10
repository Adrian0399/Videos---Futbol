import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { Frase } from "./tipos";
import { FUENTE } from "./Subtitulos";

// Personaje de la marca KaibilFootball: un plátano chido con gorra al revés, cadenas de oro,
// jersey amarillo con azul marino, short azul y tenis blancos con dorado (sin logos de marcas).
// Narra el video: boca con la voz, expresiones según lo que dice, parpadeo, cejas y gestos con la mano.

const C = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const AM = "#f2c230", AM_O = "#c9961a", AZUL = "#1c2a4a", B = "#111";
export type Gesto = "cocky" | "feliz" | "sorpresa" | "enojado" | "risa";

type Mano = "abierta" | "apunta" | "pulgar" | "puno";
type Pose = { a1: number; a2: number; mano: Mano; ola?: number; bombea?: number };
const POSES: Pose[] = [
  { a1: 165, a2: 205, mano: "abierta", bombea: 10 },
  { a1: 195, a2: 272, mano: "apunta", bombea: 4 },
  { a1: 150, a2: 240, mano: "pulgar" },
  { a1: 135, a2: 175, mano: "abierta", ola: 6 },
  { a1: 200, a2: 262, mano: "puno", bombea: 16 },
  { a1: 120, a2: 100, mano: "abierta" },
];
const SALUDO: Pose = { a1: 205, a2: 255, mano: "abierta", ola: 14 };
const rad = (g: number) => (g * Math.PI) / 180;
const azar = (n: number) => { const x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); };
const sin = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

/** Expresión según lo que dice la frase. */
export const gestoDe = (texto: string): Gesto => {
  const t = sin(texto);
  if (/coraje|madres|mentada|culer|pendej|encabron|prohib|murieron|tristeza/.test(t)) return "enojado";
  if (/no mames|a huevo|jaja|verga|mamo|chingon/.test(t)) return "risa";
  if (/\?|sabias|imaginate|el pedo/.test(t)) return "sorpresa";
  if (/!|gol|por fin|resultado/.test(t)) return "feliz";
  return "cocky";
};

const ManoSvg: React.FC<{ tipo: Mano }> = ({ tipo }) => {
  const dedo = (x1: number, y1: number, x2: number, y2: number, k: string) => (
    <g key={k}><line x1={x1} y1={y1} x2={x2} y2={y2} stroke={B} strokeWidth={15} strokeLinecap="round" /><line x1={x1} y1={y1} x2={x2} y2={y2} stroke={AM} strokeWidth={8} strokeLinecap="round" /></g>
  );
  return (
    <g>
      {tipo === "abierta" && [-30, -10, 10, 30].map((a, i) => dedo(0, -12, Math.sin(rad(a)) * 30, -12 - Math.cos(rad(a)) * 30, `d${i}`))}
      {tipo === "apunta" && dedo(3, -14, 3, -46, "p")}
      {tipo === "pulgar" && dedo(-5, -14, -8, -44, "t")}
      <circle cx={0} cy={-12} r={16} fill={AM} stroke={B} strokeWidth={5} />
    </g>
  );
};

export const Platano: React.FC<{ vol: number[]; frases: Frase[]; alto?: number }> = ({ vol, frases, alto = 640 }) => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const v = Math.min(1, (vol[frame] ?? 0) * 1.15);

  const i = Math.max(0, frases.findIndex((_, k) => t < (frases[k + 1]?.inicio ?? 1e9)));
  const ultima = frases.length - 1;
  const pose = (k: number) => (k === 0 || k === ultima ? SALUDO : POSES[Math.floor(azar(k + 7) * POSES.length)]);
  const ini = i === 0 ? 0 : Math.round(frases[i].inicio * 30);
  const mez = interpolate(frame - ini, [0, 7], [0, 1], C);
  const pA = pose(Math.max(0, i - 1)), pB = pose(i);
  const a1b = i === 0 ? pB.a1 : pA.a1 + (pB.a1 - pA.a1) * mez, a2b = i === 0 ? pB.a2 : pA.a2 + (pB.a2 - pA.a2) * mez;
  const a1 = a1b + (pB.bombea ?? 0) * v * Math.sin(frame / 3);
  const a2 = a2b + (pB.ola ?? 0) * Math.sin(frame / 3.5) + (pB.bombea ?? 0) * v;

  const gesto: Gesto = i === 0 || i === ultima ? "cocky" : gestoDe(frases[i].texto);
  const sub = frases[i]?.subtitulos.find((s) => t >= s.inicio && t < s.fin + 0.1);
  const fuerte = sub?.resaltado ? interpolate(t - sub.inicio, [0, 0.12, 0.5], [0, 1, 0.4], C) : 0;
  const parpadea = (frame % 97) < 3 && gesto !== "risa";

  // cejas (izq y der: desplazamiento y ángulo) y párpados según el gesto
  const ceja = { cocky: [-10, 8, 4, -14], feliz: [-6, -6, -6, 6], sorpresa: [-20, -6, -20, 6], enojado: [6, 16, 6, -16], risa: [-8, -4, -8, 4] }[gesto];
  const parpado = parpadea ? 1 : { cocky: 0.45, feliz: 0.35, sorpresa: 0, enojado: 0.4, risa: 0.7 }[gesto];
  const ojoR = gesto === "sorpresa" ? 15 : 12;

  // boca
  const forma = Math.floor(azar(Math.floor(frame / 4)) * 3);
  const bw = [36, 24, 42][forma], bh = 3 + v * [26, 22, 15][forma];

  const cab = Math.sin(frame / 26) * 3 + (azar(i + 3) - 0.5) * 6;
  const bob = -v * 10 + Math.sin(frame / 12) * 3;

  const hx = 92, hy = 330;
  const cx = hx + Math.cos(rad(a1)) * 62, cy = hy + Math.sin(rad(a1)) * 62;
  const mx = cx + Math.cos(rad(a2)) * 58, my = cy + Math.sin(rad(a2)) * 58;

  return (
    <svg width={alto * (300 / 700)} height={alto} viewBox="0 -10 300 700" style={{ overflow: "visible", filter: "drop-shadow(0 0 3px rgba(255,200,120,0.5)) drop-shadow(0 14px 12px rgba(0,0,0,0.45))" }}>
      <defs>
        <linearGradient id="plat" x1="0" x2="1"><stop offset="0" stopColor="#ffe27a" /><stop offset="0.45" stopColor={AM} /><stop offset="1" stopColor={AM_O} /></linearGradient>
      </defs>
      <ellipse cx={150} cy={672} rx={90} ry={12} fill="rgba(0,0,0,0.3)" />
      <g transform={`translate(0 ${bob})`}>
        {/* piernas y tenis */}
        {[120, 180].map((x, k) => (
          <g key={x}>
            <rect x={x - 9} y={540} width={18} height={92} fill={AM} stroke={B} strokeWidth={5} />
            <path d={`M${x - 34} 662 Q${x - 36} 630 ${x - 10} 624 L${x + 16} 624 Q${x + 40} 636 ${x + 44} 662 Z`} fill="#fafafa" stroke={B} strokeWidth={5} />
            <path d={`M${x - 26} 646 Q${x + 2} ${634 + k} ${x + 30} 642`} fill="none" stroke="#d4a017" strokeWidth={6} strokeLinecap="round" />
            <rect x={x - 36} y={660} width={82} height={8} rx={4} fill="#d4a017" stroke={B} strokeWidth={3} />
          </g>
        ))}
        {/* short */}
        <path d="M84 450 L216 450 L226 548 L156 548 L150 520 L144 548 L74 548 Z" fill={AZUL} stroke={B} strokeWidth={6} strokeLinejoin="round" />
        {/* brazo derecho con el balón */}
        <path d="M212 320 Q246 370 236 430" fill="none" stroke={B} strokeWidth={26} strokeLinecap="round" />
        <path d="M212 320 Q246 370 236 430" fill="none" stroke={AM} strokeWidth={17} strokeLinecap="round" />
        <g transform={`rotate(${v * 4} 225 450)`}>
          <circle cx={222} cy={452} r={50} fill="#fff" stroke={B} strokeWidth={6} />
          <polygon points="222,432 240,445 233,467 211,467 204,445" fill="#111" />
          {[0, 1, 2, 3, 4].map((k) => { const a = -Math.PI / 2 + (k * 2 * Math.PI) / 5; return <line key={k} x1={222 + Math.cos(a) * 22} y1={452 + Math.sin(a) * 22} x2={222 + Math.cos(a) * 48} y2={452 + Math.sin(a) * 48} stroke={B} strokeWidth={3} />; })}
        </g>
        <ellipse cx={240} cy={462} rx={17} ry={21} fill={AM} stroke={B} strokeWidth={5} />
        {/* torso: jersey */}
        <path d="M76 300 Q150 280 224 300 L232 456 L68 456 Z" fill="#f4e48a" stroke={B} strokeWidth={6} strokeLinejoin="round" />
        {[0, 1, 2].map((k) => <path key={`a${k}`} d={`M${84 + k * 18} 306 l9 -9 l9 9 l-9 9 Z`} fill={k % 2 ? AZUL : "#c1121f"} stroke={B} strokeWidth={2} />)}
        {[0, 1, 2].map((k) => <path key={`b${k}`} d={`M${180 + k * 18} 306 l9 -9 l9 9 l-9 9 Z`} fill={k % 2 ? "#c1121f" : AZUL} stroke={B} strokeWidth={2} />)}
        <path d="M124 292 L150 322 L176 292" fill="none" stroke={AZUL} strokeWidth={11} />
        <circle cx={190} cy={366} r={15} fill={AZUL} stroke={B} strokeWidth={4} />
        <text x={190} y={373} textAnchor="middle" fontFamily={FUENTE} fontWeight={900} fontSize={18} fill="#ffd60a">K</text>
        {/* cadenas de oro con dije de águila */}
        <path d="M112 298 Q150 372 188 298" fill="none" stroke="#d4a017" strokeWidth={8} strokeDasharray="7 3" />
        <path d="M104 300 Q150 400 196 300" fill="none" stroke="#e8b923" strokeWidth={7} strokeDasharray="6 3" />
        <path d="M138 384 L150 374 L162 384 L170 380 L162 396 L150 404 L138 396 L130 380 Z" fill="#e8b923" stroke={B} strokeWidth={3} />
        {/* brazo izquierdo con gestos */}
        <polyline points={`${hx},${hy} ${cx},${cy} ${mx},${my}`} fill="none" stroke={B} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />
        <polyline points={`${hx},${hy} ${cx},${cy} ${mx},${my}`} fill="none" stroke={AM} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" />
        <g transform={`translate(${mx} ${my}) rotate(${a2 + 90}) scale(1.1)`}><ManoSvg tipo={pB.mano} /></g>
        {/* mangas */}
        <path d="M64 304 Q76 288 98 298 L94 340 Q72 340 60 328 Z" fill="#f4e48a" stroke={B} strokeWidth={5} />
        <path d="M60 326 Q72 340 94 340" fill="none" stroke={AZUL} strokeWidth={8} />
        <path d="M236 304 Q224 288 202 298 L206 340 Q228 340 240 328 Z" fill="#f4e48a" stroke={B} strokeWidth={5} />
        <path d="M240 326 Q228 340 206 340" fill="none" stroke={AZUL} strokeWidth={8} />

        {/* cabeza-plátano */}
        <g transform={`rotate(${cab} 150 300)`}>
          <path d="M92 290 Q86 170 96 96 Q104 40 150 36 Q196 40 204 96 Q214 170 208 290 Q150 312 92 290 Z" fill="url(#plat)" stroke={B} strokeWidth={6} />
          <path d="M150 40 Q146 160 150 300" fill="none" stroke={AM_O} strokeWidth={3} opacity={0.6} />
          <path d="M120 60 Q108 170 116 296" fill="none" stroke={AM_O} strokeWidth={2.5} opacity={0.45} />
          {[[118, 248], [178, 232], [190, 270], [110, 200], [196, 160]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={2.5} fill="#a8741a" opacity={0.6} />)}
          {/* gorra al revés */}
          <path d="M90 92 Q92 18 150 14 Q208 18 210 92 Q150 76 90 92 Z" fill={AZUL} stroke={B} strokeWidth={6} />
          <path d="M196 70 Q240 72 262 96 Q232 104 202 92 Z" fill="#e8b923" stroke={B} strokeWidth={5} />
          <path d="M112 84 Q150 72 186 84 L184 96 Q150 86 114 96 Z" fill="#e8b923" stroke={B} strokeWidth={3} />
          <circle cx={150} cy={14} r={6} fill={AZUL} stroke={B} strokeWidth={3} />
          <circle cx={182} cy={52} r={9} fill="#e8b923" stroke={B} strokeWidth={2} />
          {/* cejas */}
          <g transform={`translate(0 ${-fuerte * 10})`} stroke="#3b2414" strokeWidth={10} strokeLinecap="round">
            <line x1={104} y1={128 + ceja[0] - ceja[1] / 2} x2={138} y2={128 + ceja[0] + ceja[1] / 2} />
            <line x1={162} y1={128 + ceja[2] + ceja[3] / 2} x2={196} y2={128 + ceja[2] - ceja[3] / 2} />
          </g>
          {/* ojos */}
          {[[122, -1], [178, 1]].map(([x, s]) => (
            <g key={x}>
              <ellipse cx={x} cy={150} rx={20} ry={ojoR} fill="#fff" stroke={B} strokeWidth={4} />
              <circle cx={x + 3 * s} cy={151} r={ojoR * 0.62} fill="#7a4a1e" />
              <circle cx={x + 3 * s} cy={151} r={ojoR * 0.3} fill={B} />
              <circle cx={x + 6 * s - 2} cy={146} r={2.5} fill="#fff" />
              <path d={`M${x - 22} ${150 - ojoR - 2} L${x + 22} ${150 - ojoR - 2} L${x + 22} ${150 - ojoR + parpado * ojoR * 2} Q${x} ${150 - ojoR + parpado * ojoR * 2 + 4} ${x - 22} ${150 - ojoR + parpado * ojoR * 2} Z`}
                fill={AM} stroke={B} strokeWidth={4} />
            </g>
          ))}
          <path d="M146 176 Q150 188 158 184" fill="none" stroke={AM_O} strokeWidth={4} strokeLinecap="round" />
          {/* boca */}
          {bh < 6 ? (
            gesto === "enojado" ? <path d="M128 214 Q150 204 172 214" stroke={B} strokeWidth={5} fill="none" strokeLinecap="round" />
              : gesto === "sorpresa" ? <ellipse cx={150} cy={212} rx={9} ry={11} fill="#5a0f1e" stroke={B} strokeWidth={4} />
              : <path d="M124 204 Q146 224 178 200" stroke={B} strokeWidth={5} fill="none" strokeLinecap="round" />
          ) : (
            <g>
              <path d={`M${152 - bw / 2} 206 Q152 ${200} ${152 + bw / 2 + 6} 202 Q${152 + bw / 2} ${206 + bh} 152 ${208 + bh} Q${152 - bw / 2} ${206 + bh} ${152 - bw / 2} 206 Z`}
                fill="#5a0f1e" stroke={B} strokeWidth={4} />
              <path d={`M${152 - bw / 2 + 4} 207 L${152 + bw / 2} 205 L${152 + bw / 2 - 3} 211 L${152 - bw / 2 + 6} 212 Z`} fill="#fff" />
              <ellipse cx={152} cy={204 + bh} rx={bw * 0.28} ry={Math.max(2, bh * 0.22)} fill="#ff7aa2" />
            </g>
          )}
        </g>
      </g>
    </svg>
  );
};
