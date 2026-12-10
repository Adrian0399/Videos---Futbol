import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { Frase } from "./tipos";
import { FUENTE } from "./Subtitulos";

// Alien narrador de KaibilFootball, dibujado y animado (sin logos de marcas):
// cabeza verde con manchas, antenas moradas, lentes azules, cadena de oro, jersey amarillo,
// short azul y tenis. La boca se abre con el volumen de la voz, el brazo izquierdo hace
// un gesto distinto en cada frase y el derecho carga el balón (con reloj de oro).

const C = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const VERDE = "#7cc242", VERDE_O = "#4f8f2a", BORDE = "#000";

type Mano = "abierta" | "apunta" | "pulgar" | "puno";
type Pose = { a1: number; a2: number; mano: Mano; ola?: number; bombea?: number };
const POSES: Record<string, Pose> = {
  saludo: { a1: 205, a2: 255, mano: "abierta", ola: 14 },
  explica: { a1: 160, a2: 200, mano: "abierta", bombea: 10 },
  apunta: { a1: 195, a2: 272, mano: "apunta", bombea: 4 },
  pulgar: { a1: 150, a2: 240, mano: "pulgar" },
  puno: { a1: 200, a2: 262, mano: "puno", bombea: 16 },
  palma: { a1: 135, a2: 175, mano: "abierta", ola: 6 },
};
const ORDEN = ["explica", "apunta", "palma", "pulgar", "puno", "explica", "saludo", "apunta", "palma", "puno"];

const rad = (g: number) => (g * Math.PI) / 180;
const azar = (n: number) => { const x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); };

const ManoSvg: React.FC<{ tipo: Mano }> = ({ tipo }) => (
  // Dibujada "hacia arriba" (dedos en -y), centrada en la muñeca (0,0).
  <g stroke={BORDE} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
    {tipo === "abierta" && [-28, -10, 10, 28].map((a, i) => (
      <line key={i} x1={0} y1={-14} x2={Math.sin(rad(a)) * 34} y2={-14 - Math.cos(rad(a)) * 34} stroke={BORDE} strokeWidth={17} />
    ))}
    {tipo === "abierta" && [-28, -10, 10, 28].map((a, i) => (
      <line key={`v${i}`} x1={0} y1={-14} x2={Math.sin(rad(a)) * 34} y2={-14 - Math.cos(rad(a)) * 34} stroke={VERDE} strokeWidth={9} />
    ))}
    {tipo === "apunta" && <><line x1={4} y1={-16} x2={4} y2={-52} stroke={BORDE} strokeWidth={17} /><line x1={4} y1={-16} x2={4} y2={-52} stroke={VERDE} strokeWidth={9} /></>}
    {tipo === "pulgar" && <><line x1={-6} y1={-16} x2={-10} y2={-50} stroke={BORDE} strokeWidth={18} /><line x1={-6} y1={-16} x2={-10} y2={-50} stroke={VERDE} strokeWidth={10} /></>}
    <circle cx={0} cy={-14} r={18} fill={VERDE} />
    {tipo !== "abierta" && <path d="M-12 -24 Q0 -30 12 -24" fill="none" strokeWidth={3} />}
  </g>
);

export const AlienDibujado: React.FC<{ vol: number[]; frases: Frase[]; alto?: number }> = ({ vol, frases, alto = 660 }) => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const v = Math.min(1, (vol[frame] ?? 0) * 1.15);

  // Frase actual y gesto (la primera y la última usan "saludo" para que el bucle empalme).
  const i = Math.max(0, frases.findIndex((fr, k) => t < (frases[k + 1]?.inicio ?? 1e9)));
  const nombre = (k: number) => (k === 0 || k === frases.length - 1 ? "saludo" : ORDEN[(k - 1) % ORDEN.length]);
  const ini = i === 0 ? 0 : Math.round(frases[i].inicio * 30);
  const mezcla = interpolate(frame - ini, [0, 7], [0, 1], C);
  const pA = POSES[nombre(Math.max(0, i - 1))], pB = POSES[nombre(i)];
  const p = i === 0 ? pB : { ...pB, a1: pA.a1 + (pB.a1 - pA.a1) * mezcla, a2: pA.a2 + (pB.a2 - pA.a2) * mezcla };
  const a1 = p.a1 + (p.bombea ?? 0) * v * Math.sin(frame / 3);
  const a2 = p.a2 + (p.ola ?? 0) * Math.sin(frame / 3.5) + (p.bombea ?? 0) * v;

  // Palabra fuerte (resaltada) = cejas arriba y lentes que brincan.
  const sub = frases[i]?.subtitulos.find((s) => t >= s.inicio && t < s.fin + 0.1);
  const fuerte = sub?.resaltado ? interpolate(t - sub.inicio, [0, 0.12, 0.5], [0, 1, 0.4], C) : 0;

  // Boca: abierta con el volumen; forma A / O / E según la sílaba.
  const forma = Math.floor(azar(Math.floor(frame / 4)) * 3);
  const bw = [62, 38, 70][forma], bh = 6 + v * [46, 40, 26][forma];

  const cab = Math.sin(frame / 25) * 4 + (azar(i + 3) - 0.5) * 8; // inclinación de cabeza
  const bob = -v * 10 + Math.sin(frame / 12) * 3;
  const ant = Math.sin(frame / 6) * 9 + v * 10;

  // Brazo izquierdo (del espectador): hombro → codo → muñeca.
  const hx = 118, hy = 330;
  const cx = hx + Math.cos(rad(a1)) * 62, cy = hy + Math.sin(rad(a1)) * 62;
  const mx = cx + Math.cos(rad(a2)) * 58, my = cy + Math.sin(rad(a2)) * 58;

  return (
    <svg width={alto * (420 / 620)} height={alto} viewBox="-10 -20 420 620" style={{ overflow: "visible" }}>
      <g transform={`translate(0 ${bob})`}>
        {/* piernas y tenis */}
        {[150, 250].map((x, k) => (
          <g key={x} stroke={BORDE} strokeWidth={6}>
            <rect x={x - 18} y={490} width={36} height={48} fill={VERDE} />
            <path d={`M${x - 42} 572 Q${x - 44} 536 ${x - 16} 530 L${x + 22} 530 Q${x + 44} 546 ${x + 46} 572 Z`} fill="#1f5fbf" />
            <path d={`M${x - 44} 572 L${x + 48} 572 L${x + 48} 584 L${x - 44} 584 Z`} fill="#fff" />
            <path d={`M${x - 30} 556 Q${x} ${548 + k} ${x + 30} 552`} fill="none" stroke="#fff" strokeWidth={6} />
          </g>
        ))}
        {/* short */}
        <path d="M118 440 L282 440 L292 500 L208 500 L200 478 L192 500 L108 500 Z" fill="#1d3f8f" stroke={BORDE} strokeWidth={6} strokeLinejoin="round" />
        {/* torso: jersey amarillo con hombros de rombos */}
        <path d="M112 318 Q200 296 288 318 L300 446 L100 446 Z" fill="#f3e27a" stroke={BORDE} strokeWidth={6} strokeLinejoin="round" />
        {[0, 1, 2].map((k) => <path key={k} d={`M${122 + k * 22} 322 l11 -10 l11 10 l-11 10 Z`} fill={k % 2 ? "#1d3f8f" : "#e63946"} stroke={BORDE} strokeWidth={2} />)}
        {[0, 1, 2].map((k) => <path key={k} d={`M${234 + k * 22} 322 l11 -10 l11 10 l-11 10 Z`} fill={k % 2 ? "#e63946" : "#1d3f8f"} stroke={BORDE} strokeWidth={2} />)}
        <path d="M176 304 L200 336 L224 304" fill="none" stroke="#1d3f8f" strokeWidth={10} />
        <circle cx={250} cy={372} r={17} fill="#1d3f8f" stroke={BORDE} strokeWidth={4} />
        <text x={250} y={380} textAnchor="middle" fontFamily={FUENTE} fontWeight={900} fontSize={20} fill="#ffd60a">K</text>
        {/* cadena de oro con balón de dije */}
        <path d="M168 312 Q200 378 232 312" fill="none" stroke="#c9a227" strokeWidth={9} strokeDasharray="7 3" />
        <circle cx={200} cy={364} r={15} fill="#fff" stroke="#c9a227" strokeWidth={5} />
        <circle cx={200} cy={364} r={5} fill="#111" />

        {/* brazo derecho cargando el balón, con reloj de oro */}
        <path d="M284 330 Q330 370 318 430" fill="none" stroke={BORDE} strokeWidth={30} strokeLinecap="round" />
        <path d="M284 330 Q330 370 318 430" fill="none" stroke={VERDE} strokeWidth={20} strokeLinecap="round" />
        <g transform={`rotate(${frame * 0.6 * 0 + v * 4} 300 440)`}>
          <circle cx={290} cy={440} r={58} fill="#fff" stroke={BORDE} strokeWidth={6} />
          <polygon points="290,418 311,433 303,458 277,458 269,433" fill="#1f5fbf" stroke={BORDE} strokeWidth={3} />
          {[0, 1, 2, 3, 4].map((k) => { const a = -Math.PI / 2 + (k * 2 * Math.PI) / 5; return <line key={k} x1={290 + Math.cos(a) * 26} y1={440 + Math.sin(a) * 26} x2={290 + Math.cos(a) * 55} y2={440 + Math.sin(a) * 55} stroke={BORDE} strokeWidth={3} />; })}
        </g>
        <rect x={304} y={404} width={30} height={20} rx={5} fill="#f2b705" stroke={BORDE} strokeWidth={4} transform="rotate(-10 319 414)" />
        <ellipse cx={322} cy={452} rx={20} ry={24} fill={VERDE} stroke={BORDE} strokeWidth={5} />

        {/* brazo izquierdo con gestos */}
        <polyline points={`${hx},${hy} ${cx},${cy} ${mx},${my}`} fill="none" stroke={BORDE} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
        <polyline points={`${hx},${hy} ${cx},${cy} ${mx},${my}`} fill="none" stroke={VERDE} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />
        <g transform={`translate(${mx} ${my}) rotate(${a2 + 90}) scale(1.15)`}><ManoSvg tipo={p.mano} /></g>
        {/* mangas */}
        <path d="M100 316 Q114 300 136 312 L128 352 Q108 352 96 340 Z" fill="#f3e27a" stroke={BORDE} strokeWidth={5} />
        <path d="M300 316 Q286 300 264 312 L272 352 Q292 352 304 340 Z" fill="#f3e27a" stroke={BORDE} strokeWidth={5} />

        {/* cabeza */}
        <g transform={`rotate(${cab} 200 290)`}>
          <rect x={186} y={272} width={28} height={34} fill={VERDE} stroke={BORDE} strokeWidth={5} />
          {[[150, -1], [250, 1]].map(([x, s]) => (
            <g key={x} transform={`rotate(${ant * s} ${x} 78)`}>
              <path d={`M${x} 80 Q${x + s * 4} 40 ${x + s * 30} 8`} fill="none" stroke={BORDE} strokeWidth={16} strokeLinecap="round" />
              <path d={`M${x} 80 Q${x + s * 4} 40 ${x + s * 30} 8`} fill="none" stroke={VERDE} strokeWidth={8} strokeLinecap="round" />
              <circle cx={x + s * 32} cy={4} r={22} fill="#9b5de5" stroke={BORDE} strokeWidth={5} />
              <circle cx={x + s * 26} cy={-3} r={6} fill="#fff" opacity={0.7} />
            </g>
          ))}
          <ellipse cx={200} cy={180} rx={132} ry={118} fill={VERDE} stroke={BORDE} strokeWidth={6} />
          {[[150, 92, 14], [232, 86, 10], [268, 120, 12], [120, 128, 9], [196, 70, 8], [290, 168, 9], [106, 190, 8]].map(([x, y, r], k) => (
            <circle key={k} cx={x} cy={y} r={r} fill={VERDE_O} opacity={0.6} />
          ))}
          {/* cejas (suben en palabras fuertes) */}
          <g transform={`translate(0 ${-fuerte * 14})`} stroke={VERDE_O} strokeWidth={9} strokeLinecap="round" fill="none">
            <path d="M104 128 Q140 112 176 124" /><path d="M224 124 Q260 112 296 128" />
          </g>
          {/* lentes azules */}
          <g transform={`translate(0 ${-fuerte * 8})`}>
            <path d="M80 146 L320 146" stroke="#1f5fbf" strokeWidth={10} />
            {[[86, 192], [210, 316]].map(([x0, x1], k) => (
              <g key={k}>
                <rect x={x0} y={142} width={x1 - x0 - 2} height={70} rx={22} fill="#1f5fbf" stroke={BORDE} strokeWidth={5} />
                <rect x={x0 + 10} y={152} width={x1 - x0 - 22} height={50} rx={14} fill="#1b1033" />
                <path d={`M${x0 + 22 + ((frame * 2 + k * 30) % 90) * 0.6} 160 l14 0 l-24 34 l-14 0 Z`} fill="#fff" opacity={0.35} />
              </g>
            ))}
          </g>
          {/* boca */}
          {bh < 9 ? (
            <path d={`M${200 - bw / 2} 246 Q200 ${262} ${200 + bw / 2} 246`} fill="none" stroke={BORDE} strokeWidth={6} strokeLinecap="round" />
          ) : (
            <g>
              <path d={`M${200 - bw / 2} 244 Q200 ${240} ${200 + bw / 2} 244 Q${200 + bw / 2} ${244 + bh} 200 ${246 + bh} Q${200 - bw / 2} ${244 + bh} ${200 - bw / 2} 244 Z`}
                fill="#5a0f1e" stroke={BORDE} strokeWidth={5} />
              <path d={`M${200 - bw / 2 + 6} 246 L${200 + bw / 2 - 6} 246 L${200 + bw / 2 - 10} 253 L${200 - bw / 2 + 10} 253 Z`} fill="#fff" />
              <ellipse cx={200} cy={240 + bh} rx={bw * 0.28} ry={Math.max(3, bh * 0.25)} fill="#ff7aa2" />
            </g>
          )}
        </g>
      </g>
    </svg>
  );
};
