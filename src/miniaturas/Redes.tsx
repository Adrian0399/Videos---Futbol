import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { useFuentes } from "../comun/cuento";
import { Actor, actua, type Animo, type Mano, type Pose, type Tipo } from "../v2/actor";
import { B, BalonG, Brillo, Letras, Rayos } from "../v2/cosas";

// Imágenes para redes sociales: foto de perfil (se recorta en círculo) y portadas.
const Lienzo: React.FC<{ w: number; h: number; children: React.ReactNode }> = ({ w, h, children }) => <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", inset: 0 }}>{children}</svg>;
const P = (p: Partial<Pose>) => actua(0, [[0, p]]);

export const Perfil: React.FC<{ nombre: boolean }> = ({ nombre }) => {
  useFuentes();
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 42%, #2f7bd0, #163a73 55%, #0a1a3a)" }}>
      <Lienzo w={1080} h={1080}>
        <g opacity={.9}><Rayos x={540} y={480} col="#ffffff" op={.13} /></g>
        <circle cx={540} cy={540} r={512} fill="none" stroke="#ffd21f" strokeWidth={26} />
        <Actor x={nombre ? 590 : 612} y={nombre ? 1905 : 2090} alto={nombre ? 1830 : 2000} sombra={false} animo="picaro" luz="#ffd21f" manoI="apunta"
          pose={P({ mi: [nombre ? 40 : 70, 850], ri: -4, cab: 3, giro: -.15, mx: .1 })} enManoI={<g transform="translate(-22 -365)"><BalonG r={160} rx={.35} ry={.2} /></g>} />
        {nombre && <><path d="M-40 838 Q540 760 1120 838 V1120 H-40 Z" fill="#0f2650" /><path d="M-40 838 Q540 760 1120 838" fill="none" stroke="#ffd21f" strokeWidth={16} />
          <Letras x={540} y={880} t="KAIBIL" s={152} libre col2="#d8232a" /><Letras x={540} y={986} t="FOOTBALL" s={78} libre col="#fff" col2="#d8232a" /></>}
      </Lienzo>
    </AbsoluteFill>
  );
};

type Quien = { tipo: Tipo; x: number; y: number; alto: number; animo: Animo; pose: Partial<Pose>; mi?: Mano; md?: Mano; boca?: number; flip?: boolean };
/** Elenco en unidades de la portada: x desde el centro del plátano, medidas para un protagonista de 1000 px. */
const ELENCO: Quien[] = [
  { tipo: "cronista", x: -590, y: 0, alto: 830, animo: "risa", boca: .8, mi: "puno", pose: { mi: [40, 520], ri: -10, cab: -5 } },
  { tipo: "disenador", x: 520, y: -6, alto: 830, animo: "picaro", md: "pulgar", pose: { md: [900, 900], rd: 10, cab: 4 } },
  { tipo: "abuelo", x: -345, y: 26, alto: 850, animo: "enojado", pose: { cab: 4, mx: .5 } },
  { tipo: "retro", x: 285, y: 26, alto: 870, animo: "sorpresa", pose: { cab: -4, mx: -.6 } },
];
export const Portada: React.FC<{ w: number; h: number; cx: number; piso: number; prota: number; tx: number; ty: number; ts: number; zoom?: number; oy?: number }> = ({ w, h, cx, piso, prota, tx, ty, ts, zoom = 1.06, oy = 0 }) => {
  useFuentes();
  const k = prota / 1000;
  return (
    <AbsoluteFill style={{ background: "#0a1a3a", overflow: "hidden" }}>
      <Img src={staticFile("v2/fondos/portada.png")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", transform: `translateY(${oy}px) scale(${zoom})`, filter: "blur(3px) brightness(1.2)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(8,16,40,.7), rgba(8,16,40,.32) 42%, transparent 60%)" }} />
      <Lienzo w={w} h={h}>
        <Rayos x={cx} y={piso - prota * .62} op={.07} r={w} col="#fff" />
        {ELENCO.map((q) => <Actor key={q.tipo} tipo={q.tipo} x={cx + q.x * k} y={piso + q.y * k} alto={q.alto * k} animo={q.animo} boca={q.boca} manoI={q.mi} manoD={q.md} flip={q.flip} pose={P(q.pose)} luz="#ffb75a" />)}
        <Actor x={cx} y={piso + 62 * k} alto={prota} animo="picaro" luz="#ffd21f" manoI="apunta" manoD="puno" pose={P({ mi: [60, 560], ri: 4, md: [800, 1310], rd: 170, cab: 2 })} enManoI={<g transform="translate(-22 -400)"><BalonG r={195} rx={.35} ry={.2} /></g>} />
        <Actor tipo="morro" x={cx + 165 * k} y={piso + 96 * k} alto={560 * k} animo="feliz" boca={.55} manoD="abierta" pose={P({ md: [960, 560], rd: 18, cab: 5 })} luz="#ffb75a" semilla={3} />
        <Letras x={tx} y={ty} t="KAIBIL" s={ts} g={-3} libre col2="#d8232a" /><Letras x={tx} y={ty + ts * .86} t="FOOTBALL" s={ts * .7} g={-3} libre col="#fff" col2="#d8232a" />
        <g transform={`translate(${tx} ${ty + ts * 1.62}) rotate(-3)`}><rect x={-ts * 2.05} y={-ts * .24} width={ts * 4.1} height={ts * .48} rx={ts * .14} fill="#ffd21f" stroke={B} strokeWidth={ts * .05} />
          <text textAnchor="middle" y={ts * .078} fontFamily="Montserrat" fontWeight={900} fontSize={ts * .212} fill={B}>HISTORIAS DEL FUT, SIN FILTRO</text></g>
        {[[-1.9, -.72], [1.95, -.5], [-2.2, 1.0]].map(([a, b], i) => <Brillo key={i} x={tx + a * ts} y={ty + b * ts} r={ts * .2} />)}
      </Lienzo>
    </AbsoluteFill>
  );
};
