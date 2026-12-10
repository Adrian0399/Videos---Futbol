import React from "react";
import { AbsoluteFill, random } from "remotion";
import datos from "../datos/06-quinto-partido-chilango.json";
import texto from "../../textos/06-quinto-partido-chilango.json";
import type { DefShort, PropsEscena } from "../comun/tipos";
import { Bocadillo, Confeti, En, Etiqueta, Jugador, Texto, interp, salto } from "../comun/piezas";
import { BalonPlano, Bandera, Camiseta, Estadio, Fondo, Lagrimas, Persona, Porteria, Portal, Sello, Vapor, todasLasVeces } from "../comun/escenario";
import { versionReal } from "../comun/real";

const SX = 540, SY = 720, SR = 360;
const VERDE = "#006847";
const MEX = ["#006847", "#ffffff", "#ce1126"];

/** La Llorona: fantasma con vestido blanco y cabello largo. */
const Llorona: React.FC<{ f: number; h?: number }> = ({ f, h = 640 }) => (
  <svg width={h * 0.7} height={h} viewBox="0 0 140 200" style={{ overflow: "visible", opacity: 0.92 }}>
    <defs>
      <linearGradient id="vestido" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#bde0fe" stopOpacity="0.1" /></linearGradient>
    </defs>
    <path d={`M44 60 Q30 120 ${14 + Math.sin(f / 6) * 6} 196 Q50 ${184 + Math.sin(f / 5) * 6} 70 196 Q90 ${184 + Math.cos(f / 5) * 6} ${126 + Math.cos(f / 6) * 6} 196 Q110 120 96 60 Z`} fill="url(#vestido)" stroke="#adb5bd" strokeWidth="2" />
    <path d="M44 62 Q20 90 26 112 M96 62 Q120 90 114 112" stroke="#e9ecef" strokeWidth="9" strokeLinecap="round" fill="none" />
    <path d="M42 30 Q40 6 70 4 Q100 6 98 30 L102 92 Q88 70 82 50 L58 50 Q52 70 38 92 Z" fill="#111" />
    <ellipse cx="70" cy="34" rx="16" ry="20" fill="#e9ecef" />
    <ellipse cx="63" cy="32" rx="3.5" ry="5" fill="#111" /><ellipse cx="77" cy="32" rx="3.5" ry="5" fill="#111" />
    <ellipse cx="70" cy="46" rx="4" ry="6" fill="#111" />
  </svg>
);

// 1) México tiene una maldición más famosa que La Llorona: el quinto partido.  (f = 0 quieto: bucle)
const Gancho: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tL = cuando("Llorona"), tQ = cuando("quinto");
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#03045e, #0d1b2a 60%, #1b263b)" }} />
      <div style={{ position: "absolute", left: 760, top: 120, width: 170, height: 170, borderRadius: "50%", background: "#f1faee", boxShadow: "0 0 120px 40px rgba(220,240,255,0.4)" }} />
      {Array.from({ length: 30 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: random(`e${i}`) * 1080, top: random(`ey${i}`) * 600, width: 4, height: 4, borderRadius: 2, background: "#fff",
          opacity: 0.4 + 0.5 * Math.abs(Math.sin(f / 9 + i)) }} />
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1060, bottom: 0, background: "linear-gradient(#023e8a, #03045e)" }} />
      {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: (i * 400 + f * 2) % 1300 - 200, top: 1110 + i * 60, width: 260, height: 8, borderRadius: 4, background: "#90e0ef", opacity: 0.5 }} />)}
      <div style={{ position: "absolute", left: SX - 400, top: SY - 400, width: 800, height: 800, borderRadius: "50%", background: "radial-gradient(circle, rgba(189,224,254,0.35), transparent 62%)" }} />
      <En x={SX} y={SY}><Llorona f={f} /></En>
      <En x={540} y={250} escala={salto(f, tL - 2, 240, 9)} giro={-3}><Etiqueta fondo="#fff" size={56}>¡Ay, mis hijos!</Etiqueta></En>
      <En x={540} y={1060} escala={salto(f, tQ - 2, 260, 8)} giro={-3}><Texto size={110} color="#ffd60a" borde={14}>El quinto partido</Texto></En>
    </AbsoluteFill>
  );
};

// 2) El quinto partido = cuartos de final. Solo de locales: 70 y 86.
const Cuartos: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tC = cuando("cuartos"), tL = cuando("locales");
  const casa = f >= tL - 4;
  const etapas = ["Grupo", "Grupo", "Grupo", "Octavos", "Cuartos"];
  return (
    <AbsoluteFill>
      <Fondo a="#1d3557" b="#0b1320" />
      {!casa ? (
        <>
          {etapas.map((e, i) => {
            const on = interp(f, [i * 8, i * 8 + 6], [0, 1]);
            const ultimo = i === 4;
            return (
              <En key={i} x={540} y={1100 - i * 170} escala={0.6 + 0.4 * on} opacidad={on}>
                <div style={{ width: ultimo ? 640 : 520, padding: "20px 0", textAlign: "center", borderRadius: 24, border: "7px solid #000",
                  background: ultimo ? "#ffd60a" : "#f1faee", fontFamily: "Arial Black", fontSize: ultimo ? 64 : 48,
                  boxShadow: ultimo && f >= tC ? "0 0 60px 16px rgba(255,214,10,0.7)" : "0 10px 0 rgba(0,0,0,0.4)" }}>
                  {ultimo ? "5º · Cuartos" : `${i + 1}º · ${e}`}
                </div>
              </En>
            );
          })}
        </>
      ) : (
        <>
          <Estadio f={f} pasto={1000} colores={MEX} />
          <Confeti f={f} colores={MEX} n={45} />
          <En x={330} y={560} escala={salto(f, tL - 4)}><Texto size={220} color="#fff" borde={18}>70</Texto></En>
          <En x={750} y={560} escala={salto(f, tL + 4)}><Texto size={220} color="#fff" borde={18}>86</Texto></En>
          <En x={540} y={300} escala={salto(f, tL - 6)}><Etiqueta fondo="#ffd60a" size={56}>Solo de locales</Etiqueta></En>
        </>
      )}
    </AbsoluteFill>
  );
};

// 3) 94: penales vs Bulgaria. Fuera. 98: Alemania nos remonta. Fuera.
const Sufrimiento: React.FC<PropsEscena> = ({ f, frase, cuando }) => {
  const tB = cuando("Bulgaria"), tA = cuando("Alemania");
  const fueras = todasLasVeces(frase, "Fuera").filter((t) => t > 10);
  const segunda = f >= tA - 4;
  return (
    <AbsoluteFill>
      <Fondo a="#6c757d" b="#212529" />
      <En x={540} y={250} escala={salto(f, 2)}><Etiqueta fondo="#fff" size={52}>Puro sufrimiento</Etiqueta></En>
      {!segunda ? (
        <>
          <En x={540} y={620} escala={salto(f, 6)}><Bandera colores={["#ffffff", "#00966e", "#d62612"]} w={520} /></En>
          <En x={540} y={950} escala={salto(f, Math.min(tB, 14))}><Texto size={110} color="#fff" borde={14}>94 · Penales</Texto></En>
          {fueras[0] !== undefined && <En x={540} y={640} escala={salto(f, fueras[0] - 2, 300, 8)} giro={-14}><Sello>Fuera</Sello></En>}
        </>
      ) : (
        <>
          <En x={540} y={620} escala={salto(f, tA - 4)}><Bandera colores={["#000", "#dd0000", "#ffce00"]} w={520} /></En>
          <En x={540} y={950} escala={salto(f, tA)}><Texto size={110} color="#fff" borde={14}>98 · Remontada</Texto></En>
          {fueras[1] !== undefined && <En x={540} y={640} escala={salto(f, fueras[1] - 2, 300, 8)} giro={12}><Sello>Fuera</Sello></En>}
        </>
      )}
    </AbsoluteFill>
  );
};

// 4) 2002: Estados Unidos nos pega 2-0. ¡Qué coraje!
const Vecino: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tE = cuando("Estados"), tCo = cuando("coraje");
  const enojo = f >= tCo - 4;
  return (
    <AbsoluteFill>
      <Fondo a="#457b9d" b="#1d3557" />
      {!enojo ? (
        <>
          <En x={300} y={620} escala={salto(f, tE - 4)}>
            <div style={{ width: 300, height: 190, border: "6px solid #000", borderRadius: 8, overflow: "hidden", position: "relative",
              background: "repeating-linear-gradient(#b22234 0 27px, #fff 27px 54px)" }}>
              <div style={{ position: "absolute", left: 0, top: 0, width: 130, height: 108, background: "#3c3b6e" }} />
            </div>
          </En>
          <En x={780} y={620} escala={salto(f, tE)}><Bandera colores={MEX} vertical w={300} extra={<div style={{ width: 54, height: 54, borderRadius: "50%", background: "radial-gradient(#8b5e34 40%, #4f772d 70%)", border: "3px solid #5c3d2e" }} />} /></En>
          <En x={540} y={960} escala={salto(f, tE + 8, 240, 9)}><Texto size={200} color="#fff" borde={18}>2 – 0</Texto></En>
          <En x={540} y={250} escala={salto(f, 2)}><Etiqueta fondo="#fff" size={52}>2002 · El vecino</Etiqueta></En>
        </>
      ) : (
        <>
          <En x={540} y={820} giro={Math.sin(f) * 3}><Persona size={300} color={VERDE} cara="enojado" /></En>
          <Vapor f={f} x={520} y={560} />
          <En x={540} y={1060} escala={salto(f, tCo - 2, 260, 8)} giro={-4}><Texto size={130} color="#ffd60a" borde={16}>¡Qué coraje!</Texto></En>
        </>
      )}
    </AbsoluteFill>
  );
};

// 5) 2006 y 2010: Argentina. Golazo de Maxi y gol de Tévez en fuera de lugar.
const Argentina: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tG = cuando("golazo"), tT = cuando("Tévez"), tD = cuando("descarado");
  const offside = f >= tT - 6;
  const p = interp(f, [tG, tG + 20], [0, 1]);
  return (
    <AbsoluteFill>
      <Estadio f={f} pasto={760} colores={["#74acdf", "#ffffff", "#5b8fc4"]} />
      <En x={540} y={250} escala={salto(f, 2)}>
        <Bandera colores={["#74acdf", "#ffffff", "#74acdf"]} w={300} extra={<div style={{ width: 44, height: 44, borderRadius: "50%", background: "#f6b40e", border: "4px solid #000" }} />} />
      </En>
      {!offside ? (
        <>
          <En x={540} y={820} quieto><Porteria w={760} /></En>
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
            <path d={`M300 1250 Q520 ${700} ${300 + p * 560} ${1250 - p * 520}`} stroke="#ffd60a" strokeWidth="10" strokeDasharray="20 14" fill="none" opacity={p > 0 ? 0.9 : 0} />
          </svg>
          {p > 0 && <En x={300 + p * 560} y={1250 - p * 520 - Math.sin(p * Math.PI) * 200} quieto><BalonPlano size={70} giro={f * 30} /></En>}
          <En x={260} y={1150}><Persona size={180} color="#ffffff" rayas="#74acdf" cara="risa" brazo={-10} /></En>
          <En x={540} y={480} escala={salto(f, tG, 260, 8)} giro={-4}><Texto size={130} color="#ffd60a" borde={16}>¡Golazo! (2006)</Texto></En>
        </>
      ) : (
        <>
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><line x1="620" y1="760" x2="620" y2="1920" stroke="#ffd60a" strokeWidth="8" strokeDasharray="24 16" /></svg>
          <En x={460} y={1050}><Persona size={180} color={VERDE} cara="sorpresa" /></En>
          <En x={800} y={1000}><Persona size={180} color="#ffffff" rayas="#74acdf" cara="risa" /></En>
          <En x={800} y={760} escala={salto(f, tT)}><Bocadillo size={40} cola="der">¿Fuera de lugar? Nel</Bocadillo></En>
          <En x={540} y={500} escala={salto(f, tD - 2, 260, 8)} giro={6}><Sello size={80}>Fuera de lugar · 2010</Sello></En>
        </>
      )}
    </AbsoluteFill>
  );
};

// 6) Lo repitieron en la pantalla del estadio… y aun así contó. ¡No manches!
const Pantalla: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tP = cuando("pantalla"), tC = cuando("contó"), tM = cuando("manches");
  return (
    <AbsoluteFill>
      <Estadio f={f} pasto={1050} />
      <En x={540} y={560} escala={salto(f, tP - 4, 160, 11)} quieto>
        <div style={{ width: 900, height: 520, background: "#111", border: "14px solid #333", borderRadius: 18, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 18, background: "repeating-linear-gradient(90deg, #2f9a4a 0 90px, #288a41 90px 180px)" }} />
          <div style={{ position: "absolute", left: 470, top: 18, bottom: 18, width: 8, background: "#ffd60a" }} />
          <div style={{ position: "absolute", left: 300, top: 220 }}><Jugador color={VERDE} size={110} /></div>
          <div style={{ position: "absolute", left: 560, top: 200 }}><Jugador color="#fff" rayas="#74acdf" size={110} /></div>
          <div style={{ position: "absolute", left: 30, top: 30, background: "#e63946", color: "#fff", fontFamily: "Arial Black", fontSize: 40, padding: "6px 18px", borderRadius: 10,
            opacity: Math.floor(f / 8) % 2 ? 1 : 0.4 }}>● REPETICIÓN</div>
        </div>
      </En>
      <En x={300} y={1170} escala={salto(f, tC - 6)}><Persona size={170} color="#111" short="#111" cara="normal" /></En>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: f >= tC - 6 ? 1 : 0 }}>
        <rect x="258" y="1012" width="86" height="22" rx="10" fill="#d9a066" stroke="#000" strokeWidth="4" />
      </svg>
      <En x={300} y={900} escala={salto(f, tC)}><Bocadillo size={40}>Yo no vi nada</Bocadillo></En>
      <En x={720} y={1060} escala={salto(f, tM - 2, 280, 8)} giro={-4}><Texto size={120} color="#ffd60a" borde={14}>¡No manches!</Texto></En>
    </AbsoluteFill>
  );
};

// 7) 2014: Holanda, minuto 90, se tira y pitan penal. ¡No era penal!
const Penal: React.FC<PropsEscena> = ({ f, frase, cuando }) => {
  const tR = cuando("Robben");
  const veces = todasLasVeces(frase, "penal");
  const tNo = veces[1] ?? veces[0] ?? 0;
  const cae = interp(f, [tR, tR + 14], [0, 1]);
  return (
    <AbsoluteFill>
      <Estadio f={f} pasto={760} colores={["#ff7f00", "#ffffff", "#ff9e2c"]} />
      <En x={540} y={250} escala={salto(f, 2)}><Etiqueta fondo="#ff7f00" color="#fff" size={52}>2014 · Minuto 90</Etiqueta></En>
      <En x={380} y={1050}><Persona size={180} color={VERDE} cara={f >= tR ? "sorpresa" : "normal"} /></En>
      <En x={680 + cae * 60} y={1000 + cae * 120} giro={cae * 80}><Persona size={180} color="#ff7f00" cara={cae > 0.5 ? "risa" : "normal"} /></En>
      {cae > 0.3 && <En x={760} y={760} escala={salto(f, tR + 4)}><Texto size={70} color="#fff" borde={10}>¡Ay, ay!</Texto></En>}
      <En x={540} y={560} escala={salto(f, tNo - 2, 280, 8)} giro={-10}><Sello size={96}>No era penal</Sello></En>
    </AbsoluteFill>
  );
};

// 8) 2018: Brasil nos manda a casa. 7 Mundiales seguidos, mismo lugar.
const Brasil: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tB = cuando("Brasil"), tS = cuando("Siete");
  const fila = f >= tS - 4;
  return (
    <AbsoluteFill>
      <Fondo a="#2b9348" b="#004b23" />
      {!fila ? (
        <>
          <En x={540} y={620} escala={salto(f, tB - 4)}>
            <div style={{ width: 520, height: 330, background: "#009c3b", border: "7px solid #000", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 300, height: 300, background: "#ffdf00", transform: "scaleY(0.62) rotate(45deg)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ width: 150, height: 150, borderRadius: "50%", background: "#002776", transform: "rotate(-45deg) scaleY(1.6)" }} />
              </div>
            </div>
          </En>
          <En x={540} y={960} escala={salto(f, tB + 6)}><Texto size={180} color="#fff" borde={18}>2 – 0</Texto></En>
          <En x={540} y={250} escala={salto(f, tB - 6)}><Etiqueta fondo="#ffdf00" size={52}>2018 · A la casa</Etiqueta></En>
        </>
      ) : (
        <>
          {Array.from({ length: 7 }, (_, i) => (
            <En key={i} x={150 + (i % 4) * 260 + (i >= 4 ? 130 : 0)} y={i >= 4 ? 900 : 560} escala={salto(f, tS - 4 + i * 4)}>
              <div style={{ position: "relative" }}>
                <Camiseta color={VERDE} w={220} />
                <div style={{ position: "absolute", left: 96, top: 30, width: 28, height: 120, background: "#111", transform: "rotate(20deg)" }} />
                <div style={{ position: "absolute", left: 0, right: 0, top: 90, textAlign: "center", fontFamily: "Arial Black", fontSize: 40, color: "#fff" }}>
                  {["94", "98", "02", "06", "10", "14", "18"][i]}
                </div>
              </div>
            </En>
          ))}
          <En x={540} y={1060} escala={salto(f, tS, 260, 8)}><Texto size={100} color="#ffd60a" borde={13}>7 Mundiales seguidos</Texto></En>
        </>
      )}
    </AbsoluteFill>
  );
};

// 9) Qatar 2022: ni a octavos. Cuando te digan "ahora sí", contéstale…  (portal = bucle)
const Final: React.FC<PropsEscena> = ({ f, frase, cuando }) => {
  const tQ = cuando("Qatar"), tO = cuando("octavos"), tC = cuando("contéstale");
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#ffb703, #fb8500 40%, #8d0801)" }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d="M0 980 Q270 900 540 970 Q810 1040 1080 950 L1080 1920 L0 1920 Z" fill="#e9c46a" stroke="#000" strokeWidth="5" />
        <path d="M200 900 Q540 600 880 900 Z" fill="#f1faee" stroke="#000" strokeWidth="6" />
        {Array.from({ length: 9 }, (_, i) => <line key={i} x1={240 + i * 75} y1="900" x2={300 + i * 60} y2="740" stroke="#adb5bd" strokeWidth="4" />)}
      </svg>
      <En x={540} y={1040}><Persona size={170} color={VERDE} cara="sorpresa" /></En>
      {f >= tO && <Lagrimas f={f} x={530} y={940} sep={40} />}
      <En x={540} y={300} escala={salto(f, tQ - 2)}><Etiqueta fondo="#fff" size={52}>Qatar 2022</Etiqueta></En>
      <En x={540} y={480} escala={salto(f, tO - 2, 260, 8)} giro={-6}><Sello size={80}>Ni octavos</Sello></En>
      <Portal f={f} desde={tC} Primera={Gancho} frase={frase} x={SX} y={SY} r={SR} />
    </AbsoluteFill>
  );
};

const escenas = {
  gancho: Gancho, cuartos: Cuartos, "94_98": Sufrimiento, "2002": Vecino, argentina: Argentina,
  pantalla: Pantalla, penal: Penal, "2018": Brasil, final: Final,
};

export const quintoPartido: DefShort = { datos, musica: "musica.mp3", bucle: { x: SX, y: SY, r: SR, frames: 12 }, escenas };
export const quintoPartidoReal: DefShort = versionReal(datos, texto);
