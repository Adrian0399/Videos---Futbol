import React from "react";
import { AbsoluteFill, Img, continueRender, delayRender, random, staticFile, useCurrentFrame } from "remotion";

// Estilo "cuento": fondos pintados + muñecos de cabeza redonda + notas a mano + polvo flotando.

/** true cuando el video tiene avatar narrador: los muñecos de las escenas no mueven la boca. */
export const NarradorCtx = React.createContext(false);

// ---------- tipografías (Montserrat y Caveat, licencia OFL) ----------
let cargadas = false;
export const useFuentes = () => {
  const [h] = React.useState(() => (cargadas ? null : delayRender("fuentes")));
  React.useEffect(() => {
    if (h === null) return;
    Promise.all([
      new FontFace("Montserrat", `url(${staticFile("fuentes/Montserrat-Variable.ttf")})`, { weight: "100 900" }).load(),
      new FontFace("Caveat", `url(${staticFile("fuentes/Caveat-Variable.ttf")})`, { weight: "400 700" }).load(),
    ]).then((fs) => { fs.forEach((f) => document.fonts.add(f)); cargadas = true; continueRender(h); }).catch(() => continueRender(h));
  }, [h]);
};

// ---------- fondo pintado con zoom lento, desenfoque y gris opcionales ----------
export const Pintado: React.FC<{ k: string; f: number; blur?: number; gris?: number; zoom?: number; ox?: number; oy?: number }> = ({
  k, f, blur = 0, gris = 0, zoom = 1, ox = 50, oy = 50,
}) => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    <Img src={staticFile(`01h/fondos/${k}.png`)} style={{
      width: "100%", height: "100%", objectFit: "cover", transformOrigin: `${ox}% ${oy}%`,
      transform: `scale(${zoom * (1.04 + f * 0.0009)})`, filter: `blur(${blur}px) grayscale(${gris}) brightness(${1 - gris * 0.1})`,
    }} />
  </AbsoluteFill>
);

/** Partículas de polvo/luz flotando. */
export const Polvo: React.FC<{ n?: number; color?: string }> = ({ n = 40, color = "#fff" }) => {
  const f = useCurrentFrame();
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const x = random(`px${i}`) * 1080 + Math.sin(f / 40 + i) * 30;
        const y = (random(`py${i}`) * 1920 - f * (0.4 + random(`pv${i}`) * 0.8) + 1920 * 4) % 1920;
        const r = 2 + random(`pr${i}`) * 4;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: r * 2, height: r * 2, borderRadius: "50%", background: color,
          opacity: 0.25 + 0.5 * Math.abs(Math.sin(f / 25 + i)), filter: "blur(1px)" }} />;
      })}
    </>
  );
};

/** Viñeta suave para dar profundidad y que resalten los muñecos. */
export const Vineta: React.FC = () => <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 50%, rgba(0,0,0,0.45) 100%)" }} />;

/** Nota escrita a mano (Caveat). */
export const Nota: React.FC<{ children: React.ReactNode; size?: number; color?: string }> = ({ children, size = 76, color = "#fff" }) => (
  <div style={{ fontFamily: "Caveat", fontWeight: 700, fontSize: size, color, lineHeight: 0.95, textAlign: "center", whiteSpace: "pre-line",
    textShadow: "0 3px 10px rgba(0,0,0,0.75), 0 0 2px rgba(0,0,0,0.9)" }}>{children}</div>
);

// ---------- muñeco de cabeza redonda ----------
export type Animo = "normal" | "feliz" | "sorpresa" | "enojado" | "mareado" | "triste";
export type PropsMono = {
  alto?: number; animo?: Animo; boca?: number; ropa?: string; bufanda?: string; sombrero?: "gorra" | "bombin" | "pelo" | "ninguno";
  colorSombrero?: string; bigote?: boolean; barba?: boolean; corbata?: boolean; sudor?: boolean; lentes?: boolean;
  brazoI?: number; brazoD?: number; piel?: string; paso?: number; mano?: React.ReactNode;
};

/** Muñeco estilo cuento (viewBox 200×340, centro en los pies). `boca` 0-1 = qué tan abierta (habla). */
export const Mono: React.FC<PropsMono> = ({
  alto = 520, animo = "normal", boca = 0, ropa = "#2f6f73", bufanda, sombrero = "ninguno", colorSombrero = "#3d5a40", bigote, barba, corbata, sudor,
  lentes, brazoI = 200, brazoD = -20, piel = "#ece3f3", paso = 0, mano,
}) => {
  const f = useCurrentFrame();
  const parpadeo = animo === "normal" || animo === "enojado" ? (f + Math.round(alto)) % 84 < 3 : false;
  const resp = 1 + Math.sin(f / 14) * 0.012;
  const ojos = (() => {
    if (parpadeo) return <g stroke="#111" strokeWidth={5} strokeLinecap="round"><line x1={62} y1={96} x2={80} y2={96} /><line x1={120} y1={96} x2={138} y2={96} /></g>;
    switch (animo) {
      case "feliz": return <g stroke="#111" strokeWidth={6} fill="none" strokeLinecap="round"><path d="M60 100 Q71 86 82 100" /><path d="M118 100 Q129 86 140 100" /></g>;
      case "sorpresa": return <g>{[71, 129].map((x) => <g key={x}><circle cx={x} cy={94} r={22} fill="#fff" stroke="#111" strokeWidth={5} /><circle cx={x + 2} cy={96} r={8} fill="#111" /></g>)}</g>;
      case "mareado": return <g stroke="#111" strokeWidth={4} fill="none">{[71, 129].map((x) => <path key={x} d={`M${x} 94 m-10 0 a10 10 0 1 1 10 10 a6 6 0 1 1 -6 -6`} />)}</g>;
      case "triste": return <g><ellipse cx={71} cy={98} rx={6} ry={9} fill="#111" /><ellipse cx={129} cy={98} rx={6} ry={9} fill="#111" /><path d="M58 80 L82 86 M142 80 L118 86" stroke="#111" strokeWidth={5} strokeLinecap="round" /></g>;
      default: return <g><ellipse cx={71} cy={96} rx={6.5} ry={10} fill="#111" /><ellipse cx={129} cy={96} rx={6.5} ry={10} fill="#111" />
        {animo === "enojado" ? <path d="M56 76 L84 86 M144 76 L116 86" stroke="#111" strokeWidth={6} strokeLinecap="round" />
          : <path d="M58 78 Q70 72 82 78 M118 78 Q130 72 142 78" stroke="#111" strokeWidth={5} fill="none" strokeLinecap="round" />}</g>;
    }
  })();
  const bh = 4 + boca * 26;
  const pierna = (x: number, s: number) => <g key={x}><path d={`M${x} 292 L${x + Math.sin(paso) * 10 * s} 326`} stroke="#8b5a2b" strokeWidth={7} strokeLinecap="round" />
    <ellipse cx={x + Math.sin(paso) * 10 * s} cy={330} rx={18} ry={9} fill="#4a2c17" stroke="#111" strokeWidth={4} /></g>;
  const brazo = (x: number, a: number, conMano?: boolean) => {
    const ex = x + Math.cos((a * Math.PI) / 180) * 62, ey = 196 + Math.sin((a * Math.PI) / 180) * 62;
    return <g><path d={`M${x} 196 L${ex} ${ey}`} stroke="#111" strokeWidth={9} strokeLinecap="round" />
      <circle cx={ex} cy={ey} r={9} fill={piel} stroke="#111" strokeWidth={4} />
      {conMano && mano && <g transform={`translate(${ex} ${ey})`}>{mano}</g>}</g>;
  };
  return (
    <svg width={alto * (200 / 340)} height={alto} viewBox="0 0 200 345" style={{ overflow: "visible", filter: "drop-shadow(0 0 3px rgba(255,190,120,0.55)) drop-shadow(0 14px 10px rgba(0,0,0,0.35))" }}>
      <ellipse cx={100} cy={334} rx={60} ry={10} fill="rgba(0,0,0,0.3)" />
      {pierna(82, 1)}{pierna(118, -1)}
      <g transform={`translate(100 300) scale(1 ${resp}) translate(-100 -300)`}>
        {brazo(52, brazoI, true)}{brazo(148, brazoD)}
        <rect x={50} y={168} width={100} height={128} rx={34} fill={ropa} stroke="#111" strokeWidth={6} />
        {[200, 230, 260].map((y) => <circle key={y} cx={100} cy={y} r={5} fill="#e9c46a" stroke="#111" strokeWidth={2} />)}
        {corbata && <path d="M94 176 L106 176 L110 236 L100 250 L90 236 Z" fill="#c1121f" stroke="#111" strokeWidth={3} />}
        {bufanda && <><path d="M60 172 Q100 194 140 172 L140 186 Q100 206 60 186 Z" fill={bufanda} stroke="#111" strokeWidth={3} /><rect x={112} y={184} width={16} height={46} rx={5} fill={bufanda} stroke="#111" strokeWidth={3} /></>}
        {/* cabeza */}
        <g transform={`rotate(${Math.sin(f / 30) * 2} 100 160)`}>
          {sombrero === "pelo" && <path d="M40 70 Q60 10 110 18 Q160 20 160 70 Q130 40 100 44 Q70 40 40 70 Z" fill="#3b2a1a" stroke="#111" strokeWidth={5} />}
          <circle cx={100} cy={92} r={80} fill={piel} stroke="#111" strokeWidth={6} />
          <ellipse cx={52} cy={122} rx={15} ry={9} fill="#f4a6b8" opacity={0.75} />
          <ellipse cx={148} cy={122} rx={15} ry={9} fill="#f4a6b8" opacity={0.75} />
          {ojos}
          {lentes && <g fill="rgba(255,255,255,0.2)" stroke="#111" strokeWidth={4}><circle cx={71} cy={96} r={20} /><circle cx={129} cy={96} r={20} /><line x1={91} y1={96} x2={109} y2={96} /></g>}
          {bigote && <path d="M74 128 Q86 116 100 124 Q114 116 126 128 Q114 134 100 128 Q86 134 74 128 Z" fill="#7a4a2a" stroke="#111" strokeWidth={2} />}
          {barba && <path d="M40 116 Q100 196 160 116 Q140 150 100 150 Q60 150 40 116 Z" fill="#e8e8e8" stroke="#111" strokeWidth={4} />}
          {boca < 0.08 ? (
            animo === "feliz" ? <path d="M86 140 Q100 152 114 140" stroke="#111" strokeWidth={5} fill="none" strokeLinecap="round" />
              : animo === "triste" || animo === "enojado" ? <path d="M88 146 Q100 138 112 146" stroke="#111" strokeWidth={5} fill="none" strokeLinecap="round" />
              : <line x1={90} y1={142} x2={110} y2={142} stroke="#111" strokeWidth={5} strokeLinecap="round" />
          ) : (
            <g><ellipse cx={100} cy={138 + bh / 2} rx={11 + boca * 5} ry={bh / 2 + 3} fill="#7a1023" stroke="#111" strokeWidth={4} />
              <ellipse cx={100} cy={140 + bh * 0.8} rx={6 + boca * 3} ry={Math.max(2, bh * 0.2)} fill="#ff7aa2" /></g>
          )}
          {sombrero === "gorra" && <g stroke="#111" strokeWidth={5}><path d="M26 66 Q30 4 100 6 Q170 4 172 62 Q100 44 26 66 Z" fill={colorSombrero} /><path d="M150 54 Q196 50 204 66 Q176 70 152 66 Z" fill={colorSombrero} /></g>}
          {sombrero === "bombin" && <g stroke="#111" strokeWidth={5}><ellipse cx={100} cy={30} rx={86} ry={14} fill={colorSombrero} /><path d="M50 30 Q50 -34 100 -34 Q150 -34 150 30 Z" fill={colorSombrero} /></g>}
          {sudor && <path d="M162 50 Q172 66 166 76 Q156 82 152 72 Q152 62 162 50 Z" fill="#7cc6ff" stroke="#111" strokeWidth={3} />}
        </g>
      </g>
    </svg>
  );
};
