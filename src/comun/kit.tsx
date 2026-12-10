import React, { createContext, useContext } from "react";
import { AbsoluteFill } from "remotion";
import type { PropsEscena } from "./tipos";
import { En, Etiqueta, Texto, salto } from "./piezas";
import { Fondo, Persona, todasLasVeces } from "./escenario";

// Kit para escribir escenas cortas: cada pieza aparece (con muelle) cuando la voz dice su palabra.

const Ctx = createContext<PropsEscena>(null as unknown as PropsEscena);
export const useEsc = () => useContext(Ctx);

type Extra = { t: (w?: string | number) => number; veces: (w: string) => number[] };
export const escena = (fn: (p: PropsEscena & Extra) => React.ReactNode): React.FC<PropsEscena> => (p) => {
  const t = (w?: string | number) => (w === undefined ? 0 : typeof w === "number" ? w : p.cuando(w));
  const veces = (w: string) => todasLasVeces(p.frase, w);
  return <Ctx.Provider value={p}><AbsoluteFill>{fn({ ...p, t, veces })}</AbsoluteFill></Ctx.Provider>;
};

type PopP = {
  x: number; y: number; w?: string | number; g?: number; s?: number; op?: number; fijo?: boolean; fuerte?: boolean; children: React.ReactNode;
};
/** Aparece en la palabra `w` (o en el frame `w` si es número). `fijo` = ya está desde el inicio, sin muelle. */
export const Pop: React.FC<PopP> = ({ x, y, w, g = 0, s = 1, op, fijo, fuerte, children }) => {
  const { f, cuando } = useEsc();
  const t0 = w === undefined ? 0 : typeof w === "number" ? w : cuando(w);
  const e = fijo ? 1 : salto(f, t0 - 3, fuerte ? 260 : 180, fuerte ? 8 : 12);
  return <En x={x} y={y} escala={e * s} giro={g} opacidad={op}>{children}</En>;
};

export const Lbl: React.FC<Omit<PopP, "children"> & { children: React.ReactNode; fondo?: string; color?: string; size?: number }> = ({
  children, fondo = "#fff", color = "#111", size = 52, ...p
}) => <Pop {...p}><Etiqueta fondo={fondo} color={color} size={size}>{children}</Etiqueta></Pop>;

export const Big: React.FC<Omit<PopP, "children"> & { children: React.ReactNode; color?: string; size?: number; borde?: number }> = ({
  children, color = "#ffd60a", size = 130, borde = 16, ...p
}) => <Pop fuerte {...p}><Texto size={size} color={color} borde={borde}>{children}</Texto></Pop>;

export const Bg: React.FC<{ a: string; b: string; rayos?: boolean; cy?: string }> = ({ a, b, rayos, cy }) => {
  const { f } = useEsc();
  return <Fondo a={a} b={b} rayos={rayos} f={f} cy={cy} />;
};

/** Ya pasó la palabra `w` (y existe en la frase). */
export const ya = (f: number, t0: number) => t0 > 0 && f >= t0 - 2;

type Accesorio = "casco-ingles" | "casco-aleman" | "lentes" | "ojeras" | "cuernos" | "cuerdas" | "policia" | "medallas" | "gorro-navidad";
/** Persona con accesorios dibujados encima (mismo viewBox 60×102 que el muñeco). */
export const Gente: React.FC<React.ComponentProps<typeof Persona> & { acc?: Accesorio[] }> = ({ acc = [], ...p }) => (
  <div style={{ position: "relative" }}>
    <Persona {...p} />
    <svg width={p.size} height={p.size * 1.7} viewBox="0 0 60 102" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <g stroke="#000" strokeWidth="3" strokeLinejoin="round">
        {acc.includes("casco-ingles") && <><ellipse cx="30" cy="7" rx="27" ry="5" fill="#6b7f3a" /><path d="M15 7 Q16 -10 30 -10 Q44 -10 45 7 Z" fill="#6b7f3a" /></>}
        {acc.includes("casco-aleman") && <><path d="M11 10 Q11 -10 30 -10 Q49 -10 49 10 L52 14 L8 14 Z" fill="#5a5f66" /><path d="M27 -10 L30 -24 L33 -10 Z" fill="#c9a227" /></>}
        {acc.includes("policia") && <><path d="M12 6 Q12 -10 30 -10 Q48 -10 48 6 Z" fill="#1d3557" /><rect x="10" y="4" width="40" height="6" rx="3" fill="#111" /><circle cx="30" cy="-2" r="4" fill="#ffd60a" /></>}
        {acc.includes("gorro-navidad") && <><path d="M12 6 Q20 -18 44 -12 L48 6 Z" fill="#d62828" /><rect x="10" y="3" width="40" height="7" rx="3" fill="#fff" /><circle cx="46" cy="-12" r="5" fill="#fff" /></>}
        {acc.includes("cuernos") && <><path d="M16 8 Q8 -6 14 -14 Q16 -2 22 4 Z" fill="#b5171e" /><path d="M44 8 Q52 -6 46 -14 Q44 -2 38 4 Z" fill="#b5171e" /></>}
        {acc.includes("lentes") && <g fill="rgba(255,255,255,0.35)"><circle cx="23" cy="19" r="6" /><circle cx="37" cy="19" r="6" /><line x1="29" y1="19" x2="31" y2="19" /></g>}
        {acc.includes("ojeras") && <g fill="#4b3a5a" stroke="none" opacity="0.85"><ellipse cx="23.5" cy="22.5" rx="6" ry="3.5" /><ellipse cx="36.5" cy="22.5" rx="6" ry="3.5" /></g>}
        {acc.includes("medallas") && <g>{[20, 26, 32].map((x) => <circle key={x} cx={x} cy="46" r="2.6" fill="#ffd60a" />)}</g>}
        {acc.includes("cuerdas") && <g stroke="#c8a165" strokeWidth="4" fill="none">{[44, 54, 64, 82].map((y) => <path key={y} d={`M6 ${y} Q30 ${y + 6} 54 ${y}`} />)}</g>}
      </g>
    </svg>
  </div>
);
