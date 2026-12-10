import React from "react";
import { interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FUENTE } from "./Subtitulos";

export const FPS_ESC = 30;
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Coloca a su hijo con el centro en (x, y).
 * Cada elemento "respira" solo (flota y se mece un poco), así ninguna imagen se queda quieta.
 * Al principio y al final del vídeo la respiración se apaga, para que el bucle empalme exacto.
 */
export const En: React.FC<{
  x: number; y: number; children: React.ReactNode; escala?: number; giro?: number; opacidad?: number; quieto?: boolean;
}> = ({ x, y, children, escala = 1, giro = 0, opacidad = 1, quieto = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const amp = quieto ? 0 : Math.max(0, Math.min(1, frame / 20, (D - 12 - frame) / 30));
  const fase = x * 0.011 + y * 0.007;
  const dy = Math.sin(frame / 13 + fase) * 9 * amp;
  const rot = Math.sin(frame / 17 + fase * 1.3) * 2 * amp;
  const resp = 1 + Math.sin(frame / 11 + fase) * 0.025 * amp;
  return (
    <div
      style={{
        position: "absolute", left: x, top: y + dy, opacity: opacidad,
        transform: `translate(-50%, -50%) scale(${escala * resp}) rotate(${giro + rot}deg)`,
      }}
    >
      {children}
    </div>
  );
};

/** Muelle de 0 a 1 que empieza en el frame `desde`. */
export const salto = (f: number, desde = 0, rigidez = 180, amort = 12) =>
  spring({ frame: f - desde, fps: FPS_ESC, config: { stiffness: rigidez, damping: amort, mass: 0.7 } });

export const Texto: React.FC<{
  children: React.ReactNode; size: number; color?: string; borde?: number; style?: React.CSSProperties;
}> = ({ children, size, color = "#fff", borde = 12, style }) => {
  // Se encoge solo si el texto no cabe en ~1000 px de ancho (nunca se sale de pantalla)
  const largo = typeof children === "string" || typeof children === "number" ? String(children).length : 0;
  const fs = largo ? Math.min(size, 1000 / (largo * 0.74)) : size;
  return (
  <div
    style={{
      fontFamily: FUENTE, fontWeight: 900, fontSize: fs, color, lineHeight: 1, whiteSpace: "nowrap",
      textTransform: "uppercase", WebkitTextStroke: `${borde}px #000`, paintOrder: "stroke fill",
      textShadow: "0 8px 0 rgba(0,0,0,0.5)", ...style,
    }}
  >
    {children}
  </div>
  );
};

/** Píldora de texto (etiqueta). */
export const Etiqueta: React.FC<{ children: React.ReactNode; fondo?: string; color?: string; size?: number }> = ({
  children, fondo = "#ffd60a", color = "#111", size = 52,
}) => (
  <div
    style={{
      background: fondo, color, fontFamily: FUENTE, fontWeight: 900, fontSize: size, padding: "18px 38px",
      borderRadius: 999, border: "7px solid #000", boxShadow: "0 10px 0 rgba(0,0,0,0.45)", whiteSpace: "nowrap",
      textTransform: "uppercase",
    }}
  >
    {children}
  </div>
);

/** Confeti cayendo. */
export const Confeti: React.FC<{ f: number; colores: string[]; n?: number; semilla?: string }> = ({ f, colores, n = 70, semilla = "c" }) => (
  <>
    {Array.from({ length: n }, (_, i) => {
      const x = random(`${semilla}x${i}`) * 1080;
      const vel = 6 + random(`${semilla}v${i}`) * 9;
      const y = ((random(`${semilla}y${i}`) * 2200 + f * vel) % 2200) - 200;
      const giro = f * (4 + random(`${semilla}g${i}`) * 10) + i * 40;
      return (
        <div
          key={i}
          style={{
            position: "absolute", left: x + Math.sin(f / 9 + i) * 30, top: y, width: 22, height: 34,
            background: colores[i % colores.length], transform: `rotate(${giro}deg) scaleX(${Math.cos(f / 5 + i)})`,
            borderRadius: 4,
          }}
        />
      );
    })}
  </>
);

/** Rayas de televisor antiguo + ruido. */
export const EfectoTele: React.FC<{ f: number; fuerza?: number }> = ({ f, fuerza = 1 }) => (
  <>
    <div
      style={{
        position: "absolute", inset: 0, opacity: 0.35 * fuerza,
        background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.55) 0px, rgba(0,0,0,0.55) 3px, transparent 3px, transparent 7px)",
      }}
    />
    <div
      style={{
        position: "absolute", inset: 0, opacity: (0.08 + random(`n${f}`) * 0.1) * fuerza,
        background: `repeating-radial-gradient(circle at ${random(`a${f}`) * 100}% ${random(`b${f}`) * 100}%, #fff 0 1px, #000 1px 3px)`,
      }}
    />
    <div
      style={{
        position: "absolute", left: 0, right: 0, height: 120, top: ((f * 23) % 1400) - 120,
        background: "linear-gradient(transparent, rgba(255,255,255,0.12), transparent)", opacity: fuerza,
      }}
    />
  </>
);

/**
 * Jugador muñeco simple (cabeza redonda + cuerpo).
 * rayas: color de rayas verticales · brazo: ángulo del brazo derecho levantado (grados, 0 = horizontal)
 * cara: expresión · banda: brazalete de capitán · tarjeta: color de la tarjeta en la mano del brazo levantado
 */
export const Jugador: React.FC<{
  color: string; piel?: string; size?: number; paso?: number; rayas?: string; brazo?: number;
  cara?: "normal" | "enojado" | "sorpresa" | "risa"; banda?: boolean; tarjeta?: string; short?: string;
}> = ({ color, piel = "#d9a066", size = 60, paso = 0, rayas, brazo, cara, banda, tarjeta, short = "#222" }) => {
  const a = ((brazo ?? 0) * Math.PI) / 180;
  const mx = 46 + Math.cos(-a) * 30, my = 42 + Math.sin(-a) * 30;
  return (
    <svg width={size} height={size * 1.7} viewBox="0 0 60 102" style={{ overflow: "visible" }}>
      <line x1="24" y1="70" x2={22 + Math.sin(paso) * 8} y2="98" stroke={short} strokeWidth="9" strokeLinecap="round" />
      <line x1="36" y1="70" x2={38 - Math.sin(paso) * 8} y2="98" stroke={short} strokeWidth="9" strokeLinecap="round" />
      {brazo !== undefined && (
        <>
          <line x1="44" y1="42" x2={mx} y2={my} stroke={color} strokeWidth="9" strokeLinecap="round" />
          {tarjeta && <rect x={mx - 7} y={my - 22} width="14" height="20" rx="2" fill={tarjeta} stroke="#000" strokeWidth="2.5"
            transform={`rotate(${-brazo + 90} ${mx} ${my})`} />}
          <circle cx={mx} cy={my} r="5" fill={piel} stroke="#000" strokeWidth="2.5" />
        </>
      )}
      <clipPath id={`cuerpo${color.replace("#", "")}`}><rect x="12" y="34" width="36" height="42" rx="12" /></clipPath>
      <rect x="12" y="34" width="36" height="42" rx="12" fill={color} />
      {rayas && (
        <g clipPath={`url(#cuerpo${color.replace("#", "")})`}>
          {[16, 28, 40].map((x) => <rect key={x} x={x} y="34" width="5" height="42" fill={rayas} />)}
        </g>
      )}
      {banda && <rect x="10" y="44" width="8" height="10" fill="#ffd60a" stroke="#000" strokeWidth="2" />}
      <rect x="12" y="34" width="36" height="42" rx="12" fill="none" stroke="#000" strokeWidth="4" />
      <circle cx="30" cy="20" r="18" fill={piel} stroke="#000" strokeWidth="4" />
      {cara && (
        <g stroke="#000" strokeWidth="2.6" strokeLinecap="round" fill="none">
          {cara === "enojado" && <><line x1="20" y1="13" x2="27" y2="17" /><line x1="40" y1="13" x2="33" y2="17" /></>}
          <circle cx="24" cy="19" r="1.8" fill="#000" />
          <circle cx="36" cy="19" r="1.8" fill="#000" />
          {cara === "sorpresa" && <ellipse cx="30" cy="28" rx="3.5" ry="4.5" fill="#000" />}
          {cara === "enojado" && <path d="M23 29 Q30 24 37 29" />}
          {cara === "risa" && <path d="M22 25 Q30 34 38 25 Z" fill="#000" />}
          {cara === "normal" && <path d="M24 27 Q30 31 36 27" />}
        </g>
      )}
    </svg>
  );
};

/** Público de estadio: filas de cabezas que saltan (y hacen la ola si se pide). */
export const Publico: React.FC<{ f: number; top: number; filas?: number; ola?: boolean; colores?: string[] }> = ({
  f, top, filas = 4, ola = false, colores = ["#0b3d20", "#0e4a27", "#12582e", "#0a321a"],
}) => (
  <>
    {Array.from({ length: filas }, (_, r) => (
      <div key={r} style={{ position: "absolute", left: -40, right: -40, top: top + r * 70, height: 400 }}>
        {Array.from({ length: 16 }, (_, k) => {
          const x = k * 72 + (r % 2) * 36;
          const salto = ola ? Math.max(0, Math.sin((x - f * 28) / 160)) ** 3 * 70 : Math.abs(Math.sin(f / 5 + k * 1.7 + r)) * 10;
          const c = colores[(k + r) % colores.length];
          return (
            <div key={k} style={{ position: "absolute", left: x, top: -salto }}>
              <div style={{ width: 58, height: 58, borderRadius: "50%", background: c }} />
              <div style={{ width: 78, height: 90, marginLeft: -10, marginTop: -6, borderRadius: "36px 36px 0 0", background: c }} />
              {ola && salto > 40 && (
                <div style={{ position: "absolute", left: -6, top: -50, width: 14, height: 60, borderRadius: 7, background: c, transform: "rotate(-15deg)" }} />
              )}
            </div>
          );
        })}
      </div>
    ))}
  </>
);

/** Tarjeta de árbitro grande. */
export const Tarjeta: React.FC<{ color: string; w?: number }> = ({ color, w = 200 }) => (
  <div style={{
    width: w, height: w * 1.4, borderRadius: w * 0.08, background: `linear-gradient(135deg, ${color}, ${color} 60%, rgba(0,0,0,0.25))`,
    backgroundColor: color, border: `${Math.max(4, w / 28)}px solid #000`, boxShadow: `0 ${w / 14}px 0 rgba(0,0,0,0.4)`,
  }} />
);

/** Semáforo vertical. encendida: 0 rojo, 1 amarillo, 2 verde, -1 ninguno. */
export const Semaforo: React.FC<{ encendida: number; alto?: number }> = ({ encendida, alto = 600 }) => {
  const w = alto * 0.38;
  const colores = ["#ff2a2a", "#ffc400", "#22d35b"];
  return (
    <div style={{ position: "relative", width: w, height: alto }}>
      <div style={{ position: "absolute", left: w / 2 - w * 0.07, top: alto * 0.95, width: w * 0.14, height: alto * 0.9, background: "#1b1b1b", border: "5px solid #000" }} />
      <div style={{
        position: "absolute", inset: 0, borderRadius: w * 0.22, background: "linear-gradient(90deg, #2c2c2c, #3d3d3d 50%, #222)",
        border: "8px solid #000", boxShadow: "0 20px 0 rgba(0,0,0,0.35)",
      }} />
      {colores.map((c, i) => {
        const on = i === encendida;
        const d = w * 0.66;
        return (
          <div key={c} style={{ position: "absolute", left: (w - d) / 2, top: alto * 0.07 + i * alto * 0.31 }}>
            <div style={{ width: d, height: d, borderRadius: "50%", border: "6px solid #000",
              background: on ? `radial-gradient(circle at 40% 35%, #fff, ${c} 40%)` : `radial-gradient(circle at 40% 35%, #555, ${c}22 70%), #1a1a1a`,
              boxShadow: on ? `0 0 ${d * 0.6}px ${d * 0.25}px ${c}aa` : "none" }} />
          </div>
        );
      })}
    </div>
  );
};

/** Coche visto de lado (con conductor opcional). */
export const Coche: React.FC<{ color?: string; w?: number; f?: number; conductor?: React.ReactNode }> = ({ color = "#c0392b", w = 420, f = 0, conductor }) => (
  <div style={{ position: "relative", width: w, height: w * 0.55 }}>
    <div style={{ position: "absolute", left: w * 0.2, top: 0, width: w * 0.55, height: w * 0.3, borderRadius: `${w * 0.15}px ${w * 0.15}px 0 0`, background: color, border: "6px solid #000" }} />
    <div style={{ position: "absolute", left: w * 0.27, top: w * 0.05, width: w * 0.41, height: w * 0.2, borderRadius: `${w * 0.1}px ${w * 0.1}px 0 0`, background: "#bfe3ff", border: "5px solid #000", overflow: "hidden" }}>
      {conductor && <div style={{ position: "absolute", left: "50%", top: w * 0.02, transform: "translateX(-50%)" }}>{conductor}</div>}
    </div>
    <div style={{ position: "absolute", left: 0, top: w * 0.25, width: w, height: w * 0.18, borderRadius: w * 0.06, background: color, border: "6px solid #000" }} />
    <div style={{ position: "absolute", right: -4, top: w * 0.28, width: w * 0.06, height: w * 0.05, borderRadius: 6, background: "#fff6a8", border: "4px solid #000" }} />
    {[0.2, 0.75].map((x) => (
      <div key={x} style={{ position: "absolute", left: w * x - w * 0.09, top: w * 0.36, width: w * 0.18, height: w * 0.18, borderRadius: "50%",
        background: "radial-gradient(#999 25%, #111 30%)", border: "5px solid #000", transform: `rotate(${f * 12}deg)` }} />
    ))}
  </div>
);

/** Bocadillo de diálogo. */
export const Bocadillo: React.FC<{ children: React.ReactNode; size?: number; color?: string; fondo?: string; cola?: "izq" | "der" }> = ({
  children, size = 64, color = "#111", fondo = "#fff", cola = "izq",
}) => (
  <div style={{ position: "relative", background: fondo, border: "7px solid #000", borderRadius: 40, padding: "18px 34px",
    fontFamily: FUENTE, fontWeight: 900, fontSize: size, color, whiteSpace: "nowrap", boxShadow: "0 10px 0 rgba(0,0,0,0.35)" }}>
    {children}
    <div style={{ position: "absolute", bottom: -38, [cola === "izq" ? "left" : "right"]: 50, width: 0, height: 0,
      borderLeft: "22px solid transparent", borderRight: "22px solid transparent", borderTop: "40px solid #000" }} />
    <div style={{ position: "absolute", bottom: -26, [cola === "izq" ? "left" : "right"]: 57, width: 0, height: 0,
      borderLeft: "15px solid transparent", borderRight: "15px solid transparent", borderTop: "28px solid " + fondo }} />
  </div>
);

export const interp = (f: number, a: number[], b: number[]) => interpolate(f, a, b, clamp);
