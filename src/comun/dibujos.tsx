import React from "react";
import { AbsoluteFill, random } from "remotion";
import { FUENTE } from "./Subtitulos";

// Objetos dibujados reutilizables (reels 07b, 08b, 09b y siguientes).

const T: React.CSSProperties = { fontFamily: FUENTE, fontWeight: 900, textTransform: "uppercase" };

/** Vitrina: vidrio por delante o madera por detrás. */
export const Vitrina: React.FC<{ madera?: boolean; children?: React.ReactNode; w?: number }> = ({ madera, children, w = 520 }) => (
  <div style={{ position: "relative", width: w, height: w * 1.25 }}>
    <div style={{ position: "absolute", inset: 0, border: "10px solid #000", borderRadius: 16, overflow: "hidden",
      background: madera ? "repeating-linear-gradient(0deg, #a0672f 0 70px, #7a4a1f 70px 76px)" : "rgba(180,230,255,0.25)" }}>
      {!madera && <div style={{ position: "absolute", left: 40, top: 0, width: 60, height: "100%", background: "rgba(255,255,255,0.35)", transform: "skewX(-15deg)" }} />}
      {madera && [0.2, 0.55, 0.8].map((y) => <div key={y} style={{ position: "absolute", left: "30%", top: `${y * 100}%`, width: 18, height: 18, borderRadius: "50%", background: "#3b2410" }} />)}
    </div>
    {!madera && children && <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>{children}</div>}
    <div style={{ position: "absolute", left: -30, right: -30, bottom: -60, height: 60, background: "#3d2b1f", border: "8px solid #000", borderRadius: 10 }} />
  </div>
);

/** Hoja de calendario. */
export const Calendario: React.FC<{ arriba: string; abajo: string; w?: number }> = ({ arriba, abajo, w = 380 }) => (
  <div style={{ width: w, border: "8px solid #000", borderRadius: 24, overflow: "hidden", background: "#fff", boxShadow: "0 12px 0 rgba(0,0,0,0.35)", textAlign: "center" }}>
    <div style={{ ...T, background: "#e63946", color: "#fff", fontSize: w * 0.13, padding: "10px 0", borderBottom: "8px solid #000" }}>{arriba}</div>
    <div style={{ ...T, fontSize: w * 0.3, color: "#111", padding: "14px 0" }}>{abajo}</div>
  </div>
);

/** Marcador de partido. */
export const Marcador: React.FC<{ a: string; b: string; ga: number | string; gb: number | string; w?: number }> = ({ a, b, ga, gb, w = 760 }) => (
  <div style={{ ...T, display: "flex", alignItems: "center", gap: 18, background: "#111", border: "8px solid #000", borderRadius: 22, padding: "16px 28px",
    color: "#fff", fontSize: w * 0.09, boxShadow: "0 12px 0 rgba(0,0,0,0.4)" }}>
    <span>{a}</span>
    <span style={{ background: "#ffd60a", color: "#111", borderRadius: 12, padding: "4px 22px", fontSize: w * 0.12 }}>{ga}-{gb}</span>
    <span>{b}</span>
  </div>
);

export const XRoja: React.FC<{ size?: number }> = ({ size = 200 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100"><path d="M14 14 L86 86 M86 14 L14 86" stroke="#e63946" strokeWidth="16" strokeLinecap="round" /></svg>
);

export const Paloma: React.FC<{ size?: number }> = ({ size = 160 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100"><path d="M14 52 L40 78 L88 22" stroke="#2dc653" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>
);

/** Rejas de cárcel. */
export const Rejas: React.FC<{ w?: number; h?: number }> = ({ w = 700, h = 600 }) => (
  <div style={{ position: "relative", width: w, height: h, border: "12px solid #333", borderRadius: 10 }}>
    {Array.from({ length: 7 }, (_, i) => <div key={i} style={{ position: "absolute", top: 0, bottom: 0, left: `${8 + i * 14}%`, width: 16, background: "#555", border: "3px solid #000" }} />)}
  </div>
);

/** Fuego (llamitas). */
export const Fuego: React.FC<{ f: number; w?: number }> = ({ f, w = 360 }) => (
  <svg width={w} height={w * 0.6} viewBox="0 0 120 72" style={{ overflow: "visible" }}>
    {[0, 1, 2, 3, 4].map((i) => {
      const h = 40 + Math.sin(f / 3 + i * 1.7) * 12;
      const x = 14 + i * 23;
      return <path key={i} d={`M${x - 14} 72 Q${x - 12} ${72 - h * 0.6} ${x} ${72 - h} Q${x + 12} ${72 - h * 0.6} ${x + 14} 72 Z`}
        fill={i % 2 ? "#ffb703" : "#fb5607"} stroke="#000" strokeWidth="3" />;
    })}
  </svg>
);

/** Olla/caldero. */
export const Olla: React.FC<{ w?: number }> = ({ w = 420 }) => (
  <svg width={w} height={w * 0.7} viewBox="0 0 120 84">
    <path d="M6 10 L114 10 L104 70 Q60 86 16 70 Z" fill="#333" stroke="#000" strokeWidth="4" />
    <rect x="2" y="4" width="116" height="12" rx="6" fill="#555" stroke="#000" strokeWidth="4" />
    <ellipse cx="60" cy="12" rx="50" ry="4" fill="#ffb703" />
  </svg>
);

export const Lingote: React.FC<{ w?: number }> = ({ w = 160 }) => (
  <svg width={w} height={w * 0.55} viewBox="0 0 100 55">
    <path d="M18 6 L82 6 L96 48 L4 48 Z" fill="#f2b705" stroke="#000" strokeWidth="4" strokeLinejoin="round" />
    <path d="M26 14 L74 14" stroke="#fff3b0" strokeWidth="4" />
  </svg>
);

/** Copa actual (dos figuras en espiral que sostienen el mundo), estilizada. */
export const CopaActual: React.FC<{ h?: number }> = ({ h = 380 }) => (
  <svg width={h * 0.55} height={h} viewBox="0 0 110 200" style={{ overflow: "visible" }}>
    <defs><linearGradient id="oro2" x1="0" x2="1"><stop offset="0" stopColor="#b8860b" /><stop offset="0.5" stopColor="#ffe27a" /><stop offset="1" stopColor="#b8860b" /></linearGradient></defs>
    <g stroke="#000" strokeWidth="4" strokeLinejoin="round">
      <rect x="22" y="168" width="66" height="28" rx="4" fill="url(#oro2)" />
      <rect x="22" y="174" width="66" height="7" fill="#2d6a4f" />
      <rect x="22" y="186" width="66" height="7" fill="#2d6a4f" />
      <path d="M30 168 Q20 120 40 96 Q30 70 26 52 L84 52 Q80 70 70 96 Q90 120 80 168 Z" fill="url(#oro2)" />
      <path d="M40 96 Q58 120 70 96 M44 140 Q55 110 66 140" fill="none" />
      <circle cx="55" cy="36" r="30" fill="url(#oro2)" />
      <path d="M32 26 Q55 40 78 26 M30 44 Q55 30 80 44" fill="none" stroke="#b8860b" />
    </g>
  </svg>
);

/** Señal de ALTO. */
export const Alto: React.FC<{ size?: number; texto?: string }> = ({ size = 360, texto = "ALTO" }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <polygon points="30,3 70,3 97,30 97,70 70,97 30,97 3,70 3,30" fill="#e63946" stroke="#000" strokeWidth="4" />
    <polygon points="32,9 68,9 91,32 91,68 68,91 32,91 9,68 9,32" fill="none" stroke="#fff" strokeWidth="3" />
    <text x="50" y="60" textAnchor="middle" fontFamily={FUENTE} fontWeight={900} fontSize="26" fill="#fff">{texto}</text>
  </svg>
);

/** Campana de alarma. */
export const Alarma: React.FC<{ size?: number }> = ({ size = 200 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path d="M20 70 Q20 22 50 18 Q80 22 80 70 Z" fill="#ffd60a" stroke="#000" strokeWidth="5" />
    <rect x="12" y="68" width="76" height="12" rx="5" fill="#e63946" stroke="#000" strokeWidth="5" />
    <circle cx="50" cy="86" r="8" fill="#555" stroke="#000" strokeWidth="4" />
  </svg>
);

/** Bocadillo de "¡PUM!" (explosión de cómic). */
export const Pum: React.FC<{ size?: number; texto?: string; color?: string }> = ({ size = 300, texto = "¡PUM!", color = "#ffd60a" }) => (
  <div style={{ position: "relative", width: size, height: size }}>
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ position: "absolute", inset: 0 }}>
      <polygon points={Array.from({ length: 24 }, (_, k) => { const a = (k / 24) * Math.PI * 2; const r = k % 2 ? 30 : 48; return `${50 + Math.cos(a) * r},${50 + Math.sin(a) * r}`; }).join(" ")}
        fill={color} stroke="#000" strokeWidth="3" />
    </svg>
    <div style={{ ...T, position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.2, color: "#111" }}>{texto}</div>
  </div>
);

/** Hotel de noche con ventanas. */
export const Hotel: React.FC<{ f: number; w?: number }> = ({ f, w = 520 }) => (
  <div style={{ position: "relative", width: w, height: w * 1.3, background: "#3d405b", border: "10px solid #000", borderRadius: 10 }}>
    <div style={{ ...T, position: "absolute", top: -90, left: "50%", transform: "translateX(-50%)", background: "#e63946", color: "#fff", fontSize: w * 0.12, padding: "6px 24px", border: "6px solid #000", borderRadius: 12 }}>Hotel</div>
    {Array.from({ length: 12 }, (_, i) => (
      <div key={i} style={{ position: "absolute", left: `${10 + (i % 3) * 30}%`, top: `${8 + Math.floor(i / 3) * 22}%`, width: "20%", height: "14%",
        background: random(`hv${i}${Math.floor(f / 8)}`) > 0.4 ? "#ffd166" : "#22223b", border: "5px solid #000" }} />
    ))}
  </div>
);

/** Fuegos artificiales / cohetes. */
export const Cohetes: React.FC<{ f: number; n?: number }> = ({ f, n = 5 }) => (
  <>
    {Array.from({ length: n }, (_, i) => {
      const p = ((f + i * 13) % 40) / 40;
      const cx = 150 + random(`cx${i}`) * 780, cy = 200 + random(`cy${i}`) * 400;
      return (
        <svg key={i} style={{ position: "absolute", left: cx - 150, top: cy - 150, opacity: 1 - p }} width={300} height={300} viewBox="0 0 100 100">
          {Array.from({ length: 10 }, (_, k) => {
            const a = (k / 10) * Math.PI * 2;
            return <line key={k} x1={50 + Math.cos(a) * 8 * p} y1={50 + Math.sin(a) * 8 * p} x2={50 + Math.cos(a) * 45 * p} y2={50 + Math.sin(a) * 45 * p}
              stroke={["#ffd60a", "#ff3dc8", "#00d4ff", "#e63946"][i % 4]} strokeWidth="4" strokeLinecap="round" />;
          })}
        </svg>
      );
    })}
  </>
);

/** Reloj de pared. */
export const Reloj: React.FC<{ f: number; size?: number; vel?: number }> = ({ f, size = 300, vel = 1 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="45" fill="#fff" stroke="#000" strokeWidth="6" />
    {Array.from({ length: 12 }, (_, k) => { const a = (k / 12) * Math.PI * 2; return <line key={k} x1={50 + Math.cos(a) * 36} y1={50 + Math.sin(a) * 36} x2={50 + Math.cos(a) * 41} y2={50 + Math.sin(a) * 41} stroke="#000" strokeWidth="3" />; })}
    <line x1="50" y1="50" x2={50 + Math.cos(f * 0.02 * vel - Math.PI / 2) * 22} y2={50 + Math.sin(f * 0.02 * vel - Math.PI / 2) * 22} stroke="#000" strokeWidth="6" strokeLinecap="round" />
    <line x1="50" y1="50" x2={50 + Math.cos(f * 0.25 * vel - Math.PI / 2) * 34} y2={50 + Math.sin(f * 0.25 * vel - Math.PI / 2) * 34} stroke="#e63946" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

/** Vela encendida. */
export const Vela: React.FC<{ f: number; h?: number; i?: number }> = ({ f, h = 160, i = 0 }) => (
  <svg width={h * 0.4} height={h} viewBox="0 0 40 100" style={{ overflow: "visible" }}>
    <path d={`M20 ${8 + Math.sin(f / 3 + i)} Q30 22 20 30 Q10 22 20 ${8 + Math.sin(f / 3 + i)}Z`} fill="#ffb703" stroke="#000" strokeWidth="2" />
    <rect x="10" y="32" width="20" height="66" rx="3" fill="#fff8e7" stroke="#000" strokeWidth="3" />
  </svg>
);

/** Cerillo encendido. */
export const Cerillo: React.FC<{ f: number; h?: number }> = ({ f, h = 260 }) => (
  <svg width={h * 0.4} height={h} viewBox="0 0 40 100" style={{ overflow: "visible" }}>
    <path d={`M20 ${2 + Math.sin(f / 2) * 2} Q34 18 20 28 Q6 18 20 ${2 + Math.sin(f / 2) * 2}Z`} fill="#fb5607" stroke="#000" strokeWidth="2" />
    <ellipse cx="20" cy="30" rx="7" ry="9" fill="#9d0208" stroke="#000" strokeWidth="2" />
    <rect x="16" y="36" width="8" height="62" fill="#e9c891" stroke="#000" strokeWidth="2" />
  </svg>
);

/** Bidón/tanque de gasolina. */
export const Tanque: React.FC<{ w?: number }> = ({ w = 300 }) => (
  <div style={{ ...T, width: w, height: w * 1.2, background: "#d62828", border: "10px solid #000", borderRadius: 30, color: "#fff",
    display: "flex", alignItems: "center", justifyContent: "center", fontSize: w * 0.13, position: "relative" }}>
    Gasolina
    <div style={{ position: "absolute", top: -50, right: 30, width: 60, height: 50, background: "#333", border: "8px solid #000", borderRadius: 8 }} />
  </div>
);

/** Celular con botón de compartir. */
export const Celular: React.FC<{ w?: number; children?: React.ReactNode }> = ({ w = 300, children }) => (
  <div style={{ width: w, height: w * 1.9, background: "#111", borderRadius: 40, border: "8px solid #000", padding: 16, boxSizing: "border-box" }}>
    <div style={{ width: "100%", height: "100%", borderRadius: 26, background: "#4cc9f0", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>{children}</div>
  </div>
);

/** Máquina de escribir. */
export const MaquinaEscribir: React.FC<{ w?: number; f?: number }> = ({ w = 340, f = 0 }) => (
  <svg width={w} height={w * 0.8} viewBox="0 0 120 96" style={{ overflow: "visible" }}>
    <rect x="30" y={0 - (f % 8 < 4 ? 2 : 0)} width="60" height="34" fill="#fff" stroke="#000" strokeWidth="3" />
    {[8, 14, 20, 26].map((y) => <line key={y} x1="36" y1={y} x2="84" y2={y} stroke="#999" strokeWidth="2" />)}
    <rect x="10" y="30" width="100" height="16" rx="6" fill="#333" stroke="#000" strokeWidth="4" />
    <path d="M6 46 L114 46 L118 90 L2 90 Z" fill="#1d3557" stroke="#000" strokeWidth="4" />
    {Array.from({ length: 18 }, (_, k) => <circle key={k} cx={16 + (k % 9) * 11} cy={60 + Math.floor(k / 9) * 14} r="4" fill="#ddd" stroke="#000" strokeWidth="1.5" />)}
  </svg>
);

/** Bufanda de afición. */
export const Bufanda: React.FC<{ texto: string; colores?: [string, string]; w?: number }> = ({ texto, colores = ["#e63946", "#fff"], w = 860 }) => (
  <div style={{ ...T, width: w, padding: "18px 0", textAlign: "center", fontSize: w * 0.07, color: colores[1], border: "8px solid #000", borderRadius: 10,
    background: `repeating-linear-gradient(90deg, ${colores[0]} 0 60px, #111 60px 72px)`, WebkitTextStroke: "3px #000" }}>{texto}</div>
);

/** Trinchera: zanja de lodo con costales. */
export const Trinchera: React.FC<{ top?: number }> = ({ top = 900 }) => (
  <>
    <div style={{ position: "absolute", left: 0, right: 0, top, bottom: 0, background: "linear-gradient(#5c4033, #3b2a20)" }} />
    {Array.from({ length: 9 }, (_, i) => (
      <div key={i} style={{ position: "absolute", left: i * 125 - 20, top: top - 60 - (i % 2) * 30, width: 150, height: 70, borderRadius: 30,
        background: "#c2a878", border: "6px solid #000" }} />
    ))}
  </>
);

/** Alambre de púas. */
export const Alambre: React.FC<{ y: number }> = ({ y }) => (
  <svg style={{ position: "absolute", left: 0, top: y - 30 }} width={1080} height={60}>
    <path d={Array.from({ length: 28 }, (_, k) => `${k ? "L" : "M"}${k * 40} ${30 + (k % 2 ? -14 : 14)}`).join(" ")} stroke="#555" strokeWidth="5" fill="none" />
    {Array.from({ length: 27 }, (_, k) => <path key={k} d={`M${k * 40 + 14} 20 L${k * 40 + 26} 40 M${k * 40 + 26} 20 L${k * 40 + 14} 40`} stroke="#333" strokeWidth="4" />)}
  </svg>
);

export const Rata: React.FC<{ w?: number; paso?: number }> = ({ w = 160, paso = 0 }) => (
  <svg width={w} height={w * 0.5} viewBox="0 0 100 50" style={{ overflow: "visible" }}>
    <path d="M6 34 Q-10 30 -20 40" stroke="#c9a0a0" strokeWidth="4" fill="none" />
    <ellipse cx="40" cy="30" rx="34" ry="16" fill="#777" stroke="#000" strokeWidth="4" />
    <circle cx="74" cy="26" r="14" fill="#777" stroke="#000" strokeWidth="4" />
    <circle cx="70" cy="12" r="7" fill="#c9a0a0" stroke="#000" strokeWidth="3" />
    <circle cx="80" cy="22" r="2.5" fill="#000" /><circle cx="88" cy="28" r="3" fill="#ff7aa2" />
    {[24, 52].map((x, i) => <line key={x} x1={x} y1="44" x2={x + Math.sin(paso + i * 3) * 6} y2="52" stroke="#000" strokeWidth="4" />)}
  </svg>
);

export const Nieve: React.FC<{ f: number; n?: number }> = ({ f, n = 60 }) => (
  <>
    {Array.from({ length: n }, (_, i) => (
      <div key={i} style={{ position: "absolute", left: random(`nv${i}`) * 1080 + Math.sin(f / 15 + i) * 20, top: ((f * 4 + random(`nt${i}`) * 1900) % 1900) - 40,
        width: 14, height: 14, borderRadius: "50%", background: "#fff", opacity: 0.85 }} />
    ))}
  </>
);

export const Inodoro: React.FC<{ size?: number }> = ({ size = 220 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <rect x="58" y="6" width="34" height="46" rx="6" fill="#fff" stroke="#000" strokeWidth="4" />
    <path d="M8 50 L92 50 Q90 76 62 80 L66 96 L34 96 L38 80 Q10 76 8 50 Z" fill="#fff" stroke="#000" strokeWidth="4" />
    <ellipse cx="50" cy="50" rx="42" ry="8" fill="#cfe8ff" stroke="#000" strokeWidth="4" />
  </svg>
);

/** Arbolito de Navidad con velitas. */
export const Arbolito: React.FC<{ f: number; h?: number }> = ({ f, h = 360 }) => (
  <svg width={h * 0.75} height={h} viewBox="0 0 90 120" style={{ overflow: "visible" }}>
    <rect x="38" y="100" width="14" height="18" fill="#6b3e1f" stroke="#000" strokeWidth="3" />
    {[[45, 8, 20, 50], [45, 30, 30, 76], [45, 54, 40, 102]].map(([x, y, w, b], i) => (
      <path key={i} d={`M${x} ${y} L${x + w} ${b} L${x - w} ${b} Z`} fill="#2d6a4f" stroke="#000" strokeWidth="3" strokeLinejoin="round" />
    ))}
    {[[34, 48], [58, 46], [28, 74], [62, 72], [45, 88], [22, 98], [70, 98]].map(([x, y], i) => (
      <g key={i}><rect x={x - 2} y={y - 6} width="4" height="8" fill="#fff" /><circle cx={x} cy={y - 9 + Math.sin(f / 3 + i)} r="3" fill="#ffb703" /></g>
    ))}
    <polygon points="45,0 48,7 55,7 49,11 51,18 45,14 39,18 41,11 35,7 42,7" fill="#ffd60a" stroke="#000" strokeWidth="2" />
  </svg>
);

/** Notas musicales flotando. */
export const Notas: React.FC<{ f: number; x: number; y: number; n?: number }> = ({ f, x, y, n = 5 }) => (
  <>
    {Array.from({ length: n }, (_, i) => {
      const p = ((f * 1.5 + i * 16) % 80) / 80;
      return <div key={i} style={{ ...T, position: "absolute", left: x + Math.sin(f / 8 + i) * 80 + (i - n / 2) * 40, top: y - p * 380, fontSize: 80, color: "#fff",
        opacity: 1 - p, WebkitTextStroke: "4px #000" }}>{i % 2 ? "♪" : "♫"}</div>;
    })}
  </>
);

/** Apretón de manos. */
export const Manos: React.FC<{ size?: number; a?: string; b?: string }> = ({ size = 320, a = "#6b7f3a", b = "#5a5f66" }) => (
  <svg width={size} height={size * 0.6} viewBox="0 0 100 60">
    <rect x="0" y="22" width="30" height="20" fill={a} stroke="#000" strokeWidth="3" />
    <rect x="70" y="22" width="30" height="20" fill={b} stroke="#000" strokeWidth="3" />
    <path d="M28 24 Q46 14 62 24 L72 24 L72 40 Q56 50 40 44 L28 40 Z" fill="#d9a066" stroke="#000" strokeWidth="3" strokeLinejoin="round" />
    <path d="M40 30 L56 30 M42 36 L58 36" stroke="#000" strokeWidth="2.5" />
  </svg>
);

/** Ícono simple: cigarro, chocolate, botón o chela. */
export const Regalo: React.FC<{ tipo: "cigarro" | "chocolate" | "boton" | "chela"; size?: number }> = ({ tipo, size = 170 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    {tipo === "cigarro" && <><rect x="10" y="42" width="70" height="16" fill="#fff" stroke="#000" strokeWidth="4" /><rect x="10" y="42" width="20" height="16" fill="#e9a46a" stroke="#000" strokeWidth="4" /><rect x="80" y="42" width="8" height="16" fill="#e63946" stroke="#000" strokeWidth="3" /><path d="M90 36 Q96 26 90 16" stroke="#aaa" strokeWidth="4" fill="none" /></>}
    {tipo === "chocolate" && <><rect x="16" y="20" width="68" height="60" rx="4" fill="#6b3e1f" stroke="#000" strokeWidth="4" />{[0, 1, 2].map((i) => <line key={i} x1="16" y1={35 + i * 15} x2="84" y2={35 + i * 15} stroke="#3b1f08" strokeWidth="3" />)}<line x1="50" y1="20" x2="50" y2="80" stroke="#3b1f08" strokeWidth="3" /></>}
    {tipo === "boton" && <><circle cx="50" cy="50" r="34" fill="#c9a227" stroke="#000" strokeWidth="5" />{[[40, 40], [60, 40], [40, 60], [60, 60]].map(([x, y]) => <circle key={x + "" + y} cx={x} cy={y} r="5" fill="#000" />)}</>}
    {tipo === "chela" && <><path d="M24 22 L70 22 L66 92 L28 92 Z" fill="#ffb703" stroke="#000" strokeWidth="4" /><path d="M70 36 Q88 40 86 56 Q84 70 68 68" stroke="#000" strokeWidth="5" fill="none" /><path d="M20 24 Q24 6 40 12 Q50 2 60 12 Q76 6 74 24 Z" fill="#fff" stroke="#000" strokeWidth="4" /></>}
  </svg>
);

/** Monumento de piedra con un balón arriba. */
export const Monumento: React.FC<{ h?: number }> = ({ h = 520 }) => (
  <svg width={h * 0.6} height={h} viewBox="0 0 120 200" style={{ overflow: "visible" }}>
    <rect x="20" y="70" width="80" height="120" fill="#adb5bd" stroke="#000" strokeWidth="5" />
    <rect x="8" y="180" width="104" height="18" fill="#6c757d" stroke="#000" strokeWidth="5" />
    <path d="M32 100 L88 100 M32 116 L88 116 M32 132 L74 132" stroke="#495057" strokeWidth="4" />
    <circle cx="60" cy="44" r="26" fill="#fff" stroke="#000" strokeWidth="5" />
    <polygon points="60,32 70,40 66,52 54,52 50,40" fill="#111" />
  </svg>
);

/** Destello de flash de foto (pantalla blanca que se apaga). */
export const Flash: React.FC<{ f: number; t0: number }> = ({ f, t0 }) =>
  t0 > 0 && f >= t0 && f < t0 + 8 ? <AbsoluteFill style={{ background: "#fff", opacity: 1 - (f - t0) / 8 }} /> : null;

/** Pergamino (reglamento). */
export const Pergamino: React.FC<{ titulo: string; lineas?: number; w?: number }> = ({ titulo, lineas = 4, w = 560 }) => (
  <div style={{ width: w, background: "#f3e2b3", border: "8px solid #000", borderRadius: 20, padding: "26px 36px", boxSizing: "border-box", boxShadow: "0 12px 0 rgba(0,0,0,0.35)" }}>
    <div style={{ ...T, fontSize: w * 0.1, color: "#5e3412", textAlign: "center", marginBottom: 16 }}>{titulo}</div>
    {Array.from({ length: lineas }, (_, i) => <div key={i} style={{ height: 12, margin: "18px 0", background: "#b08d57", borderRadius: 6, width: `${90 - (i % 2) * 25}%` }} />)}
  </div>
);
