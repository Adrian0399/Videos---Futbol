import React from "react";
import { AbsoluteFill, random } from "remotion";
import datos from "../datos/05-juventus-rosa-chilango.json";
import texto from "../../textos/05-juventus-rosa-chilango.json";
import type { DefShort, PropsEscena } from "../comun/tipos";
import { Bocadillo, Confeti, En, Etiqueta, Texto, interp, salto } from "../comun/piezas";
import { Camiseta, Fondo, Persona, Portal } from "../comun/escenario";
import { versionReal } from "../comun/real";

const SX = 540, SY = 720, SR = 360;
const ROSA = "#ff70a6";

const Chicle: React.FC<{ r: number }> = ({ r }) => (
  <div style={{ width: r * 2, height: r * 2, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #fff 0 6%, #ffb3d1 20%, #ff70a6 70%)",
    border: "6px solid #c9184a", opacity: 0.9 }} />
);

// 1) La Juventus antes vestía de rosa. Como chicle.  (f = 0 quieto: bucle)
const Gancho: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tR = cuando("rosa"), tC = cuando("chicle");
  const globo = interp(f, [tC - 4, tC + 14], [0, 1]);
  return (
    <AbsoluteFill>
      <Fondo a="#ffc2d9" b="#c9184a" rayos f={f} />
      <div style={{ position: "absolute", left: SX - 420, top: SY - 420, width: 840, height: 840, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,255,255,0.55), transparent 62%)" }} />
      <En x={SX} y={SY}><Persona size={300} color={ROSA} cara="risa" bigote corbata /></En>
      <En x={540} y={260} escala={salto(f, tR - 2, 240, 8)} giro={-4}><Texto size={130} color="#fff" borde={16}>¿De rosa?</Texto></En>
      {globo > 0 && <En x={800} y={1080} escala={globo}><Chicle r={150} /></En>}
      <En x={300} y={1060} escala={salto(f, tC, 260, 8)} giro={-8}><Etiqueta fondo="#fff" size={52}>Como chicle</Etiqueta></En>
    </AbsoluteFill>
  );
};

// 2) Turín 1897: estudiantes de prepa fundan la Juventus (= juventud).
const Fundacion: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tP = cuando("prepa"), tJ = cuando("juventud");
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#a2d2ff, #fefae0 75%)" }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {[[0, 760, 300], [240, 700, 420], [520, 760, 300], [760, 690, 400]].map(([x, y, w], i) => (
          <g key={i}><path d={`M${x} ${y + 260} L${x + w / 2} ${y} L${x + w} ${y + 260} Z`} fill="#8d99ae" stroke="#000" strokeWidth="5" />
            <path d={`M${x + w / 2 - 40} ${y + 60} L${x + w / 2} ${y} L${x + w / 2 + 40} ${y + 60} Z`} fill="#fff" /></g>
        ))}
      </svg>
      {Array.from({ length: 7 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: i * 160 - 20, top: 900 - (i % 3) * 60, width: 150, height: 300 + (i % 3) * 60,
          background: ["#e9c46a", "#f4a261", "#e76f51", "#ffddd2"][i % 4], border: "6px solid #000" }}>
          {[0, 1].map((k) => <div key={k} style={{ margin: "28px auto", width: 50, height: 70, borderRadius: "25px 25px 0 0", background: "#264653" }} />)}
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1200, bottom: 0, background: "#bc8a5f" }} />
      <En x={540} y={250} escala={salto(f, 2)}><Etiqueta fondo="#fff" size={56}>Turín · 1897</Etiqueta></En>
      {f >= tP - 4 && [300, 540, 780].map((x, i) => (
        <En key={x} x={x} y={1080} escala={salto(f, tP - 4 + i * 3)}><Persona size={170} color="#264653" short="#3a3a3a" cara="risa" sombrero="gorra" /></En>
      ))}
      <En x={540} y={480} escala={salto(f, tJ - 2, 260, 8)} giro={-3}><Texto size={96} color={ROSA} borde={12}>Juventus = juventud</Texto></En>
    </AbsoluteFill>
  );
};

// 3) Camiseta rosa con corbata negra. Bien elegantes.
const Uniforme: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tC = cuando("corbata"), tE = cuando("elegantes");
  const equipo = f >= tE - 6;
  return (
    <AbsoluteFill>
      <Fondo a="#fff0f3" b="#ff8fab" />
      {!equipo ? (
        <>
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><path d="M540 360 L540 420 M420 470 Q540 400 660 470" stroke="#6c584c" strokeWidth="10" fill="none" /></svg>
          <En x={540} y={720} escala={salto(f, 0, 160, 11)}><Camiseta color={ROSA} corbata={f >= tC - 2} w={560} /></En>
          <En x={540} y={1060} escala={salto(f, tC)}><Etiqueta fondo="#111" color="#fff" size={52}>Rosa + corbata negra</Etiqueta></En>
        </>
      ) : (
        <>
          {[230, 540, 850].map((x, i) => (
            <En key={x} x={x} y={860}><Persona size={220} color={ROSA} cara="risa" bigote corbata /></En>
          ))}
          <En x={540} y={330} escala={salto(f, tE - 4, 260, 8)} giro={-4}><Texto size={120} color="#fff" borde={14}>Bien elegantes</Texto></En>
        </>
      )}
    </AbsoluteFill>
  );
};

// 4) Las lavaban tanto que se destiñeron: trapos de cocina.
const Destenida: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tL = cuando("lavaban"), tT = cuando("trapos");
  const fade = interp(f, [tL, tT], [0, 1]);
  const tendedero = f >= tT - 4;
  return (
    <AbsoluteFill>
      <Fondo a="#caf0f8" b="#0077b6" />
      {!tendedero ? (
        <>
          <En x={540} y={720} giro={Math.sin(f / 3) * 8}><Camiseta color={ROSA} w={420} destenido={fade} /></En>
          <div style={{ position: "absolute", left: 180, top: 860, width: 720, height: 300, background: "#adb5bd", border: "8px solid #000", borderRadius: "0 0 160px 160px" }} />
          {Array.from({ length: 14 }, (_, i) => (
            <div key={i} style={{ position: "absolute", left: 200 + random(`bu${i}`) * 680, top: 860 - ((f * 4 + i * 40) % 500),
              width: 40 + (i % 3) * 20, height: 40 + (i % 3) * 20, borderRadius: "50%", border: "4px solid #fff", background: "rgba(255,255,255,0.35)" }} />
          ))}
          <En x={540} y={260} escala={salto(f, tL - 2)}><Etiqueta fondo="#fff" size={52}>Lava y lava…</Etiqueta></En>
        </>
      ) : (
        <>
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><path d="M0 560 Q540 640 1080 560" stroke="#333" strokeWidth="6" fill="none" /></svg>
          {[200, 540, 880].map((x, i) => (
            <En key={x} x={x} y={760} giro={Math.sin(f / 4 + i) * 6}><Camiseta color={ROSA} w={300} destenido={1} /></En>
          ))}
          <En x={540} y={1060} escala={salto(f, tT - 2, 260, 8)} giro={-4}><Texto size={110} color="#fff" borde={14}>Trapos de cocina</Texto></En>
        </>
      )}
    </AbsoluteFill>
  );
};

// 5) Le piden ayuda a John Savage, que tenía un cuate en Nottingham.
const Ingles: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tS = cuando("Savage"), tN = cuando("Nottingham");
  const vuela = interp(f, [tN - 10, tN + 20], [0, 1]);
  return (
    <AbsoluteFill>
      <Fondo a="#ffe8d6" b="#cb997e" />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d="M640 760 Q520 520 330 430" stroke="#6b705c" strokeWidth="8" strokeDasharray="20 16" fill="none" />
        <path d="M600 760 L650 700 L700 760 L690 860 L640 900 L600 860 Z" fill="#52b788" stroke="#000" strokeWidth="5" />
        <path d="M300 330 L340 300 L370 350 L360 470 L310 500 L290 420 Z" fill="#52b788" stroke="#000" strokeWidth="5" />
      </svg>
      <En x={660} y={800} quieto><Etiqueta fondo="#fff" size={34}>Turín</Etiqueta></En>
      <En x={330} y={540} escala={salto(f, tN - 2)}><Etiqueta fondo={ROSA} size={40}>Nottingham</Etiqueta></En>
      {vuela > 0 && vuela < 1 && (
        <En x={640 - vuela * 310} y={760 - Math.sin(vuela * Math.PI) * 160 - vuela * 170} giro={-20}>
          <div style={{ width: 120, height: 80, background: "#fff", border: "5px solid #000", position: "relative" }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, borderLeft: "57px solid transparent", borderRight: "57px solid transparent", borderTop: "40px solid #ddd" }} />
          </div>
        </En>
      )}
      <En x={820} y={1080} escala={salto(f, tS - 4)}><Persona size={210} color="#1d3557" short="#1d3557" cara="risa" bigote sombrero="bombin" /></En>
      <En x={800} y={760} escala={salto(f, tS, 240, 9)}><Bocadillo size={44} cola="der">John Savage</Bocadillo></En>
    </AbsoluteFill>
  );
};

// 6) El cuate (fan del Notts County) manda camisetas a rayas blancas y negras.
const Notts: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tN = cuando("Notts"), tR = cuando("rayas");
  const abre = interp(f, [tR - 10, tR + 4], [0, 1]);
  return (
    <AbsoluteFill>
      <Fondo a="#e9ecef" b="#495057" rayos f={f} />
      <En x={540} y={250} escala={salto(f, tN - 2)}><Etiqueta fondo="#111" color="#fff" size={56}>Notts County</Etiqueta></En>
      <div style={{ position: "absolute", left: 300, top: 860, width: 480, height: 300, background: "#b08968", border: "8px solid #000" }} />
      <div style={{ position: "absolute", left: 300, top: 860, width: 240, height: 50, background: "#9c6644", border: "8px solid #000", transformOrigin: "0 0", transform: `rotate(${-abre * 70}deg)` }} />
      <div style={{ position: "absolute", left: 540, top: 860, width: 240, height: 50, background: "#9c6644", border: "8px solid #000", transformOrigin: "100% 0", transform: `rotate(${abre * 70}deg)` }} />
      <En x={540} y={860 - abre * 280} escala={0.3 + abre * 0.7}><Camiseta color="#fff" rayas="#111" w={420} /></En>
      <En x={540} y={1060} escala={salto(f, tR + 2, 260, 8)}><Texto size={110} color="#fff" borde={14}>¡Rayas!</Texto></En>
    </AbsoluteFill>
  );
};

// 7) El Notts County, el club profesional más viejo (1862): la ropa del abuelo.
const Abuelo: React.FC<PropsEscena> = ({ f, cuando }) => {
  const t62 = cuando("1862"), tA = cuando("abuelo");
  return (
    <AbsoluteFill>
      <Fondo a="#fefae0" b="#bc6c25" />
      <AbsoluteFill style={{ opacity: 0.25, filter: "sepia(1)", background: "repeating-linear-gradient(0deg, #000 0 2px, transparent 2px 9px)" }} />
      <En x={540} y={300} escala={salto(f, t62 - 2, 220, 9)}><Texto size={220} color="#fff" borde={18}>1862</Texto></En>
      <En x={540} y={470} escala={salto(f, t62 + 4)}><Etiqueta fondo="#fff" size={44}>El club profesional más viejo</Etiqueta></En>
      <En x={540} y={860} escala={salto(f, t62 + 12)}><Persona size={260} color="#fff" rayas="#111" cara="risa" barba /></En>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><path d="M700 860 L740 1140" stroke="#7f5539" strokeWidth="14" strokeLinecap="round" /><path d="M700 860 Q690 830 720 826" stroke="#7f5539" strokeWidth="14" fill="none" /></svg>
      <En x={540} y={1060} escala={salto(f, tA, 260, 8)} giro={-4}><Texto size={100} color="#ffd60a" borde={13}>La ropa del abuelo</Texto></En>
    </AbsoluteFill>
  );
};

// 8) Se quedaron con ellas para siempre: los bianconeri.
const Bianconeri: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tS = cuando("siempre"), tB = cuando("bianconeri");
  return (
    <AbsoluteFill>
      <Fondo a="#adb5bd" b="#111" rayos f={f} />
      <Confeti f={f} colores={["#fff", "#111", "#adb5bd"]} n={50} />
      {[180, 400, 680, 900].map((x, i) => (
        <En key={x} x={x} y={900 - Math.abs(Math.sin(f / 5 + i)) * 50}><Persona size={200} color="#fff" rayas="#111" cara="risa" brazo={70} /></En>
      ))}
      <En x={540} y={300} escala={salto(f, tS - 2)}><Etiqueta fondo="#fff" size={56}>Para siempre</Etiqueta></En>
      <En x={540} y={1060} escala={salto(f, tB - 2, 260, 8)} giro={-3}><Texto size={120} color="#fff" borde={14}>Bianconeri</Texto></En>
    </AbsoluteFill>
  );
};

// 9) Todavía sacan uniforme rosa como homenaje. No te burles, porque…  (portal = bucle)
const Final: React.FC<PropsEscena> = ({ f, frase, cuando }) => {
  const tH = cuando("homenaje"), tB = cuando("burles"), tP = cuando("porque");
  return (
    <AbsoluteFill>
      <Fondo a="#ff8fab" b="#590d22" rayos f={f} />
      <En x={540} y={720} escala={salto(f, 0, 160, 11)}><Camiseta color={ROSA} rayas="#111" w={480} /></En>
      <En x={540} y={300} escala={salto(f, tH - 2)}><Etiqueta fondo="#fff" size={56}>Homenaje</Etiqueta></En>
      <En x={540} y={1060} escala={salto(f, tB - 2, 260, 8)} giro={-4}><Texto size={120} color="#fff" borde={14}>No te burles</Texto></En>
      <Portal f={f} desde={tP} Primera={Gancho} frase={frase} x={SX} y={SY} r={SR} />
    </AbsoluteFill>
  );
};

const escenas = {
  gancho: Gancho, fundacion: Fundacion, uniforme: Uniforme, destenida: Destenida, ingles: Ingles,
  notts: Notts, abuelo: Abuelo, bianconeri: Bianconeri, final: Final,
};

export const juventus: DefShort = { datos, musica: "musica.mp3", bucle: { x: SX, y: SY, r: SR, frames: 12 }, escenas };
export const juventusReal: DefShort = versionReal(datos, texto);
