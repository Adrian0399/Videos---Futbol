import React from "react";
import { AbsoluteFill, random } from "remotion";
import datos from "../datos/02-tarjetas-semaforo-chilango.json";
import type { DefShort, PropsEscena } from "../comun/tipos";
import {
  Bocadillo, Coche, Confeti, En, Etiqueta, Jugador, Publico, Semaforo, Tarjeta, Texto, interp, salto,
} from "../comun/piezas";

const ROJA = "#e8202a";
const AMARILLA = "#ffcc00";
// El semáforo del inicio: aquí se abre el círculo del bucle.
const SX = 540, SY = 620, SR = 330;

// ---------- piezas propias de este short ----------

/** Calle de Londres de noche. */
const Ciudad: React.FC<{ f: number }> = ({ f }) => (
  <>
    <AbsoluteFill style={{ background: "linear-gradient(#070b24, #1d1a45 55%, #3a2552 75%)" }} />
    {Array.from({ length: 40 }, (_, i) => (
      <div key={i} style={{
        position: "absolute", left: random(`es${i}`) * 1080, top: random(`ey${i}`) * 650, width: 4, height: 4, borderRadius: 2,
        background: "#fff", opacity: 0.3 + 0.5 * Math.abs(Math.sin(f / 9 + i)),
      }} />
    ))}
    <div style={{ position: "absolute", left: 800, top: 120, width: 130, height: 130, borderRadius: "50%",
      background: "radial-gradient(circle at 40% 40%, #fffbe0, #f3e3a0 60%)", boxShadow: "0 0 80px 20px rgba(255,240,180,0.35)" }} />
    {[[0, 260, 520], [230, 200, 420], [420, 300, 600], [700, 180, 480], [880, 220, 560]].map(([x, w, h], i) => (
      <div key={i} style={{ position: "absolute", left: x, top: 1250 - h, width: w, height: h, background: i % 2 ? "#14112b" : "#1a1636",
        borderTop: "6px solid #0b0920" }}>
        {Array.from({ length: Math.floor(h / 90) * 3 }, (_, k) => (
          <div key={k} style={{
            position: "absolute", left: 22 + (k % 3) * (w / 3.2), top: 30 + Math.floor(k / 3) * 90, width: 34, height: 46,
            background: random(`v${i}-${k}`) > 0.45 ? "#ffd27a" : "#2a2550", opacity: 0.9,
          }} />
        ))}
      </div>
    ))}
    <div style={{ position: "absolute", left: 0, right: 0, top: 1250, bottom: 0, background: "linear-gradient(#26242e, #121116)" }} />
    {Array.from({ length: 6 }, (_, i) => (
      <div key={i} style={{ position: "absolute", top: 1420, left: i * 220 - 40, width: 130, height: 16, background: "#d9d9d9", opacity: 0.6 }} />
    ))}
  </>
);

/** Cabeza de señor inglés con bombín y bigote. */
const Senor: React.FC<{ size?: number; cara?: "enojado" | "sorpresa" | "risa"; rojo?: number }> = ({ size = 120, cara = "enojado", rojo = 0 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
    <circle cx="50" cy="58" r="34" fill={`rgb(${217 + rojo * 38},${160 - rojo * 90},${102 - rojo * 70})`} stroke="#000" strokeWidth="5" />
    <ellipse cx="50" cy="30" rx="44" ry="8" fill="#111" />
    <path d="M24 30 Q26 0 50 2 Q74 0 76 30 Z" fill="#1a1a1a" stroke="#000" strokeWidth="4" />
    <g stroke="#000" strokeWidth="3.5" strokeLinecap="round" fill="none">
      {cara === "enojado" && <><line x1="32" y1="42" x2="44" y2="48" /><line x1="68" y1="42" x2="56" y2="48" /></>}
      <circle cx="40" cy="52" r="3" fill="#000" />
      <circle cx="60" cy="52" r="3" fill="#000" />
      <path d="M34 66 Q42 60 50 66 Q58 60 66 66" strokeWidth="6" stroke="#5b3a1e" />
      {cara === "sorpresa" && <ellipse cx="50" cy="78" rx="5" ry="6" fill="#000" />}
      {cara === "enojado" && <path d="M40 80 Q50 74 60 80" />}
      {cara === "risa" && <path d="M38 74 Q50 88 62 74 Z" fill="#000" />}
    </g>
  </svg>
);

const Foco: React.FC<{ f: number }> = ({ f }) => (
  <svg width={200} height={240} viewBox="0 0 200 240" style={{ overflow: "visible" }}>
    {Array.from({ length: 8 }, (_, i) => {
      const a = (i / 8) * Math.PI * 2;
      const l = 20 + Math.abs(Math.sin(f / 3 + i)) * 18;
      return <line key={i} x1={100 + Math.cos(a) * 90} y1={95 + Math.sin(a) * 90} x2={100 + Math.cos(a) * (90 + l)} y2={95 + Math.sin(a) * (90 + l)}
        stroke="#ffd60a" strokeWidth="10" strokeLinecap="round" />;
    })}
    <circle cx="100" cy="95" r="70" fill="#fff3a0" stroke="#000" strokeWidth="8" />
    <rect x="70" y="160" width="60" height="45" rx="8" fill="#999" stroke="#000" strokeWidth="7" />
    <path d="M80 120 L90 95 L100 120 L110 95 L120 120" stroke="#e08a00" strokeWidth="7" fill="none" />
  </svg>
);

const Huevo: React.FC<{ size?: number }> = ({ size = 150 }) => (
  <svg width={size} height={size * 1.25} viewBox="0 0 100 125">
    <ellipse cx="50" cy="68" rx="42" ry="52" fill="#fffaf0" stroke="#000" strokeWidth="6" />
    <ellipse cx="36" cy="48" rx="10" ry="16" fill="#fff" />
  </svg>
);

const Bandera: React.FC<{ colores: string[]; w?: number }> = ({ colores, w = 120 }) => (
  <div style={{ width: w, height: w * 0.62, border: "5px solid #000", display: "flex", flexDirection: "column", overflow: "hidden", borderRadius: 6 }}>
    {colores.map((c) => <div key={c} style={{ flex: 1, background: c }} />)}
  </div>
);

const Cancha: React.FC<{ f: number }> = ({ f }) => (
  <>
    <AbsoluteFill style={{ background: "linear-gradient(#0d1b2a, #1b263b)" }} />
    <Publico f={f} top={250} filas={5} colores={["#e9ecef", "#c1121f", "#1d3557", "#adb5bd"]} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 600, bottom: 0,
      background: "repeating-linear-gradient(90deg, #2f9a4a 0 120px, #288a41 120px 240px)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 600, height: 18, background: "#e9e9e9" }} />
  </>
);

// ---------- escenas ----------

// 1) Las tarjetas las inventó un inglés atorado en el tráfico.  (en f = 0 todo quieto: empalme del bucle)
const Gancho: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tR = cuando("roja"), tA = cuando("amarilla"), tT = cuando("tráfico"), tN = cuando("Neta");
  const luz = f >= tA && f < tT ? 1 : 0;
  const vuelaR = salto(f, tR, 120, 11), vuelaA = salto(f, tA, 120, 11);
  return (
    <AbsoluteFill>
      <Ciudad f={f} />
      <div style={{ position: "absolute", left: SX - 420, top: SY - 420, width: 840, height: 840, borderRadius: "50%",
        background: `radial-gradient(circle, ${luz ? "rgba(255,196,0,0.4)" : "rgba(255,42,42,0.38)"}, transparent 65%)` }} />
      <En x={SX} y={SY}><Semaforo encendida={luz} alto={640} /></En>
      <En x={SX + vuelaR * -320} y={SY - 230 - vuelaR * 60} escala={vuelaR} giro={-18 * vuelaR}><Tarjeta color={ROJA} w={190} /></En>
      <En x={SX + vuelaA * 320} y={SY - 40 - vuelaA * 250} escala={vuelaA} giro={16 * vuelaA}><Tarjeta color={AMARILLA} w={190} /></En>
      <En x={300} y={1180 + Math.sin(f * 2) * 2}>
        <Coche w={400} conductor={<Senor size={70} cara="enojado" />} />
      </En>
      <En x={300} y={980} escala={salto(f, tT, 300, 8)} giro={-8}>
        <Texto size={90} color="#ffd60a" borde={12}>¡PIIIP!</Texto>
      </En>
      <En x={830} y={1120} escala={salto(f, tN, 260, 8)} giro={10}>
        <Etiqueta fondo={ROJA} color="#fff" size={64}>¡Neta!</Etiqueta>
      </En>
    </AbsoluteFill>
  );
};

// 2) Mundial de Inglaterra 1966: un árbitro alemán expulsa a Rattín.
const Mundial66: React.FC<PropsEscena> = ({ f, cuando }) => {
  const t66 = cuando("1966"), tAl = cuando("alemán"), tRa = cuando("Rattín");
  return (
    <AbsoluteFill>
      <Cancha f={f} />
      <En x={540} y={170} escala={salto(f, t66 - 3, 220, 9)} giro={-3}>
        <Etiqueta fondo="#fff" size={62}>Inglaterra 1966</Etiqueta>
      </En>
      <En x={300} y={900}>
        <Jugador color="#111" short="#111" cara="enojado" size={230} brazo={salto(f, tRa - 4) * 10} paso={0} />
      </En>
      <En x={300} y={590} escala={salto(f, tAl - 2)}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <Bandera colores={["#000", "#dd0000", "#ffce00"]} />
          <Etiqueta fondo="#111" color="#fff" size={36}>Árbitro alemán</Etiqueta>
        </div>
      </En>
      <En x={780 + interp(f, [tRa, tRa + 40], [0, 120])} y={900} giro={interp(f, [tRa, tRa + 6], [0, -6])}>
        <Jugador color="#ffffff" rayas="#75aadb" banda cara={f > tRa ? "sorpresa" : "normal"} size={230} />
      </En>
      <En x={780} y={600} escala={salto(f, tRa - 2)}>
        <Etiqueta fondo="#75aadb" size={40}>Rattín · capitán</Etiqueta>
      </En>
      <En x={560} y={330} escala={salto(f, tRa + 2, 260, 8)}>
        <Bocadillo size={70} cola="izq">¡FUERA!</Bocadillo>
      </En>
    </AbsoluteFill>
  );
};

// 3) Nadie entendía ni madres.
const Idiomas: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tEs = cuando("español"), tAl = cuando("alemán"), tM = cuando("madres");
  const caos = f >= tM;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "#f4a261", clipPath: "polygon(0 0, 62% 0, 38% 100%, 0 100%)" }} />
      <AbsoluteFill style={{ background: "#2a9d8f", clipPath: "polygon(62% 0, 100% 0, 100% 100%, 38% 100%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1100, bottom: 0, background: "rgba(0,0,0,0.25)" }} />
      <En x={270} y={850} giro={caos ? Math.sin(f / 2) * 8 : 0}>
        <Jugador color="#111" short="#111" cara={caos ? "sorpresa" : "enojado"} size={240} />
      </En>
      <En x={810} y={850} giro={caos ? Math.cos(f / 2) * 8 : 0}>
        <Jugador color="#ffffff" rayas="#75aadb" banda cara={caos ? "sorpresa" : "enojado"} size={240} />
      </En>
      <En x={330} y={420} escala={salto(f, 4)} giro={-4}>
        <Bocadillo size={80}>RAUS!!</Bocadillo>
      </En>
      <En x={760} y={300} escala={salto(f, tEs)} giro={4}>
        <Bocadillo size={66} cola="der">¿¿MANDE??</Bocadillo>
      </En>
      <En x={300} y={210} escala={salto(f, tAl)} giro={-6}>
        <Bocadillo size={58}>WAS?!</Bocadillo>
      </En>
      <En x={270} y={1170} escala={salto(f, 2)}><Etiqueta fondo="#111" color="#fff" size={40}>Solo alemán</Etiqueta></En>
      <En x={810} y={1170} escala={salto(f, tEs - 2)}><Etiqueta fondo="#111" color="#fff" size={40}>Solo español</Etiqueta></En>
      {caos && Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2 + (f - tM) / 8;
        const r = 120 + ((f - tM) * 9 + i * 30) % 420;
        return (
          <En key={i} x={540 + Math.cos(a) * r} y={720 + Math.sin(a) * r * 0.8} giro={(f - tM) * 9 + i * 20}>
            <Texto size={70 + (i % 3) * 25} color={i % 2 ? "#ffd60a" : "#fff"} borde={9}>?</Texto>
          </En>
        );
      })}
    </AbsoluteFill>
  );
};

// 4) Casi diez minutos en salir… y se sentó en la alfombra de la Reina. ¡Qué huevos!
const Alfombra: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tD = cuando("diez"), tAl = cuando("alfombra"), tRe = cuando("Reina"), tH = cuando("huevos");
  const minutos = Math.min(10, Math.floor(interp(f, [0, tD + 8], [0, 10])));
  const camina = interp(f, [0, tAl], [0, 1]);
  const sentado = f >= tAl;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #6a2c70, #2b0f3a 75%)" }}>
      <AbsoluteFill style={{ opacity: 0.12, background: "radial-gradient(circle, #ffd60a 3px, transparent 4px) 0 0/70px 70px" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, bottom: 0,
        background: ROJA, clipPath: "polygon(40% 0, 60% 0, 100% 100%, 0 100%)", borderTop: "6px solid #000" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, bottom: 0,
        background: "linear-gradient(90deg, transparent 0 0)", clipPath: "polygon(40% 0, 41.5% 0, 3% 100%, 0 100%)", backgroundColor: "#ffd60a" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, bottom: 0,
        clipPath: "polygon(58.5% 0, 60% 0, 100% 100%, 97% 100%)", backgroundColor: "#ffd60a" }} />
      {[[150, 1000], [930, 1000], [330, 760], [750, 760]].map(([x, y], i) => (
        <div key={i} style={{ position: "absolute", left: x - 14, top: y - 120, width: 28, height: 160, background: "linear-gradient(90deg,#b8860b,#ffd700,#b8860b)",
          border: "4px solid #000", borderRadius: 8 }} />
      ))}
      <En x={230} y={330} escala={salto(f, 2)}>
        <div style={{ position: "relative", width: 260, height: 260 }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "#fff", border: "10px solid #000" }} />
          <div style={{ position: "absolute", left: 125, top: 30, width: 10, height: 100, background: "#e8202a", transformOrigin: "50% 100%",
            transform: `rotate(${f * 24}deg)` }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center" }}>
            <Texto size={56} borde={0} color="#111" style={{ textShadow: "none" }}>{minutos} min</Texto>
          </div>
        </div>
      </En>
      <En x={800} y={330} escala={salto(f, tRe - 2, 220, 9)} giro={6}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <svg width={150} height={100} viewBox="0 0 150 100">
            <path d="M10 90 L20 20 L50 55 L75 10 L100 55 L130 20 L140 90 Z" fill="#ffd700" stroke="#000" strokeWidth="7" strokeLinejoin="round" />
          </svg>
          <Etiqueta fondo="#fff" size={40}>Solo la Reina</Etiqueta>
        </div>
      </En>
      <En x={interp(camina, [0, 1], [1000, 540])} y={sentado ? 990 : 900}>
        <div style={{ transform: sentado ? "scaleY(0.75)" : undefined, transformOrigin: "bottom" }}>
          <Jugador color="#ffffff" rayas="#75aadb" banda cara={sentado ? "risa" : "normal"} size={220} paso={sentado ? 0 : f / 2} />
        </div>
      </En>
      {[[170, 1130, -1], [910, 1130, 1]].map(([x, y, s]) => (
        <En key={x} x={x} y={y - Math.abs(Math.sin((f - tH) / 4)) * 40} escala={salto(f, tH + (s > 0 ? 3 : 0), 260, 8)} giro={s * (10 + Math.sin(f / 3) * 10)}>
          <Huevo size={150} />
        </En>
      ))}
    </AbsoluteFill>
  );
};

// 5) Los Charlton se enteraron por el periódico.
const Periodico: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tC = cuando("cagado"), tCh = cuando("Charlton"), tP = cuando("periódico");
  const gira = salto(f, tCh - 6, 90, 14);
  return (
    <AbsoluteFill style={{ background: "#ffb703" }}>
      <AbsoluteFill style={{
        background: "repeating-conic-gradient(from 0deg at 50% 45%, #fb8500 0deg 12deg, transparent 12deg 24deg)",
        transform: `rotate(${f * 0.8}deg) scale(2.2)`, transformOrigin: "50% 45%",
      }} />
      <En x={540} y={720} escala={gira} giro={(1 - gira) * 720}>
        <div style={{ width: 820, height: 1000, background: "#f4ecd8", border: "8px solid #000", boxShadow: "0 24px 0 rgba(0,0,0,0.35)", padding: 36, boxSizing: "border-box" }}>
          <div style={{ fontFamily: "'Times New Roman', Georgia, serif", fontWeight: 900, fontSize: 92, textAlign: "center", borderBottom: "6px solid #000", lineHeight: 1.1 }}>
            EL DIARIO
          </div>
          <div style={{ fontFamily: "Georgia, serif", fontSize: 30, display: "flex", justifyContent: "space-between", borderBottom: "3px solid #000", padding: "6px 0" }}>
            <span>Londres</span><span>Julio de 1966</span>
          </div>
          <div style={{ fontFamily: "'Times New Roman', Georgia, serif", fontWeight: 900, fontSize: 78, lineHeight: 1.05, margin: "26px 0", textAlign: "center" }}>
            ¡LOS CHARLTON, AMONESTADOS!
          </div>
          <div style={{ display: "flex", gap: 24 }}>
            <div style={{ width: 360, height: 360, background: "#cfc6b0", border: "5px solid #000", display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 6 }}>
              <Jugador color="#ffffff" short="#1d3557" cara="sorpresa" size={130} />
              <Jugador color="#ffffff" short="#1d3557" cara="sorpresa" size={130} />
            </div>
            <div style={{ flex: 1 }}>
              {Array.from({ length: 11 }, (_, i) => (
                <div key={i} style={{ height: 16, background: "#9a927f", margin: "0 0 15px", width: `${70 + random(`l${i}`) * 30}%` }} />
              ))}
            </div>
          </div>
        </div>
      </En>
      <En x={540} y={150} escala={salto(f, tP - 2, 240, 8)} giro={-4}>
        <Etiqueta fondo="#111" color="#fff" size={54}>¿Nos amonestaron?</Etiqueta>
      </En>
      {f >= tC && Array.from({ length: 6 }, (_, i) => (
        <En key={i} x={140 + (i % 3) * 400 + Math.sin(f / 6 + i) * 30} y={1150 - ((f - tC) * 6 + i * 90) % 800}
          giro={Math.sin(f / 5 + i) * 15} opacidad={0.95}>
          <Texto size={64} color="#fff" borde={10}>JAJAJA</Texto>
        </En>
      ))}
    </AbsoluteFill>
  );
};

// 6) Ken Aston en el semáforo: amarillo, aguas; rojo, ¡a la regadera!
const SemaforoEsc: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tE = cuando("encabronado"), tF = cuando("foco"), tA = cuando("amarillo"), tR = cuando("Rojo"), tReg = cuando("regadera");
  const luz = f >= tR ? 0 : f >= tA ? 1 : 2;
  const enojo = interp(f, [tE - 2, tE + 6, tF - 4, tF + 2], [0, 1, 1, 0]);
  const cara = f >= tF ? "risa" : f >= tE ? "enojado" : "enojado";
  return (
    <AbsoluteFill>
      <Ciudad f={f + 200} />
      <En x={790} y={560}><Semaforo encendida={luz} alto={520} /></En>
      <En x={360} y={1090 + Math.sin(f * 2) * 2}>
        <Coche w={560} color="#2b6cb0" conductor={<Senor size={100} cara={cara} rojo={enojo} />} />
      </En>
      <En x={540} y={160} escala={salto(f, 2)}>
        <Etiqueta fondo="#fff" size={44}>Ken Aston · jefe de árbitros</Etiqueta>
      </En>
      {enojo > 0.05 && Array.from({ length: 5 }, (_, i) => {
        const p = ((f * 2 + i * 14) % 70) / 70;
        return (
          <div key={i} style={{ position: "absolute", left: 300 + (i - 2) * 40 + Math.sin(f / 4 + i) * 20, top: 880 - p * 260,
            width: 60 + p * 60, height: 60 + p * 60, borderRadius: "50%", background: "#fff", opacity: (1 - p) * enojo * 0.9 }} />
        );
      })}
      <En x={360} y={760} escala={salto(f, tF - 2, 260, 8)}><Foco f={f} /></En>
      <En x={320} y={470} escala={f < tR ? salto(f, tA, 240, 9) : 0} giro={-10}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <Tarjeta color={AMARILLA} w={150} />
          <Etiqueta fondo={AMARILLA} size={50}>¡Aguas!</Etiqueta>
        </div>
      </En>
      <En x={320} y={470} escala={salto(f, tR, 240, 9)} giro={8}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <Tarjeta color={ROJA} w={150} />
          <Etiqueta fondo={ROJA} color="#fff" size={44}>¡A la regadera!</Etiqueta>
        </div>
      </En>
      {f >= tReg - 3 && Array.from({ length: 26 }, (_, i) => (
        <div key={i} style={{
          position: "absolute", left: 120 + random(`g${i}`) * 420, top: ((f - tReg) * 28 + random(`h${i}`) * 700) % 760 - 60,
          width: 10, height: 44, borderRadius: 6, background: "#7cc6ff", border: "3px solid #1d4e89",
        }} />
      ))}
    </AbsoluteFill>
  );
};

// 7) Debutaron en México 70. ¿Rojas? Cero.
const Mexico70: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tM = cuando("México"), tC = cuando("Cero");
  const rueda = f < tC ? Math.floor(f / 2) % 10 : 0;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#0d5c34, #05301a)" }}>
      {["#0b8a3e", "#ffffff", "#d62828"].map((c, i) => (
        <div key={c} style={{ position: "absolute", left: -400, width: 1900, height: 170, top: 60 + i * 170, background: c,
          transform: `rotate(-10deg) translateX(${((f * 6) % 300) - 150}px)`, opacity: 0.85 }} />
      ))}
      <Confeti f={f} colores={["#0b8a3e", "#ffffff", "#d62828", AMARILLA]} n={45} />
      <En x={540} y={300} escala={salto(f, tM - 2, 220, 9)} giro={-4}>
        <Texto size={135} color="#fff" borde={16}>México 70</Texto>
      </En>
      <En x={540} y={820} escala={salto(f, 6)}>
        <div style={{ background: "#111", border: "10px solid #000", borderRadius: 30, padding: "30px 50px", boxShadow: "0 18px 0 rgba(0,0,0,0.4)",
          display: "flex", alignItems: "center", gap: 40 }}>
          <Tarjeta color={ROJA} w={140} />
          <div>
            <Texto size={60} borde={0} color="#ffd60a" style={{ textShadow: "none" }}>Rojas</Texto>
            <div style={{ fontFamily: "'Courier New', monospace", fontWeight: 900, fontSize: 230, color: f >= tC ? "#ff3b3b" : "#fff",
              lineHeight: 1, transform: `scale(${f >= tC ? 1 + 0.3 * (1 - salto(f, tC, 300, 10)) : 1})` }}>
              {rueda}
            </div>
          </div>
        </div>
      </En>
      {f >= tC && (
        <En x={interp(f, [tC, tC + 70], [-160, 1240])} y={1170 - Math.abs(Math.sin((f - tC) / 5)) * 60} giro={(f - tC) * 12}>
          <svg width={170} height={170} viewBox="0 0 100 100">
            {Array.from({ length: 9 }, (_, i) => (
              <circle key={i} cx={50 + Math.cos(i) * 12} cy={50 + Math.sin(i * 1.7) * 12} r={26 + (i % 3) * 8} fill="none" stroke="#9c6b30" strokeWidth="4" />
            ))}
          </svg>
        </En>
      )}
      <Publico f={f} top={1520} filas={4} ola colores={["#0b8a3e", "#f1f1f1", "#d62828", "#1d6b3a", "#b51f1f"]} />
    </AbsoluteFill>
  );
};

// 8) La primera roja: un chileno en 1974. Y todo empezó porque…  (portal al inicio = bucle)
const Final: React.FC<PropsEscena> = ({ f, frase, cuando }) => {
  const tCh = cuando("chileno"), t74 = cuando("1974"), tT = cuando("todo");
  const portal = salto(f, tT, 160, 13);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #3a0ca3, #10002b 75%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, bottom: 0,
        background: "repeating-linear-gradient(90deg, #2f9a4a 0 120px, #288a41 120px 240px)" }} />
      <En x={540} y={200} escala={salto(f, t74 - 2, 220, 9)}>
        <Texto size={200} color="#ffd60a" borde={18}>1974</Texto>
      </En>
      <En x={320} y={880}>
        <Jugador color="#111" short="#111" cara="enojado" size={240} brazo={interp(f, [4, 12], [0, 75])} tarjeta={ROJA} />
      </En>
      <En x={780} y={880}>
        <Jugador color="#d52b1e" short="#0039a6" cara="sorpresa" size={240} />
      </En>
      <En x={780} y={560} escala={salto(f, tCh - 2)}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <Bandera colores={["#ffffff", "#d52b1e"]} />
          <Etiqueta fondo="#fff" size={38}>Chile</Etiqueta>
        </div>
      </En>
      <En x={540} y={1130} escala={salto(f, t74 + 4, 240, 8)} giro={-6}>
        <Etiqueta fondo={ROJA} color="#fff" size={50}>Primera roja de la historia</Etiqueta>
      </En>
      {f >= tT && (
        <>
          <AbsoluteFill style={{ background: "#000", opacity: 0.55 * portal }} />
          <AbsoluteFill style={{ clipPath: `circle(${SR * portal}px at ${SX}px ${SY}px)` }}>
            <Gancho f={0} dur={1} frase={frase} cuando={() => 9999} />
          </AbsoluteFill>
          <div style={{ position: "absolute", left: SX - SR * portal - 8, top: SY - SR * portal - 8, width: (SR * portal + 8) * 2, height: (SR * portal + 8) * 2,
            borderRadius: "50%", border: "16px solid #ffd60a", boxSizing: "border-box", boxShadow: "0 0 60px 10px rgba(255,214,10,0.5)", opacity: portal > 0.02 ? 1 : 0 }} />
        </>
      )}
    </AbsoluteFill>
  );
};

export const tarjetas: DefShort = {
  datos,
  musica: "musica.mp3",
  bucle: { x: SX, y: SY, r: SR, frames: 12 },
  escenas: {
    gancho: Gancho,
    mundial66: Mundial66,
    idiomas: Idiomas,
    alfombra: Alfombra,
    periodico: Periodico,
    semaforo: SemaforoEsc,
    mexico70: Mexico70,
    final: Final,
  },
};
