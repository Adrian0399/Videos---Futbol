import React from "react";
import { AbsoluteFill, random } from "remotion";
import datos from "../datos/03-perro-copa-chilango.json";
import type { DefShort, PropsEscena } from "../comun/tipos";
import { Bocadillo, Confeti, En, Etiqueta, Jugador, Texto, interp, salto } from "../comun/piezas";
import { FUENTE } from "../comun/Subtitulos";

// Círculo del bucle: Pickles y la Copa del inicio.
const SX = 540, SY = 700, SR = 360;
const ORO = "#f2b705";

// ---------- personajes y objetos ----------

/** Pickles: perro collie blanco y negro, de lado, mirando a la derecha. */
const Perro: React.FC<{
  w?: number; paso?: number; cola?: number; lengua?: boolean; olfatea?: number; gafas?: boolean; medalla?: boolean; lame?: number;
}> = ({ w = 400, paso = 0, cola = 0, lengua = true, olfatea = 0, gafas = false, medalla = false, lame = 0 }) => {
  const cab = olfatea * 26;
  const pata = (fase: number) => Math.sin(paso + fase) * 9;
  return (
    <svg width={w} height={w * 0.75} viewBox="0 0 240 180" style={{ overflow: "visible" }}>
      <g transform={`rotate(${-25 + Math.sin(cola) * 22} 44 88)`}>
        <path d="M44 88 Q14 70 18 36 Q30 54 50 76" fill="#fff" stroke="#000" strokeWidth="5" strokeLinejoin="round" />
        <path d="M18 36 Q22 46 28 50" stroke="#111" strokeWidth="9" strokeLinecap="round" fill="none" />
      </g>
      {[[60, 0], [82, Math.PI], [140, Math.PI], [160, 0]].map(([x, fa], i) => (
        <g key={i} transform={`rotate(${pata(fa)} ${x} 112)`}>
          <rect x={x - 9} y="105" width="18" height="58" rx="8" fill={i % 2 ? "#111" : "#fff"} stroke="#000" strokeWidth="5" />
          <ellipse cx={x + 3} cy="164" rx="14" ry="7" fill="#fff" stroke="#000" strokeWidth="4" />
        </g>
      ))}
      <ellipse cx="110" cy="95" rx="72" ry="38" fill="#fff" stroke="#000" strokeWidth="5" />
      <path d="M58 72 Q90 52 140 62 Q150 90 120 100 Q80 102 58 72 Z" fill="#111" />
      <g transform={`translate(0 ${cab})`}>
        <rect x="160" y="70" width="22" height="16" rx="5" fill="#d62828" stroke="#000" strokeWidth="4" />
        {medalla && (
          <>
            <path d="M172 84 L162 112 M172 84 L184 112" stroke="#1d4ed8" strokeWidth="7" />
            <circle cx="173" cy="120" r="14" fill={ORO} stroke="#000" strokeWidth="4" />
            <path d="M166 120 L171 125 L180 114" stroke="#000" strokeWidth="3" fill="none" />
          </>
        )}
        {!medalla && <circle cx="171" cy="90" r="6" fill={ORO} stroke="#000" strokeWidth="3" />}
        <circle cx="184" cy="58" r="33" fill="#fff" stroke="#000" strokeWidth="5" />
        <path d="M160 40 Q172 24 196 28 L198 50 Q184 46 170 56 Z" fill="#111" />
        <path d="M166 30 L172 4 L192 30 Z" fill="#111" stroke="#000" strokeWidth="4" strokeLinejoin="round" />
        <ellipse cx="212" cy="70" rx="24" ry="16" fill="#fff" stroke="#000" strokeWidth="5" />
        <circle cx="233" cy={66 + Math.sin(olfatea * 30) * olfatea * 2} r="8" fill="#111" />
        <circle cx="194" cy="52" r="5.5" fill="#111" />
        <circle cx="196" cy="50" r="1.8" fill="#fff" />
        {gafas && (
          <g>
            <rect x="182" y="42" width="30" height="18" rx="6" fill="#111" />
            <line x1="182" y1="50" x2="166" y2="46" stroke="#111" strokeWidth="4" />
          </g>
        )}
        {(lengua || lame > 0) && (
          <path d={`M210 84 Q214 ${100 + lame * 14} 222 ${98 + lame * 14} Q228 92 222 84 Z`} fill="#ff7aa2" stroke="#000" strokeWidth="3.5" />
        )}
        <path d="M200 80 Q210 86 222 82" stroke="#000" strokeWidth="3.5" fill="none" />
      </g>
    </svg>
  );
};

/** Copa Jules Rimet estilizada: base azul, figura alada de oro sosteniendo la copa. */
const Copa: React.FC<{ h?: number; brillo?: boolean; sinTapa?: boolean; fantasma?: boolean }> = ({ h = 360, brillo = true, sinTapa = false, fantasma = false }) => (
  <svg width={h * 0.6} height={h} viewBox="0 0 120 200" style={{ overflow: "visible", opacity: fantasma ? 0.9 : 1 }}>
    <defs>
      <linearGradient id="oro" x1="0" x2="1">
        <stop offset="0" stopColor="#b8860b" /><stop offset="0.45" stopColor="#ffe27a" /><stop offset="1" stopColor="#b8860b" />
      </linearGradient>
    </defs>
    {fantasma ? (
      <g fill="none" stroke="#fff" strokeWidth="4" strokeDasharray="8 6">
        <path d="M30 160 L90 160 L96 198 L24 198 Z" />
        <path d="M50 150 L46 72 L74 72 L70 150 Z" />
        <path d="M30 22 L90 22 L82 46 L38 46 Z" />
        <path d="M60 92 Q30 70 14 34 Q40 50 58 62 M60 92 Q90 70 106 34 Q80 50 62 62" />
      </g>
    ) : (
      <g stroke="#000" strokeWidth="4" strokeLinejoin="round">
        <path d="M24 170 L96 170 L102 198 L18 198 Z" fill="#2952a3" />
        <rect x="32" y="152" width="56" height="18" fill="url(#oro)" />
        <path d="M60 94 Q28 72 12 32 Q40 46 58 60 Z" fill="url(#oro)" />
        <path d="M60 94 Q92 72 108 32 Q80 46 62 60 Z" fill="url(#oro)" />
        <path d="M50 152 L44 76 Q60 66 76 76 L70 152 Z" fill="url(#oro)" />
        <circle cx="60" cy="68" r="9" fill="url(#oro)" />
        <path d="M34 26 L86 26 L80 50 Q60 58 40 50 Z" fill="url(#oro)" />
        {!sinTapa && <ellipse cx="60" cy="26" rx="26" ry="6" fill="#ffe27a" />}
      </g>
    )}
    {brillo && !fantasma && <path d="M84 10 L87 20 L97 23 L87 26 L84 36 L81 26 L71 23 L81 20 Z" fill="#fff" />}
  </svg>
);

/** Persona con sombrero (policía inglés, ratero). */
const Persona: React.FC<{
  size: number; color: string; short?: string; cara?: "normal" | "enojado" | "sorpresa" | "risa"; sombrero?: "bobby" | "ratero" | "chef";
  paso?: number; brazo?: number; antifaz?: boolean;
}> = ({ size, color, short, cara, sombrero, paso, brazo, antifaz }) => {
  const k = size / 60;
  return (
    <div style={{ position: "relative", width: size, height: size * 1.7 }}>
      <Jugador color={color} short={short} cara={cara} size={size} paso={paso} brazo={brazo} />
      <svg width={size} height={size * 1.7} viewBox="0 0 60 102" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {antifaz && <rect x="14" y="14" width="32" height="9" rx="4" fill="#111" />}
        {antifaz && <><circle cx="24" cy="19" r="2.4" fill="#fff" /><circle cx="36" cy="19" r="2.4" fill="#fff" /></>}
        {sombrero === "bobby" && (
          <g stroke="#000" strokeWidth="3">
            <path d="M14 10 Q14 -26 30 -28 Q46 -26 46 10 Z" fill="#14213d" />
            <rect x="11" y="6" width="38" height="6" rx="3" fill="#14213d" />
            <circle cx="30" cy="-4" r="5" fill="#d9d9d9" />
          </g>
        )}
        {sombrero === "ratero" && <path d="M12 12 Q12 -8 30 -8 Q48 -8 48 12 Z" fill="#222" stroke="#000" strokeWidth="3" />}
        {sombrero === "chef" && <path d="M16 6 Q8 -14 22 -12 Q26 -24 38 -12 Q52 -14 44 6 Z" fill="#fff" stroke="#000" strokeWidth="3" />}
      </svg>
      <div style={{ position: "absolute", left: 0, top: 0, width: k }} />
    </div>
  );
};

const Mosca: React.FC<{ f: number; i: number }> = ({ f, i }) => (
  <svg width={46} height={36} viewBox="0 0 46 36" style={{ overflow: "visible" }}>
    <ellipse cx="14" cy="10" rx="10" ry="7" fill="#cfe8ff" stroke="#000" strokeWidth="2" transform={`rotate(${Math.sin(f * 3 + i) * 30} 20 18)`} />
    <ellipse cx="30" cy="10" rx="10" ry="7" fill="#cfe8ff" stroke="#000" strokeWidth="2" transform={`rotate(${-Math.sin(f * 3 + i) * 30} 26 18)`} />
    <ellipse cx="23" cy="22" rx="11" ry="9" fill="#111" />
  </svg>
);

const NotaRescate: React.FC<{ texto: string; size?: number }> = ({ texto, size = 64 }) => {
  const fuentes = ["Georgia, serif", FUENTE, "'Courier New', monospace", "'Marker Felt', sans-serif", "'Times New Roman', serif"];
  const fondos = ["#fff", "#ffe066", "#ff8fab", "#a0e7e5", "#fff", "#b9fbc0", "#111"];
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 6, width: 760 }}>
      {texto.split("").map((c, i) => {
        if (c === " ") return <div key={i} style={{ width: 26 }} />;
        if (c === "|") return <div key={i} style={{ width: "100%" }} />;
        const fondo = fondos[Math.floor(random(`fb${i}`) * fondos.length)];
        return (
          <div key={i} style={{
            fontFamily: fuentes[Math.floor(random(`ff${i}`) * fuentes.length)], fontWeight: 900, fontSize: size * (0.85 + random(`fs${i}`) * 0.4),
            background: fondo, color: fondo === "#111" ? "#fff" : "#111", padding: "2px 8px", border: "2px solid #000",
            transform: `rotate(${(random(`fr${i}`) - 0.5) * 16}deg)`, lineHeight: 1.1,
          }}>{c}</div>
        );
      })}
    </div>
  );
};

const Casita: React.FC<{ w?: number; color?: string }> = ({ w = 260, color = "#c97b63" }) => (
  <svg width={w} height={w} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
    <path d="M6 46 L50 8 L94 46 Z" fill="#5c3d2e" stroke="#000" strokeWidth="4" strokeLinejoin="round" />
    <rect x="14" y="44" width="72" height="54" fill={color} stroke="#000" strokeWidth="4" />
    <rect x="42" y="66" width="16" height="32" fill="#5c3d2e" stroke="#000" strokeWidth="3" />
    <rect x="20" y="54" width="16" height="14" fill="#ffd27a" stroke="#000" strokeWidth="3" />
    <rect x="64" y="54" width="16" height="14" fill="#ffd27a" stroke="#000" strokeWidth="3" />
  </svg>
);

const Arbusto: React.FC<{ w?: number }> = ({ w = 360 }) => (
  <svg width={w} height={w * 0.6} viewBox="0 0 120 72" style={{ overflow: "visible" }}>
    {[[22, 46, 22], [50, 36, 28], [82, 40, 26], [104, 50, 18], [64, 54, 24]].map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? "#2d6a4f" : "#40916c"} stroke="#000" strokeWidth="3" />
    ))}
  </svg>
);

const Fondo: React.FC<{ a: string; b: string; rayos?: boolean; f?: number }> = ({ a, b, rayos, f = 0 }) => (
  <>
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, ${a}, ${b} 75%)` }} />
    {rayos && (
      <AbsoluteFill style={{
        background: "repeating-conic-gradient(from 0deg at 50% 37%, rgba(255,255,255,0.10) 0deg 10deg, transparent 10deg 20deg)",
        transform: `rotate(${f * 0.5}deg) scale(2.2)`, transformOrigin: "50% 37%",
      }} />
    )}
  </>
);

// ---------- escenas ----------

// 1) A la Copa la salvó un perro.  (en f = 0 todo quieto: empalme del bucle)
const Gancho: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tP = cuando("perro"), tC = cuando("choro");
  return (
    <AbsoluteFill>
      <Fondo a="#ffcf56" b="#c2410c" rayos f={f} />
      <div style={{ position: "absolute", left: SX - 430, top: SY - 430, width: 860, height: 860, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,255,255,0.55), transparent 62%)" }} />
      <div style={{ position: "absolute", left: 160, top: 1010, width: 760, height: 60, borderRadius: "50%", background: "rgba(0,0,0,0.3)" }} />
      <En x={700} y={620}><Copa h={380} /></En>
      <En x={450} y={880}><Perro w={420} cola={f / 2.5} /></En>
      <En x={540} y={210} escala={salto(f, tP - 2, 240, 8)} giro={-4}>
        <Texto size={130} color="#fff" borde={16}>¡Un perro!</Texto>
      </En>
      <En x={790} y={1150} escala={salto(f, tC - 2, 280, 8)} giro={10}>
        <Etiqueta fondo="#111" color="#ffd60a" size={56}>No es choro</Etiqueta>
      </En>
    </AbsoluteFill>
  );
};

// 2) Londres 1966: exposición de estampillas… y se la vuelan.
const Robo: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tE = cuando("estampillas"), tR = cuando("ratero"), tV = cuando("vuela");
  const entra = interp(f, [tR - 6, tR + 16], [-200, 330]);
  const huye = interp(f, [tV, tV + 22], [0, 1]);
  const xRatero = huye > 0 ? 330 + huye * 1100 : entra;
  return (
    <AbsoluteFill style={{ background: "#e9dcc3" }}>
      <AbsoluteFill style={{ opacity: 0.25, background: "repeating-linear-gradient(90deg, #c9b38f 0 4px, transparent 4px 90px)" }} />
      {Array.from({ length: 12 }, (_, i) => (
        <div key={i} style={{
          position: "absolute", left: 60 + (i % 4) * 250, top: 330 + Math.floor(i / 4) * 200, width: 170, height: 140,
          background: ["#e76f51", "#2a9d8f", "#e9c46a", "#264653", "#f4a261", "#8ab17d"][i % 6],
          border: "10px dotted #fff", outline: "6px solid #000", transform: `rotate(${(random(`st${i}`) - 0.5) * 8}deg)`,
        }}>
          <div style={{ margin: 22, height: 70, borderRadius: 12, background: "rgba(255,255,255,0.35)" }} />
        </div>
      ))}
      <En x={540} y={210} escala={salto(f, tE - 2, 220, 9)} giro={-3}>
        <Etiqueta fondo="#fff" size={44}>Exposición de estampillas</Etiqueta>
      </En>
      <En x={540} y={110} escala={salto(f, 2)}>
        <Etiqueta fondo="#111" color="#fff" size={40}>Londres · 1966</Etiqueta>
      </En>
      <div style={{ position: "absolute", left: 640, top: 1000, width: 280, height: 300, background: "#7f5539", border: "8px solid #000" }} />
      <div style={{ position: "absolute", left: 650, top: 640, width: 260, height: 360, background: "rgba(200,235,255,0.35)", border: "8px solid #000" }} />
      {huye === 0 && <En x={780} y={830}><Copa h={300} /></En>}
      <En x={xRatero} y={980}>
        <div style={{ position: "relative" }}>
          <Persona size={210} color="#222" short="#222" cara="risa" sombrero="ratero" antifaz paso={f / 2} />
          {huye > 0 && <div style={{ position: "absolute", left: 120, top: 40 }}><Copa h={170} /></div>}
        </div>
      </En>
      {huye > 0 && huye < 1 && Array.from({ length: 6 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: xRatero - 330 - i * 30, top: 860 + i * 40, width: 220, height: 10, borderRadius: 5, background: "#000", opacity: 0.5 }} />
      ))}
      <En x={540} y={560} escala={salto(f, tV, 300, 8)} giro={-8} opacidad={interp(f, [tV + 30, tV + 40], [1, 0])}>
        <Texto size={190} color="#e63946" borde={18}>¡ZAS!</Texto>
      </En>
    </AbsoluteFill>
  );
};

// 3) Piden 15 000 libras… y mandan un pedazo de la tapa.
const Rescate: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tPe = cuando("pedazo");
  const cae = salto(f, tPe - 4, 200, 10);
  return (
    <AbsoluteFill>
      <Fondo a="#9d0208" b="#370617" />
      <En x={540} y={720} escala={salto(f, 0, 130, 12)} giro={-3}>
        <div style={{ width: 860, padding: "70px 40px", background: "#fffdf4", border: "8px solid #000", boxShadow: "0 24px 0 rgba(0,0,0,0.4)" }}>
          <NotaRescate texto="15 000 £|O ADIÓS|COPA" size={92} />
        </div>
      </En>
      <En x={790} y={interp(cae, [0, 1], [-200, 1080])} giro={cae * 340}>
        <svg width={170} height={90} viewBox="0 0 170 90">
          <ellipse cx="85" cy="45" rx="78" ry="34" fill={ORO} stroke="#000" strokeWidth="7" />
          <ellipse cx="85" cy="40" rx="55" ry="18" fill="#ffe27a" />
        </svg>
      </En>
      <En x={540} y={210} escala={salto(f, 3)} giro={3}><Etiqueta fondo="#fff" size={48}>Nota de rescate</Etiqueta></En>
      <En x={790} y={940} escala={salto(f, tPe + 6, 260, 8)} giro={-6}><Etiqueta fondo={ORO} size={42}>Pedazo de la tapa</Etiqueta></En>
    </AbsoluteFill>
  );
};

// 4) La policía agarra a un señor: "yo nomás era el mandadero". ¿La Copa? Ni sus luces.
const Policia: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tM = cuando("mandadero"), tL = cuando("luces");
  const sirena = Math.floor(f / 6) % 2;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#0b132b, #1c2541)" }} />
      <AbsoluteFill style={{ background: sirena ? "radial-gradient(circle at 15% 10%, rgba(255,40,40,0.45), transparent 50%)" : "radial-gradient(circle at 85% 10%, rgba(40,120,255,0.5), transparent 50%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1150, bottom: 0, background: "#2b2d42" }} />
      <En x={360} y={880}><Persona size={240} color="#14213d" short="#14213d" cara="enojado" sombrero="bobby" brazo={-10} /></En>
      <En x={700} y={890} giro={Math.sin(f / 2) * 3}><Persona size={230} color="#8d99ae" short="#495057" cara="sorpresa" /></En>
      {Array.from({ length: 3 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: 790 + i * 22, top: 690 + ((f * 4 + i * 20) % 60), width: 16, height: 24,
          borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", background: "#7cc6ff", border: "3px solid #000" }} />
      ))}
      <En x={540} y={440} escala={salto(f, tM - 10, 240, 9)} giro={3}>
        <Bocadillo size={44} cola="der">¡Yo nomás era el mandadero!</Bocadillo>
      </En>
      <En x={240} y={260} escala={salto(f, tL - 4, 220, 9)} giro={-6}>
        <div style={{ position: "relative" }}>
          <Copa h={240} fantasma />
          <div style={{ position: "absolute", left: 40, top: 40 }}><Texto size={150} color="#ffd60a" borde={14}>?</Texto></div>
        </div>
      </En>
    </AbsoluteFill>
  );
};

// 5) Mandaron hacer una copia en secreto. Por si las moscas.
const Replica: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tS = cuando("secreto"), tMo = cuando("moscas");
  return (
    <AbsoluteFill>
      <Fondo a="#3d5a80" b="#141e30" />
      <En x={540} y={720} escala={salto(f, 0, 160, 11)}><Copa h={480} /></En>
      <En x={540} y={1080} escala={salto(f, 4)}><Etiqueta fondo="#fff" size={44}>Copia (shhh)</Etiqueta></En>
      <En x={540} y={250} escala={salto(f, tS - 2, 260, 8)} giro={-10}>
        <div style={{ border: "12px solid #e63946", borderRadius: 18, padding: "8px 30px", fontFamily: FUENTE, fontWeight: 900, fontSize: 110,
          color: "#e63946", background: "rgba(255,255,255,0.85)" }}>SECRETO</div>
      </En>
      {f >= tMo - 4 && Array.from({ length: 7 }, (_, i) => (
        <En key={i} x={540 + Math.sin((f - tMo) / 4 + i * 1.7) * (200 + i * 25)} y={700 + Math.cos((f - tMo) / 3 + i * 2.3) * (180 + i * 20)}
          giro={Math.sin(f / 2 + i) * 40} escala={2.2}>
          <Mosca f={f} i={i} />
        </En>
      ))}
    </AbsoluteFill>
  );
};

// 6) Una semana después: paseo con Pickles; olfatea un paquete bajo un arbusto.
const Paseo: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tPi = cuando("Pickles"), tO = cuando("olfatear"), tPa = cuando("paquete"), tA = cuando("arbusto");
  const anda = f < tO;
  const xs = interp(f, [0, tO], [-80, 220]);
  const olf = f >= tO ? Math.abs(Math.sin((f - tO) / 2)) : 0;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(#8ecae6, #cde8f6 60%)" }} />
      <En x={170} y={760}><Casita w={300} /></En>
      <En x={900} y={740}><Casita w={340} color="#e5b18b" /></En>
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, bottom: 0, background: "linear-gradient(#74c69d, #40916c)" }} />
      <En x={540} y={120} escala={salto(f, 2)}><Etiqueta fondo="#111" color="#fff" size={40}>Una semana después</Etiqueta></En>
      <En x={800} y={1040}><Arbusto w={420} /></En>
      <En x={760} y={1120} escala={salto(f, tPa - 4)}>
        <div style={{ width: 170, height: 110, background: "#ece5d0", border: "6px solid #000", transform: "rotate(-6deg)",
          backgroundImage: "repeating-linear-gradient(0deg, #9a927f 0 5px, transparent 5px 16px)", boxShadow: tPa <= f ? "0 0 40px 14px rgba(255,214,10,0.8)" : "none" }} />
      </En>
      <En x={xs} y={920}><Persona size={200} color="#6a4c93" short="#3a3a3a" cara="normal" paso={anda ? f / 3 : 0} brazo={-20} /></En>
      <En x={xs + 280} y={1090}><Perro w={300} paso={anda ? f / 3 : 0} cola={f / 3} olfatea={olf} lengua={!olf} /></En>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <path d={`M${xs + 60} ${920 + 10} Q${xs + 180} ${1040} ${xs + 330} ${1060}`} stroke="#d62828" strokeWidth="6" fill="none" />
      </svg>
      <En x={xs + 280} y={780} escala={salto(f, tPi - 2, 260, 8)}><Etiqueta fondo="#ffd60a" size={50}>Pickles</Etiqueta></En>
      {f >= tO && (
        <En x={560} y={640 - ((f - tO) % 20) * 3} opacidad={0.9}>
          <Texto size={64} color="#fff" borde={10}>sniff sniff</Texto>
        </En>
      )}
      <En x={900} y={860} escala={salto(f, tA - 2, 260, 8)} giro={6}><Etiqueta fondo="#40916c" color="#fff" size={40}>Arbusto</Etiqueta></En>
    </AbsoluteFill>
  );
};

// 7) ¡Es la pinche Copa del Mundo! (y el perro solo buscaba dónde hacer pipí)
const CopaEsc: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tPin = cuando("pinche"), tPi = cuando("pipí");
  const abre = interp(f, [tPin - 20, tPin], [0, 1]);
  return (
    <AbsoluteFill>
      <Fondo a="#fff3b0" b="#e09f3e" rayos f={f * 3} />
      {abre > 0 && Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        return (
          <div key={i} style={{ position: "absolute", left: 540 + Math.cos(a) * abre * 520 - 70, top: 620 + Math.sin(a) * abre * 700 - 45,
            width: 140, height: 90, background: "#ece5d0", border: "5px solid #000", opacity: 1 - abre * 0.6,
            transform: `rotate(${a * 57 + abre * 200}deg)`, backgroundImage: "repeating-linear-gradient(0deg, #9a927f 0 4px, transparent 4px 13px)" }} />
        );
      })}
      <En x={540} y={640} escala={0.3 + 0.7 * salto(f, tPin - 4, 160, 9)}><Copa h={560} /></En>
      <En x={540} y={210} escala={salto(f, tPin, 260, 8)} giro={-3}>
        <Texto size={140} color="#fff" borde={16}>¡La Copa!</Texto>
      </En>
      <En x={300} y={1100}><Perro w={300} cola={f / 2} /></En>
      <En x={720} y={1000} escala={salto(f, tPi - 8, 240, 9)}>
        <Bocadillo size={44} cola="izq">Yo nomás buscaba un arbolito...</Bocadillo>
      </En>
    </AbsoluteFill>
  );
};

// 8) Pickles estrella: película, medalla… y el dueño se compra una casa.
const Fama: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tPe = cuando("película"), tMe = cuando("medalla"), tCa = cuando("casa");
  return (
    <AbsoluteFill>
      <Fondo a="#7b2cbf" b="#240046" />
      {Array.from({ length: 8 }, (_, i) => {
        const on = random(`fl${i}-${Math.floor(f / 3)}`) > 0.75;
        return on ? (
          <En key={i} x={random(`fx${i}`) * 1080} y={200 + random(`fy${i}`) * 900}>
            <svg width={160} height={160}><path d="M80 0 L92 68 L160 80 L92 92 L80 160 L68 92 L0 80 L68 68Z" fill="#fff" /></svg>
          </En>
        ) : null;
      })}
      <div style={{ position: "absolute", left: 140, top: 1060, width: 800, height: 40, background: "#c1121f", border: "5px solid #000", borderRadius: 10 }} />
      <En x={540} y={900}><Perro w={440} gafas cola={f / 2} medalla={f >= tMe} /></En>
      <En x={540} y={200} escala={salto(f, 2, 220, 9)}><Texto size={130} color="#ffd60a" borde={14}>¡Estrella!</Texto></En>
      <En x={220} y={470} escala={salto(f, tPe - 2, 240, 8)} giro={-12}>
        <svg width={220} height={190} viewBox="0 0 110 95">
          <rect x="5" y="30" width="100" height="60" fill="#111" stroke="#000" strokeWidth="4" />
          <g transform={`rotate(${-18 + Math.abs(Math.sin(f / 4)) * 18} 5 30)`}>
            <rect x="5" y="14" width="100" height="16" fill="#111" stroke="#fff" strokeWidth="2" />
            {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${10 + k * 20} 14 L${20 + k * 20} 14 L${14 + k * 20} 30 L${4 + k * 20} 30 Z`} fill="#fff" />)}
          </g>
          <text x="55" y="70" fill="#fff" fontSize="18" fontFamily="Arial Black" textAnchor="middle">PICKLES</text>
        </svg>
      </En>
      {f >= tCa - 4 && (
        <>
          <En x={830} y={520} escala={salto(f, tCa - 4, 240, 9)}><Casita w={300} /></En>
          {Array.from({ length: 16 }, (_, i) => (
            <div key={i} style={{ position: "absolute", left: 600 + random(`b${i}`) * 460, top: ((f - tCa) * 14 + random(`c${i}`) * 900) % 1000 - 100,
              width: 90, height: 48, background: "#52b788", border: "4px solid #000", borderRadius: 6, transform: `rotate(${f * 6 + i * 30}deg)`,
              fontFamily: FUENTE, fontWeight: 900, fontSize: 30, textAlign: "center", lineHeight: "40px" }}>£</div>
          ))}
        </>
      )}
    </AbsoluteFill>
  );
};

// 9) Inglaterra campeón: Pickles en la cena de los campeones, lamiendo platos.
const Banquete: React.FC<PropsEscena> = ({ f, cuando }) => {
  const tPl = cuando("platos");
  const lame = f >= tPl - 6 ? Math.abs(Math.sin((f - tPl) / 2)) : 0;
  return (
    <AbsoluteFill>
      <Fondo a="#9e2a2b" b="#3a0b0b" />
      <AbsoluteFill style={{ opacity: 0.15, background: "radial-gradient(circle, #ffd60a 3px, transparent 4px) 0 0/80px 80px" }} />
      <Confeti f={f} colores={["#fff", "#c1121f", "#1d3557", "#ffd60a"]} n={40} />
      <En x={540} y={160} escala={salto(f, 2)} giro={-2}><Etiqueta fondo="#fff" size={52}>Campeones 1966</Etiqueta></En>
      {[200, 880].map((x, i) => (
        <En key={x} x={x} y={760 + Math.abs(Math.sin(f / 5 + i)) * -20}>
          <Persona size={190} color="#ffffff" short="#1d3557" cara="risa" brazo={70} />
        </En>
      ))}
      <En x={540} y={600}><Copa h={260} /></En>
      <div style={{ position: "absolute", left: 60, top: 900, width: 960, height: 70, background: "#f8f9fa", border: "6px solid #000", borderRadius: 16 }} />
      <div style={{ position: "absolute", left: 90, top: 970, width: 900, height: 200, background: "#e9ecef", border: "6px solid #000", borderTop: "none" }} />
      {[220, 400, 680, 860].map((x, i) => (
        <div key={x} style={{ position: "absolute", left: x - 60, top: 890, width: 120, height: 40, borderRadius: "50%", background: "#fff", border: "5px solid #000",
          boxShadow: f >= tPl && i < 2 ? "0 0 30px 8px rgba(255,255,255,0.9)" : "none" }} />
      ))}
      <En x={470} y={840}><Perro w={330} cola={f / 2} lengua lame={lame} olfatea={lame * 0.5} /></En>
      {f >= tPl && (
        <En x={330} y={820} giro={f * 5} escala={0.6 + Math.abs(Math.sin(f / 3)) * 0.5}>
          <svg width={70} height={70}><path d="M35 0 L41 29 L70 35 L41 41 L35 70 L29 41 L0 35 L29 29Z" fill="#fff" /></svg>
        </En>
      )}
    </AbsoluteFill>
  );
};

// 10) ¿El héroe? Un futbolista… ni madres, porque…  (portal al inicio = bucle)
const Final: React.FC<PropsEscena> = ({ f, frase, cuando }) => {
  const tH = cuando("héroe"), tF = cuando("futbolista"), tM = cuando("madres");
  const portal = salto(f, tM + 10, 160, 13);
  return (
    <AbsoluteFill>
      <Fondo a="#1d3557" b="#0b1320" rayos f={f} />
      <En x={540} y={820} escala={salto(f, 0, 160, 11)}>
        <Persona size={300} color="#ffffff" short="#1d3557" cara="risa" brazo={80} />
      </En>
      <En x={540} y={300} escala={salto(f, tH - 2, 240, 8)} giro={-4}>
        <Texto size={150} color="#ffd60a" borde={16}>¿Héroe?</Texto>
      </En>
      <En x={540} y={1150} escala={salto(f, tF - 2)}><Etiqueta fondo="#fff" size={48}>Futbolista</Etiqueta></En>
      {f >= tM - 2 && (
        <En x={540} y={820} escala={salto(f, tM - 2, 300, 8)}>
          <svg width={600} height={600} viewBox="0 0 100 100">
            <path d="M12 12 L88 88 M88 12 L12 88" stroke="#e63946" strokeWidth="14" strokeLinecap="round" />
          </svg>
        </En>
      )}
      {portal > 0.001 && (
        <>
          <AbsoluteFill style={{ background: "#000", opacity: 0.55 * portal }} />
          <AbsoluteFill style={{ clipPath: `circle(${SR * portal}px at ${SX}px ${SY}px)` }}>
            <Gancho f={0} dur={1} frase={frase} cuando={() => 9999} />
          </AbsoluteFill>
          <div style={{ position: "absolute", left: SX - SR * portal - 8, top: SY - SR * portal - 8, width: (SR * portal + 8) * 2, height: (SR * portal + 8) * 2,
            borderRadius: "50%", border: "16px solid #ffd60a", boxSizing: "border-box", boxShadow: "0 0 60px 10px rgba(255,214,10,0.5)" }} />
        </>
      )}
    </AbsoluteFill>
  );
};

export const perroCopa: DefShort = {
  datos,
  musica: "musica.mp3",
  bucle: { x: SX, y: SY, r: SR, frames: 12 },
  escenas: {
    gancho: Gancho, robo: Robo, rescate: Rescate, policia: Policia, replica: Replica,
    paseo: Paseo, copa: CopaEsc, fama: Fama, banquete: Banquete, final: Final,
  },
};

// Piezas que reutilizan otros reels.
export { Perro, Copa, Casita, Arbusto };
