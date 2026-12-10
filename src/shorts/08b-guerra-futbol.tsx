import React from "react";
import datos from "../datos/08b-guerra-futbol-v3.json";
import type { DefShort } from "../comun/tipos";
import { Bocadillo, Coche, En, Texto, interp } from "../comun/piezas";
import { Bandera, Portal } from "../comun/escenario";
import { Balon } from "../comun/Balon";
import { Big, Bg, Gente, Lbl, Pop, escena, ya } from "../comun/kit";
import { Bufanda, Calendario, Celular, Cerillo, Cohetes, Fuego, Hotel, MaquinaEscribir, Marcador, Pergamino, Pum, Reloj, Tanque, Vela, XRoja } from "../comun/dibujos";
import { Casita } from "./03-perro-copa";

// Reel 8b: «La guerra del futbol» (guion del usuario, 114 s). Una escena por frase (~3.5 s).
// Lo de los muertos va serio: sin chistes en esas escenas.
const SX = 540, SY = 640, SR = 330;
const AZUL = "#0047ab";
const SLV: React.FC<{ w?: number }> = ({ w = 260 }) => <Bandera colores={[AZUL, "#fff", AZUL]} w={w} extra={<div style={{ width: w * 0.12, height: w * 0.12, borderRadius: "50%", background: "#ffd60a", border: "3px solid #000" }} />} />;
const HON: React.FC<{ w?: number }> = ({ w = 260 }) => <Bandera colores={["#00bce4", "#fff", "#00bce4"]} w={w} extra={<span style={{ color: "#00bce4", fontSize: w * 0.12, WebkitTextStroke: "1px #000" }}>★★★★★</span>} />;
const Salva: React.FC<{ size?: number; cara?: "normal" | "enojado" | "sorpresa" | "risa"; brazo?: number; paso?: number; acc?: ("ojeras")[] }> = (p) =>
  <Gente size={p.size ?? 240} color={AZUL} short="#fff" cara={p.cara ?? "normal"} brazo={p.brazo} paso={p.paso} acc={p.acc} />;
const Hondu: React.FC<{ size?: number; cara?: "normal" | "enojado" | "sorpresa" | "risa"; brazo?: number; paso?: number; acc?: ("ojeras")[] }> = (p) =>
  <Gente size={p.size ?? 240} color="#fff" short="#00bce4" cara={p.cara ?? "normal"} brazo={p.brazo} paso={p.paso} acc={p.acc} />;

// 1) ¿Sabías que dos países se agarraron a balazos después de unos partidos de futbol?  (f = 0 quieto: bucle)
const E01 = escena(() => (
  <>
    <Bg a="#ff9f1c" b="#9d0208" rayos />
    <div style={{ position: "absolute", left: SX - 380, top: SY - 380, width: 760, height: 760, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,0.55), transparent 62%)" }} />
    <Pop x={SX} y={SY} fijo><Balon size={SR * 1.6} ry={0.4} rx={0.3} /></Pop>
    <Pop x={220} y={300} fijo g={-8}><SLV /></Pop>
    <Pop x={860} y={300} fijo g={8}><HON /></Pop>
    <Big x={540} y={1030} w="balazos" color="#e63946" size={120}>¿A balazos?</Big>
  </>
));

// 2) Y no es cotorreo, wey. Neta. Año 1969.
const E02 = escena(({ f, t }) => (
  <>
    <Bg a="#3a0ca3" b="#10002b" />
    {!ya(f, t("1969")) && <Big x={540} y={640} g={-4} size={140}>No es cotorreo</Big>}
    {ya(f, t("1969")) && <Pop x={540} y={620} w="1969"><Calendario arriba="Año" abajo="1969" w={460} /></Pop>}
    <Lbl x={540} y={1030} w="neta" fondo="#ffd60a">Neta, wey</Lbl>
  </>
));

// 3) El Salvador y Honduras ya se traían un pique bien cabrón desde antes:
const E03 = escena(({ f }) => (
  <>
    <Bg a="#e63946" b="#370617" rayos />
    <Pop x={300} y={760}><div style={{ transform: `rotate(${Math.sin(f / 2) * 3}deg)` }}><Salva size={280} cara="enojado" brazo={20} /></div></Pop>
    <Pop x={780} y={760} w="honduras"><div style={{ transform: `rotate(${-Math.sin(f / 2) * 3}deg)` }}><Hondu size={280} cara="enojado" brazo={160} /></div></Pop>
    <Pop x={300} y={330} fijo><SLV w={220} /></Pop>
    <Pop x={780} y={330} w="honduras"><HON w={220} /></Pop>
    <Big x={540} y={1030} w="pique" size={110}>¡Pique bien cabrón!</Big>
  </>
));

// 4) miles de salvadoreños vivían en Honduras y los estaban corriendo a la mala de sus tierras.
const E04 = escena(({ f, t }) => (
  <>
    <Bg a="#a7c957" b="#386641" />
    <Pop x={780} y={660}><Casita w={360} /></Pop>
    {[0, 1, 2].map((i) => (
      <En key={i} x={interp(f, [t("corriendo"), t("corriendo") + 90], [600 - i * 140, 100 - i * 140])} y={860}><Salva size={170} cara="sorpresa" paso={f / 3 + i} /></En>
    ))}
    <Lbl x={540} y={170} w="miles" fondo="#fff">Miles de salvadoreños</Lbl>
    <Big x={540} y={1050} w="mala" color="#e63946" size={120}>¡A la mala!</Big>
  </>
));

// 5) El ambiente estaba que ardía, a nada de reventar.
const E05 = escena(({ f }) => (
  <>
    <Bg a="#ffb703" b="#9d0208" rayos />
    <Pop x={540} y={900}><Fuego f={f} w={980} /></Pop>
    <Big x={540} y={380} w="ardía" size={170}>¡Ardía!</Big>
    <Pop x={540} y={640} w="reventar" fuerte><Pum texto="¡BOOM!" size={380} /></Pop>
  </>
));

// 6) Y como si el mismísimo diablo lo hubiera planeado,
const E06 = escena(({ f }) => (
  <>
    <Bg a="#9d0208" b="#1a0000" />
    <Pop x={900} y={960}><Fuego f={f} w={300} /></Pop>
    <Pop x={540} y={720}><Gente size={330} color="#b5171e" short="#370617" cara="risa" brazo={70} acc={["cuernos"]} /></Pop>
    <Big x={540} y={220} w="diablo" color="#ff4d4d" size={140}>El mismísimo diablo</Big>
  </>
));

// 7) les toca jugarse el boleto al Mundial de México 70. Partido de ida,
const E07 = escena(() => (
  <>
    <Bg a="#2a9150" b="#041309" rayos />
    <Pop x={540} y={620} w="boleto" g={-6}>
      <div style={{ width: 940, height: 330, background: "#ffd60a", border: "10px dashed #000", borderRadius: 24, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <Texto size={60} color="#111" borde={0}>🎟️ Boleto</Texto>
        <Texto size={72} color="#0b8a3e" borde={8}>Mundial México 70</Texto>
      </div>
    </Pop>
    <Lbl x={540} y={1020} w="ida" fondo="#fff">Partido de ida</Lbl>
  </>
));

// 8) en Tegucigalpa. Una noche antes,
const E08 = escena(() => (
  <>
    <Bg a="#1b263b" b="#0d1b2a" />
    <div style={{ position: "absolute", left: 760, top: 300, width: 160, height: 160, borderRadius: "50%", background: "#f1faee", boxShadow: "0 0 80px #fff" }} />
    <Pop x={420} y={640}><HON w={480} /></Pop>
    <Big x={540} y={200} color="#fff" size={130}>Tegucigalpa</Big>
    <Lbl x={540} y={1030} w="noche" fondo="#ffd60a">Una noche antes…</Lbl>
  </>
));

// 9) la banda hondureña no dejó pegar el ojo a los salvadoreños: cohetes,
const E09 = escena(({ f, t }) => (
  <>
    <Bg a="#1b263b" b="#0d1b2a" />
    {ya(f, t("cohetes")) && <Cohetes f={f} n={6} />}
    <Pop x={540} y={720}><Hotel f={f} w={500} /></Pop>
    <Lbl x={540} y={170} w="ojo" fondo="#fff">No los dejaron dormir</Lbl>
    <Big x={540} y={1050} w="cohetes" size={120}>¡Cohetes!</Big>
  </>
));

// 10) claxonazos y mentadas de madre afuera del hotel toda la pinche noche.
const E10 = escena(({ f }) => (
  <>
    <Bg a="#1b263b" b="#0d1b2a" />
    <Cohetes f={f} n={4} />
    <Pop x={760} y={560}><Hotel f={f} w={360} /></Pop>
    <En x={300 + Math.sin(f / 6) * 30} y={940}><Coche color="#00bce4" w={420} f={f} /></En>
    <Pop x={300} y={720} w="claxonazos" fuerte><Pum texto="¡PIIIII!" size={260} /></Pop>
    <Pop x={420} y={330} w="mentadas"><Bocadillo size={80}>¡#$%&@!</Bocadillo></Pop>
    <Lbl x={760} y={1060} w="noche" fondo="#ffd60a" size={44}>Toda la pinche noche</Lbl>
  </>
));

// 11) Los vatos salen a la cancha bien desvelados,
const E11 = escena(({ f }) => (
  <>
    <Bg a="#2a9150" b="#041309" />
    {[0, 1, 2].map((i) => <Pop key={i} x={250 + i * 290} y={780} w={i * 4}><div style={{ transform: `rotate(${Math.sin(f / 9 + i) * 6}deg)` }}><Salva size={220} cara="sorpresa" acc={["ojeras"]} /></div></Pop>)}
    {[0, 1, 2].map((i) => <Texto key={i} size={70} color="#fff" style={{ position: "absolute", left: 300 + i * 290, top: 420 - ((f * 2 + i * 20) % 60) }}>z</Texto>)}
    <Big x={540} y={220} w="desvelados" size={140}>Desvelados</Big>
  </>
));

// 12) con unas ojeras de mapache, y pierden uno a cero.
const E12 = escena(() => (
  <>
    <Bg a="#6c757d" b="#212529" />
    <Pop x={540} y={760} s={1.5}><Salva size={260} cara="normal" acc={["ojeras"]} /></Pop>
    <Lbl x={540} y={170} w="mapache" fondo="#fff">Ojeras de mapache 🦝</Lbl>
    <Pop x={540} y={360} w="pierden"><Marcador a="HON" b="SLV" ga={1} gb={0} w={640} /></Pop>
  </>
));

// 13) Partido de vuelta, en San Salvador.
const E13 = escena(() => (
  <>
    <Bg a="#4361ee" b="#14213d" rayos />
    <Pop x={540} y={640}><SLV w={560} /></Pop>
    <Big x={540} y={220} size={150} color="#fff">Vuelta</Big>
    <Lbl x={540} y={1020} w="salvador" fondo="#ffd60a">San Salvador</Lbl>
  </>
));

// 14) Ahora les toca aplicarles la misma medicina a los hondureños:
const E14 = escena(({ f }) => (
  <>
    <Bg a="#1b263b" b="#0d1b2a" />
    <Cohetes f={f} n={5} />
    <Pop x={540} y={720}><Hotel f={f + 30} w={460} /></Pop>
    <Big x={540} y={200} w="medicina" size={120}>💊 La misma medicina</Big>
  </>
));

// 15) cero sueño y les meten una repasada de tres a cero. Uno y uno.
const E15 = escena(({ f, t, veces }) => {
  const tU = veces("uno")[0] ?? 0;
  return (
    <>
      <Bg a="#4361ee" b="#14213d" />
      <Pop x={300} y={760}><Hondu size={220} cara="sorpresa" acc={["ojeras"]} /></Pop>
      <Pop x={540} y={260} w="tres"><Marcador a="SLV" b="HON" ga={3} gb={0} w={640} /></Pop>
      <Lbl x={800} y={560} w="repasada" fondo="#ffd60a" g={8}>¡Repasada!</Lbl>
      {ya(f, tU) && <Big x={720} y={900} w={tU} size={150} color="#fff">1 y 1</Big>}
      <Lbl x={300} y={420} w="sueño" fondo="#fff" size={44}>Cero sueño</Lbl>
      {t("tres") === 0 && null}
    </>
  );
});

// 16) ¿Y entonces? Desempate aquí, en la Ciudad de México.
const E16 = escena(({ f }) => (
  <>
    {["#0b8a3e", "#ffffff", "#d62828"].map((c, i) => (
      <div key={c} style={{ position: "absolute", left: -400, width: 1900, height: 300, top: 180 + i * 300, background: c, transform: `rotate(-12deg) translateX(${((f * 6) % 300) - 150}px)` }} />
    ))}
    <Big x={540} y={540} w="desempate" size={170} g={-6}>¡Desempate!</Big>
    <Lbl x={540} y={1050} w="ciudad" fondo="#fff">Ciudad de México</Lbl>
  </>
));

// 17) Se van a tiempos extra y El Salvador gana tres a dos. Ahí sí,
const E17 = escena(({ f }) => (
  <>
    <Bg a="#2a9150" b="#041309" rayos />
    <Pop x={540} y={560}><Reloj f={f} size={380} vel={4} /></Pop>
    <Lbl x={540} y={170} w="extra" fondo="#fff">Tiempos extra</Lbl>
    <Pop x={540} y={980} w="gana"><Marcador a="SLV" b="HON" ga={3} gb={2} w={640} /></Pop>
  </>
));

// 18) todo valió madres. Dos semanas y media después, el 14 de julio,
const E18 = escena(({ f, t }) => (
  <>
    <Bg a="#495057" b="#111" />
    {!ya(f, t("semanas")) && <Pop x={540} y={620} fuerte><Pum texto="¡Valió madres!" size={560} color="#e63946" /></Pop>}
    {ya(f, t("semanas")) && <Pop x={540} y={620} w="semanas"><Calendario arriba="Julio 1969" abajo="14" w={460} /></Pop>}
  </>
));

// 19) se arma la guerra. Duró como cien horas,   (serio)
const E19 = escena(({ f }) => (
  <>
    <Bg a="#6a040f" b="#14000a" />
    <Big x={540} y={260} color="#fff" size={170}>La guerra</Big>
    <Pop x={540} y={680} w="horas"><Reloj f={f} size={360} vel={8} /></Pop>
    <Lbl x={540} y={1020} w="horas" fondo="#fff">≈ 100 horas</Lbl>
  </>
));

// 20) pero murieron miles de personas. Y eso no tiene nada de chistoso,   (serio)
const E20 = escena(({ f }) => (
  <>
    <Bg a="#343a40" b="#000" />
    {Array.from({ length: 7 }, (_, i) => <Pop key={i} x={150 + i * 130} y={760 + (i % 2) * 40} w={i * 3}><Vela f={f} i={i} h={200} /></Pop>)}
    <Lbl x={540} y={260} w="miles" fondo="#fff">Miles de personas</Lbl>
    <Lbl x={540} y={1040} w="chistoso" fondo="#111" color="#fff" size={44}>Nada de chistoso</Lbl>
  </>
));

// 21) está cabrón. Ojo, que no te quieran ver la cara de pendejo:
const E21 = escena(({ f, t }) => (
  <>
    <Bg a="#8338ec" b="#240046" />
    {!ya(f, t("ojo")) && Array.from({ length: 5 }, (_, i) => <Pop key={i} x={260 + i * 140} y={760}><Vela f={f} i={i} h={180} /></Pop>)}
    {ya(f, t("ojo")) && <Pop x={540} y={760} w="ojo"><Gente size={300} color="#ff006e" cara="enojado" brazo={30} acc={["lentes"]} /></Pop>}
    <Big x={540} y={260} w="ojo" size={200}>👁️ ¡Ojo!</Big>
  </>
));

// 22) el futbol no fue la causa real.
const E22 = escena(() => (
  <>
    <Bg a="#6c757d" b="#212529" />
    <Pop x={540} y={640}><Balon size={460} ry={0.3} rx={0.2} /></Pop>
    <Pop x={540} y={640} w="causa" fuerte><XRoja size={520} /></Pop>
    <Lbl x={540} y={1030} w="causa" fondo="#ffd60a">No fue la causa real</Lbl>
  </>
));

// 23) El pedo de fondo eran las tierras y los migrantes.
const E23 = escena(({ f }) => (
  <>
    <Bg a="#a7c957" b="#386641" />
    <Pop x={300} y={600} w="tierras"><Casita w={320} /></Pop>
    <En x={interp(f, [0, 100], [700, 860])} y={760}><Salva size={200} cara="sorpresa" paso={f / 3} /></En>
    <Lbl x={300} y={300} w="tierras" fondo="#fff" g={-6}>Tierras</Lbl>
    <Lbl x={780} y={420} w="migrantes" fondo="#fff" g={6}>Migrantes</Lbl>
    <Big x={540} y={160} w="pedo" size={120}>El pedo de fondo</Big>
  </>
));

// 24) El partido nomás fue el cerillo que cayó en el tanque de gasolina.
const E24 = escena(({ f, t }) => (
  <>
    <Bg a="#ffd166" b="#b5651d" />
    <Pop x={540} y={760}><Tanque w={340} /></Pop>
    <En x={540} y={interp(f, [t("cayó") - 4, t("cayó") + 10], [260, 520])} giro={20}><Cerillo f={f} h={260} /></En>
    <Lbl x={260} y={220} w="cerillo" fondo="#fff" g={-6}>El partido = cerillo</Lbl>
    <Pop x={540} y={600} w="gasolina" fuerte><Pum texto="¡BOOM!" size={520} color="#fb5607" /></Pop>
  </>
));

// 25) ¿Y cómo les fue en el Mundial?
const E25 = escena(({ f }) => (
  <>
    <Bg a="#2a9150" b="#041309" rayos />
    <Pop x={540} y={660}><Balon size={380} ry={f * 0.06} rx={0.3} /></Pop>
    <Big x={540} y={240} size={130}>¿Y en el Mundial?</Big>
  </>
));

// 26) El Salvador perdió sus tres partidos y no metió ni un pinche gol.
const E26 = escena(({ t }) => (
  <>
    <Bg a="#4361ee" b="#14213d" />
    {[["BEL", 3], ["MEX", 4], ["URSS", 2]].map(([r, g], i) => (
      <Pop key={i} x={540} y={260 + i * 220} w={t("perdió") + i * 6}><Marcador a="SLV" b={r as string} ga={0} gb={g as number} w={600} /></Pop>
    ))}
    <Big x={540} y={1000} w="gol" color="#e63946" size={140}>0 goles</Big>
  </>
));

// 27) ¡Tanto desmadre pa' nada, wey! Un periodista polaco,
const E27 = escena(({ f, t }) => (
  <>
    <Bg a="#8338ec" b="#240046" />
    {!ya(f, t("periodista")) && <><Pop x={540} y={760}><Salva size={300} cara="sorpresa" brazo={150} /></Pop><Big x={540} y={250} size={150}>¡Pa' nada!</Big></>}
    {ya(f, t("periodista")) && <><Pop x={380} y={720} w="periodista"><Gente size={280} color="#6c757d" cara="normal" bigote brazo={0} acc={["lentes"]} /></Pop>
      <Pop x={760} y={880} w="periodista"><MaquinaEscribir w={340} f={f} /></Pop>
      <Lbl x={540} y={220} w="polaco" fondo="#fff">Periodista polaco</Lbl></>}
  </>
));

// 28) Ryszard Kapushinski, la bautizó como la "Guerra del Futbol",
const E28 = escena(({ f }) => (
  <>
    <Bg a="#e9c891" b="#6b4a26" />
    <Pop x={360} y={760}><Gente size={260} color="#6c757d" cara="risa" bigote brazo={0} acc={["lentes"]} /></Pop>
    <Pop x={760} y={900}><MaquinaEscribir w={320} f={f} /></Pop>
    <Lbl x={540} y={160} fondo="#fff" size={46}>Ryszard Kapuściński</Lbl>
    <Big x={540} y={420} w="guerra" color="#e63946" size={120}>«Guerra del Futbol»</Big>
  </>
));

// 29) y así se le quedó para la historia. Definitivamente,
const E29 = escena(() => (
  <>
    <Bg a="#e9c891" b="#6b4a26" />
    <Pop x={540} y={640}><Pergamino titulo="Historia" w={600} /></Pop>
    <Lbl x={540} y={1020} w="historia" fondo="#ffd60a">Así se le quedó</Lbl>
  </>
));

// 30) hay gente que se toma muy a pecho lo de "a muerte por los colores".
const E30 = escena(({ f }) => (
  <>
    <Bg a="#e63946" b="#370617" rayos />
    <Pop x={540} y={720}><div style={{ transform: `rotate(${Math.sin(f / 2) * 4}deg)` }}><Gente size={300} color="#e63946" cara="enojado" brazo={160} /></div></Pop>
    <Pop x={540} y={1020} w="muerte"><Bufanda texto="A muerte por los colores" w={900} /></Pop>
    <Lbl x={540} y={200} w="pecho" fondo="#fff">Se lo toman muy a pecho</Lbl>
  </>
));

// 31) Pásale este video a ese compa que...  (y vuelve al inicio)
const E31 = escena(({ f, dur, frase }) => (
  <>
    <Bg a="#3a86ff" b="#03045e" rayos />
    <Pop x={540} y={680}><Celular w={320}><Texto size={110} borde={10}>↗️</Texto></Celular></Pop>
    <Lbl x={540} y={200} fondo="#111" color="#ffd60a" size={50}>Joto el que no dé like</Lbl>
    <Portal f={f} desde={dur - 26} Primera={E01} frase={frase} x={SX} y={SY} r={SR} />
  </>
));

export const guerraFutbol: DefShort = {
  datos,
  musica: "musica.mp3",
  bucle: { x: SX, y: SY, r: SR, frames: 12 },
  escenas: {
    e01: E01, e02: E02, e03: E03, e04: E04, e05: E05, e06: E06, e07: E07, e08: E08, e09: E09, e10: E10, e11: E11, e12: E12, e13: E13,
    e14: E14, e15: E15, e16: E16, e17: E17, e18: E18, e19: E19, e20: E20, e21: E21, e22: E22, e23: E23, e24: E24, e25: E25, e26: E26,
    e27: E27, e28: E28, e29: E29, e30: E30, e31: E31,
  },
};
