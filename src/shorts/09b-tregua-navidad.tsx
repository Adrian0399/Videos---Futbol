import React from "react";
import datos from "../datos/09b-tregua-navidad-v3.json";
import type { DefShort } from "../comun/tipos";
import { Bocadillo, Confeti, En, Texto, interp } from "../comun/piezas";
import { Bandera, Portal, Sello, Vapor } from "../comun/escenario";
import { Balon } from "../comun/Balon";
import { Big, Bg, Gente, Lbl, Pop, escena, ya } from "../comun/kit";
import { Alambre, Arbolito, Calendario, Celular, Inodoro, Manos, Monumento, Nieve, Notas, Pum, Rata, Regalo, Trinchera, Vela, XRoja } from "../comun/dibujos";

// Reel 9b: «La cascarita en plena guerra» (guion del usuario, 90 s). Una escena por frase (~3.5 s).
const SX = 540, SY = 620, SR = 360;
type Cara = "normal" | "enojado" | "sorpresa" | "risa";
type PS = { size?: number; cara?: Cara; brazo?: number; paso?: number; gorro?: boolean };
const Ingles: React.FC<PS> = ({ size = 240, cara = "normal", brazo, paso, gorro }) =>
  <Gente size={size} color="#6b7f3a" short="#4a5a28" cara={cara} brazo={brazo} paso={paso} acc={[gorro ? "gorro-navidad" : "casco-ingles"]} />;
const Aleman: React.FC<PS> = ({ size = 240, cara = "normal", brazo, paso, gorro }) =>
  <Gente size={size} color="#5a5f66" short="#3a3f44" cara={cara} brazo={brazo} paso={paso} acc={[gorro ? "gorro-navidad" : "casco-aleman"]} />;
const Noche: React.FC = () => (
  <>
    <Bg a="#1b263b" b="#05080f" />
    <div style={{ position: "absolute", left: 780, top: 220, width: 150, height: 150, borderRadius: "50%", background: "#f1faee", boxShadow: "0 0 80px #fff" }} />
  </>
);

// 1) Imagínate estar en plena guerra, con el enemigo a menos de cien metros,  (f = 0 quieto: bucle)
const E01 = escena(() => (
  <>
    <Bg a="#8d99ae" b="#2b2d42" />
    <Trinchera top={980} />
    <Pop x={230} y={720} fijo><Ingles size={260} cara="sorpresa" /></Pop>
    <Pop x={850} y={720} fijo><Aleman size={260} cara="enojado" brazo={170} /></Pop>
    <Pop x={SX} y={SY} fijo><Balon size={260} ry={0.4} rx={0.3} /></Pop>
    <Lbl x={540} y={200} w="guerra" fondo="#fff">En plena guerra</Lbl>
    <Lbl x={540} y={860} w="metros" fondo="#ffd60a" size={46}>⟵ 100 m ⟶</Lbl>
  </>
));

// 2) y que en lugar de soltarte un plomazo… te invite a echar la cascarita.
const E02 = escena(({ f, t }) => (
  <>
    <Bg a="#8d99ae" b="#2b2d42" />
    <Trinchera top={980} />
    <Pop x={300} y={720}><Ingles size={260} cara="sorpresa" /></Pop>
    <Pop x={780} y={720}><Aleman size={260} cara="risa" brazo={150} /></Pop>
    {!ya(f, t("invite")) && <><Pop x={540} y={360} w="plomazo"><Pum size={280} /></Pop><Pop x={540} y={360} w={t("plomazo") + 8}><XRoja size={260} /></Pop></>}
    {ya(f, t("invite")) && <><Pop x={640} y={330} w="invite"><Bocadillo size={60} cola="der">¿Una cascarita?</Bocadillo></Pop><Pop x={900} y={560} w="invite"><Balon size={150} ry={f * 0.1} /></Pop></>}
  </>
));

// 3) No mames. Año 1914, Primera Guerra Mundial.
const E03 = escena(({ f, t }) => (
  <>
    <Bg a="#6c584c" b="#2b2118" />
    {!ya(f, t("1914")) && <Big x={540} y={640} size={190}>¡No mames!</Big>}
    {ya(f, t("1914")) && <Pop x={540} y={600} w="1914"><Calendario arriba="Año" abajo="1914" w={460} /></Pop>}
    <Lbl x={540} y={1030} w="primera" fondo="#fff" size={46}>Primera Guerra Mundial</Lbl>
  </>
));

// 4) Ingleses y alemanes atorados en unas trincheras llenas de lodo, ratas,
const E04 = escena(({ f, t }) => (
  <>
    <Bg a="#8d99ae" b="#2b2d42" />
    <Pop x={280} y={820}><Ingles size={220} cara="enojado" /></Pop>
    <Pop x={800} y={820} w="alemanes"><Aleman size={220} cara="enojado" /></Pop>
    <Trinchera top={940} />
    {ya(f, t("ratas")) && [0, 1, 2].map((i) => <En key={i} x={interp(f, [t("ratas") + i * 4, t("ratas") + 60 + i * 4], [-150, 1200])} y={1010 + i * 20}><Rata w={170} paso={f / 2} /></En>)}
    <Lbl x={300} y={200} w="lodo" fondo="#6b4a26" color="#fff" g={-5}>Lodo</Lbl>
    <Lbl x={780} y={320} w="ratas" fondo="#fff" g={5}>🐀 Ratas</Lbl>
    <Lbl x={540} y={480} w="trincheras" fondo="#ffd60a" size={46}>Trincheras</Lbl>
  </>
));

// 5) piojos y un frío de la verga. ¡Ni un pinche baño tenían, wey!
const E05 = escena(({ f, t }) => (
  <>
    <Bg a="#a8dadc" b="#1d3557" />
    <Nieve f={f} />
    {!ya(f, t("baño")) && <Pop x={540} y={720}><div style={{ transform: `translateX(${Math.sin(f * 1.5) * 6}px)` }}><Ingles size={300} cara="sorpresa" /></div></Pop>}
    {!ya(f, t("baño")) && <Big x={540} y={240} w="frío" color="#bde0fe" size={120}>¡Frío de la verga!</Big>}
    <Lbl x={820} y={420} w="piojos" fondo="#fff" g={8}>🪳 Piojos</Lbl>
    {ya(f, t("baño")) && <><Pop x={540} y={640} w="baño"><Inodoro size={380} /></Pop><Pop x={540} y={640} w={t("baño") + 6} fuerte><XRoja size={440} /></Pop><Big x={540} y={240} w="baño" size={120}>¡Ni un baño!</Big></>}
  </>
));

// 6) Llega la Nochebuena.
const E06 = escena(({ f }) => (
  <>
    <Noche />
    <Nieve f={f} n={30} />
    <Big x={540} y={620} size={170} color="#fff">Nochebuena</Big>
    <Big x={540} y={820} size={120}>⭐</Big>
  </>
));

// 7) Del lado alemán empiezan a poner arbolitos con velas y a cantar Noche de Paz.
const E07 = escena(({ f, t }) => (
  <>
    <Noche />
    {[0, 1, 2].map((i) => <Pop key={i} x={220 + i * 320} y={760} w={t("arbolitos") + i * 4}><Arbolito f={f} h={300} /></Pop>)}
    <Trinchera top={960} />
    {ya(f, t("cantar")) && <Notas f={f} x={540} y={600} />}
    <Lbl x={540} y={200} w="alemán" fondo="#fff">Lado alemán</Lbl>
    <Big x={540} y={380} w="paz" color="#fff" size={110}>♪ Noche de Paz ♪</Big>
  </>
));

// 8) Los ingleses, bien sacados de onda, en vez de agarrarlos a balazos…
const E08 = escena(() => (
  <>
    <Noche />
    <Pop x={540} y={760}><Ingles size={320} cara="sorpresa" /></Pop>
    <Pop x={560} y={330} w="onda"><Bocadillo size={66}>¿Qué pedo?</Bocadillo></Pop>
    <Lbl x={540} y={1040} w="ingleses" fondo="#ffd60a">Los ingleses</Lbl>
  </>
));

// 9) se ponen a cantar también. Al otro día, en plena Navidad,
const E09 = escena(({ f, t }) => (
  <>
    {!ya(f, t("navidad")) ? <Noche /> : <Bg a="#e5e5e5" b="#8d99ae" />}
    {!ya(f, t("navidad")) && <><Pop x={300} y={760}><Ingles size={260} cara="risa" /></Pop><Pop x={780} y={760}><Aleman size={260} cara="risa" /></Pop><Notas f={f} x={540} y={540} n={6} /><Big x={540} y={220} w="cantar" color="#fff" size={120}>¡Cantan también!</Big></>}
    {ya(f, t("navidad")) && <><Nieve f={f} n={30} /><Pop x={540} y={620} w="navidad"><Calendario arriba="Navidad" abajo="25" w={440} /></Pop></>}
  </>
));

// 10) unos cabrones con huevos asoman la cabeza…
const E10 = escena(({ f, dur }) => (
  <>
    <Bg a="#e5e5e5" b="#8d99ae" />
    <En x={540} y={interp(f, [0, dur * 0.7], [1150, 830])}><Ingles size={300} cara="sorpresa" /></En>
    <Trinchera top={960} />
    <Big x={540} y={230} w="huevos" size={130}>¡Con huevos!</Big>
  </>
));

// 11) y nadie dispara. Salen todos a la tierra de nadie,
const E11 = escena(({ f, t }) => {
  const tS = t("salen");
  return (
    <>
      <Bg a="#e5e5e5" b="#8d99ae" />
      <Alambre y={980} />
      {[0, 1].map((i) => <En key={i} x={interp(f, [tS, tS + 60], [-60 - i * 160, 340 - i * 170])} y={760}><Ingles size={220} cara="risa" paso={f / 3 + i} /></En>)}
      {[0, 1].map((i) => <En key={i} x={interp(f, [tS, tS + 60], [1140 + i * 160, 740 + i * 170])} y={760}><Aleman size={220} cara="risa" paso={f / 3 + i} /></En>)}
      <Big x={540} y={220} w="dispara" size={120}>Nadie dispara</Big>
      <Lbl x={540} y={1060} w="tierra" fondo="#6b4a26" color="#fff">Tierra de nadie</Lbl>
    </>
  );
});

// 12) se estrechan la mano y empiezan a rolar cigarros, chocolates,
const E12 = escena(() => (
  <>
    <Bg a="#ffd166" b="#b5651d" rayos />
    <Pop x={540} y={560} w="mano"><Manos size={620} /></Pop>
    <Pop x={300} y={940} w="cigarros"><Regalo tipo="cigarro" size={280} /></Pop>
    <Pop x={780} y={940} w="chocolates"><Regalo tipo="chocolate" size={260} /></Pop>
    <Lbl x={540} y={200} w="mano" fondo="#fff">Se dan la mano</Lbl>
  </>
));

// 13) botones y hasta chelas.
const E13 = escena(() => (
  <>
    <Bg a="#ffd166" b="#b5651d" rayos />
    <Pop x={300} y={620} w="botones"><Regalo tipo="boton" size={260} /></Pop>
    <Pop x={760} y={600} w="chelas" fuerte><Regalo tipo="chela" size={380} /></Pop>
    <Big x={540} y={1010} w="chelas" size={150}>¡Chelas! 🍺</Big>
  </>
));

// 14) ¡Puro intercambio navideño en medio del desmadre, cabrón!
const E14 = escena(({ f }) => (
  <>
    <Bg a="#d62828" b="#370617" rayos />
    <Pop x={300} y={760}><Ingles size={260} cara="risa" brazo={60} gorro /></Pop>
    <Pop x={780} y={760}><Aleman size={260} cara="risa" brazo={120} gorro /></Pop>
    <Pop x={540} y={720} w="intercambio"><Regalo tipo="chela" size={180} /></Pop>
    <Big x={540} y={240} w="intercambio" size={110}>🎁 Intercambio navideño</Big>
    <Confeti f={f} colores={["#fff", "#2d6a4f", "#ffd60a", "#d62828"]} />
  </>
));

// 15) Y en varias zonas del frente, alguien saca un balón y se arma la reta:
const E15 = escena(({ f }) => (
  <>
    <Bg a="#e5e5e5" b="#8d99ae" rayos />
    <Pop x={540} y={620} w="balón" fuerte><Balon size={420} ry={f * 0.08} rx={0.3} /></Pop>
    <Big x={540} y={1010} w="reta" size={130}>¡Se arma la reta!</Big>
    <Lbl x={540} y={200} w="frente" fondo="#fff">En varias zonas del frente</Lbl>
  </>
));

// 16) sin cancha, sin árbitro, usando cascos y gorras como porterías.
const E16 = escena(({ f, veces }) => {
  const v = veces("sin");
  const bx = 540 + Math.sin(f / 7) * 300;
  return (
    <>
      <Bg a="#cbbf9a" b="#6b4a26" />
      {[[120, 700], [120, 900], [960, 700], [960, 900]].map(([x, y], i) => (
        <Pop key={i} x={x} y={y} w="porterías"><svg width={110} height={60} viewBox="0 0 60 30"><path d="M4 26 Q6 2 30 2 Q54 2 56 26 Z" fill={i < 2 ? "#6b7f3a" : "#5a5f66"} stroke="#000" strokeWidth="3" /></svg></Pop>
      ))}
      <En x={330} y={780}><Ingles size={190} cara="risa" paso={f / 2} /></En>
      <En x={720} y={760}><Aleman size={190} cara="risa" paso={f / 2 + 2} /></En>
      <En x={bx} y={950 - Math.abs(Math.sin(f / 5)) * 120}><Balon size={110} ry={f * 0.2} /></En>
      <Lbl x={290} y={200} w={v[0] ?? 0} fondo="#fff" g={-5}>Sin cancha</Lbl>
      <Lbl x={790} y={300} w={v[1] ?? 0} fondo="#fff" g={5}>Sin árbitro</Lbl>
      <Lbl x={540} y={460} w="porterías" fondo="#ffd60a" size={44}>Cascos = porterías</Lbl>
    </>
  );
});

// 17) ¡A huevo! ¿Y los altos mandos? Bien encabronados, obvio.
const E17 = escena(({ f, t }) => (
  <>
    {!ya(f, t("mandos")) ? <Bg a="#ffd60a" b="#e85d04" rayos /> : <Bg a="#6a040f" b="#14000a" />}
    {!ya(f, t("mandos")) && <Big x={540} y={640} size={200}>¡A huevo!</Big>}
    {ya(f, t("mandos")) && <><Pop x={540} y={760} w="mandos"><div style={{ transform: `rotate(${Math.sin(f / 1.5) * 3}deg)` }}><Gente size={320} color="#3d405b" short="#22223b" cara="enojado" bigote brazo={160} acc={["medallas", "policia"]} /></div></Pop>
      <Vapor f={f} x={500} y={420} /><Lbl x={540} y={200} w="mandos" fondo="#fff">Los altos mandos</Lbl>
      <Big x={540} y={1050} w="encabronados" color="#e63946" size={110}>¡Encabronados!</Big></>}
  </>
));

// 18) Al año siguiente prohibieron cualquier tregua a la mala,
const E18 = escena(() => (
  <>
    <Bg a="#495057" b="#111" />
    <Pop x={300} y={780}><Gente size={260} color="#3d405b" short="#22223b" cara="enojado" bigote brazo={30} acc={["medallas", "policia"]} /></Pop>
    <Pop x={620} y={500} w="prohibieron" g={-10} fuerte><Sello size={120}>Prohibido</Sello></Pop>
    <Lbl x={620} y={680} w="tregua" fondo="#fff">Nada de treguas</Lbl>
  </>
));

// 19) y la matanza siguió casi cuatro años más.   (serio)
const E19 = escena(({ f, t }) => {
  const anio = Math.round(interp(f, [t("siguió"), t("años")], [1915, 1918]));
  return (
    <>
      <Bg a="#343a40" b="#000" />
      <Pop x={540} y={600}><Calendario arriba="Hasta" abajo={`${anio}`} w={440} /></Pop>
      <Lbl x={540} y={1020} w="cuatro" fondo="#fff">Casi 4 años más</Lbl>
    </>
  );
});

// 20) Qué pinche tristeza, la neta. Cien años después, en 2014,
const E20 = escena(({ f, t }) => (
  <>
    <Bg a="#343a40" b="#000" />
    {!ya(f, t("cien")) && Array.from({ length: 5 }, (_, i) => <Pop key={i} x={260 + i * 140} y={720} w={i * 3}><Vela f={f} i={i} h={200} /></Pop>)}
    {ya(f, t("cien")) && <Pop x={540} y={620} w="cien"><Calendario arriba="100 años después" abajo="2014" w={480} /></Pop>}
    {!ya(f, t("cien")) && <Lbl x={540} y={220} fondo="#fff">Qué pinche tristeza</Lbl>}
  </>
));

// 21) la UEFA levantó un monumento en Bélgica,
const E21 = escena(() => (
  <>
    <Bg a="#a8dadc" b="#457b9d" />
    <Pop x={540} y={660} w="monumento"><Monumento h={560} /></Pop>
    <Pop x={850} y={300} w="bélgica" g={6}><Bandera colores={["#111", "#ffd60a", "#e63946"]} vertical w={240} /></Pop>
    <Lbl x={300} y={220} w="uefa" fondo="#1d3557" color="#fff">UEFA</Lbl>
    <Lbl x={540} y={1050} w="bélgica" fondo="#ffd60a">Bélgica</Lbl>
  </>
));

// 22) cerquita de donde se armó la reta,
const E22 = escena(({ f }) => (
  <>
    <Bg a="#a8dadc" b="#457b9d" />
    <div style={{ position: "absolute", inset: 0, opacity: 0.35, filter: "grayscale(1)" }}>
      <En x={260} y={800}><Ingles size={190} cara="risa" paso={f / 2} /></En>
      <En x={820} y={800}><Aleman size={190} cara="risa" paso={f / 2 + 2} /></En>
    </div>
    <Pop x={540} y={660}><Monumento h={500} /></Pop>
    <Lbl x={540} y={200} w="reta" fondo="#fff">Donde se armó la reta</Lbl>
  </>
));

// 23) para que a la banda nunca se le olvide.
const E23 = escena(({ f }) => (
  <>
    <Bg a="#ffd166" b="#b5651d" rayos />
    <Pop x={540} y={620}><Monumento h={480} /></Pop>
    {[0, 1, 2, 3].map((i) => <Pop key={i} x={160 + i * 250} y={950} w={i * 3}><Gente size={150} color={["#e63946", "#3a86ff", "#2a9d8f", "#ffb703"][i]} cara="risa" /></Pop>)}
    <Big x={540} y={200} w="olvide" size={120}>Nunca se olvide</Big>
    {f > 0 && null}
  </>
));

// 24) Pa' que veas que a veces un pinche balón logra en una tarde lo que los políticos no pueden en años.
const E24 = escena(({ f, t }) => (
  <>
    <Bg a="#2a9150" b="#041309" rayos />
    <Pop x={330} y={600} w="balón"><Balon size={380} ry={f * 0.06} rx={0.3} /></Pop>
    <Lbl x={330} y={330} w="tarde" fondo="#ffd60a" g={-5}>Una tarde</Lbl>
    {[0, 1].map((i) => <Pop key={i} x={720 + i * 170} y={760} w="políticos"><Gente size={170} color="#111" cara="sorpresa" corbata /></Pop>)}
    <Lbl x={800} y={430} w="años" fondo="#fff" g={5}>Años</Lbl>
    {ya(f, t("años")) && <Big x={540} y={1050} w="años" size={130}>Balón 1 – Políticos 0</Big>}
  </>
));

// 25) Guárdate esta joya y mándasela a ese compa que...  (y vuelve al inicio)
const E25 = escena(({ f, dur, frase }) => (
  <>
    <Bg a="#3a86ff" b="#03045e" rayos />
    <Pop x={540} y={680}><Celular w={320}><Texto size={110} borde={10}>💎</Texto></Celular></Pop>
    <Lbl x={540} y={200} fondo="#111" color="#ffd60a" size={50}>Joto el que no dé like</Lbl>
    <Portal f={f} desde={dur - 26} Primera={E01} frase={frase} x={SX} y={SY} r={SR} />
  </>
));

export const treguaNavidad: DefShort = {
  datos,
  musica: "musica.mp3",
  bucle: { x: SX, y: SY, r: SR, frames: 12 },
  escenas: {
    e01: E01, e02: E02, e03: E03, e04: E04, e05: E05, e06: E06, e07: E07, e08: E08, e09: E09, e10: E10, e11: E11, e12: E12, e13: E13,
    e14: E14, e15: E15, e16: E16, e17: E17, e18: E18, e19: E19, e20: E20, e21: E21, e22: E22, e23: E23, e24: E24, e25: E25,
  },
};
