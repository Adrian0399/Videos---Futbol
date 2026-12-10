import React from "react";
import { AbsoluteFill, random } from "remotion";
import type { Frase, PropsEscena } from "./tipos";
import { Jugador, Publico, salto } from "./piezas";
import { FUENTE } from "./Subtitulos";

// Piezas de escenario reutilizables para las versiones con dibujos.

/** Fondo con degradado radial (y rayos que giran, opcional). */
export const Fondo: React.FC<{ a: string; b: string; rayos?: boolean; f?: number; cy?: string }> = ({ a, b, rayos, f = 0, cy = "40%" }) => (
  <>
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% ${cy}, ${a}, ${b} 75%)` }} />
    {rayos && (
      <AbsoluteFill style={{
        background: `repeating-conic-gradient(from 0deg at 50% ${cy}, rgba(255,255,255,0.10) 0deg 10deg, transparent 10deg 20deg)`,
        transform: `rotate(${f * 0.5}deg) scale(2.2)`, transformOrigin: `50% ${cy}`,
      }} />
    )}
  </>
);

/** Estadio de noche: cielo, público y césped desde `pasto`. */
export const Estadio: React.FC<{ f: number; pasto?: number; colores?: string[]; cielo?: [string, string] }> = ({
  f, pasto = 760, colores, cielo = ["#0d1b2a", "#1b263b"],
}) => (
  <>
    <AbsoluteFill style={{ background: `linear-gradient(${cielo[0]}, ${cielo[1]})` }} />
    {[-1, 1].map((s) => (
      <div key={s} style={{ position: "absolute", top: -200, left: 540 + s * 430 - 120, width: 240, height: 1500,
        background: "linear-gradient(rgba(255,255,220,0.25), transparent 70%)", transform: `rotate(${s * -22}deg)`,
        transformOrigin: "top center", filter: "blur(10px)" }} />
    ))}
    <Publico f={f} top={pasto - 360} filas={5} colores={colores} />
    <div style={{ position: "absolute", left: 0, right: 0, top: pasto, bottom: 0,
      background: "repeating-linear-gradient(90deg, #2f9a4a 0 120px, #288a41 120px 240px)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: pasto, height: 14, background: "#e9e9e9" }} />
  </>
);

/** Portería de frente con red. */
export const Porteria: React.FC<{ w?: number }> = ({ w = 700 }) => (
  <svg width={w} height={w * 0.45} viewBox="0 0 200 90" style={{ overflow: "visible" }}>
    <rect x="6" y="6" width="188" height="84" fill="rgba(255,255,255,0.06)" />
    <g stroke="rgba(255,255,255,0.45)" strokeWidth="1.2">
      {Array.from({ length: 19 }, (_, i) => <line key={`v${i}`} x1={6 + i * 10.4} y1="6" x2={6 + i * 10.4} y2="90" />)}
      {Array.from({ length: 8 }, (_, i) => <line key={`h${i}`} x1="6" y1={6 + i * 11} x2="194" y2={6 + i * 11} />)}
    </g>
    <path d="M6 90 L6 6 L194 6 L194 90" stroke="#fff" strokeWidth="7" fill="none" strokeLinejoin="round" />
    <path d="M6 90 L6 6 L194 6 L194 90" stroke="#000" strokeWidth="1.5" fill="none" />
  </svg>
);

/** Balón plano sencillo (para muchos balones a la vez). */
export const BalonPlano: React.FC<{ size?: number; giro?: number }> = ({ size = 60, giro = 0 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" style={{ transform: `rotate(${giro}deg)` }}>
    <circle cx="20" cy="20" r="18" fill="#fff" stroke="#000" strokeWidth="2.5" />
    <polygon points="20,12 27.6,17.5 24.7,26.5 15.3,26.5 12.4,17.5" fill="#111" />
    {[0, 1, 2, 3, 4].map((k) => {
      const a = -Math.PI / 2 + (k * 2 * Math.PI) / 5;
      return <line key={k} x1={20 + Math.cos(a) * 8} y1={20 + Math.sin(a) * 8} x2={20 + Math.cos(a) * 17} y2={20 + Math.sin(a) * 17} stroke="#111" strokeWidth="2" />;
    })}
  </svg>
);

/** Bandera de franjas (horizontal por defecto). */
export const Bandera: React.FC<{ colores: string[]; w?: number; vertical?: boolean; extra?: React.ReactNode }> = ({ colores, w = 220, vertical, extra }) => (
  <div style={{ position: "relative", width: w, height: w * 0.62, border: "6px solid #000", display: "flex",
    flexDirection: vertical ? "row" : "column", overflow: "hidden", borderRadius: 8, boxShadow: "0 10px 0 rgba(0,0,0,0.35)" }}>
    {colores.map((c, i) => <div key={i} style={{ flex: 1, background: c }} />)}
    {extra && <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>{extra}</div>}
  </div>
);

/** Camiseta de fútbol (con rayas, corbata y desteñido opcionales). */
export const Camiseta: React.FC<{ color: string; rayas?: string; corbata?: boolean; w?: number; destenido?: number }> = ({
  color, rayas, corbata, w = 320, destenido = 0,
}) => (
  <svg width={w} height={w} viewBox="0 0 100 100" style={{ overflow: "visible", filter: destenido ? `saturate(${1 - destenido * 0.85}) brightness(${1 + destenido * 0.25})` : undefined }}>
    <defs><clipPath id={`cam${color.slice(1)}${rayas ?? ""}`}><path d="M30 8 L42 4 Q50 12 58 4 L70 8 L94 26 L82 42 L74 36 L74 96 L26 96 L26 36 L18 42 L6 26 Z" /></clipPath></defs>
    <path d="M30 8 L42 4 Q50 12 58 4 L70 8 L94 26 L82 42 L74 36 L74 96 L26 96 L26 36 L18 42 L6 26 Z" fill={color} />
    {rayas && (
      <g clipPath={`url(#cam${color.slice(1)}${rayas})`}>
        {[14, 30, 46, 62, 78].map((x) => <rect key={x} x={x} y="0" width="8" height="100" fill={rayas} />)}
      </g>
    )}
    <path d="M30 8 L42 4 Q50 12 58 4 L70 8 L94 26 L82 42 L74 36 L74 96 L26 96 L26 36 L18 42 L6 26 Z" fill="none" stroke="#000" strokeWidth="3.5" strokeLinejoin="round" />
    {corbata && <path d="M47 10 L53 10 L55 16 L52 46 L50 50 L48 46 L45 16 Z" fill="#111" stroke="#000" strokeWidth="1.5" />}
  </svg>
);

/** Persona con sombrero opcional (policía inglés, ratero, chef). */
export const Persona: React.FC<{
  size: number; color: string; short?: string; cara?: "normal" | "enojado" | "sorpresa" | "risa"; sombrero?: "bobby" | "ratero" | "chef" | "bombin" | "gorra";
  paso?: number; brazo?: number; antifaz?: boolean; barba?: boolean; bigote?: boolean; rayas?: string; tarjeta?: string; corbata?: boolean;
}> = ({ size, color, short, cara, sombrero, paso, brazo, antifaz, barba, bigote, rayas, tarjeta, corbata }) => (
  <div style={{ position: "relative", width: size, height: size * 1.7 }}>
    <Jugador color={color} short={short} cara={cara} size={size} paso={paso} brazo={brazo} rayas={rayas} tarjeta={tarjeta} />
    <svg width={size} height={size * 1.7} viewBox="0 0 60 102" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {antifaz && <><rect x="14" y="14" width="32" height="9" rx="4" fill="#111" /><circle cx="24" cy="19" r="2.4" fill="#fff" /><circle cx="36" cy="19" r="2.4" fill="#fff" /></>}
      {corbata && <path d="M27.5 37 L32.5 37 L33.5 42 L31 62 L30 64 L29 62 L26.5 42 Z" fill="#111" />}
      {barba && <path d="M14 22 Q30 60 46 22 Q40 34 30 34 Q20 34 14 22 Z" fill="#f1f1f1" stroke="#000" strokeWidth="2" />}
      {bigote && <path d="M22 26 Q26 22 30 26 Q34 22 38 26" stroke="#3b2a1a" strokeWidth="4" fill="none" strokeLinecap="round" />}
      {sombrero === "bobby" && (
        <g stroke="#000" strokeWidth="3">
          <path d="M14 10 Q14 -26 30 -28 Q46 -26 46 10 Z" fill="#14213d" />
          <rect x="11" y="6" width="38" height="6" rx="3" fill="#14213d" />
          <circle cx="30" cy="-4" r="5" fill="#d9d9d9" />
        </g>
      )}
      {sombrero === "ratero" && <path d="M12 12 Q12 -8 30 -8 Q48 -8 48 12 Z" fill="#222" stroke="#000" strokeWidth="3" />}
      {sombrero === "chef" && <path d="M16 6 Q8 -14 22 -12 Q26 -24 38 -12 Q52 -14 44 6 Z" fill="#fff" stroke="#000" strokeWidth="3" />}
      {sombrero === "bombin" && <g stroke="#000" strokeWidth="3"><ellipse cx="30" cy="6" rx="24" ry="4" fill="#111" /><path d="M17 6 Q17 -16 30 -16 Q43 -16 43 6 Z" fill="#1a1a1a" /></g>}
      {sombrero === "gorra" && <g stroke="#000" strokeWidth="3"><path d="M13 10 Q13 -8 30 -8 Q47 -8 47 10 Z" fill="#1d3557" /><path d="M44 8 L60 10 L46 12 Z" fill="#1d3557" /></g>}
    </svg>
  </div>
);

/** Lágrimas que caen a chorros desde (x, y). */
export const Lagrimas: React.FC<{ f: number; x: number; y: number; sep?: number }> = ({ f, x, y, sep = 70 }) => (
  <>
    {Array.from({ length: 10 }, (_, i) => {
      const lado = i % 2 ? 1 : -1;
      const p = ((f * 3 + i * 9) % 40) / 40;
      return (
        <div key={i} style={{ position: "absolute", left: x + lado * (sep / 2 + p * 90), top: y + p * p * 260, width: 22, height: 30,
          borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", background: "#7cc6ff", border: "3px solid #1d4e89", opacity: 1 - p * 0.6 }} />
      );
    })}
  </>
);

/** Vapor saliendo (enojo). */
export const Vapor: React.FC<{ f: number; x: number; y: number }> = ({ f, x, y }) => (
  <>
    {Array.from({ length: 5 }, (_, i) => {
      const p = ((f * 2 + i * 14) % 70) / 70;
      return <div key={i} style={{ position: "absolute", left: x + (i - 2) * 34 + Math.sin(f / 4 + i) * 16, top: y - p * 240,
        width: 50 + p * 60, height: 50 + p * 60, borderRadius: "50%", background: "#fff", opacity: (1 - p) * 0.85 }} />;
    })}
  </>
);

/** Lluvia de billetes. */
export const Billetes: React.FC<{ f: number; desde: number; x0?: number; ancho?: number; simbolo?: string }> = ({ f, desde, x0 = 60, ancho = 960, simbolo = "$" }) => (
  <>
    {f >= desde && Array.from({ length: 16 }, (_, i) => (
      <div key={i} style={{ position: "absolute", left: x0 + random(`bx${i}`) * ancho, top: ((f - desde) * 14 + random(`by${i}`) * 900) % 1100 - 120,
        width: 100, height: 52, background: "#52b788", border: "4px solid #000", borderRadius: 6, transform: `rotate(${f * 6 + i * 30}deg)`,
        fontFamily: FUENTE, fontWeight: 900, fontSize: 32, textAlign: "center", lineHeight: "44px" }}>{simbolo}</div>
    ))}
  </>
);

/** Sello grande (tipo "FUERA", "SECRETO"). */
export const Sello: React.FC<{ children: React.ReactNode; color?: string; size?: number }> = ({ children, color = "#e63946", size = 110 }) => (
  <div style={{ border: `12px solid ${color}`, borderRadius: 18, padding: "6px 30px", fontFamily: FUENTE, fontWeight: 900, fontSize: size,
    color, background: "rgba(255,255,255,0.88)", textTransform: "uppercase", whiteSpace: "nowrap" }}>{children}</div>
);

/** Todos los frames locales en que aparece una palabra en la frase (no solo la primera vez). */
export const todasLasVeces = (frase: Frase, palabra: string) => {
  const limpia = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9ñ]/g, "");
  const ini = Math.round(frase.inicio * 30);
  return frase.subtitulos.filter((s) => s.texto.split(/\s+/).some((w) => limpia(w) === limpia(palabra))).map((s) => Math.round(s.inicio * 30) - ini);
};

/** Portal en círculo que muestra la primera escena (para cerrar el bucle). */
export const Portal: React.FC<{
  f: number; desde: number; Primera: React.FC<PropsEscena>; frase: Frase; x: number; y: number; r: number;
}> = ({ f, desde, Primera, frase, x, y, r }) => {
  if (f < desde) return null;
  const p = salto(f, desde, 160, 13);
  return (
    <>
      <AbsoluteFill style={{ background: "#000", opacity: 0.55 * p }} />
      <AbsoluteFill style={{ clipPath: `circle(${r * p}px at ${x}px ${y}px)` }}>
        <Primera f={0} dur={1} frase={frase} cuando={() => 9999} />
      </AbsoluteFill>
      <div style={{ position: "absolute", left: x - r * p - 8, top: y - r * p - 8, width: (r * p + 8) * 2, height: (r * p + 8) * 2,
        borderRadius: "50%", border: "16px solid #ffd60a", boxSizing: "border-box", boxShadow: "0 0 60px 10px rgba(255,214,10,0.5)" }} />
    </>
  );
};
