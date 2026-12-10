import React from "react";
import { AbsoluteFill, random } from "remotion";
import datos from "../datos/04-149-autogoles-chilango.json";
import texto from "../../textos/04-149-autogoles-chilango.json";
import type { DefShort, PropsEscena } from "../comun/tipos";
import { Bocadillo, En, Etiqueta, Jugador, Texto, interp, salto } from "../comun/piezas";
import { BalonPlano, Billetes, Estadio, Fondo, Lagrimas, Persona, Porteria, Portal, Sello, Vapor } from "../comun/escenario";
import { versionReal } from "../comun/real";

const SX = 540, SY = 700, SR = 360;
const BLANCO = "#f1f1f1", AMARILLO = "#ffd60a";

/** Marcador electrónico. */
const Marcador: React.FC<{ a: number | string; b: number | string; w?: number }> = ({ a, b, w = 760 }) => (
  <div style={{ width: w, background: "#111", border: "12px solid #000", borderRadius: 26, boxShadow: "0 0 60px rgba(255,214,10,0.35), 0 20px 0 rgba(0,0,0,0.4)",
    padding: "26px 30px", display: "flex", alignItems: "center", justifyContent: "space-around" }}>
    {[a, "–", b].map((v, i) => (
      <div key={i} style={{ fontFamily: "'Courier New', monospace", fontWeight: 900, fontSize: i === 1 ? 120 : 190, color: i === 1 ? "#888" : AMARILLO,
        textShadow: `0 0 24px ${AMARILLO}` }}>{v}</div>
    ))}
  </div>
);

// 1) Un partido terminó 149 a 0… y el que ganó no metió ni un gol.  (f = 0 quieto: bucle)
const Gancho: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tP = cuando("pinche"), tN = cuando("Neta");
  return (
    <AbsoluteFill>
      <Estadio f={f} pasto={1000} colores={["#0b3d20", "#1d6b3a", "#14532d"]} />
      <div style={{ position: "absolute", left: SX - 420, top: SY - 420, width: 840, height: 840, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,214,10,0.35), transparent 65%)" }} />
      <En x={SX} y={SY}><Marcador a={149} b={0} /></En>
      <En x={SX} y={SY - 170}><Etiqueta fondo="#fff" size={40}>Local · Visita</Etiqueta></En>
      <En x={800} y={1120} escala={salto(f, tP - 3)}>
        <div style={{ transform: "scaleY(0.8)", transformOrigin: "bottom" }}><Jugador color={AMARILLO} cara="normal" size={170} /></div>
      </En>
      <En x={790} y={940} escala={salto(f, tP)}><Bocadillo size={40} cola="izq">¿Y yo qué?</Bocadillo></En>
      <En x={270} y={1060} escala={salto(f, tN - 2, 280, 8)} giro={-8}><Etiqueta fondo="#e63946" color="#fff" size={60}>¡Neta!</Etiqueta></En>
    </AbsoluteFill>
  );
};

// 2) Madagascar 2002: el SOE, encabronado con el árbitro por un penal sospechoso.
const Madagascar: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tE = cuando("encabronado"), tP = cuando("penal");
  const isla = f < tE;
  return (
    <AbsoluteFill>
      <Fondo a="#4cc9f0" b="#03396c" />
      {isla ? (
        <>
          <En x={560} y={760} escala={salto(f, 0, 140, 12)}>
            <svg width={520} height={900} viewBox="0 0 100 170">
              <path d="M60 4 Q74 10 72 30 Q80 50 74 70 Q72 96 62 118 Q54 140 40 162 Q28 166 26 150 Q20 128 24 104 Q18 80 28 60 Q36 34 48 18 Z"
                fill="#52b788" stroke="#000" strokeWidth="3" />
              <circle cx="48" cy="78" r="5" fill="#e63946" stroke="#000" strokeWidth="2" />
            </svg>
          </En>
          <En x={540} y={250} escala={salto(f, 2)}><Etiqueta fondo={AMARILLO} size={56}>Madagascar · 2002</Etiqueta></En>
        </>
      ) : (
        <>
          <Estadio f={f} pasto={900} />
          {[300, 540, 780].map((x, i) => (
            <En key={x} x={x} y={1000 + Math.sin(f / 2 + i) * 6}><Persona size={190} color={BLANCO} cara="enojado" /></En>
          ))}
          <Vapor f={f} x={520} y={720} />
          <En x={540} y={330} escala={salto(f, tE)}><Etiqueta fondo="#e63946" color="#fff" size={56}>Bien encabronados</Etiqueta></En>
          <En x={880} y={980} escala={salto(f, tP - 4)}><Persona size={170} color="#111" short="#111" cara="enojado" brazo={-30} /></En>
          <En x={760} y={560} escala={salto(f, tP, 260, 8)} giro={6}><Bocadillo size={48} cola="der">¿¿Penal??</Bocadillo></En>
        </>
      )}
    </AbsoluteFill>
  );
};

// 3) "¿Ah, sí? Pues ahí te va": empiezan a meterse goles en su propia portería.
const Protesta: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tA = cuando("ahí"), tPr = cuando("propia");
  const cancha = f >= tPr - 8;
  return (
    <AbsoluteFill>
      {!cancha ? (
        <>
          <AbsoluteFill style={{ background: "linear-gradient(#5c677d, #33415c)" }} />
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} style={{ position: "absolute", left: 40 + i * 175, top: 330, width: 150, height: 560, background: "#7d8597", border: "6px solid #000", borderRadius: 10 }}>
              <div style={{ margin: "40px auto", width: 30, height: 10, background: "#000", borderRadius: 4 }} />
            </div>
          ))}
          <div style={{ position: "absolute", left: 0, right: 0, top: 1080, height: 50, background: "#9c6644", border: "6px solid #000" }} />
          {[240, 430, 620, 810].map((x, i) => (
            <En key={x} x={x} y={1000}><Persona size={180} color={BLANCO} cara="risa" /></En>
          ))}
          <En x={540} y={250} escala={salto(f, tA - 6, 240, 9)}><Bocadillo size={52}>¿Ah, sí? ¡Pues ahí te va!</Bocadillo></En>
        </>
      ) : (
        <>
          <Estadio f={f} pasto={760} />
          <En x={540} y={820}><Porteria w={760} /></En>
          <En x={interp(f, [tPr, tPr + 18], [760, 420])} y={interp(f, [tPr, tPr + 18], [1150, 830])} giro={f * 20}><BalonPlano size={80} /></En>
          <En x={820} y={1120}><Persona size={190} color={BLANCO} cara="risa" brazo={-20} paso={2} /></En>
          <En x={260} y={1030} giro={-10}><Jugador color="#2a9d8f" cara="risa" size={160} /></En>
          <En x={540} y={280} escala={salto(f, tPr + 10, 280, 8)} giro={-5}><Texto size={140} color={AMARILLO} borde={16}>¡Autogol!</Texto></En>
        </>
      )}
    </AbsoluteFill>
  );
};

// 4) 1, 2, 10, 50… y los del Adema parados sin saber qué onda.
const Goles: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tO = cuando("onda"), t50 = cuando("cincuenta");
  const n = Math.min(50, Math.floor(interp(f, [0, t50 + 6], [1, 50])));
  return (
    <AbsoluteFill>
      <Estadio f={f} pasto={760} />
      <En x={540} y={760}><Porteria w={760} /></En>
      {Array.from({ length: 6 }, (_, i) => {
        const p = ((f + i * 5) % 30) / 30;
        return <En key={i} x={540 + (random(`gx${i}`) - 0.5) * 900 * (1 - p)} y={1300 - p * 520} giro={f * 25} quieto><BalonPlano size={70 - p * 20} /></En>;
      })}
      <En x={540} y={300} quieto><Marcador a={n} b={0} w={620} /></En>
      {[230, 850].map((x, i) => (
        <En key={x} x={x} y={1120}><Jugador color={AMARILLO} cara={f >= tO ? "sorpresa" : "normal"} size={170} /></En>
      ))}
      {f >= tO && [230, 850].map((x) => (
        <En key={`q${x}`} x={x} y={880} escala={salto(f, tO)}><Texto size={110} color="#fff" borde={12}>?</Texto></En>
      ))}
    </AbsoluteFill>
  );
};

// 5) 149 autogoles, uno cada 36 segundos. Ni en la cascarita.
const Record: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tS = cuando("segundos"), tC = cuando("cascarita");
  const calle = f >= tC - 4;
  return (
    <AbsoluteFill>
      {!calle ? (
        <>
          <Fondo a="#ffb703" b="#9d0208" rayos f={f} />
          <En x={540} y={300} escala={salto(f, 0, 200, 9)}><Texto size={230} color="#fff" borde={20}>149</Texto></En>
          <En x={540} y={470} escala={salto(f, 6)}><Etiqueta fondo={AMARILLO} size={52}>autogoles</Etiqueta></En>
          <div style={{ position: "absolute", left: 160, top: 700, width: 760, height: 330 }}>
            {Array.from({ length: 60 }, (_, i) => (
              <div key={i} style={{ position: "absolute", left: (i % 12) * 62 + (Math.floor(i / 12) % 2) * 30, top: 270 - Math.floor(i / 12) * 52 }}>
                <BalonPlano size={64} giro={i * 40} />
              </div>
            ))}
          </div>
          <En x={540} y={850} quieto><Porteria w={800} /></En>
          <En x={830} y={1130} escala={salto(f, tS - 2, 240, 9)}>
            <div style={{ width: 210, height: 210, borderRadius: "50%", background: "#fff", border: "10px solid #000", position: "relative" }}>
              <div style={{ position: "absolute", left: 95, top: 20, width: 10, height: 80, background: "#e63946", transformOrigin: "50% 100%", transform: `rotate(${f * 18}deg)` }} />
              <div style={{ position: "absolute", left: 0, right: 0, top: 112, textAlign: "center", fontFamily: "Arial Black", fontSize: 42 }}>36 s</div>
            </div>
          </En>
        </>
      ) : (
        <>
          <AbsoluteFill style={{ background: "linear-gradient(#8ecae6, #ffd6a5 70%)" }} />
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{ position: "absolute", left: i * 280 - 20, top: 520 - (i % 2) * 60, width: 260, height: 520 + (i % 2) * 60,
              background: ["#e76f51", "#2a9d8f", "#e9c46a", "#f4a261"][i], border: "6px solid #000" }} />
          ))}
          <div style={{ position: "absolute", left: 0, right: 0, top: 1040, bottom: 0, background: "#d4a373" }} />
          {[200, 880].map((x) => <div key={x} style={{ position: "absolute", left: x - 30, top: 1060, width: 60, height: 50, borderRadius: "40%", background: "#6c757d", border: "5px solid #000" }} />)}
          {[380, 560, 720].map((x, i) => (
            <En key={x} x={x + Math.sin(f / 5 + i) * 30} y={1040}><Jugador color={["#e63946", "#3a86ff", "#ffbe0b"][i]} size={130} paso={f / 3 + i} cara="risa" /></En>
          ))}
          <En x={540 + Math.sin(f / 4) * 160} y={1120 - Math.abs(Math.sin(f / 4)) * 80} quieto><BalonPlano size={60} giro={f * 12} /></En>
          <En x={540} y={280} escala={salto(f, tC - 4)}><Etiqueta fondo="#fff" size={56}>Ni en la cascarita</Etiqueta></En>
        </>
      )}
    </AbsoluteFill>
  );
};

// 6) La afición fue a la taquilla a exigir su lana.
const Taquilla: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tB = cuando("boleto"), tL = cuando("lana");
  return (
    <AbsoluteFill>
      <Fondo a="#f4a261" b="#6a040f" />
      <div style={{ position: "absolute", left: 300, top: 360, width: 480, height: 620, background: "#e9c46a", border: "8px solid #000", borderRadius: "20px 20px 0 0" }}>
        <div style={{ margin: "40px auto 0", width: 340, height: 230, background: "#bde0fe", border: "6px solid #000" }} />
        <div style={{ textAlign: "center", fontFamily: "Arial Black", fontSize: 54, marginTop: 30 }}>TAQUILLA</div>
      </div>
      <En x={540} y={560} quieto><Jugador color="#6c757d" cara="sorpresa" size={130} /></En>
      {[180, 380, 700, 900].map((x, i) => (
        <En key={x} x={x + Math.sin(f / 3 + i) * 10} y={1110}>
          <Persona size={170} color={["#e63946", "#3a86ff", "#2a9d8f", "#8338ec"][i]} cara="enojado" brazo={50 + Math.sin(f / 2 + i) * 20} tarjeta="#ffd6a5" />
        </En>
      ))}
      <En x={540} y={230} escala={salto(f, tB - 2)}><Etiqueta fondo="#fff" size={48}>Boleto pagado</Etiqueta></En>
      <Billetes f={f} desde={tL - 2} />
      <En x={540} y={1180 - 120} escala={salto(f, tL, 280, 8)}><Texto size={130} color={AMARILLO} borde={16}>¡Mi lana!</Texto></En>
    </AbsoluteFill>
  );
};

// 7) La federación: entrenador suspendido 3 años y jugadores castigados.
const Castigo: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tT = cuando("tres"), tC = cuando("castigaron");
  const golpe = Math.abs(Math.sin(f / 3));
  return (
    <AbsoluteFill>
      <Fondo a="#495057" b="#111" />
      {[280, 540, 800].map((x, i) => (
        <En key={x} x={x} y={740}><Persona size={190} color="#212529" short="#212529" cara="enojado" bigote={i === 1} /></En>
      ))}
      <div style={{ position: "absolute", left: 80, top: 880, width: 920, height: 220, background: "#6f4518", border: "8px solid #000", borderRadius: 12 }} />
      <En x={720} y={850 - golpe * 60} giro={-30 + golpe * 30} quieto>
        <svg width={200} height={120} viewBox="0 0 100 60"><rect x="0" y="0" width="56" height="30" rx="8" fill="#8b5e34" stroke="#000" strokeWidth="4" /><rect x="50" y="10" width="50" height="10" fill="#6f4518" stroke="#000" strokeWidth="3" /></svg>
      </En>
      <En x={540} y={250} escala={salto(f, 2)}><Etiqueta fondo="#fff" size={52}>La federación</Etiqueta></En>
      <En x={540} y={500} escala={salto(f, tT - 2, 260, 8)} giro={-10}><Sello>3 años fuera</Sello></En>
      {f >= tC && Array.from({ length: 10 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: 60 + random(`r${i}`) * 900, top: ((f - tC) * 22 + random(`t${i}`) * 600) % 1000 - 100,
          width: 70, height: 100, background: "#e63946", border: "5px solid #000", borderRadius: 8, transform: `rotate(${f * 8 + i * 30}deg)` }} />
      ))}
    </AbsoluteFill>
  );
};

// 8) El marcador más grande de la historia. No llores, wey. Acuérdate de que…  (portal = bucle)
const Final: React.FC<PropsEscena> = ({ f, frase, cuando }) => {
  const tG = cuando("grande"), tL = cuando("llores"), tA = cuando("Acuérdate");
  return (
    <AbsoluteFill>
      <Fondo a="#3a0ca3" b="#10002b" rayos f={f} />
      <En x={540} y={300} escala={salto(f, tG - 2)}><Etiqueta fondo={AMARILLO} size={52}>Récord mundial</Etiqueta></En>
      <En x={540} y={800}><Persona size={280} color="#3a86ff" cara="sorpresa" /></En>
      {f >= tL - 6 && <Lagrimas f={f} x={530} y={600} sep={90} />}
      <En x={540} y={1060} escala={salto(f, tL, 260, 8)} giro={-4}><Texto size={120} color="#fff" borde={14}>No llores</Texto></En>
      <Portal f={f} desde={tA} Primera={Gancho} frase={frase} x={SX} y={SY} r={SR} />
    </AbsoluteFill>
  );
};

const escenas = {
  gancho: Gancho, madagascar: Madagascar, protesta: Protesta, goles: Goles,
  record: Record, taquilla: Taquilla, castigo: Castigo, final: Final,
};

export const autogoles: DefShort = { datos, musica: "musica.mp3", bucle: { x: SX, y: SY, r: SR, frames: 12 }, escenas };
export const autogolesReal: DefShort = versionReal(datos, texto);
