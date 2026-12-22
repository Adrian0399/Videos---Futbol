import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { Balon } from "../comun/Balon";

export const B = "#15110d";
const C = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const ip = (f: number, a: number[], b: number[], e: "io" | "out" | "in" | "lin" = "io") =>
  interpolate(f, a, b, { ...C, easing: e === "io" ? Easing.inOut(Easing.cubic) : e === "out" ? Easing.out(Easing.cubic) : e === "in" ? Easing.in(Easing.cubic) : undefined });
/** Aparece con rebote desde el cuadro t0 (0 → 1). */
export const pop = (f: number, t0: number, dur = 9) => { const t = (f - t0) / dur; if (t <= 0) return 0; if (t >= 1) return 1; const c = 2.2, u = t - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
export const golpe = (f: number, t0: number, amp = 20, dura = 10) => (f < t0 ? 0 : amp * Math.exp(-(f - t0) / (dura / 3)));

// ---------- cámara con capas (paralaje) ----------
export type Cam = { x: number; y: number; z: number; r: number };
const CamCtx = createContext<Cam>({ x: 0, y: 0, z: 1, r: 0 });
export const Camara: React.FC<{ cam: Partial<Cam> & { sx?: number; sy?: number }; children: React.ReactNode }> = ({ cam, children }) => {
  const c = { x: 0, y: 0, z: 1, r: 0, ...cam };
  return <CamCtx.Provider value={{ ...c, x: c.x + (cam.sx ?? 0), y: c.y + (cam.sy ?? 0) }}><AbsoluteFill style={{ transform: `rotate(${c.r}deg)` }}>{children}</AbsoluteFill></CamCtx.Provider>;
};
/** p = profundidad: 0.35 lejos · 1 personajes · 1.7 primer plano */
export const Capa: React.FC<{ p?: number; blur?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ p = 1, blur = 0, children, style }) => {
  const c = useContext(CamCtx), z = 1 + (c.z - 1) * p;
  return <AbsoluteFill style={{ transform: `scale(${z}) translate(${-c.x * p}px, ${-c.y * p}px)`, filter: blur ? `blur(${blur}px)` : undefined, ...style }}>{children}</AbsoluteFill>;
};
/** Lienzo SVG del tamaño del video. */
export const S: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, overflow: "visible", ...style }}>{children}</svg>;

export const Fondo: React.FC<{ k: string; blur?: number; luz?: number; sat?: number; z?: number; ox?: number; oy?: number; tinte?: string; flip?: boolean }> = ({ k, blur = 0, luz = 1, sat = 1, z = 1.12, ox = 0, oy = 0, tinte, flip }) => (
  <Capa p={.4}>
    <Img src={staticFile(`v2/fondos/${k}.png`)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", transform: `translate(${ox}px, ${oy}px) scale(${flip ? -z : z}, ${z})`, filter: `blur(${blur}px) brightness(${luz}) saturate(${sat})` }} />
    {tinte && <AbsoluteFill style={{ background: tinte }} />}
  </Capa>
);
export const Vineta: React.FC<{ f?: number }> = ({ f = .5 }) => <AbsoluteFill style={{ background: `radial-gradient(ellipse 75% 70% at 50% 44%, transparent 45%, rgba(0,0,0,${f}) 100%)` }} />;

// ---------- balones ----------
export const BalonG: React.FC<{ r: number; rx?: number; ry?: number; rz?: number; explotar?: number; pent?: string; hex?: string; visibles?: number }> = ({ r, rx = .3, ry = 0, rz = 0, explotar = 0, pent, hex, visibles }) => (
  <g>{explotar < .05 && <circle r={r + 6} fill={B} />}<g transform={`translate(${-r * 2.2} ${-r * 2.2})`}><Balon size={r * 2} rx={rx} ry={ry} rz={rz} explotar={explotar} sombra={false} colorPent={pent ?? "#191919"} colorHex={hex ?? "#ffffff"} visibles={visibles} /></g></g>
);
/** Balón antiguo de cuero café, con gajos alargados y agujetas. */
export const BalonViejo: React.FC<{ r: number; giro?: number; hinch?: number; mojado?: boolean; f?: number }> = ({ r, giro = 0, hinch = 0, mojado, f = 0 }) => {
  const id = "bv" + React.useId().replace(/:/g, "");
  return (
    <g transform={`scale(${r / 100 * (1 + hinch * .12)} ${r / 100 * (1 - hinch * .06)})`}>
      <defs><radialGradient id={id} cx=".34" cy=".28" r=".85"><stop offset="0" stopColor={mojado ? "#a8682f" : "#d58c43"} /><stop offset=".5" stopColor={mojado ? "#744019" : "#a55f24"} /><stop offset="1" stopColor={mojado ? "#3d1f0b" : "#5d2f0e"} /></radialGradient><clipPath id={`${id}c`}><circle r={100} /></clipPath></defs>
      <circle r={106} fill={B} /><circle r={100} fill={`url(#${id})`} />
      <g clipPath={`url(#${id}c)`}><g transform={`rotate(${giro})`} fill="none" strokeLinecap="round">
        {["M-104 -34 Q0 -74 104 -34", "M-104 34 Q0 74 104 34", "M-34 -104 Q-58 -80 -44 -52", "M34 -104 Q58 -80 44 -52", "M-34 104 Q-58 80 -44 52", "M34 104 Q58 80 44 52", "M-60 -46 Q-72 0 -60 46", "M60 -46 Q72 0 60 46"].map((d, i) => <g key={i}><path d={d} stroke="#3a1c08" strokeWidth={6} /><path d={d} stroke="#e8ac6a" strokeWidth={2} strokeDasharray="5 5" transform="translate(0 -5)" opacity={.75} /></g>)}
        <path d="M-40 0 Q0 -6 40 0" stroke="#2b1405" strokeWidth={13} />
        {[-32, -16, 0, 16, 32].map((x, i) => <g key={x}><path d={`M${x - 5} -15 L${x + 5} 15`} stroke={B} strokeWidth={11} /><path d={`M${x - 5} -15 L${x + 5} 15`} stroke="#f0dfbd" strokeWidth={7} /><circle cx={x - 5} cy={-17} r={3} fill="#2b1405" /><circle cx={x + 5} cy={17} r={3} fill="#2b1405" />{i === 4 && <path d={`M${x + 4} 14 Q${x + 26} ${20 + Math.sin(f / 6) * 4} ${x + 22} 40 M${x + 4} 14 Q${x + 6} 34 ${x - 8} 42`} stroke="#f0dfbd" strokeWidth={5} />}</g>)}
        {[[-70, -10], [20, -88], [-20, 86], [76, 30], [-46, 60]].map(([a, b], i) => <path key={i} d={`M${a} ${b} l8 6 l4 -4`} stroke="#4a260c" strokeWidth={2.5} />)}
      </g></g>
      <ellipse cx={-38} cy={-48} rx={30} ry={18} fill="#fff" opacity={mojado ? .5 : .22} transform="rotate(-36 -38 -48)" />
    </g>
  );
};
/** Satélite Telstar: esfera con hileras de paneles solares que gira de verdad. */
export const Satelite: React.FC<{ r: number; g: number }> = ({ r, g }) => {
  const id = "sa" + React.useId().replace(/:/g, "");
  const P = (la: number, lo: number) => { const x = Math.cos(la) * Math.sin(lo), y = Math.sin(la), z = Math.cos(la) * Math.cos(lo), t = .22; return [x * r, (y * Math.cos(t) - z * Math.sin(t)) * r, y * Math.sin(t) + z * Math.cos(t)]; };
  const q: React.ReactNode[] = [];
  for (let i = 0; i < 9; i++) for (let j = 0; j < 22; j++) {
    const la0 = -1.36 + i * .302, lo0 = (j / 22) * Math.PI * 2 + g, faja = i === 4;
    const p = faja ? [[la0 + .02, lo0 + .03], [la0 + .02, lo0 + .25], [la0 + .28, lo0 + .25], [la0 + .28, lo0 + .03]] : [[la0 + .035, lo0 + .035], [la0 + .035, lo0 + .25], [la0 + .265, lo0 + .25], [la0 + .265, lo0 + .035]];
    const v = p.map(([a, b]) => P(a, b)); if (Math.min(...v.map((x) => x[2])) < .02) continue;
    const luz = .5 + .5 * Math.max(0, (-v[0][0] * .5 - v[0][1] * .6) / r + v[0][2] * .6);
    q.push(<path key={`${i}-${j}`} d={`M${v.map((x) => `${x[0].toFixed(1)} ${x[1].toFixed(1)}`).join("L")}Z`} fill={faja ? `rgb(${60 * luz},${62 * luz},${70 * luz})` : (i * 5 + j * 3) % 11 === 0 ? `rgb(${215 * luz},${220 * luz},${232 * luz})` : `rgb(${34 * luz},${62 * luz},${150 * luz})`} stroke="#0a1330" strokeWidth={r / 90} />);
  }
  return (
    <g><defs><radialGradient id={id} cx=".33" cy=".28" r=".8"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset=".4" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".5" /></radialGradient></defs>
      <path d={`M0 ${-r} L0 ${-r * 1.42}`} stroke={B} strokeWidth={r * .11} strokeLinecap="round" /><path d={`M0 ${-r} L0 ${-r * 1.42}`} stroke="#d9dde6" strokeWidth={r * .05} strokeLinecap="round" />
      {[0, 1, 2].map((k) => <ellipse key={k} cy={-r * (1.08 + k * .1)} rx={r * (.13 - k * .02)} ry={r * .035} fill="none" stroke="#f2b705" strokeWidth={r * .03} />)}
      <circle r={r + 6} fill={B} /><circle r={r} fill="#c5cad6" />{q}<circle r={r} fill={`url(#${id})`} /></g>
  );
};

// ---------- tele ----------
export const Nieve: React.FC<{ op?: number }> = ({ op = 1 }) => {
  const f = useCurrentFrame(), id = "ni" + React.useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 200 150" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: op }}>
      <filter id={id}><feTurbulence type="fractalNoise" baseFrequency=".55 .8" numOctaves={1} seed={f % 50} /><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0 1" /><feComponentTransfer><feFuncA type="linear" slope="1" /></feComponentTransfer></filter>
      <filter id={`${id}b`}><feTurbulence type="fractalNoise" baseFrequency=".55 .8" numOctaves={1} seed={f % 50} /><feColorMatrix values="3 0 0 0 -1  3 0 0 0 -1  3 0 0 0 -1  0 0 0 0 1" /></filter>
      <rect width={200} height={150} fill="#888" /><rect width={200} height={150} filter={`url(#${id}b)`} />
    </svg>
  );
};
/** Jugadorcito de la transmisión. */
const Mini: React.FC<{ x: number; y: number; s: number; col: string; paso: number; dir?: number }> = ({ x, y, s, col, paso, dir = 1 }) => {
  const a = Math.sin(paso) * 16, b = Math.sin(paso + Math.PI) * 16;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`} strokeLinecap="round" stroke={B}>
      <ellipse cy={2} rx={18} ry={5} fill="#000" opacity={.3} stroke="none" />
      <path d={`M-3 -32 L${a} -16 L${a - 6} 0 M4 -32 L${b} -16 L${b - 6} 0`} strokeWidth={9} fill="none" /><path d={`M-3 -32 L${a} -16 L${a - 6} 0 M4 -32 L${b} -16 L${b - 6} 0`} stroke="#f5c72c" strokeWidth={5} fill="none" />
      <path d={`M-6 -58 L${b * .9 - 6} -42 M8 -58 L${a * .9 + 8} -42`} strokeWidth={8} /><path d={`M-6 -58 L${b * .9 - 6} -42 M8 -58 L${a * .9 + 8} -42`} stroke="#f5c72c" strokeWidth={4} />
      <rect x={-11} y={-66} width={24} height={36} rx={8} fill={col} strokeWidth={4} /><path d="M-9 -98 Q-10 -106 1 -106 Q13 -106 12 -98 L13 -72 L2 -64 L-9 -72 Z" fill="#f5c72c" strokeWidth={4} />
    </g>
  );
};
/** Partido visto por la tele. gris: 0 a color · 1 blanco y negro. */
export const Partido: React.FC<{ gris?: number; balon?: "cafe" | "telstar" | "no"; vis?: number; zoom?: number; plasta?: number; halo?: number }> = ({ gris = 1, balon = "cafe", vis = 1, zoom = 1, plasta = 0, halo = 0 }) => {
  const f = useCurrentFrame();
  const bx = 400 + Math.sin(f / 22) * 190, by = 400 - Math.abs(Math.sin(f / 9)) * 46;
  return (
    <AbsoluteFill style={{ filter: `grayscale(${gris}) contrast(${1 - plasta * .55}) blur(${plasta * 9}px)`, background: "#4fa64a", overflow: "hidden" }}>
      <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style={{ width: "100%", height: "100%", transform: `scale(${zoom})` }}>
        <rect width={800} height={190} fill="#6e6a86" />
        {Array.from({ length: 150 }, (_, i) => <circle key={i} cx={(i * 53) % 820} cy={22 + Math.floor(i / 16) * 18 + Math.sin(f / 5 + i) * 2} r={8} fill={["#d9534f", "#e8d9c0", "#4a7fb5", "#e9b44c", "#8c6a52"][i % 5]} />)}
        <rect y={184} width={800} height={26} fill="#d8d3c4" /><rect y={184} width={800} height={26} fill="none" stroke="#333" strokeWidth={3} />
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${400 + (i - 4.5) * 120} 210 L${400 + (i - 3.5) * 120} 210 L${400 + (i - 3.5) * 240} 600 L${400 + (i - 4.5) * 240} 600 Z`} fill={i % 2 ? "#4fa64a" : "#5bb556"} />)}
        <path d="M60 230 L740 230 L960 590 L-160 590 Z M400 230 L400 600" fill="none" stroke="#eaf5e6" strokeWidth={5} /><ellipse cx={400} cy={380} rx={130} ry={50} fill="none" stroke="#eaf5e6" strokeWidth={5} />
        {[[170, 300, .8, "#c0392b"], [610, 290, .8, "#2e6fb0"], [270, 460, 1.25, "#2e6fb0"], [560, 480, 1.3, "#c0392b"]].map(([x, y, s, c], i) => <Mini key={i} x={(x as number) + Math.sin(f / (17 + i * 3) + i) * 60} y={y as number} s={s as number} col={c as string} paso={f / 2.3 + i * 2} dir={Math.cos(f / (17 + i * 3) + i) > 0 ? 1 : -1} />)}
        {balon !== "no" && <g transform={`translate(${bx} ${by})`} opacity={vis}>
          {halo > 0 && <circle r={34 + Math.sin(f / 3) * 5} fill="none" stroke="#fff" strokeWidth={6} opacity={halo} />}
          {balon === "telstar" ? <BalonG r={24} ry={f / 6} /> : <><circle r={15} fill="#5f9a4e" /><circle r={15} fill="none" stroke="#5a8a4a" strokeWidth={2} /></>}</g>}
        {plasta > 0 && Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${i * 95 - 20} -20 L${i * 95 + 90} -20 L${i * 95 + 84} ${plasta * (260 + (i * 137) % 260)} q-45 ${70 * plasta} -92 0 Z`} fill="#8f8f8f" opacity={.92} />)}
      </svg>
    </AbsoluteFill>
  );
};
/** Tele de bulbos con mueble de madera. Centro en (x, y); w = ancho. */
export const Tele: React.FC<{ x: number; y: number; w: number; children: React.ReactNode; brillo?: number; patas?: boolean; antena?: boolean; mov?: number }> = ({ x, y, w, children, brillo = .6, patas = true, antena = true, mov = 0 }) => {
  const f = useCurrentFrame(), s = w / 900, id = "tv" + React.useId().replace(/:/g, "");
  const par = .8 + .2 * Math.sin(f * 1.7) * Math.sin(f * .6);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0, transform: `scale(${s}) rotate(${mov}deg)` }}>
      <div style={{ position: "absolute", left: -620, top: -470, width: 1240, height: 940, background: `radial-gradient(ellipse, rgba(190,215,255,${brillo * par * .55}), transparent 65%)` }} />
      <svg width={1} height={1} style={{ position: "absolute", overflow: "visible" }}>
        <defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#a8642f" /><stop offset=".5" stopColor="#86491d" /><stop offset="1" stopColor="#5a2d10" /></linearGradient></defs>
        {patas && <g stroke={B} strokeWidth={14} fill="#5a2d10"><path d="M-360 330 L-310 330 L-370 560 L-400 560 Z M360 330 L310 330 L370 560 L400 560 Z" /></g>}
        {antena && <g strokeLinecap="round">{[-1, 1].map((k) => <g key={k}><path d={`M${k * 20} -350 L${k * (210 + Math.sin(f / 20) * 6)} -620`} stroke={B} strokeWidth={20} /><path d={`M${k * 20} -350 L${k * (210 + Math.sin(f / 20) * 6)} -620`} stroke="#c9ced6" strokeWidth={9} /><circle cx={k * (210 + Math.sin(f / 20) * 6)} cy={-622} r={13} fill="#c9ced6" stroke={B} strokeWidth={7} /></g>)}<path d="M-70 -330 Q0 -410 70 -330 Z" fill="#3a3a3f" stroke={B} strokeWidth={12} /></g>}
        <rect x={-450} y={-340} width={900} height={680} rx={64} fill={`url(#${id})`} stroke={B} strokeWidth={18} />
        {[-270, -180, 40, 190, 280].map((q, i) => <path key={i} d={`M-430 ${q} Q-100 ${q + 14 - i * 5} 430 ${q - 6}`} stroke="#4a240b" strokeWidth={5} fill="none" opacity={.45} />)}
        <path d="M-420 -300 Q0 -322 420 -300" stroke="#d99a5c" strokeWidth={9} fill="none" opacity={.7} strokeLinecap="round" />
        <rect x={-404} y={-286} width={610} height={560} rx={80} fill="#1c1916" stroke={B} strokeWidth={14} />
        <rect x={238} y={-286} width={176} height={560} rx={26} fill="#d3b98a" stroke={B} strokeWidth={12} />
        {[-190, -40].map((q, i) => <g key={q} transform={`translate(326 ${q}) rotate(${i ? 40 + mov * 30 : -30})`}><circle r={58} fill="#2b2622" stroke={B} strokeWidth={10} /><circle r={42} fill="#b9bcc4" stroke={B} strokeWidth={6} /><rect x={-9} y={-52} width={18} height={62} rx={6} fill="#2b2622" /></g>)}
        {[70, 100, 130, 160, 190, 220].map((q) => <path key={q} d={`M262 ${q} L390 ${q}`} stroke="#5b4526" strokeWidth={11} strokeLinecap="round" />)}
      </svg>
      <div style={{ position: "absolute", left: -376, top: -258, width: 554, height: 504, borderRadius: "70px / 62px", overflow: "hidden", background: "#111" }}>
        {children}
        <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(0deg, rgba(0,0,0,.2) 0 3px, transparent 3px 7px)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, height: 90, top: ((f * 9) % 700) - 100, background: "rgba(255,255,255,.07)" }} />
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse, transparent 55%, rgba(0,0,0,.6))", boxShadow: "inset 0 0 40px #000" }} />
        <div style={{ position: "absolute", left: 40, top: 22, width: 210, height: 90, borderRadius: "50%", background: "rgba(255,255,255,.2)", transform: "rotate(-16deg)", filter: "blur(6px)" }} />
      </div>
    </div>
  );
};
export const Gancho: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} fill="none" strokeLinejoin="round" strokeLinecap="round">{[[B, 26], ["#cfd5de", 12]].map(([c, w]) => <path key={c} d="M0 0 L0 -26 Q34 -40 26 -76 Q10 -106 -24 -84 M0 0 L-190 110 Q-206 134 -176 136 L176 136 Q206 134 190 110 Z" stroke={c as string} strokeWidth={w as number} />)}</g>
);

// ---------- cómic ----------
const fT: React.CSSProperties = { fontFamily: "Montserrat, Arial Black", fontWeight: 900 };
export const Letras: React.FC<{ x: number; y: number; t: string; s: number; col?: string; g?: number; e?: number; borde?: number; col2?: string; libre?: boolean }> = ({ x: x0, y, t, s: s0, col = "#ffd21f", g = 0, e = 1, borde = .16, col2 = "#c22", libre }) => {
  // nunca se sale de la pantalla: se encoge y se recorre según el zoom de la cámara
  const z = useContext(CamCtx).z, lib = 1010 / z, an = t.length * s0 * .77, s = libre ? s0 : Math.min(s0, s0 * lib / an), m = (Math.min(an, lib) / 2) + 540 - lib / 2, x = libre ? x0 : Math.max(m, Math.min(1080 - m, x0));
  if (e <= 0) return null;
  return (
  <g transform={`translate(${x} ${y}) rotate(${g}) scale(${e})`} textAnchor="middle" style={fT} fontSize={s} strokeLinejoin="round">
    <text x={s * .05} y={s * .42} fill={col2} stroke={B} strokeWidth={s * borde * 1.5} paintOrder="stroke">{t}</text><text y={s * .35} fill={col} stroke={B} strokeWidth={s * borde} paintOrder="stroke">{t}</text>
  </g>
  );
};
export const Pum: React.FC<{ x: number; y: number; r: number; t: string; s: number; e: number; g?: number; col?: string; col2?: string }> = ({ x, y, r, t, s, e, g = -8, col = "#ffd21f", col2 = "#ff5a1f" }) => {
  if (e <= 0) return null;
  const pt = (k: number, sem: number) => Array.from({ length: 28 }, (_, i) => { const a = (i / 28) * Math.PI * 2, q = r * k * (i % 2 ? .66 : .92 + random(`${sem}${i}`) * .22); return `${(Math.cos(a) * q * 1.25).toFixed(0)},${(Math.sin(a) * q).toFixed(0)}`; }).join(" ");
  return <g transform={`translate(${x} ${y}) rotate(${g}) scale(${e})`}><polygon points={pt(1.12, 3)} fill={col2} stroke={B} strokeWidth={12} strokeLinejoin="round" /><polygon points={pt(.84, 5)} fill={col} /><Letras x={0} y={0} t={t} s={s} col="#fff" col2="#7a1414" libre /></g>;
};
export const Globo: React.FC<{ x: number; y: number; w: number; h: number; e: number; cola?: [number, number]; t: string[]; s?: number; col?: string }> = ({ x, y, w, h, e, cola = [-60, 90], t, s = 62, col = "#fff" }) => e <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${e})`} strokeLinejoin="round">
    <path d={`M${cola[0] - 38} ${h / 2 - 12} L${cola[0] + cola[0] * .3} ${h / 2 + cola[1]} L${cola[0] + 38} ${h / 2 - 12} Z`} fill={col} stroke={B} strokeWidth={22} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={Math.min(w, h) * .42} fill={col} stroke={B} strokeWidth={11} />
    <path d={`M${cola[0] - 33} ${h / 2 - 14} L${cola[0] + cola[0] * .3} ${h / 2 + cola[1] - 8} L${cola[0] + 33} ${h / 2 - 14} Z`} fill={col} />
    {t.map((q, i) => <text key={i} y={(i - (t.length - 1) / 2) * s * 1.08 + s * .35} textAnchor="middle" style={fT} fontSize={s} fill={B}>{q}</text>)}
  </g>
);
export const Velocidad: React.FC<{ x?: number; y?: number; col?: string; op?: number; n?: number; r0?: number }> = ({ x = 540, y = 700, col = "#fff", op = .5, n = 34, r0 = 480 }) => {
  const f = Math.floor(useCurrentFrame() / 2);
  return <g opacity={op}>{Array.from({ length: n }, (_, i) => { const a = ((i + random(`v${i}${f % 5}`)) / n) * Math.PI * 2, r = r0 + random(`w${i}${f % 7}`) * 260, w = .012 + random(`q${i}`) * .02; return <polygon key={i} points={`${x + Math.cos(a) * r},${y + Math.sin(a) * r} ${x + Math.cos(a - w) * 1900},${y + Math.sin(a - w) * 1900} ${x + Math.cos(a + w) * 1900},${y + Math.sin(a + w) * 1900}`} fill={col} />; })}</g>;
};
export const Rayos: React.FC<{ x: number; y: number; col?: string; op?: number; r?: number }> = ({ x, y, col = "#ffe27a", op = .5, r = 1500 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) rotate(${f * .5})`} opacity={op}>{Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2; return <polygon key={i} points={`0,0 ${Math.cos(a) * r},${Math.sin(a) * r} ${Math.cos(a + .2) * r},${Math.sin(a + .2) * r}`} fill={col} />; })}</g>;
};
export const Confeti: React.FC<{ n?: number; cols?: string[]; t0?: number }> = ({ n = 70, cols = ["#0b8a4a", "#fff", "#d8232a", "#ffd21f"], t0 = 0 }) => {
  const f = useCurrentFrame() - t0;
  return <>{Array.from({ length: n }, (_, i) => { const v = 7 + random(`cv${i}`) * 9, y = ((random(`cy${i}`) * 2100 + f * v) % 2100) - 90, x = random(`cx${i}`) * 1120 - 20 + Math.sin(f / 12 + i) * 38; return <rect key={i} x={-9} y={-16} width={18 + random(`ct${i}`) * 12} height={30} rx={3} fill={cols[i % cols.length]} transform={`translate(${x} ${y}) rotate(${f * (5 + i % 7) + i * 40}) scale(1 ${Math.cos(f / 5 + i).toFixed(2)})`} />; })}</>;
};
export const Lluvia: React.FC<{ n?: number }> = ({ n = 70 }) => {
  const f = useCurrentFrame();
  return <g stroke="#d9ecff" strokeLinecap="round">{Array.from({ length: n }, (_, i) => { const v = 58 + random(`lv${i}`) * 40, y = ((random(`ly${i}`) * 2200 + f * v) % 2200) - 140, x = random(`lx${i}`) * 1300 - 60 - y * .12; return <path key={i} d={`M${x} ${y} l-13 ${70 + random(`lz${i}`) * 60}`} strokeWidth={2.5 + random(`lw${i}`) * 4} opacity={.28 + random(`lo${i}`) * .4} />; })}
    {Array.from({ length: 16 }, (_, i) => { const c = (f + i * 5) % 14, x = random(`sx${i}${Math.floor((f + i * 5) / 14)}`) * 1080, y = 1330 + random(`sy${i}${Math.floor((f + i * 5) / 14)}`) * 560; return <ellipse key={`s${i}`} cx={x} cy={y} rx={c * 3.4} ry={c * .9} fill="none" strokeWidth={3} opacity={.6 - c / 26} />; })}</g>;
};
export const Polvo: React.FC<{ n?: number; col?: string }> = ({ n = 26, col = "#ffe9b8" }) => {
  const f = useCurrentFrame();
  return <>{Array.from({ length: n }, (_, i) => <circle key={i} cx={(random(`px${i}`) * 1080 + Math.sin(f / 40 + i) * 40)} cy={((random(`py${i}`) * 1920 - f * (.5 + random(`pv${i}`))) % 1920 + 1920) % 1920} r={2 + random(`pr${i}`) * 5} fill={col} opacity={.16 + .3 * Math.abs(Math.sin(f / 26 + i))} />)}</>;
};
export const Estrella: React.FC<{ x: number; y: number; r: number; g?: number; col?: string }> = ({ x, y, r, g = 0, col = "#ffd21f" }) => <polygon transform={`translate(${x} ${y}) rotate(${g})`} points={Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i / 10) * Math.PI * 2, q = i % 2 ? r * .45 : r; return `${Math.cos(a) * q},${Math.sin(a) * q}`; }).join(" ")} fill={col} stroke={B} strokeWidth={r * .14} strokeLinejoin="round" />;
export const Brillo: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => <path transform={`translate(${x} ${y})`} d={`M0 ${-r} Q${r * .1} ${-r * .1} ${r} 0 Q${r * .1} ${r * .1} 0 ${r} Q${-r * .1} ${r * .1} ${-r} 0 Q${-r * .1} ${-r * .1} 0 ${-r} Z`} fill="#fff" />;
export const PapelPicado: React.FC<{ y: number }> = ({ y }) => {
  const f = useCurrentFrame();
  return <g><path d={`M-20 ${y} Q540 ${y + 120} 1100 ${y}`} fill="none" stroke={B} strokeWidth={6} />{Array.from({ length: 8 }, (_, i) => { const x = 10 + i * 136, yy = y + 118 * (1 - Math.pow((x + 60 - 540) / 560, 2)) * .97; return <g key={i} transform={`translate(${x} ${yy}) skewX(${Math.sin(f / 9 + i) * 7})`}><path d="M0 0 H122 V120 l-20 24 l-20 -24 l-21 24 l-20 -24 l-20 24 l-21 -24 Z" fill={["#e8308a", "#12a5a0", "#ffb20f", "#7a3fc4", "#0b8a4a"][i % 5]} stroke={B} strokeWidth={6} strokeLinejoin="round" /><g fill="#0008"><circle cx={61} cy={60} r={22} /><circle cx={24} cy={30} r={8} /><circle cx={98} cy={30} r={8} /><circle cx={24} cy={92} r={8} /><circle cx={98} cy={92} r={8} /></g></g>; })}</g>;
};
