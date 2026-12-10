import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import datos from "../datos/01e-balon-blanco-negro-v3.json";
import vol from "../datos/01e-balon-blanco-negro-v3-vol.json";
import type { DefShort } from "../comun/tipos";
import { Balon } from "../comun/Balon";
import { Bocadillo, Confeti, En, interp } from "../comun/piezas";
import { Portal } from "../comun/escenario";
import { Pop, escena, ya } from "../comun/kit";
import { Mono, NarradorCtx, Nota, Pintado, Polvo, Vineta, type PropsMono } from "../comun/cuento";
import { PartidoMini, Satelite, Tele } from "./01-balon-telstar";
import { BalonCuero, GanchoRopa, Microfono } from "./01c-balon-blanco-negro";

// Reel 1h: «Por qué el balón es blanco y negro», misma voz que 1e, con el estilo de la referencia:
// fondos pintados (FLUX), muñecos de cabeza redonda que hablan, notas a mano, polvo flotando y subtítulos chicos.
const SX = 600, SY = 840, SR = 230;
const useBoca = () => Math.min(1, (vol as number[])[useCurrentFrame()] ?? 0);

const COMPA: PropsMono = { ropa: "#2a9d8f", bufanda: "#e9c46a", sombrero: "gorra", colorSombrero: "#1d3557", bigote: true };
const ABUELO: PropsMono = { ropa: "#6d4c41", sombrero: "bombin", colorSombrero: "#2b2b2b", bigote: true, lentes: true, piel: "#f1e4dc" };
const CRONISTA: PropsMono = { ropa: "#1d3557", corbata: true, bigote: true, sombrero: "pelo" };
const JEFE: PropsMono = { ropa: "#222", corbata: true, lentes: true, sombrero: "pelo" };
const MORRO: PropsMono = { ropa: "#e63946", sombrero: "pelo" };
const VIEJO: PropsMono = { ropa: "#b5651d", sombrero: "gorra", colorSombrero: "#6d4c41", bigote: true };

/** Muñeco que habla con la voz. */
const Habla: React.FC<PropsMono> = (p) => { const b = useBoca(); const narra = React.useContext(NarradorCtx); return <Mono {...p} boca={narra ? 0 : b} />; };
/** Capa común: fondo pintado + lo de la escena + polvo + viñeta. */
const Capa: React.FC<{ k: string; f: number; blur?: number; gris?: number; zoom?: number; ox?: number; oy?: number; children: React.ReactNode }> = ({ k, f, blur, gris, zoom, ox, oy, children }) => (
  <AbsoluteFill style={{ filter: gris ? `grayscale(${gris})` : undefined }}>
    <Pintado k={k} f={f} blur={blur} gris={gris} zoom={zoom} ox={ox} oy={oy} />
    {children}
    <Polvo />
    <Vineta />
  </AbsoluteFill>
);
const N: React.FC<{ x: number; y: number; w?: string | number; g?: number; size?: number; color?: string; children: React.ReactNode }> = ({ x, y, w, g = -6, size, color, children }) => (
  <Pop x={x} y={y} w={w} g={g}><Nota size={size} color={color}>{children}</Nota></Pop>
);

// 1) El balón de fut es blanco y negro por culpa de la tele de tu abuelito, wey. No mames.  (f = 0 quieto: bucle)
const E01 = escena(({ f }) => (
  <Capa k="sala" f={f} blur={3}>
    <Pop x={300} y={1180} fijo><Habla alto={640} {...COMPA} brazoI={235} brazoD={-10} /></Pop>
    <Pop x={880} y={1180} fijo><Mono alto={460} {...ABUELO} animo="feliz" /></Pop>
    <Pop x={SX} y={SY} fijo><Balon size={SR * 1.5} ry={0.4} rx={0.3} /></Pop>
    <N x={760} y={360} w="abuelito" size={96} g={8}>{"culpa del\nabuelito"}</N>
  </Capa>
));

// 2) Sí, cabrón, esa caja de muerto de bulbos
const E02 = escena(({ f }) => (
  <Capa k="sala" f={f} zoom={1.3} oy={60} blur={7}>
    <Pop x={540} y={760} s={0.95}><Tele f={f}><PartidoMini f={f} /></Tele></Pop>
    <N x={540} y={300} w="muerto" size={96}>caja de muerto</N>
    <N x={800} y={1080} w="bulbos" g={6}>…de bulbos</N>
  </Capa>
));

// 3) a la que le tenías que poner un pinche gancho de ropa como antena para que agarrara señal.
const E03 = escena(({ f, t }) => {
  const senal = ya(f, t("señal"));
  return (
    <Capa k="sala" f={f} zoom={1.2} blur={6}>
      <Pop x={420} y={760} s={0.7}><Tele f={f}>{senal ? <PartidoMini f={f} /> : <AbsoluteFill style={{ background: `repeating-linear-gradient(${f * 37}deg,#888 0 3px,#ddd 3px 6px)` }} />}</Tele></Pop>
      <En x={420 + (senal ? 0 : Math.sin(f / 4) * 30)} y={420} giro={senal ? 0 : Math.sin(f / 3) * 15}><GanchoRopa w={260} /></En>
      <Pop x={860} y={1080}><Habla alto={500} {...ABUELO} animo={senal ? "feliz" : "enojado"} brazoI={senal ? 240 : 200} /></Pop>
      <N x={420} y={250} w="gancho">gancho de ropa = antena</N>
      {senal && <N x={420} y={1080} w="señal" size={100} color="#ffd60a">¡señal!</N>}
    </Capa>
  );
});

// 4) Agárrate, que ahí te va el chisme.
const E04 = escena(({ f }) => (
  <Capa k="sala" f={f} blur={8}>
    <Pop x={540} y={1250}><Habla alto={1100} {...COMPA} animo="feliz" brazoI={250} /></Pop>
    <N x={800} y={330} w="chisme" size={110} g={8}>el chisme…</N>
  </Capa>
));

// 5) Antes, los balones eran cafés, de puro cuero tieso y con unas agujetas bien culeras.
const E05 = escena(({ f }) => (
  <Capa k="cuero" f={f} blur={2}>
    <Pop x={540} y={720}><BalonCuero size={520} giro={Math.sin(f / 12) * 6} /></Pop>
    <N x={300} y={300} w="cafés" g={-8}>cafés</N>
    <N x={780} y={340} w="tieso" g={6}>cuero tieso</N>
    <N x={540} y={1080} w="agujetas" size={90}>¡con agujetas!</N>
  </Capa>
));

// 6) ¡Una mentada de madre!
const E06 = escena(({ f }) => (
  <Capa k="cuero" f={f} blur={6}>
    <Pop x={540} y={1150}><div style={{ transform: `rotate(${Math.sin(f / 1.5) * 3}deg)` }}><Habla alto={760} {...VIEJO} animo="enojado" brazoI={230} /></div></Pop>
    <Pop x={540} y={330} w="mentada"><Bocadillo size={100}>#$%&@!</Bocadillo></Pop>
  </Capa>
));

// 7) Si llovía, esa madre absorbía agua como esponja;
const E07 = escena(({ f, dur }) => (
  <Capa k="lluvia" f={f}>
    {Array.from({ length: 40 }, (_, i) => <div key={i} style={{ position: "absolute", left: (i * 97) % 1080, top: ((f * 26 + i * 211) % 2000) - 80, width: 4, height: 60, background: "rgba(220,235,255,0.5)", transform: "rotate(12deg)" }} />)}
    <Pop x={540} y={700} s={interp(f, [0, dur], [0.8, 1.15])}><BalonCuero size={440} gotas f={f} /></Pop>
    <N x={540} y={300} w="llovía">si llovía…</N>
    <N x={540} y={1090} w="esponja" size={100} color="#bde0fe">¡como esponja!</N>
  </Capa>
));

// 8) lo cabeceabas y quedabas viendo estrellitas, todo pendejo.
const E08 = escena(({ f, t }) => {
  const tE = t("estrellitas");
  return (
    <Capa k="lluvia" f={f} blur={5}>
      <Pop x={540} y={1180}><Mono alto={820} {...VIEJO} animo={ya(f, tE) ? "mareado" : "sorpresa"} boca={ya(f, tE) ? 0.4 : 0} /></Pop>
      {!ya(f, tE) && <En x={interp(f, [0, Math.max(8, tE)], [1100, 560])} y={interp(f, [0, Math.max(8, tE)], [200, 560])}><BalonCuero size={170} /></En>}
      {ya(f, tE) && Array.from({ length: 5 }, (_, i) => { const a = f / 6 + (i / 5) * Math.PI * 2; return <En key={i} x={540 + Math.cos(a) * 220} y={500 + Math.sin(a) * 60}><Nota size={90} color="#ffd60a">★</Nota></En>; })}
      <N x={540} y={250} w="estrellitas" size={96}>viendo estrellitas</N>
    </Capa>
  );
});

// 9) Pero llega 1970, y se arma el Mundial aquí, en México. ¡A huevo!
const E09 = escena(({ f }) => (
  <Capa k="estadio" f={f} blur={2}>
    <Confeti f={f} colores={["#0b8a3e", "#fff", "#d62828", "#ffd60a"]} />
    <N x={540} y={420} w="1970" size={220} color="#ffd60a" g={-4}>1970</N>
    <N x={540} y={620} w="méxico" size={110}>¡en México!</N>
    <Pop x={540} y={1180}><Habla alto={600} {...COMPA} animo="feliz" brazoI={250} brazoD={-70} /></Pop>
  </Capa>
));

// 10) El primer Mundial transmitido en vivo y a todo color.
const E10 = escena(({ f, t }) => (
  <Capa k="cabina" f={f} blur={3}>
    <Pop x={540} y={700} s={0.9}>
      <div style={{ width: 820, height: 620, borderRadius: 40, border: "16px solid #111", overflow: "hidden", display: "flex", boxShadow: "0 30px 40px rgba(0,0,0,0.5)" }}>
        {ya(f, t("color")) ? ["#fff", "#ffd60a", "#00d4ff", "#00c853", "#ff3dc8", "#ff1744", "#2962ff"].map((c) => <div key={c} style={{ flex: 1, background: c }} />) : <div style={{ position: "relative", flex: 1 }}><PartidoMini f={f} balonUnColor={false} /></div>}
      </div>
    </Pop>
    <N x={280} y={280} w="vivo" color="#ff6b6b">● en vivo</N>
    <N x={760} y={300} w="color" size={110} color="#ffd60a" g={6}>¡a color!</N>
  </Capa>
));

// 11) ¿El pedo? Que en ese entonces casi nadie tenía varo
const E11 = escena(({ f, t }) => (
  <Capa k="tienda" f={f} blur={3}>
    <Pop x={540} y={1180}><Habla alto={700} {...COMPA} animo={ya(f, t("varo")) ? "triste" : "sorpresa"} brazoI={150} brazoD={30} /></Pop>
    <N x={540} y={300} w="pedo" size={100}>¿el pedo?</N>
    <N x={760} y={560} w="varo" size={110} color="#ff6b6b" g={8}>sin varo</N>
  </Capa>
));

// 12) para comprarse una tele a color, no mames.
const E12 = escena(({ f }) => (
  <Capa k="tienda" f={f} zoom={1.25} blur={5}>
    <N x={540} y={360} w="color" size={120} color="#ffd60a">$$$</N>
    <N x={540} y={1060} w="mames" size={96}>tele a color = un lujo</N>
  </Capa>
));

// 13) La banda lo veía en blanco y negro, y en esas pantallas todo era una plasta gris:
const E13 = escena(({ f, t }) => (
  <Capa k="sala" f={f} blur={5} gris={interp(f, [0, Math.max(8, t("gris"))], [0.3, 1])}>
    <Pop x={540} y={640} s={0.7}><Tele f={f}><PartidoMini f={f} /></Tele></Pop>
    <Pop x={260} y={1150}><Mono alto={440} {...COMPA} animo="normal" /></Pop>
    <Pop x={820} y={1150}><Mono alto={420} {...ABUELO} animo="normal" /></Pop>
    <N x={540} y={250} w="plasta" size={100}>una plasta gris</N>
  </Capa>
));

// 14) pasto gris, cabrones grises corriendo…
const E14 = escena(({ f }) => (
  <Capa k="estadio" f={f} gris={1} blur={1}>
    {[0, 1, 2, 3].map((i) => <En key={i} x={((i * 300 + f * 7) % 1400) - 160} y={1100 + (i % 2) * 60}><Mono alto={360} ropa={i % 2 ? "#d62828" : "#0b8a3e"} animo="sorpresa" paso={f / 2 + i} /></En>)}
    <N x={300} y={300} w="pasto">pasto gris</N>
    <N x={740} y={460} w="grises" g={6}>cabrones grises</N>
  </Capa>
));

// 15) y un balón café que ni se distinguía, wey. ¡Qué pinche coraje!
const E15 = escena(({ f, t }) => (
  <Capa k="sala" f={f} gris={1} zoom={1.35} blur={7}>
    <Pop x={540} y={700}><Tele f={f}><PartidoMini f={f} opacidadBalon={interp(f, [t("balón"), t("balón") + 14], [1, 0.1])} /></Tele></Pop>
    <N x={540} y={280} w="balón" size={110}>¿y el balón?</N>
    <N x={540} y={1100} w="coraje" size={100} color="#ff6b6b">¡qué coraje!</N>
  </Capa>
));

// 16) El cronista gritaba "¡Gooool!"
const E16 = escena(({ f, t }) => {
  const tG = Math.max(t("gooool"), t("gol"), 6);
  return (
    <Capa k="cabina" f={f} blur={5}>
      <Pop x={520} y={1220}><Habla alto={900} {...CRONISTA} animo="feliz" brazoI={250} /></Pop>
      <Pop x={820} y={760} g={-15}><Microfono /></Pop>
      <N x={540} y={300} w={tG} size={150} color="#ffd60a" g={-5}>{`¡G${"O".repeat(Math.min(8, 2 + Math.max(0, Math.floor((f - tG) / 3))))}L!`}</N>
    </Capa>
  );
});

// 17) y tú en tu sala: "¿Cuál gol, cabrón, si no se ve ni madres?".
const E17 = escena(({ f, t }) => (
  <Capa k="sala" f={f} gris={0.85} blur={4}>
    <Pop x={540} y={1240}><div style={{ transform: `rotate(${ya(f, t("madres")) ? Math.sin(f / 2) * 3 : 0}deg)` }}><Habla alto={1000} {...COMPA} animo="enojado" sudor brazoI={230} brazoD={-50} /></div></Pop>
    <Pop x={540} y={300} w="cuál"><Bocadillo size={80}>¿Cuál gol?</Bocadillo></Pop>
    <N x={780} y={560} w="madres" color="#ff6b6b" g={8}>¡ni madres!</N>
  </Capa>
));

// 18) Entonces Adidas se puso verga
const E18 = escena(({ f, t }) => (
  <Capa k="oficina" f={f} blur={3}>
    <Pop x={540} y={1200}><Habla alto={820} {...JEFE} animo={ya(f, t("verga")) ? "feliz" : "normal"} brazoI={ya(f, t("verga")) ? 260 : 200} brazoD={ya(f, t("verga")) ? -80 : -20} /></Pop>
    <N x={540} y={300} w="adidas" size={110}>Adidas</N>
    <N x={540} y={470} w="verga" size={100} color="#ffd60a" g={5}>se puso verga</N>
  </Capa>
));

// 19) y se aventó un diseño bien pasado de lanza: el Telstar.
const E19 = escena(({ f }) => (
  <Capa k="taller" f={f} blur={2}>
    <Pop x={540} y={720} w="diseño"><Balon size={480} ry={f * 0.05} rx={0.3} /></Pop>
    <N x={540} y={280} w="lanza" size={100} color="#ffd60a">pasado de lanza</N>
    <N x={540} y={1090} w="telstar" size={130}>Telstar</N>
  </Capa>
));

// 20) Doce pentágonos negros y veinte hexágonos blancos.
const E20 = escena(({ f }) => (
  <Capa k="taller" f={f} zoom={1.2} blur={5}>
    <Pop x={540} y={700}><Balon size={560} ry={f * 0.04} rx={0.3} /></Pop>
    <N x={290} y={300} w="doce" size={100} g={-8}>12 ⬟ negros</N>
    <N x={780} y={1090} w="veinte" size={100} g={6}>20 ⬢ blancos</N>
  </Capa>
));

// 21) Treinta y dos gajos cosidos a mano para armar una esfera casi perfecta.
const E21 = escena(({ f, t }) => (
  <Capa k="taller" f={f} blur={2}>
    <Pop x={540} y={720}><Balon size={460} ry={f * 0.03} rx={0.3} /></Pop>
    <En x={540 + Math.cos(f / 6) * 250} y={720 + Math.sin(f / 6) * 250} giro={f * 4}><Nota size={90}>🪡</Nota></En>
    <N x={540} y={280} w="treinta" size={110}>32 gajos a mano</N>
    <N x={540} y={1090} w="esfera" color="#ffd60a">casi perfecta</N>
    {ya(f, t("esfera")) && null}
  </Capa>
));

// 22) ¿El resultado? En las teles viejitas por fin resaltaba el balón bien cabrón.
const E22 = escena(({ f, t }) => (
  <Capa k="sala" f={f} gris={0.6} blur={6}>
    <Pop x={420} y={680} s={0.75}><Tele f={f}><PartidoMini f={f} balonUnColor={false} /></Tele></Pop>
    <Pop x={870} y={1120}><Habla alto={480} {...ABUELO} animo={ya(f, t("resaltaba")) ? "feliz" : "normal"} brazoI={250} /></Pop>
    <N x={420} y={260} w="resultado">¿el resultado?</N>
    <N x={420} y={1080} w="resaltaba" size={110} color="#ffd60a">¡por fin se ve!</N>
  </Capa>
));

// 23) ¿Y el nombrecito? Se lo fusilaron sin pena
const E23 = escena(({ f }) => (
  <Capa k="espacio" f={f}>
    <Pop x={540} y={700}><Balon size={440} ry={f * 0.05} rx={0.3} /></Pop>
    <N x={540} y={300} w="nombrecito" size={110}>¿y el nombrecito?</N>
    <N x={540} y={1080} w="fusilaron" color="#ff6b6b">se lo chingaron 👀</N>
  </Capa>
));

// 24) a un satélite espacial que mandaban para las transmisiones de tele,
const E24 = escena(({ f }) => {
  const a = f / 30;
  return (
    <Capa k="espacio" f={f}>
      <En x={540 + Math.cos(a) * 280} y={620 + Math.sin(a) * 100}><Satelite f={f} size={240} /></En>
      <N x={540} y={300} w="satélite" size={110}>satélite Telstar</N>
      <N x={540} y={1060} w="tele">transmisiones de tele 📡</N>
    </Capa>
  );
});

// 25) porque el pinche aparato tenía paneles igualitos al balón.
const E25 = escena(({ f }) => (
  <Capa k="espacio" f={f} zoom={1.15}>
    <Pop x={300} y={700}><Satelite f={f} size={260} /></Pop>
    <N x={540} y={700} w="igualitos" size={150} color="#ffd60a">=</N>
    <Pop x={790} y={720} w="balón"><Balon size={300} ry={f * 0.05} rx={0.3} /></Pop>
    <N x={540} y={300} w="igualitos" size={110}>¡igualitos!</N>
  </Capa>
));

// 26) A la raza le mamó tanto el diseño que se volvió el estándar mundial.
const E26 = escena(({ f }) => (
  <Capa k="barrio" f={f} blur={2}>
    {[0, 1, 2].map((i) => <Pop key={i} x={220 + i * 320} y={1150} w={i * 4}><Habla alto={420} {...MORRO} ropa={["#e63946", "#3a86ff", "#2a9d8f"][i]} animo="feliz" brazoI={240} /></Pop>)}
    <En x={540 + Math.sin(f / 7) * 280} y={760 - Math.abs(Math.sin(f / 5)) * 200}><Balon size={160} ry={f * 0.2} /></En>
    <N x={540} y={300} w="mamó" size={100}>a la raza le mamó</N>
    <N x={540} y={470} w="mundial" color="#ffd60a">estándar mundial</N>
  </Capa>
));

// 27) Por eso hoy, cuando un morrito dibuja un balón, le pone sus manchas negras de cajón.
const E27 = escena(({ f, t }) => {
  const p = interp(f, [t("dibuja"), t("manchas") + 10], [0, 1]);
  return (
    <Capa k="salon" f={f} blur={3}>
      <Pop x={540} y={640}>
        <div style={{ width: 620, height: 520, background: "#fdf8e7", border: "6px solid #333", borderRadius: 10, backgroundImage: "linear-gradient(transparent 46px, #a9c6ec 46px, #a9c6ec 49px, transparent 49px)", backgroundSize: "100% 50px", display: "flex", alignItems: "center", justifyContent: "center", transform: "rotate(-3deg)" }}>
          <svg width={360} height={360} viewBox="0 0 100 100"><circle cx={50} cy={50} r={44} fill="none" stroke="#1b1b1b" strokeWidth={4} strokeDasharray="280" strokeDashoffset={280 * (1 - Math.min(1, p * 2))} />
            {p > 0.5 && <polygon points="50,34 64,44 59,61 41,61 36,44" fill="#1b1b1b" opacity={(p - 0.5) * 2} />}</svg>
        </div>
      </Pop>
      <Pop x={850} y={1180}><Habla alto={460} {...MORRO} animo="feliz" brazoI={210} /></Pop>
      <N x={540} y={1070} w="cajón" color="#ffd60a">de cajón</N>
    </Capa>
  );
});

// 28) Así que la próxima vez que un mamador te pregunte por qué el balón es así, dile que...  (y vuelve al inicio)
const E28 = escena(({ f, dur, frase }) => (
  <Capa k="salon" f={f} blur={7}>
    <Pop x={540} y={1250}><Habla alto={1050} {...COMPA} animo="feliz" brazoI={250} /></Pop>
    <N x={540} y={300} w="mamador" size={100}>si un mamador te pregunta…</N>
    <Pop x={540} y={480}><div style={{ fontFamily: "Montserrat", fontWeight: 800, fontSize: 44, color: "#ffd60a", background: "#111", padding: "14px 30px", borderRadius: 999, border: "5px solid #000", whiteSpace: "nowrap" }}>JOTO EL QUE NO DÉ LIKE</div></Pop>
    <Portal f={f} desde={dur - 26} Primera={E01} frase={frase} x={SX} y={SY} r={SR} />
  </Capa>
));

export const balonCuento: DefShort = {
  datos,
  idComp: "01h-balon-cuento",
  musica: "musica.mp3",
  subtitulos: "cuento",
  bucle: { x: SX, y: SY, r: SR, frames: 12 },
  escenas: {
    gancho: E01, bulbos: E02, antena: E03, chisme: E04, cafes: E05, mentada: E06, esponja: E07, cabezazo: E08, mundial: E09,
    colores: E10, varo: E11, nadie: E12, gris: E13, grises: E14, perdido: E15, gol: E16, sala: E17, adidas: E18, invento: E19,
    telstar: E20, parches: E21, clarito: E22, nombre: E23, espacio: E24, satelite: E25, raza: E26, dibujas: E27, final: E28,
  },
};


// Reel 1i: igual que 1h, narrado por el personaje de la marca (plátano) abajo a la izquierda.
export const balonPlatano: DefShort = { ...balonCuento, idComp: "01i-balon-platano", avatar: { personaje: "platano", vol: vol as number[] } };
