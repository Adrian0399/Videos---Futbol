import React from "react";
import { AbsoluteFill, random } from "remotion";
import datos from "../datos/01e-balon-blanco-negro-v3.json";
import type { DefShort, PropsEscena } from "../comun/tipos";
import { Balon } from "../comun/Balon";
import { Bocadillo, EfectoTele, En, Etiqueta, Jugador, Texto, interp, salto } from "../comun/piezas";
import { Estadio, Fondo, Persona } from "../comun/escenario";
import { BR, BX, BY, Final, PartidoMini, Piezas, SateliteEsc, Satelite, Tele, Telstar } from "./01-balon-telstar";
import {
  Abuelito, BalonCuero, Cabezazo, Cafes, Chisme, Clarito, Colores, Destellos, Dibujas, Gancho, GanchoRopa, Gris, Invento,
  Microfono, Mundial, Nadie, Nombre, Perdido, Raza,
} from "./01c-balon-blanco-negro";

// Reel 1e: guion v3 (104 s). 28 escenas de ~3-4 s. Etiquetas arriba (y < 1060) para no tapar subtítulos.

/** Nieve de tele sin señal */
const Nieve: React.FC<{ f: number; op?: number }> = ({ f, op = 1 }) => (
  <AbsoluteFill style={{ opacity: op }}>
    {Array.from({ length: 160 }, (_, i) => (
      <div key={i} style={{ position: "absolute", left: random(`nx${i}-${f % 6}`) * 100 + "%", top: random(`ny${i}-${f % 6}`) * 100 + "%",
        width: 14, height: 8, background: random(`nc${i}-${f % 5}`) > 0.5 ? "#fff" : "#444" }} />
    ))}
  </AbsoluteFill>
);

/** Bulbo de tele viejita */
const Bulbo: React.FC<{ f: number; i: number }> = ({ f, i }) => (
  <svg width={90} height={160} viewBox="0 0 90 160">
    <ellipse cx="45" cy="60" rx="38" ry="56" fill={`rgba(255,${150 + 60 * Math.abs(Math.sin(f / 5 + i))},60,0.85)`} stroke="#000" strokeWidth="5" />
    <path d="M30 70 L30 40 L45 55 L60 40 L60 70" fill="none" stroke="#7a2d00" strokeWidth="4" />
    <rect x="22" y="112" width="46" height="40" rx="6" fill="#555" stroke="#000" strokeWidth="5" />
  </svg>
);

// 2) Sí, cabrón, esa caja de muerto de bulbos
const Bulbos: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tM = cuando("muerto"), tB = cuando("bulbos");
  return (
    <AbsoluteFill>
      <Fondo a="#7a5634" b="#21140a" />
      <En x={540} y={700} escala={salto(f, 0, 160, 11) * 0.95}><Tele f={f}><PartidoMini f={f} /></Tele></En>
      {[0, 1, 2, 3].map((i) => (
        <En key={i} x={240 + i * 200} y={1020} escala={salto(f, tB - 4 + i * 2) * 1.5}><Bulbo f={f} i={i} /></En>
      ))}
      <En x={540} y={170} escala={salto(f, tM - 3, 240, 9)} giro={-4}><Texto size={120} color="#e9c46a" borde={14}>Caja de muerto</Texto></En>
      <En x={800} y={330} escala={salto(f, tB - 2)} giro={8}><Etiqueta fondo="#ffd60a" size={48}>…de bulbos</Etiqueta></En>
    </AbsoluteFill>
  );
};

// 3) …un pinche gancho de ropa como antena para que agarrara señal.
const Antena: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tG = cuando("gancho"), tS = cuando("señal");
  const senal = tS > 0 && f >= tS;
  return (
    <AbsoluteFill>
      <Fondo a="#5b4636" b="#1a120c" />
      <En x={430} y={680} escala={0.82}>
        <div style={{ position: "relative" }}>
          <Tele f={f}>{senal ? <PartidoMini f={f} /> : <AbsoluteFill style={{ background: "#777" }}><Nieve f={f} /></AbsoluteFill>}</Tele>
        </div>
      </En>
      <En x={430 + Math.sin(f / 4) * (senal ? 0 : 40)} y={300} escala={salto(f, tG - 4, 260, 8)} giro={senal ? 0 : Math.sin(f / 3) * 18}>
        <GanchoRopa w={300} />
      </En>
      <En x={880} y={860} escala={salto(f, 2)} giro={senal ? 0 : Math.sin(f / 3) * 5}>
        <Abuelito size={210} cara={senal ? "risa" : "enojado"} brazo={senal ? 120 : 150} />
      </En>
      <En x={540} y={150} escala={salto(f, tG - 2)} giro={-3}><Etiqueta fondo="#fff">Gancho de ropa = antena</Etiqueta></En>
      {senal && <En x={430} y={1020} escala={salto(f, tS, 260, 8)} giro={4}><Texto size={110} color="#ffd60a" borde={14}>¡Agarró señal!</Texto></En>}
      {senal && <Destellos f={f} cy={680} cx={430} r={400} n={6} />}
    </AbsoluteFill>
  );
};

// 6) ¡Una mentada de madre!
const Mentada: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tM = cuando("mentada");
  return (
    <AbsoluteFill>
      <Fondo a="#e63946" b="#370617" rayos f={f} />
      <En x={540} y={780} giro={Math.sin(f / 1.5) * 4}><Persona size={300} color="#2a9d8f" cara="enojado" brazo={70} paso={f / 2} /></En>
      <En x={820} y={1040} giro={f * 3}><BalonCuero size={170} /></En>
      <En x={540} y={340} escala={salto(f, tM - 2, 320, 7)} giro={-5}><Bocadillo size={110}>#$%&@!</Bocadillo></En>
      <En x={540} y={140} escala={salto(f, tM, 260, 8)} giro={3}><Texto size={110} color="#ffd60a" borde={14}>¡Mentada de madre!</Texto></En>
    </AbsoluteFill>
  );
};

// 7) Si llovía, esa madre absorbía agua como esponja;
const Esponja: React.FC<PropsEscena> = ({ f, dur, cuando }) => {
  const tE = Math.min(cuando("agua") || 99, cuando("esponja") || 99);
  const crece = interp(f, [0, dur], [0.85, 1.25]);
  return (
    <AbsoluteFill>
      <Fondo a="#457b9d" b="#0b2239" />
      {Array.from({ length: 40 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: random(`el${i}`) * 1080, top: ((f * 22 + random(`et${i}`) * 1900) % 1900) - 100,
          width: 6, height: 70, background: "rgba(200,230,255,0.6)", transform: "rotate(12deg)" }} />
      ))}
      <En x={540} y={620} escala={crece} giro={Math.sin(f / 8) * 6}><BalonCuero size={440} gotas f={f} /></En>
      <En x={540} y={170} escala={salto(f, cuando("llovía") - 3)} giro={-3}><Etiqueta fondo="#fff">Si llovía…</Etiqueta></En>
      <En x={540} y={1010} escala={salto(f, tE - 2, 260, 8)} giro={4}><Texto size={130} color="#6fc3ff" borde={14}>¡Como esponja!</Texto></En>
    </AbsoluteFill>
  );
};

// 11) ¿El pedo? Que en ese entonces casi nadie tenía varo
const Varo: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tV = cuando("varo");
  return (
    <AbsoluteFill>
      <Fondo a="#6c757d" b="#212529" />
      <En x={540} y={760}><Persona size={300} color="#bc6c25" cara="sorpresa" brazo={200} /></En>
      {[-1, 1].map((s) => (
        <En key={s} x={540 + s * 190} y={900} escala={salto(f, tV - 2)}>
          <svg width={110} height={90} viewBox="0 0 110 90"><path d="M5 5 L105 5 L90 85 L20 85 Z" fill="#f1f1f1" stroke="#000" strokeWidth="5" /></svg>
        </En>
      ))}
      {f > tV && [0, 1].map((i) => (
        <En key={i} x={540 + (i ? 200 : -200) + Math.sin(f / 3 + i) * 40} y={880 - (f - tV) * 9} giro={Math.sin(f / 2) * 20}>
          <svg width={90} height={60} viewBox="0 0 90 60"><path d="M45 30 Q20 -5 5 20 Q15 45 45 30 Q75 45 85 20 Q70 -5 45 30Z" fill="#a68a64" stroke="#000" strokeWidth="3" /></svg>
        </En>
      ))}
      <En x={540} y={170} escala={salto(f, cuando("pedo") - 3)} giro={-3}><Etiqueta fondo="#ffd60a">¿El pedo?</Etiqueta></En>
      <En x={540} y={360} escala={salto(f, tV - 2, 280, 8)} giro={5}><Texto size={170} color="#e63946" borde={16}>Sin varo</Texto></En>
    </AbsoluteFill>
  );
};

// 14) pasto gris, cabrones grises corriendo…
const Grises: React.FC<PropsEscena> = ({ f, cuando }) => (
  <AbsoluteFill style={{ filter: "grayscale(1)" }}>
    <Estadio f={f} pasto={760} colores={["#d62828", "#0b8a3e", "#ffd60a", "#1d3557"]} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <En key={i} x={((i * 220 + f * (6 + (i % 3) * 2)) % 1400) - 160} y={900 + (i % 3) * 70}>
        <Jugador color={i % 2 ? "#d62828" : "#0b8a3e"} size={140} paso={f / 2 + i} cara="sorpresa" />
      </En>
    ))}
    <EfectoTele f={f} fuerza={1} />
    <En x={300} y={220} escala={salto(f, cuando("pasto") - 3)} giro={-6}><Etiqueta fondo="#ddd">Pasto gris</Etiqueta></En>
    <En x={720} y={420} escala={salto(f, cuando("grises") - 3, 240, 9)} giro={5}><Etiqueta fondo="#999" color="#fff">Cabrones grises</Etiqueta></En>
  </AbsoluteFill>
);

// 16) El cronista gritaba "¡Gooool!"
const Cronista: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tG = Math.max(cuando("gooool"), cuando("gol"), 8);
  const os = "O".repeat(Math.min(8, 2 + Math.max(0, Math.floor((f - tG) / 3))));
  return (
    <AbsoluteFill>
      <Fondo a="#ffb703" b="#9b2226" rayos f={f} />
      <En x={400} y={800} giro={f > tG ? Math.sin(f / 2) * 4 : 0}><Persona size={300} color="#1d3557" cara="risa" corbata bigote brazo={60} /></En>
      <En x={600} y={740} giro={-20}><Microfono /></En>
      <En x={540} y={170} escala={salto(f, cuando("cronista") - 3)} giro={-3}><Etiqueta fondo="#fff">El cronista</Etiqueta></En>
      <En x={540} y={400} escala={salto(f, tG - 2, 300, 7)} giro={-5}><Texto size={170} color="#ffd60a" borde={18}>{`¡G${os}L!`}</Texto></En>
    </AbsoluteFill>
  );
};

// 17) y tú en tu sala: "¿Cuál gol, cabrón, si no se ve ni madres?"
const Sala: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tC = cuando("cuál"), tM = cuando("madres");
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "repeating-linear-gradient(90deg, #d4a373 0 60px, #c8925f 60px 120px)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1000, bottom: 0, background: "#6b3e1f" }} />
      <div style={{ position: "absolute", left: 80, top: 880, width: 520, height: 200, borderRadius: 40, background: "#9d0208", border: "8px solid #000" }} />
      <En x={330} y={760} giro={f > tM && tM > 0 ? Math.sin(f / 2) * 5 : 0}>
        <Persona size={240} color="#e9c46a" cara={f > tC ? "enojado" : "normal"} brazo={20} />
      </En>
      <En x={810} y={760} escala={0.45}><div style={{ filter: "grayscale(1)" }}><Tele f={f}><PartidoMini f={f} opacidadBalon={0.12} /></Tele></div></En>
      <En x={540} y={150} escala={salto(f, cuando("sala") - 3)} giro={-3}><Etiqueta fondo="#fff">Tú en tu sala:</Etiqueta></En>
      <En x={400} y={420} escala={salto(f, tC - 2)} giro={-4}><Bocadillo size={70}>¿Cuál gol?</Bocadillo></En>
      <En x={680} y={1020} escala={salto(f, tM - 2, 280, 8)} giro={5}><Texto size={120} color="#e63946" borde={14}>¡Ni madres!</Texto></En>
    </AbsoluteFill>
  );
};

// 18) Entonces Adidas se puso verga
const Adidas: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tV = cuando("verga");
  const flex = f > tV ? 100 + Math.sin(f / 3) * 30 : 40;
  return (
    <AbsoluteFill>
      <Fondo a="#3a86ff" b="#03045e" rayos f={f} />
      <En x={540} y={780} escala={salto(f, 0, 160, 10)}><Persona size={320} color="#111" cara={f > tV ? "risa" : "normal"} corbata brazo={flex} /></En>
      <En x={540} y={170} escala={salto(f, cuando("adidas") - 3, 240, 9)} giro={-3}><Etiqueta fondo="#fff" size={64}>Adidas</Etiqueta></En>
      <En x={540} y={1030} escala={salto(f, tV - 2, 300, 7)} giro={4}><Texto size={92} color="#ffd60a" borde={12}>¡Se puso verga!</Texto></En>
      {f > tV && <Destellos f={f} cy={760} r={440} />}
    </AbsoluteFill>
  );
};

// 24) a un satélite espacial que mandaban para las transmisiones de tele,
const Espacio: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tT = cuando("tele");
  const a = f / 25;
  const sx = 540 + Math.cos(a) * 330, sy = 520 + Math.sin(a) * 120;
  return (
    <AbsoluteFill>
      <Fondo a="#1a2459" b="#04050f" />
      {Array.from({ length: 70 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: random(`sx${i}`) * 1080, top: random(`sy${i}`) * 1900, width: 5, height: 5,
          borderRadius: "50%", background: "#fff", opacity: 0.3 + 0.7 * Math.abs(Math.sin(f / 8 + i)) }} />
      ))}
      <div style={{ position: "absolute", left: 540 - 700, top: 1000, width: 1400, height: 1400, borderRadius: "50%", overflow: "hidden",
        background: "radial-gradient(circle at 50% 20%, #4aa3ff, #0b3d91 60%)", border: "10px solid #000" }} />
      {f > tT && tT > 0 && <svg style={{ position: "absolute", left: 0, top: 0 }} width={1080} height={1920}>
        {[0, 1, 2].map((k) => <line key={k} x1={sx} y1={sy} x2={300 + k * 240} y2={1010} stroke="#ffd60a" strokeWidth="8"
          strokeDasharray="30 20" strokeDashoffset={-f * 6} />)}
      </svg>}
      <En x={sx} y={sy} escala={salto(f, cuando("satélite") - 4)}><Satelite f={f} size={200} /></En>
      <En x={540} y={150} escala={salto(f, cuando("satélite") - 2)} giro={-3}><Etiqueta fondo="#ffd60a">Satélite espacial</Etiqueta></En>
      <En x={540} y={850} escala={salto(f, tT - 2)} giro={3}><Etiqueta fondo="#fff" size={46}>Transmisiones de tele</Etiqueta></En>
    </AbsoluteFill>
  );
};

export const balonV3: DefShort = {
  datos,
  musica: "musica.mp3",
  bucle: { x: BX, y: BY, r: BR, frames: 12 },
  escenas: {
    gancho: Gancho, bulbos: Bulbos, antena: Antena, chisme: Chisme, cafes: Cafes, mentada: Mentada, esponja: Esponja,
    cabezazo: Cabezazo, mundial: Mundial, colores: Colores, varo: Varo, nadie: Nadie, gris: Gris, grises: Grises,
    perdido: Perdido, gol: Cronista, sala: Sala, adidas: Adidas, invento: Invento, telstar: Telstar, parches: Piezas,
    clarito: Clarito, nombre: Nombre, espacio: Espacio, satelite: SateliteEsc, raza: Raza, dibujas: Dibujas, final: Final,
  },
};

// Reel 1f: el mismo 1e, con el alien de KaibilFootball narrando (avatar abajo a la izquierda).
import vol01e from "../datos/01e-balon-blanco-negro-v3-vol.json";
export const balonAvatar: DefShort = { ...balonV3, idComp: "01f-balon-avatar", avatar: { img: "avatar/alien.png", vol: vol01e } };

// Reel 1g: igual, con el alien DIBUJADO (boca, gestos y manos animados).
export const balonAlien: DefShort = { ...balonV3, idComp: "01g-balon-alien", avatar: { dibujo: true, vol: vol01e } };
