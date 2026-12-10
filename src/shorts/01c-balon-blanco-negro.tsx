import React from "react";
import { AbsoluteFill, random } from "remotion";
import datos from "../datos/01c-balon-blanco-negro-chilango.json";
import type { DefShort, PropsEscena } from "../comun/tipos";
import { Balon } from "../comun/Balon";
import { Bocadillo, Confeti, EfectoTele, En, Etiqueta, Jugador, Publico, Texto, interp, salto } from "../comun/piezas";
import { Estadio, Fondo, Persona, Sello } from "../comun/escenario";
import { BR, BX, BY, Final, PartidoMini, Piezas, SateliteEsc, Satelite, Tele, Telstar } from "./01-balon-telstar";

// Reel 1c: «Por qué el balón es blanco y negro». 20 escenas de ~4 s (una por frase).
// Las etiquetas van arriba (y < 1060) para no chocar con los subtítulos (y ≈ 1290).

const Abuelito: React.FC<{ size?: number; cara?: "normal" | "enojado" | "sorpresa" | "risa"; brazo?: number; paso?: number }> = ({
  size = 200, cara = "risa", brazo, paso,
}) => <Persona size={size} color="#8d6e4a" short="#4a3a2a" barba bigote cara={cara} brazo={brazo} paso={paso} sombrero="bombin" />;

const Destellos: React.FC<{ f: number; n?: number; color?: string; cx?: number; cy?: number; r?: number }> = ({
  f, n = 8, color = "#ffd60a", cx = 540, cy = 700, r = 420,
}) => (
  <>
    {Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2 + f / 30;
      return (
        <En key={i} x={cx + Math.cos(a) * r} y={cy + Math.sin(a) * r} escala={0.5 + Math.abs(Math.sin(f / 6 + i))} giro={f * 3}>
          <svg width={70} height={70}><path d="M35 0 L41 29 L70 35 L41 41 L35 70 L29 41 L0 35 L29 29Z" fill={color} /></svg>
        </En>
      );
    })}
  </>
);

/** Gancho de alambre (la antena) */
const GanchoRopa: React.FC<{ w?: number }> = ({ w = 260 }) => (
  <svg width={w} height={w * 0.6} viewBox="0 0 200 120">
    <path d="M100 30 Q100 6 116 8 Q130 12 122 26 Q114 36 100 44 L10 104 L190 104 Z" fill="none" stroke="#bbb" strokeWidth="9"
      strokeLinejoin="round" strokeLinecap="round" />
  </svg>
);

// 1) El balón es blanco y negro por culpa de la tele de tu abuelito.  (f = 0 quieto: empalma con el bucle)
const Gancho: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tB = cuando("blanco"), tN = cuando("negro"), tA = cuando("abuelito");
  return (
    <AbsoluteFill>
      <Fondo a="#2a9150" b="#041309" rayos f={f} cy="40%" />
      <div style={{ position: "absolute", left: BX - 450, top: BY - 450, width: 900, height: 900, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,240,170,0.45), transparent 65%)" }} />
      <En x={BX} y={BY}>
        <Balon size={BR * 2} ry={f * 0.04} rx={0.3} />
      </En>
      <En x={300} y={230} escala={salto(f, tB - 3, 240, 9)} giro={-8}>
        <Etiqueta fondo="#fff" size={70}>Blanco</Etiqueta>
      </En>
      <En x={790} y={230} escala={salto(f, tN - 3, 240, 9)} giro={7}>
        <Etiqueta fondo="#111" color="#fff" size={70}>Negro</Etiqueta>
      </En>
      <En x={880} y={980} escala={tA > 0 ? salto(f, tA - 6, 200, 10) : 0}>
        <Abuelito size={190} brazo={150} />
      </En>
      <En x={220} y={1010} escala={tA > 0 ? salto(f, tA - 2, 200, 10) * 0.32 : 0}>
        <Tele f={f}><PartidoMini f={f} /></Tele>
      </En>
    </AbsoluteFill>
  );
};

// 2) Sí, wey, de esa tele de bulbos con antena de gancho.
const Bulbos: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tG = cuando("gancho"), tBu = cuando("bulbos");
  return (
    <AbsoluteFill>
      <Fondo a="#7a5634" b="#21140a" />
      <AbsoluteFill style={{ opacity: 0.15, background: "radial-gradient(circle, #f3d9a4 3px, transparent 4px) 0 0/60px 60px" }} />
      <En x={540} y={720} escala={salto(f, 0, 160, 11) * 0.95}>
        <Tele f={f}><PartidoMini f={f} /></Tele>
      </En>
      <En x={490} y={300 - Math.abs(Math.sin(f / 5)) * 20 * (f > tG ? 1 : 0)} escala={salto(f, tG - 4, 260, 8)} giro={Math.sin(f / 6) * 8}>
        <GanchoRopa w={300} />
      </En>
      <En x={540} y={160} escala={salto(f, tBu - 4)} giro={-3}>
        <Etiqueta fondo="#ffd60a">Tele de bulbos</Etiqueta>
      </En>
      <En x={850} y={300} escala={salto(f, tG)} giro={10}>
        <Etiqueta fondo="#fff" size={44}>¡Antena de gancho!</Etiqueta>
      </En>
    </AbsoluteFill>
  );
};

// 3) Agárrate, que te cuento el chisme.
const Chisme: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tC = cuando("chisme");
  return (
    <AbsoluteFill>
      <Fondo a="#ff7eb6" b="#5a0f3c" rayos f={f} />
      <En x={330} y={760}><Persona size={260} color="#e63946" cara="risa" brazo={20} /></En>
      <En x={760} y={760}><Persona size={260} color="#1d3557" cara="sorpresa" brazo={160} /></En>
      <En x={300} y={380} escala={salto(f, 4)} giro={-6}><Bocadillo size={70} cola="izq">Psst…</Bocadillo></En>
      <En x={780} y={420} escala={salto(f, tC - 2)} giro={6}><Bocadillo size={70} cola="der">¿Neta?</Bocadillo></En>
      <En x={540} y={170} escala={salto(f, tC - 4, 240, 9)}>
        <Texto size={140} color="#ffd60a" borde={16}>☕ Chisme</Texto>
      </En>
      <Destellos f={f} n={6} color="#fff" cy={760} r={480} />
    </AbsoluteFill>
  );
};

/** Balón viejo de cuero café con agujetas */
const BalonCuero: React.FC<{ size: number; giro?: number; gotas?: boolean; f?: number }> = ({ size, giro = 0, gotas, f = 0 }) => (
  <svg width={size} height={size} viewBox="0 0 200 200" style={{ transform: `rotate(${giro}deg)`, overflow: "visible" }}>
    <defs>
      <radialGradient id="cuero" cx="35%" cy="30%" r="75%">
        <stop offset="0%" stopColor="#c98a4b" /><stop offset="100%" stopColor="#5e3412" />
      </radialGradient>
    </defs>
    <circle cx="100" cy="100" r="92" fill="url(#cuero)" stroke="#000" strokeWidth="6" />
    <path d="M20 70 Q100 40 180 70 M15 120 Q100 150 185 120 M100 8 Q70 100 100 192" fill="none" stroke="#3b1f08" strokeWidth="5" />
    <rect x="86" y="62" width="28" height="70" rx="6" fill="#3b1f08" />
    {[70, 82, 94, 106, 118].map((y) => <path key={y} d={`M84 ${y} L116 ${y + 6}`} stroke="#f1e2c6" strokeWidth="4" strokeLinecap="round" />)}
    {gotas && [0, 1, 2, 3, 4].map((i) => (
      <path key={i} d={`M${40 + i * 30} ${195 + ((f * 4 + i * 23) % 60)} q6 10 0 14 q-6 -4 0 -14z`} fill="#6fc3ff" stroke="#000" strokeWidth="2" />
    ))}
  </svg>
);

// 4) Antes los balones eran cafés, de puro cuero y con agujetas.
const Cafes: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tA = cuando("agujetas");
  return (
    <AbsoluteFill style={{ filter: "sepia(0.35)" }}>
      <Fondo a="#e9c891" b="#6b4a26" />
      <En x={540} y={720} escala={salto(f, 0, 150, 10)}>
        <BalonCuero size={560} giro={Math.sin(f / 12) * 8} />
      </En>
      <En x={540} y={200} escala={salto(f, 4)} giro={-3}><Etiqueta fondo="#5e3412" color="#fff">Antes: puro cuero</Etiqueta></En>
      <En x={800} y={1010} escala={salto(f, tA - 3, 240, 9)} giro={8}><Etiqueta fondo="#ffd60a">¡Con agujetas!</Etiqueta></En>
      <En x={260} y={1010} escala={salto(f, cuando("cafés") - 2)} giro={-8}><Texto size={90} color="#c98a4b" borde={12}>Café</Texto></En>
    </AbsoluteFill>
  );
};

// 5) Cabeceabas uno mojado y quedabas viendo pajaritos.
const Cabezazo: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tM = Math.max(cuando("mojado"), cuando("cabeceabas")), tP = Math.max(cuando("pajaritos"), cuando("estrellitas"));
  const llega = interp(f, [0, Math.max(10, tM)], [0, 1]);
  const choque = f >= tM && tM > 0;
  return (
    <AbsoluteFill>
      <Fondo a="#6aa6d8" b="#173a5e" />
      {Array.from({ length: 30 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: random(`ll${i}`) * 1080, top: ((f * 18 + random(`lt${i}`) * 1900) % 1900) - 100,
          width: 6, height: 60, background: "rgba(200,230,255,0.55)", transform: "rotate(12deg)" }} />
      ))}
      <En x={560} y={820} giro={choque ? Math.sin(f / 2) * 6 : 0}>
        <Jugador color="#d62828" size={300} cara={choque ? "sorpresa" : "normal"} paso={f / 4} />
      </En>
      <En x={interp(llega, [0, 1], [1200, 640])} y={interp(llega, [0, 1], [200, 590])} giro={f * 6}>
        <BalonCuero size={170} gotas f={f} />
      </En>
      {choque && <En x={600} y={560} escala={salto(f, tM, 300, 7)}><Texto size={160} color="#ffd60a" borde={16}>¡PUM!</Texto></En>}
      {f > tP - 4 && tP > 0 && Array.from({ length: 4 }, (_, i) => {
        const a = (i / 4) * Math.PI * 2 + f / 6;
        return (
          <En key={i} x={570 + Math.cos(a) * 170} y={600 + Math.sin(a) * 50} escala={salto(f, tP - 4 + i * 2)}>
            <svg width={80} height={60} viewBox="0 0 80 60">
              <ellipse cx="40" cy="36" rx="22" ry="16" fill="#ffd60a" stroke="#000" strokeWidth="4" />
              <path d="M30 30 Q20 10 6 22 M50 30 Q60 10 74 22" stroke="#000" strokeWidth="4" fill="none" />
              <circle cx="46" cy="32" r="3" /><path d="M60 36 l10 2 l-10 3z" fill="#f77f00" />
            </svg>
          </En>
        );
      })}
      <En x={540} y={180} escala={salto(f, tP - 3)} giro={-4}><Etiqueta fondo="#fff">{cuando("estrellitas") > 0 ? "Viendo estrellitas" : "Viendo pajaritos"}</Etiqueta></En>
    </AbsoluteFill>
  );
};

// 6) Pero llega 1970, y el Mundial es aquí, en México.
const Mundial: React.FC<PropsEscena> = ({ f, cuando }) => {
  const t70 = cuando("1970"), tMx = cuando("México");
  const anio = Math.round(interp(f, [t70 - 4, t70 + 12], [1950, 1970]));
  return (
    <AbsoluteFill>
      {["#0b8a3e", "#ffffff", "#d62828"].map((c, i) => (
        <div key={c} style={{ position: "absolute", left: -400, width: 1900, height: 260, top: 80 + i * 260, background: c,
          transform: `rotate(-12deg) translateX(${((f * 6) % 300) - 150}px)`, boxShadow: "0 12px 0 rgba(0,0,0,0.25)" }} />
      ))}
      <AbsoluteFill style={{ top: 860, background: "#05301a" }} />
      <Confeti f={f} colores={["#0b8a3e", "#ffffff", "#d62828", "#ffd60a"]} />
      <En x={540} y={330} escala={salto(f, t70 - 4, 200, 9)}><Texto size={280} color="#ffd60a" borde={22}>{anio}</Texto></En>
      <En x={540} y={620} escala={salto(f, tMx - 3, 220, 9)} giro={-4}><Texto size={170} borde={16}>¡México!</Texto></En>
      <Publico f={f} top={880} filas={4} ola colores={["#0b8a3e", "#f1f1f1", "#d62828", "#1d6b3a", "#b51f1f"]} />
    </AbsoluteFill>
  );
};

/** Tele moderna con barras de colores */
const BarrasColor: React.FC<{ f: number }> = ({ f }) => (
  <AbsoluteFill style={{ display: "flex" }}>
    {["#fff", "#ffd60a", "#00d4ff", "#00c853", "#ff3dc8", "#ff1744", "#2962ff"].map((c, i) => (
      <div key={c} style={{ flex: 1, background: c, opacity: 0.85 + 0.15 * Math.sin(f / 4 + i) }} />
    ))}
  </AbsoluteFill>
);

// 7) El primer Mundial transmitido en vivo y a colores.
const Colores: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tV = cuando("vivo"), tC = Math.max(cuando("colores"), cuando("color"));
  return (
    <AbsoluteFill>
      <Fondo a="#4b2bd1" b="#0b0630" rayos f={f} />
      <En x={540} y={680} escala={salto(f, 0, 160, 10)}>
        <div style={{ position: "relative", width: 820, height: 620, borderRadius: 40, border: "16px solid #111", overflow: "hidden",
          background: "#222", boxShadow: "0 30px 0 rgba(0,0,0,0.35)" }}>
          {f < tC ? <PartidoMini f={f} balonUnColor={false} /> : <BarrasColor f={f} />}
          {f >= tC && <div style={{ position: "absolute", inset: 0, opacity: 0.55 }}><PartidoMini f={f} balonUnColor={false} /></div>}
        </div>
      </En>
      <En x={250} y={200} escala={salto(f, tV - 3)} giro={-6}>
        <Etiqueta fondo="#e63946" color="#fff">● En vivo</Etiqueta>
      </En>
      <En x={720} y={210} escala={salto(f, tC - 3, 240, 9)} giro={6}>
        <div style={{ display: "flex" }}>
          {"COLORES".split("").map((l, i) => (
            <Texto key={i} size={150} borde={16} color={["#ff1744", "#ffd60a", "#00c853", "#00d4ff", "#ff3dc8", "#ff9100", "#7c4dff"][i]}>{l}</Texto>
          ))}
        </div>
      </En>
      <Destellos f={f} cy={680} r={500} />
    </AbsoluteFill>
  );
};

// 8) ¿El detalle? Casi nadie tenía tele a colores, carnal.
const Nadie: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tN = cuando("nadie");
  return (
    <AbsoluteFill>
      <Fondo a="#555" b="#111" />
      {[0, 1, 2, 3].map((i) => (
        <En key={i} x={200 + (i % 2) * 680} y={330 + Math.floor(i / 2) * 520} escala={0.42 * salto(f, i * 3)}>
          <div style={{ filter: "grayscale(1)" }}><Tele f={f + i * 7}><PartidoMini f={f + i * 9} /></Tele></div>
        </En>
      ))}
      <En x={540} y={590} escala={salto(f, tN - 3, 240, 9)} giro={-6}>
        <Etiqueta fondo="#ffd60a" size={64}>Casi nadie tenía color</Etiqueta>
      </En>
      <En x={540} y={1000} escala={salto(f, tN + 6)}>
        <Persona size={200} color="#2a9d8f" cara="enojado" brazo={200} />
      </En>
    </AbsoluteFill>
  );
};

// 9) En las teles en blanco y negro, todo se veía gris.
const Gris: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tG = cuando("gris");
  const g = interp(f, [0, Math.max(8, tG)], [0, 1]);
  return (
    <AbsoluteFill style={{ filter: `grayscale(${g})` }}>
      <Estadio f={f} pasto={760} colores={["#d62828", "#0b8a3e", "#ffd60a", "#1d3557"]} />
      {[0, 1, 2, 3, 4].map((i) => (
        <En key={i} x={150 + i * 190} y={950 + (i % 2) * 60}><Jugador color={i % 2 ? "#d62828" : "#0b8a3e"} size={130} paso={f / 3 + i} /></En>
      ))}
      <EfectoTele f={f} fuerza={g} />
      <En x={540} y={300} escala={salto(f, tG - 3, 240, 9)} giro={-4}><Texto size={cuando("plasta") > 0 ? 150 : 200} color="#bbb" borde={18}>{cuando("plasta") > 0 ? "Una plasta gris" : "Todo gris"}</Texto></En>
    </AbsoluteFill>
  );
};

// 10) Pasto gris, jugadores grises... y el balón ni se veía.
const Perdido: React.FC<PropsEscena> = ({ f, dur, cuando }) => {
  const tB = cuando("balón");
  const op = interp(f, [tB - 4, tB + 14], [1, 0.12]);
  return (
    <AbsoluteFill style={{ filter: "grayscale(1)" }}>
      <AbsoluteFill style={{ background: "#8c8c8c" }} />
      <En x={540} y={820} escala={2.3}>
        <div style={{ position: "relative", width: 560, height: 820, overflow: "hidden" }}>
          <PartidoMini f={f + 40} opacidadBalon={op} bx={280 + Math.sin(f / 6) * 160} by={420 + Math.cos(f / 9) * 200} />
        </div>
      </En>
      <EfectoTele f={f} fuerza={1.3} />
      <div style={{ position: "absolute", inset: 0, boxShadow: "inset 0 0 260px rgba(0,0,0,0.9)" }} />
      <En x={540 + Math.sin(f / 10) * 300} y={760 + Math.cos(f / 7) * 220} giro={-25}>
        <svg width={300} height={300} viewBox="0 0 300 300">
          <line x1="200" y1="200" x2="285" y2="285" stroke="#111" strokeWidth="34" strokeLinecap="round" />
          <circle cx="125" cy="125" r="100" fill="rgba(255,255,255,0.18)" stroke="#111" strokeWidth="22" />
        </svg>
      </En>
      <En x={540} y={220} escala={salto(f, tB - 2) * (1 + Math.sin(f / 4) * 0.04)} giro={3}><Etiqueta fondo="#fff">¿Y el balón?</Etiqueta></En>
      <En x={540} y={1000} escala={interp(f, [tB + 4, tB + 10], [0, 1])} opacidad={interp(f, [dur - 6, dur], [1, 0])}>
        <Texto size={300} color="#e63946" borde={22}>?</Texto>
      </En>
    </AbsoluteFill>
  );
};

/** Micrófono antiguo */
const Microfono: React.FC = () => (
  <svg width={110} height={220} viewBox="0 0 110 220">
    <rect x="20" y="0" width="70" height="110" rx="35" fill="#999" stroke="#000" strokeWidth="6" />
    {[25, 45, 65, 85].map((y) => <line key={y} x1="26" y1={y} x2="84" y2={y} stroke="#555" strokeWidth="5" />)}
    <rect x="45" y="108" width="20" height="110" fill="#333" stroke="#000" strokeWidth="5" />
  </svg>
);

// 11) El narrador gritaba gol, y tú: ¿cuál gol, wey?
const Gol: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tG = cuando("gol"), tC = cuando("cuál");
  const os = "O".repeat(Math.min(7, 2 + Math.max(0, Math.floor((f - tG) / 3))));
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 960, background: "radial-gradient(circle at 30% 50%, #ffb703, #9b2226)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 960, bottom: 0, background: "#3b2412" }} />
      <En x={260} y={640} giro={f > tG ? Math.sin(f / 2) * 4 : 0}><Persona size={240} color="#1d3557" cara="risa" corbata bigote brazo={60} /></En>
      <En x={420} y={600} giro={-20}><Microfono /></En>
      <En x={560} y={260} escala={salto(f, tG - 2, 300, 7)} giro={-5}><Texto size={150} color="#ffd60a" borde={16}>{`¡G${os}L!`}</Texto></En>
      <En x={720} y={1040} escala={0.42}><div style={{ filter: "grayscale(1)" }}><Tele f={f}><PartidoMini f={f} opacidadBalon={0.15} /></Tele></div></En>
      <En x={250} y={1040} escala={salto(f, tC - 6)}><Persona size={170} color="#e9c46a" cara="sorpresa" brazo={150} /></En>
      <En x={430} y={800} escala={salto(f, tC - 2)} giro={4}><Bocadillo size={60}>¿Cuál gol?</Bocadillo></En>
    </AbsoluteFill>
  );
};

// 12) Entonces Adidas se avienta un invento bien chingón.
const Invento: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tCh = Math.max(cuando("chingón"), cuando("lanza"));
  const luz = interp(f, [tCh - 6, tCh + 2], [0, 1]);
  return (
    <AbsoluteFill>
      <Fondo a={luz > 0.5 ? "#fff3b0" : "#1b263b"} b={luz > 0.5 ? "#e09f3e" : "#0d1b2a"} rayos={luz > 0.5} f={f} />
      <div style={{ position: "absolute", left: 540 - 520, top: 560 - 520, width: 1040, height: 1040, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,230,120,0.9), transparent 62%)", opacity: luz }} />
      <En x={540} y={560} escala={salto(f, 0, 160, 10) * (1 + luz * Math.sin(f / 3) * 0.04)}>
        <svg width={420} height={560} viewBox="0 0 140 190">
          <path d="M70 4 C30 4 10 34 14 66 C18 94 42 104 46 130 L94 130 C98 104 122 94 126 66 C130 34 110 4 70 4Z"
            fill={luz > 0.5 ? "#ffe066" : "#cfd8dc"} stroke="#000" strokeWidth="6" />
          <rect x="46" y="130" width="48" height="16" fill="#90a4ae" stroke="#000" strokeWidth="5" />
          <rect x="50" y="146" width="40" height="16" fill="#78909c" stroke="#000" strokeWidth="5" />
          <rect x="56" y="162" width="28" height="14" rx="6" fill="#455a64" stroke="#000" strokeWidth="5" />
          <path d="M56 128 L56 82 L70 96 L84 82 L84 128" fill="none" stroke="#000" strokeWidth="4" />
        </svg>
      </En>
      <En x={540} y={180} escala={salto(f, 4)} giro={-3}><Etiqueta fondo="#fff">Un invento…</Etiqueta></En>
      <En x={540} y={1000} escala={salto(f, tCh - 2, 260, 8)} giro={4}><Texto size={cuando("lanza") > 0 ? 105 : 130} color="#ffd60a" borde={16}>{cuando("lanza") > 0 ? "¡Pasado de lanza!" : "¡Bien chingón!"}</Texto></En>
      {luz > 0.5 && <Destellos f={f} cy={560} r={430} />}
    </AbsoluteFill>
  );
};

// 15) Y en la tele, por fin, el balón se veía clarito.
const Clarito: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tC = Math.max(cuando("clarito"), cuando("resaltaba"));
  return (
    <AbsoluteFill>
      <Fondo a="#6b4e2e" b="#2a1b0e" />
      <En x={540} y={700} escala={salto(f, 0, 160, 11) * 0.95}><Tele f={f}><PartidoMini f={f} balonUnColor={false} /></Tele></En>
      <En x={540} y={170} escala={salto(f, tC - 3, 240, 9)} giro={-4}><Texto size={150} color="#ffd60a" borde={16}>¡Clarito!</Texto></En>
      {f > tC - 3 && <Destellos f={f} cy={680} r={470} />}
      <En x={880} y={1020} escala={salto(f, tC)}><Abuelito size={170} cara="risa" brazo={120} /></En>
    </AbsoluteFill>
  );
};

/** Cohete-satélite que cruza el cielo */
// 16) ¿Y el nombrecito? Se lo fusilaron de un satélite.
const Nombre: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tS = cuando("satélite");
  const x = interp(f, [tS - 10, tS + 30], [-300, 1380]);
  return (
    <AbsoluteFill>
      <Fondo a="#1a2459" b="#04050f" />
      {Array.from({ length: 70 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: random(`nx${i}`) * 1080, top: random(`ny${i}`) * 1900, width: 5, height: 5,
          borderRadius: "50%", background: "#fff", opacity: 0.3 + 0.7 * Math.abs(Math.sin(f / 8 + i)) }} />
      ))}
      <En x={540} y={640} escala={salto(f, 0, 160, 10)}>
        <div style={{ position: "relative" }}>
          <Balon size={420} ry={f * 0.06} rx={0.4} />
          <div style={{ position: "absolute", left: 60, top: 420, transform: "rotate(-6deg)" }}>
            <Etiqueta fondo="#ffd60a" size={46}>Hola, soy… ¿?</Etiqueta>
          </div>
        </div>
      </En>
      <En x={540} y={170} escala={salto(f, cuando("nombrecito") - 3)} giro={-3}><Etiqueta fondo="#fff">¿Y el nombrecito?</Etiqueta></En>
      {tS > 0 && <En x={x} y={1000 - (x / 1080) * 120} giro={-12}><Satelite f={f} size={170} /></En>}
      <En x={540} y={1010} escala={salto(f, tS + 4, 260, 8)} giro={-8}><Sello>Fusilado</Sello></En>
    </AbsoluteFill>
  );
};

// 18) A la raza le encantó, y se volvió el balón de todo el mundo.
const Raza: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tM = Math.max(cuando("mundo"), cuando("mundial"));
  return (
    <AbsoluteFill>
      <Fondo a="#00b4d8" b="#03045e" rayos f={f} />
      <div style={{ position: "absolute", left: 540 - 330, top: 640 - 330, width: 660, height: 660, borderRadius: "50%", overflow: "hidden",
        background: "radial-gradient(circle at 40% 30%, #4aa3ff, #0b3d91 70%)", border: "10px solid #000", transform: `scale(${salto(f, 0, 150, 10)})` }}>
        {[[100, 120, 260, 160], [420, 260, 220, 200], [200, 420, 300, 150], [560, 80, 200, 120]].map(([x, y, w, h], i) => (
          <div key={i} style={{ position: "absolute", left: ((x - f * 3) % 900 + 900) % 900 - 200, top: y, width: w, height: h, borderRadius: "45%", background: "#3fae5a" }} />
        ))}
      </div>
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2 + f / 20;
        return (
          <En key={i} x={540 + Math.cos(a) * 440} y={640 + Math.sin(a) * 440} escala={salto(f, tM - 4 + i)}>
            <Balon size={110} ry={f * 0.1 + i} />
          </En>
        );
      })}
      <En x={540} y={140} escala={salto(f, cuando("raza") - 3)} giro={-3}><Etiqueta fondo="#ffd60a">{cuando("mamó") > 0 ? "A la raza le mamó" : "A la raza le encantó"}</Etiqueta></En>
      <En x={540} y={1020} escala={salto(f, tM - 2, 240, 9)}><Texto size={110} borde={14}>Todo el mundo</Texto></En>
      <Confeti f={f} colores={["#fff", "#111", "#ffd60a"]} n={40} />
    </AbsoluteFill>
  );
};

// 19) Por eso, cuando dibujas un balón, le pones sus manchitas negras.
const Dibujas: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tM = Math.max(cuando("manchitas"), cuando("manchas"));
  return (
    <AbsoluteFill style={{ background: "#fdf8e7", backgroundImage: "linear-gradient(transparent 68px, #a9c6ec 68px, #a9c6ec 71px, transparent 71px)", backgroundSize: "100% 72px" }}>
      <div style={{ position: "absolute", left: 120, top: 0, bottom: 0, width: 5, background: "#ef8f8f" }} />
      {[[300, 380, 180], [760, 420, 150], [520, 780, 240], [250, 950, 130], [820, 900, 170]].map(([x, y, s], i) => {
        const p = interp(f, [i * 8, i * 8 + 14], [0, 1]);
        const manchas = f > tM - 4 + i * 2;
        return (
          <En key={i} x={x} y={y} escala={p} giro={(i - 2) * 8}>
            <svg width={s} height={s} viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="44" fill="#fff" stroke="#1b1b1b" strokeWidth="5" />
              {manchas && <>
                <polygon points="50,34 64,44 59,61 41,61 36,44" fill="#1b1b1b" />
                {[0, 1, 2, 3, 4].map((k) => {
                  const a = -Math.PI / 2 + (k * 2 * Math.PI) / 5;
                  return <circle key={k} cx={50 + Math.cos(a) * 40} cy={50 + Math.sin(a) * 40} r="9" fill="#1b1b1b" />;
                })}
              </>}
            </svg>
          </En>
        );
      })}
      <En x={540} y={180} escala={salto(f, tM - 3, 240, 9)} giro={-4}><Texto size={110} color="#e63946" borde={12}>¡Manchitas!</Texto></En>
    </AbsoluteFill>
  );
};

export const balonBlancoNegro: DefShort = {
  datos,
  musica: "musica.mp3",
  bucle: { x: BX, y: BY, r: BR, frames: 12 },
  escenas: {
    gancho: Gancho,
    bulbos: Bulbos,
    chisme: Chisme,
    cafes: Cafes,
    cabezazo: Cabezazo,
    mundial: Mundial,
    colores: Colores,
    nadie: Nadie,
    gris: Gris,
    perdido: Perdido,
    gol: Gol,
    invento: Invento,
    telstar: Telstar,
    parches: Piezas,
    clarito: Clarito,
    nombre: Nombre,
    satelite: SateliteEsc,
    raza: Raza,
    dibujas: Dibujas,
    final: Final,
  },
};

// Reel 1d: mismo dibujo, guion más grosero (otra voz y otros tiempos).
import datosGrosero from "../datos/01d-balon-blanco-negro-grosero.json";
export const balonGrosero: DefShort = { ...balonBlancoNegro, datos: datosGrosero };

// Piezas y escenas que reutiliza el reel 1e.
export { Abuelito, Destellos, GanchoRopa, BalonCuero, Microfono };
export { Gancho, Chisme, Cafes, Cabezazo, Mundial, Colores, Nadie, Gris, Perdido, Invento, Clarito, Nombre, Raza, Dibujas };
