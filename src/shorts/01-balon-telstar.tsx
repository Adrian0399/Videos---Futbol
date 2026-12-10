import React from "react";
import { AbsoluteFill, random } from "remotion";
import datos from "../datos/01-balon-telstar.json";
import type { DefShort, PropsEscena } from "../comun/tipos";
import { Balon, FRENTE, NUM_PIEZAS, Poligono } from "../comun/Balon";
import { Confeti, EfectoTele, En, Etiqueta, Jugador, Publico, Texto, interp, salto } from "../comun/piezas";

const CESPED = "repeating-linear-gradient(90deg, #2e8b46 0 135px, #27793c 135px 270px)";

// Posición del balón del inicio = posición del balón dibujado al final (para el bucle).
export const BX = 540, BY = 760, BR = 330;

// 1) ¿Por qué el balón tiene manchas negras?  (en f = 0 todo está quieto y colocado: así empalma el bucle)
const Gancho: React.FC<PropsEscena> = ({ f, cuando }) => {
  const pulso = 1 + Math.sin(f / 4) * 0.05;
  const tM = cuando("manchas");
  const zoomManchas = f > tM ? 1 + 0.1 * salto(f, tM, 260, 10) : 1;
  const giro = f * 0.05 + Math.max(0, f - tM) * 0.03;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 38%, #2a9150, #0a3a1c 55%, #041309 90%)" }}>
      {[-1, 1].map((s) => (
        <div key={s} style={{
          position: "absolute", top: -260, left: 540 + s * 420 - 140, width: 280, height: 1900,
          background: "linear-gradient(rgba(255,255,220,0.38), transparent 80%)",
          transform: `rotate(${s * -20 + Math.sin(f / 20 + s) * 4}deg)`, transformOrigin: "top center", filter: "blur(10px)",
        }} />
      ))}
      <Publico f={f} top={1180} />
      <AbsoluteFill style={{ top: 1150, background: "linear-gradient(transparent, rgba(0,0,0,0.55))" }} />
      {Array.from({ length: 9 }, (_, i) => (
        <En key={i} x={90 + random(`q${i}`) * 900} y={1250 - ((f * (3 + (i % 3)) + i * 150) % 1250)}
          giro={Math.sin(f / 10 + i) * 20} opacidad={0.45}>
          <Texto size={60 + (i % 3) * 28} color="#ffd60a" borde={8}>?</Texto>
        </En>
      ))}
      <div style={{
        position: "absolute", left: BX - 450, top: BY - 450, width: 900, height: 900, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,240,170,0.45), transparent 65%)",
      }} />
      <En x={540} y={250} escala={pulso} giro={Math.sin(f / 8) * 6}>
        <Texto size={330} color="#ffd60a" borde={20}>?</Texto>
      </En>
      <En x={BX} y={BY} escala={zoomManchas}>
        <Balon size={BR * 2} rx={FRENTE.rx} ry={giro} rz={FRENTE.rz} />
      </En>
    </AbsoluteFill>
  );
};

// 2) Todo empezó en el Mundial de México, en 1970.
const Mexico: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tMex = cuando("México");
  const t70 = cuando("1970");
  const anio = Math.round(interp(f, [t70 - 4, t70 + 14], [1930, 1970]));
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#0d5c34, #05301a)" }}>
      {["#0b8a3e", "#ffffff", "#d62828"].map((c, i) => (
        <div key={c} style={{
          position: "absolute", left: -400, width: 1900, height: 210, top: 120 + i * 210,
          background: c, transform: `rotate(-12deg) translateX(${((f * 6) % 300) - 150}px)`, opacity: 0.9,
          boxShadow: "0 12px 0 rgba(0,0,0,0.25)",
        }} />
      ))}
      <Confeti f={f} colores={["#0b8a3e", "#ffffff", "#d62828", "#ffd60a"]} />
      <En x={540} y={330} escala={salto(f, 0)} giro={-12}>
        <Etiqueta fondo="#111" color="#fff" size={58}>Mundial</Etiqueta>
      </En>
      <En x={540} y={620} escala={salto(f, tMex - 3, 200, 9)} giro={-4}>
        <Texto size={190} borde={18}>México</Texto>
      </En>
      <En x={540} y={900} escala={salto(f, t70 - 4, 200, 9) * (1 + Math.sin(f / 5) * 0.03)}>
        <Texto size={300} color="#ffd60a" borde={22}>{anio}</Texto>
      </En>
      <Publico f={f} top={1500} filas={4} ola colores={["#0b8a3e", "#f1f1f1", "#d62828", "#1d6b3a", "#b51f1f"]} />
      <AbsoluteFill style={{ top: 1480, background: "linear-gradient(transparent, rgba(0,0,0,0.45))" }} />
      <En x={interp(f, [0, 110], [-150, 1230])} y={1180 - Math.abs(Math.sin(f / 6)) * 140}>
        <Balon size={170} ry={f * 0.15} rz={f * 0.12} />
      </En>
    </AbsoluteFill>
  );
};

// TV antigua reutilizable
export const Tele: React.FC<{ f: number; children: React.ReactNode }> = ({ f, children }) => (
  <div style={{ position: "relative", width: 820, height: 700 }}>
    {[-1, 1].map((s) => (
      <div key={s} style={{
        position: "absolute", left: 410, top: -170, width: 10, height: 220, background: "#333", borderRadius: 5,
        transformOrigin: "bottom center", transform: `rotate(${s * 30 + Math.sin(f / 9) * 2}deg)`,
      }} />
    ))}
    <div style={{
      position: "absolute", inset: 0, borderRadius: 60, border: "8px solid #000",
      background: "linear-gradient(135deg, #a8703d, #6d4120)", boxShadow: "0 30px 0 rgba(0,0,0,0.35)",
    }} />
    <div style={{
      position: "absolute", left: 50, top: 50, width: 560, height: 600, borderRadius: 70, overflow: "hidden",
      border: "10px solid #1a1a1a", background: "#777", filter: "grayscale(1) contrast(1.1)",
    }}>
      {children}
      <EfectoTele f={f} />
      <div style={{ position: "absolute", inset: 0, boxShadow: "inset 0 0 90px rgba(0,0,0,0.85)" }} />
    </div>
    {[180, 330].map((y) => (
      <div key={y} style={{
        position: "absolute", left: 660, top: y, width: 110, height: 110, borderRadius: "50%",
        background: "radial-gradient(#ddd, #888)", border: "7px solid #000",
        transform: `rotate(${f * 3}deg)`,
      }}>
        <div style={{ position: "absolute", left: 45, top: 6, width: 10, height: 40, background: "#000", borderRadius: 5 }} />
      </div>
    ))}
    <div style={{ position: "absolute", left: 650, top: 500, width: 130, height: 110,
      background: "repeating-linear-gradient(0deg, #2b1a0c 0 8px, transparent 8px 18px)" }} />
  </div>
);

export const PartidoMini: React.FC<{ f: number; balonUnColor?: boolean; opacidadBalon?: number; bx?: number; by?: number }> = ({
  f, balonUnColor = true, opacidadBalon = 1, bx, by,
}) => {
  const x = bx ?? 280 + Math.sin(f / 9) * 170;
  const y = by ?? 330 + Math.cos(f / 13) * 140;
  return (
    <AbsoluteFill style={{ background: "repeating-linear-gradient(90deg, #9a9a9a 0 70px, #8c8c8c 70px 140px)" }}>
      <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 8, background: "#c8c8c8" }} />
      <div style={{ position: "absolute", left: "50%", top: "50%", width: 220, height: 220, borderRadius: "50%",
        border: "8px solid #c8c8c8", transform: "translate(-50%,-50%)" }} />
      {[0, 1, 2, 3].map((i) => (
        <En key={i} x={120 + i * 110 + Math.sin(f / 7 + i) * 40} y={180 + (i % 2) * 260 + Math.cos(f / 8 + i) * 30}>
          <Jugador color={i % 2 ? "#555" : "#eee"} size={64} paso={f / 3 + i} />
        </En>
      ))}
      <En x={x} y={y} opacidad={opacidadBalon}>
        <Balon size={70} ry={f * 0.2} sombra={false}
          colorPent={balonUnColor ? "#b4b4b4" : "#151515"} colorHex={balonUnColor ? "#b4b4b4" : "#f4f4f4"} />
      </En>
    </AbsoluteFill>
  );
};

// 3) La mayoría lo veía en televisores en blanco y negro.
const Televisores: React.FC<PropsEscena> = ({ f }) => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 35%, #6b4e2e, #2a1b0e 80%)" }}>
    <AbsoluteFill style={{ opacity: 0.18, background: "radial-gradient(circle, #f3d9a4 3px, transparent 4px) 0 0/60px 60px" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 1180, bottom: 0, background: "#3b2412" }} />
    <div style={{
      position: "absolute", left: 540 - 650, top: 780 - 650, width: 1300, height: 1300, borderRadius: "50%",
      background: "radial-gradient(circle, rgba(220,235,255,0.5), transparent 60%)",
      opacity: 0.7 + random(`tv${Math.floor(f / 2)}`) * 0.3,
    }} />
    <div style={{
      position: "absolute", left: 60, top: 420, width: 150, height: 150, borderRadius: "50%",
      background: "radial-gradient(circle, rgba(255,200,120,0.55), transparent 70%)",
    }} />
    <En x={540} y={780} escala={salto(f, 0, 160, 11)}>
      <Tele f={f}><PartidoMini f={f} /></Tele>
    </En>
    {[260, 540, 820].map((x, i) => (
      <En key={x} x={x} y={1700 + Math.abs(Math.sin(f / 6 + i)) * -18}>
        <svg width={300} height={340} viewBox="0 0 300 340">
          <rect x="30" y="170" width="240" height="200" rx="90" fill="#140c05" />
          <circle cx="150" cy="110" r="95" fill="#140c05" />
        </svg>
      </En>
    ))}
    <En x={540} y={250} escala={salto(f, 6)} giro={-3}>
      <Etiqueta fondo="#fff">En blanco y negro</Etiqueta>
    </En>
  </AbsoluteFill>
);

// 4) Un balón de un solo color se perdía en la pantalla.
const Perdido: React.FC<PropsEscena> = ({ f, dur, cuando }) => {
  const tP = cuando("perdía");
  const op = interp(f, [tP - 4, tP + 14], [1, 0.25]);
  const lx = 540 + Math.sin(f / 10) * 300;
  const ly = 820 + Math.cos(f / 7) * 260;
  return (
    <AbsoluteFill style={{ filter: "grayscale(1)" }}>
      <AbsoluteFill style={{ background: "#8c8c8c" }} />
      <En x={540} y={900} escala={2.4}>
        <div style={{ position: "relative", width: 560, height: 820, overflow: "hidden" }}>
          <PartidoMini f={f + 40} opacidadBalon={op} bx={280 + Math.sin(f / 6) * 160} by={420 + Math.cos(f / 9) * 200} />
        </div>
      </En>
      <EfectoTele f={f} fuerza={1.3} />
      <div style={{ position: "absolute", inset: 0, boxShadow: "inset 0 0 260px rgba(0,0,0,0.9)" }} />
      <En x={lx} y={ly} giro={-25}>
        <svg width={300} height={300} viewBox="0 0 300 300">
          <line x1="200" y1="200" x2="285" y2="285" stroke="#111" strokeWidth="34" strokeLinecap="round" />
          <circle cx="125" cy="125" r="100" fill="rgba(255,255,255,0.18)" stroke="#111" strokeWidth="22" />
        </svg>
      </En>
      <En x={540} y={300} escala={salto(f, 4) * (1 + Math.sin(f / 4) * 0.04)} giro={3}>
        <Etiqueta fondo="#fff">¿Dónde está?</Etiqueta>
      </En>
      <En x={540} y={1050} escala={interp(f, [tP, tP + 6], [0, 1])} opacidad={interp(f, [dur - 6, dur], [1, 0])}>
        <Texto size={420} color="#e63946" borde={24}>?</Texto>
      </En>
    </AbsoluteFill>
  );
};

// 5) Así nació el Telstar: 12 pentágonos negros y 20 hexágonos blancos.
export const Telstar: React.FC<PropsEscena> = ({ f, cuando }) => {
  const color = interp(f, [0, 12], [1, 0]);
  const t12 = cuando("doce");
  const t20 = cuando("veinte");
  return (
    <AbsoluteFill style={{ filter: `grayscale(${color})` }}>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 38%, #3a6cf0, #11185a 70%)" }} />
      <AbsoluteFill style={{
        background: "repeating-conic-gradient(from 0deg at 50% 36%, rgba(255,255,255,0.10) 0deg 10deg, transparent 10deg 20deg)",
        transform: `rotate(${f * 0.6}deg) scale(2)`, transformOrigin: "50% 36%",
      }} />
      <En x={540} y={210} escala={salto(f, cuando("Telstar") - 4, 220, 9)} giro={-4}>
        <Texto size={170} color="#ffd60a" borde={18} style={{ letterSpacing: 8 }}>Telstar</Texto>
      </En>
      <div style={{
        position: "absolute", left: 540 - 480, top: 680 - 480, width: 960, height: 960, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(140,200,255,0.7), transparent 62%)",
      }} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2 + f / 30;
        const r = 360 + Math.sin(f / 7 + i) * 30;
        const brillo = Math.max(0, Math.sin(f / 5 + i * 1.3));
        return (
          <En key={i} x={540 + Math.cos(a) * r} y={680 + Math.sin(a) * r} escala={0.4 + brillo} giro={f * 3}>
            <svg width={70} height={70}><path d="M35 0 L41 29 L70 35 L41 41 L35 70 L29 41 L0 35 L29 29Z" fill="#fff" opacity={0.9} /></svg>
          </En>
        );
      })}
      <En x={540} y={680} escala={salto(f, 0, 150, 10)}>
        <Balon size={560} rx={0.4 + Math.sin(f / 30) * 0.2} ry={f * 0.05} />
      </En>
      <En x={280} y={1110} escala={salto(f, t12 - 2, 220, 9)}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Poligono lados={5} size={150} color="#151515" borde="#fff" />
          <div>
            <Texto size={130} borde={14}>12</Texto>
            <Texto size={38} borde={8}>pentágonos</Texto>
          </div>
        </div>
      </En>
      <En x={800} y={1110} escala={salto(f, t20 - 2, 220, 9)}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Poligono lados={6} size={150} color="#f4f4f4" borde="#000" />
          <div>
            <Texto size={130} borde={14}>20</Texto>
            <Texto size={38} borde={8}>hexágonos</Texto>
          </div>
        </div>
      </En>
    </AbsoluteFill>
  );
};

// 6) 32 piezas cosidas que forman casi una esfera perfecta.
export const Piezas: React.FC<PropsEscena> = ({ f, dur, cuando }) => {
  const abrir = interp(f, [0, 22], [0, 1]);
  const cerrar = interp(f, [dur * 0.5, dur * 0.78], [0, 1]);
  const explotar = abrir * (1 - cerrar);
  const visibles = Math.max(1, Math.round(interp(f, [0, dur * 0.45], [1, NUM_PIEZAS])));
  const tE = cuando("esfera");
  const trazo = interp(f, [tE - 2, tE + 16], [0, 1]);
  const R = 300;
  return (
    <AbsoluteFill style={{
      background: "#0d2a52",
      backgroundImage:
        "linear-gradient(rgba(255,255,255,0.08) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.08) 2px, transparent 2px)",
      backgroundSize: "60px 60px",
    }}>
      <En x={540} y={230} escala={salto(f, 0)}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 24 }}>
          <Texto size={200} color="#ffd60a" borde={18}>{visibles}</Texto>
          <Texto size={80} borde={12}>piezas</Texto>
        </div>
      </En>
      <En x={540} y={760}>
        <Balon size={2 * R * (1 - 0.25 * explotar)} rx={0.5} ry={f * 0.045} rz={0.3} explotar={explotar} visibles={visibles} />
      </En>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <circle cx={540} cy={760} r={R + 40} fill="none" stroke="#ffd60a" strokeWidth={10} strokeDasharray="22 16"
          pathLength={1000} strokeDashoffset={0} opacity={trazo}
          transform={`rotate(${f * 2} 540 760)`} />
      </svg>
      {Array.from({ length: 6 }, (_, i) => {
        const a = (i / 6) * Math.PI * 2 + f / 25;
        return (
          <En key={i} x={540 + Math.cos(a) * 420} y={760 + Math.sin(a) * 420} opacidad={explotar * 0.9} giro={f * 4}>
            <svg width={60} height={60}><path d="M30 0 L36 24 L60 30 L36 36 L30 60 L24 36 L0 30 L24 24Z" fill="#ffd60a" /></svg>
          </En>
        );
      })}
    </AbsoluteFill>
  );
};

// Satélite Telstar dibujado
export const Satelite: React.FC<{ f: number; size: number }> = ({ f, size }) => (
  <svg width={size} height={size * 1.25} viewBox="0 0 200 250" style={{ overflow: "visible" }}>
    <defs>
      <clipPath id="esf"><circle cx="100" cy="140" r="90" /></clipPath>
      <radialGradient id="satb" cx="35%" cy="30%" r="75%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.5" />
        <stop offset="100%" stopColor="#000" stopOpacity="0.45" />
      </radialGradient>
    </defs>
    {[...Array(6)].map((_, i) => (
      <path key={i} d={`M100 50 q ${10 * Math.sin(i + f / 5)} -10 0 -${8 + i * 6}`} stroke="#ccc" strokeWidth="5" fill="none" />
    ))}
    <line x1="100" y1="50" x2="100" y2="0" stroke="#ddd" strokeWidth="6" />
    <circle cx="100" cy="140" r="90" fill="#c9ccd3" stroke="#000" strokeWidth="6" />
    <g clipPath="url(#esf)">
      {Array.from({ length: 10 }, (_, r) =>
        Array.from({ length: 10 }, (_, c) => (
          <rect key={`${r}-${c}`} x={10 + c * 19 + ((r + Math.floor(f / 6)) % 2) * 2} y={50 + r * 19} width="15" height="15"
            fill={(r * 3 + c) % 7 === 0 ? "#9aa" : "#1b2f7a"} />
        )),
      )}
      <rect x="0" y="128" width="200" height="22" fill="#9aa1ad" />
      <circle cx="100" cy="140" r="90" fill="url(#satb)" />
    </g>
  </svg>
);

// 7) Su nombre viene del satélite Telstar, al que se parecía muchísimo.
export const SateliteEsc: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tPar = Math.max(cuando("parecía"), cuando("igualitos"), cuando("igualito"));
  const sep = interp(f, [tPar - 6, tPar + 8], [0, 1]);
  const sx = 540 - sep * 250 + Math.sin(f / 15) * 40 * (1 - sep);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #1a2459, #04050f 75%)" }}>
      {Array.from({ length: 110 }, (_, i) => (
        <div key={i} style={{
          position: "absolute", left: random(`sx${i}`) * 1080, top: random(`sy${i}`) * 1500,
          width: 3 + random(`ss${i}`) * 5, height: 3 + random(`ss${i}`) * 5, borderRadius: "50%", background: "#fff",
          opacity: 0.4 + 0.6 * Math.abs(Math.sin(f / 8 + i)),
        }} />
      ))}
      <div style={{
        position: "absolute", left: 540 - 950, top: 1300, width: 1900, height: 1900, borderRadius: "50%",
        background: "radial-gradient(circle at 45% 20%, #4aa3ff, #0b3d91 60%)", boxShadow: "0 0 120px 30px rgba(90,170,255,0.55)",
        overflow: "hidden",
      }}>
        {[[700, 80, 380, 160], [1120, 160, 300, 120], [500, 260, 260, 110]].map(([x, y, w, h], i) => (
          <div key={i} style={{ position: "absolute", left: x - (f * 2) % 400, top: y, width: w, height: h, borderRadius: "50%", background: "#3fae5a" }} />
        ))}
      </div>
      {[0, 1, 2].map((i) => {
        const p = ((f + i * 12) % 36) / 36;
        return (
          <div key={i} style={{
            position: "absolute", left: sx - 60 - p * 200, top: 700 + p * 480, width: 120 + p * 400, height: 120 + p * 400,
            borderRadius: "50%", border: "10px solid #ffd60a", borderColor: "transparent transparent #ffd60a transparent",
            opacity: (1 - p) * (1 - sep * 0.7),
          }} />
        );
      })}
      <En x={540} y={250} escala={salto(f, 2)} giro={-3}>
        <Etiqueta fondo="#ffd60a">Satélite Telstar · 1962</Etiqueta>
      </En>
      <En x={sx} y={700 + Math.sin(f / 12) * 25} giro={Math.sin(f / 20) * 10} escala={1 - sep * 0.2}>
        <Satelite f={f} size={380} />
      </En>
      <En x={540} y={760} escala={sep} opacidad={sep}>
        <Texto size={170} color="#ffd60a" borde={16}>≈</Texto>
      </En>
      <En x={1300 - sep * 520} y={790}>
        <Balon size={300} ry={f * 0.08} rx={0.4} />
      </En>
    </AbsoluteFill>
  );
};

// 8) Por eso, cuando dibujas un balón, todavía lo pintas así.
export const Final: React.FC<PropsEscena> = ({ f, frase, cuando }) => {
  const cx = BX, cy = BY, R = BR;
  const p1 = interp(f, [4, 34], [0, 1]); // círculo
  const p2 = interp(f, [30, 52], [0, 1]); // pentágono central
  const p3 = interp(f, [50, 80], [0, 1]); // líneas y manchas del borde
  const pent = (r: number, a0: number, x: number, y: number) =>
    Array.from({ length: 5 }, (_, k) => {
      const a = a0 + (k * 2 * Math.PI) / 5;
      return [x + r * Math.cos(a), y + r * Math.sin(a)];
    });
  const centro = pent(105, -Math.PI / 2, cx, cy);
  const tAsi = cuando("así");
  const finVoz = Math.round((frase.fin - frase.inicio) * 30) + 4;
  const lapiz = p1 < 1 ? [cx + R * Math.cos(-Math.PI / 2 + p1 * Math.PI * 2), cy + R * Math.sin(-Math.PI / 2 + p1 * Math.PI * 2)]
    : p3 < 1 ? [centro[Math.floor(p3 * 4.99)][0], centro[Math.floor(p3 * 4.99)][1]] : [cx + 290, cy + 330];
  return (
    <AbsoluteFill style={{
      background: "#fdf8e7",
      backgroundImage: "linear-gradient(transparent 68px, #a9c6ec 68px, #a9c6ec 71px, transparent 71px)",
      backgroundSize: "100% 72px",
    }}>
      <div style={{ position: "absolute", left: 120, top: 0, bottom: 0, width: 5, background: "#ef8f8f" }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <g stroke="#1b1b1b" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" fill="none">
          <circle cx={cx} cy={cy} r={R} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p1} transform={`rotate(-90 ${cx} ${cy})`} />
          <polygon points={centro.map((p) => p.join(",")).join(" ")} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p2}
            fill="#1b1b1b" fillOpacity={interp(p2, [0.8, 1], [0, 1])} />
          {centro.map(([x, y], k) => {
            const a = -Math.PI / 2 + (k * 2 * Math.PI) / 5;
            const ex = cx + (R - 70) * Math.cos(a), ey = cy + (R - 70) * Math.sin(a);
            const q = interp(p3, [k / 5, (k + 1) / 5], [0, 1]);
            const mancha = pent(62, a + Math.PI / 5 - Math.PI / 2, cx + (R - 30) * Math.cos(a), cy + (R - 30) * Math.sin(a));
            return (
              <g key={k}>
                <line x1={x} y1={y} x2={x + (ex - x) * q} y2={y + (ey - y) * q} />
                <polygon points={mancha.map((p) => p.join(",")).join(" ")} fill="#1b1b1b" opacity={q > 0.9 ? 1 : 0}
                  clipPath="url(#dentro)" />
              </g>
            );
          })}
        </g>
        <defs><clipPath id="dentro"><circle cx={cx} cy={cy} r={R} /></clipPath></defs>
      </svg>
      <En x={lapiz[0] + 70} y={lapiz[1] - 110} giro={35}>
        <svg width={70} height={300} viewBox="0 0 70 300">
          <rect x="10" y="0" width="50" height="230" rx="6" fill="#ffc300" stroke="#000" strokeWidth="6" />
          <rect x="10" y="0" width="50" height="40" fill="#f08080" stroke="#000" strokeWidth="6" />
          <polygon points="10,230 60,230 35,295" fill="#f1d3a3" stroke="#000" strokeWidth="6" />
          <polygon points="27,272 43,272 35,295" fill="#111" />
        </svg>
      </En>
      <En x={800} y={420} escala={salto(f, tAsi - 2, 240, 8)} giro={-14}>
        <Texto size={130} color="#e63946" borde={14} style={{ fontFamily: "'Marker Felt', 'Chalkboard SE', sans-serif" }}>¡Así!</Texto>
      </En>
      <En x={540} y={250} escala={salto(f, Math.min(finVoz, 40)) * (1 + Math.sin(f / 5) * 0.03)}>
        <Etiqueta fondo="#111" color="#ffd60a" size={50}>Joto el que no dé like</Etiqueta>
      </En>
    </AbsoluteFill>
  );
};

export const telstar: DefShort = {
  datos,
  musica: "musica.mp3",
  bucle: { x: BX, y: BY, r: BR, frames: 12 },
  escenas: {
    gancho: Gancho,
    mexico: Mexico,
    tele: Televisores,
    perdido: Perdido,
    telstar: Telstar,
    piezas: Piezas,
    satelite: SateliteEsc,
    final: Final,
  },
};
