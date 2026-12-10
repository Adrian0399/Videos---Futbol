import React from "react";
import datos from "../datos/07b-copa-robada-v3.json";
import type { DefShort } from "../comun/tipos";
import { Bocadillo, Confeti, En, Jugador, interp } from "../comun/piezas";
import { Bandera, Billetes, Portal, Sello, Vapor } from "../comun/escenario";
import { Big, Bg, Gente, Lbl, Pop, escena, ya } from "../comun/kit";
import { Alarma, Alto, Calendario, CopaActual, Flash, Fuego, Lingote, Marcador, Olla, Paloma, Pergamino, Pum, Rejas, Vitrina, XRoja } from "../comun/dibujos";
import { Copa, Perro } from "./03-perro-copa";

// Reel 7b: «La Copa del Mundo que se chingaron» (guion del usuario, 90 s). Una escena por frase (~3 s).
const SX = 540, SY = 640, SR = 400;
const BRA = "#ffd60a", BRA2 = "#1f8a3d";
const Ladron: React.FC<{ size?: number; paso?: number; brazo?: number }> = ({ size = 240, paso, brazo }) =>
  <Gente size={size} color="#222" short="#111" cara="risa" antifaz sombrero="ratero" paso={paso} brazo={brazo} />;

// 1) Brasil se ganó la Copa del Mundo para siempre…  (f = 0 quieto: empalma con el bucle)
const E01 = escena(() => (
  <>
    <Bg a={BRA} b={BRA2} rayos />
    <div style={{ position: "absolute", left: SX - 430, top: SY - 430, width: 860, height: 860, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,0.6), transparent 62%)" }} />
    <Pop x={SX} y={SY} fijo><Copa h={520} /></Pop>
    <Pop x={250} y={180} fijo g={-6}><Bandera colores={["#1f8a3d"]} w={240} extra={<div style={{ width: 120, height: 80, background: BRA, transform: "rotate(45deg) scale(0.75)" }} />} /></Pop>
    <Big x={540} y={1030} w="siempre" size={120}>¡Para siempre!</Big>
  </>
));

// 2) y unos pinches rateros se la chingaron, wey. Neta.
const E02 = escena(({ f, t, dur }) => {
  const x = interp(f, [t("rateros"), dur], [-100, 820]);
  return (
    <>
      <Bg a="#2b2d42" b="#0b0c10" />
      <En x={x} y={760}><div style={{ position: "relative" }}><Ladron size={260} paso={f / 2} brazo={120} /><div style={{ position: "absolute", left: 200, top: -40 }}><Copa h={200} /></div></div></En>
      <Big x={540} y={220} w="chingaron" color="#e63946" size={130}>¡Se la chingaron!</Big>
      <Lbl x={540} y={1020} w="neta" fondo="#ffd60a">Neta</Lbl>
    </>
  );
});

// 3) Antes la regla era muy clara:
const E03 = escena(() => (
  <>
    <Bg a="#e9c891" b="#6b4a26" />
    <Pop x={540} y={660}><Pergamino titulo="La regla" /></Pop>
    <Lbl x={540} y={180} w="clara" fondo="#ffd60a">Muy clarita</Lbl>
  </>
));

// 4) el país que ganara tres Mundiales se quedaba con la copa Jules Rimet de por vida.
const E04 = escena(({ t }) => (
  <>
    <Bg a="#4361ee" b="#14213d" rayos />
    {[0, 1, 2].map((i) => <Pop key={i} x={260 + i * 280} y={330} w={t("tres") - 2 + i * 4}><Big x={0} y={0} fijo size={170}>{`${i + 1}`}</Big></Pop>)}
    <Pop x={540} y={740} w="copa"><Copa h={420} /></Pop>
    <Lbl x={540} y={160} w="rimet" fondo="#fff">Copa Jules Rimet</Lbl>
    <Big x={540} y={1030} w="vida" size={120}>¡De por vida!</Big>
  </>
));

// 5) Y en México 70,
const E05 = escena(({ f }) => (
  <>
    {["#0b8a3e", "#ffffff", "#d62828"].map((c, i) => (
      <div key={c} style={{ position: "absolute", left: -400, width: 1900, height: 300, top: 180 + i * 300, background: c, transform: `rotate(-12deg) translateX(${((f * 6) % 300) - 150}px)` }} />
    ))}
    <Big x={540} y={620} size={220} g={-6}>México 70</Big>
  </>
));

// 6) el Brasil de Pelé le gana cuatro a uno a Italia en el Azteca y levanta su tercer título.
const E06 = escena(({ f }) => (
  <>
    <Bg a="#2a9150" b="#041309" rayos />
    <Pop x={540} y={260} w="cuatro"><Marcador a="BRA" b="ITA" ga={4} gb={1} /></Pop>
    <Pop x={380} y={720}><Jugador color={BRA} short="#1d4ed8" size={300} cara="risa" brazo={110} paso={f / 3} /></Pop>
    <Lbl x={640} y={520} w="pelé" fondo={BRA} g={6}>Pelé</Lbl>
    <Lbl x={800} y={760} w="azteca" fondo="#fff" size={44}>Estadio Azteca</Lbl>
    <Big x={540} y={1020} w="tercer" size={110}>⭐⭐⭐ Tri</Big>
  </>
));

// 7) La copa ya era suya.
const E07 = escena(({ f }) => (
  <>
    <Bg a={BRA} b={BRA2} rayos />
    <Pop x={540} y={600} fuerte><Copa h={460} /></Pop>
    <Big x={540} y={1010} w="suya">¡Ya es suya!</Big>
    <Confeti f={f} colores={[BRA, BRA2, "#1d4ed8", "#fff"]} />
  </>
));

// 8) Se la llevan a Río de Janeiro y la meten en una vitrina con vidrio antibalas por delante.
const E08 = escena(() => (
  <>
    <Bg a="#90e0ef" b="#0077b6" />
    <Pop x={540} y={660} w="vitrina"><Vitrina><Copa h={380} /></Vitrina></Pop>
    <Lbl x={540} y={170} w="río" fondo={BRA}>Río de Janeiro</Lbl>
    <Lbl x={780} y={340} w="antibalas" fondo="#fff" g={8} size={44}>Vidrio antibalas</Lbl>
  </>
));

// 9) Bien protegida por el frente, ¿no? El problema fue que por detrás,
const E09 = escena(({ f, t }) => {
  const gira = interp(f, [t("detrás") - 6, t("detrás") + 4], [1, -1]);
  const atras = gira < 0;
  return (
    <>
      <Bg a="#90e0ef" b="#0077b6" />
      <En x={540} y={660}><div style={{ transform: `scaleX(${Math.max(0.05, Math.abs(gira))})` }}><Vitrina madera={atras}><Copa h={380} /></Vitrina></div></En>
      {!atras && <Pop x={840} y={420} w="protegida"><Paloma size={180} /></Pop>}
      <Lbl x={540} y={170} w="frente" fondo="#fff">Por el frente: ✓</Lbl>
      {atras && <Big x={540} y={1030} w="detrás" color="#e63946">¿Y por detrás?</Big>}
    </>
  );
});

// 10) la vitrina era de pura madera corriente.
const E10 = escena(() => (
  <>
    <Bg a="#e9c891" b="#6b4a26" />
    <Pop x={540} y={640}><Vitrina madera /></Pop>
    <Big x={540} y={190} w="madera" color="#c98a4b" size={140}>¡Pura madera!</Big>
    <Lbl x={540} y={1030} w="corriente" fondo="#ffd60a">Corriente, wey</Lbl>
  </>
));

// 11) Un descuido enorme. Diciembre de 1983. Llegan unos ladrones de noche,
const E11 = escena(({ f, t }) => {
  const tD = t("diciembre"), tL = t("ladrones") || t("noche") || (tD ? tD + 25 : 0);
  return (
    <>
      <Bg a="#2b2d42" b="#0b0c10" />
      {!ya(f, tD) && <><Pop x={540} y={720}><Gente size={280} color="#3a86ff" cara="sorpresa" brazo={150} /></Pop><Big x={540} y={260}>¡Descuidazo!</Big></>}
      {ya(f, tD) && <Pop x={540} y={300} w={tD}><Calendario arriba="Diciembre" abajo="1983" /></Pop>}
      {ya(f, tL) && [0, 1].map((i) => (
        <En key={i} x={interp(f, [tL, tL + 50], [-150 - i * 200, 380 + i * 300])} y={860}><Ladron size={210} paso={f / 3 + i} /></En>
      ))}
      {ya(f, tL) && <div style={{ position: "absolute", left: 830, top: 560, width: 120, height: 120, borderRadius: "50%", background: "#f1faee", boxShadow: "0 0 60px #fff" }} />}
    </>
  );
});

// 12) amarran al guardia que vigilaba,
const E12 = escena(({ f }) => (
  <>
    <Bg a="#3d405b" b="#0b0c10" />
    <Pop x={540} y={720}><div style={{ transform: `rotate(${Math.sin(f / 2) * 4}deg)` }}><Gente size={300} color="#457b9d" cara="sorpresa" acc={["policia", "cuerdas"]} /></div></Pop>
    <Pop x={760} y={380} w="amarran"><Bocadillo size={66}>¡Mmmf!</Bocadillo></Pop>
    <Lbl x={540} y={170} w="guardia" fondo="#fff">El guardia</Lbl>
  </>
));

// 13) rompen la madera de atrás y se pelan con la copa de lo más tranquilo.
const E13 = escena(({ f, t, dur }) => {
  const tP = t("pelan");
  return (
    <>
      <Bg a="#2b2d42" b="#0b0c10" />
      {!ya(f, tP) && <><Pop x={540} y={640}><Vitrina madera /></Pop><Pop x={540} y={560} w="rompen" fuerte><Pum texto="¡CRACK!" size={340} /></Pop></>}
      {ya(f, tP) && <En x={interp(f, [tP, dur], [200, 860])} y={760}><div style={{ position: "relative" }}><Ladron size={240} paso={f / 2} brazo={120} /><div style={{ position: "absolute", left: 190, top: -30 }}><Copa h={190} /></div></div></En>}
      <Big x={540} y={210} w="pelan">¡Y se pelan!</Big>
      <Lbl x={540} y={1030} w="tranquilo" fondo="#fff">Bien tranquilos</Lbl>
    </>
  );
});

// 14) Cero alarmas, cero balazos, cero complicaciones.
const E14 = escena(({ veces }) => {
  const v = veces("cero");
  const objs = [<Alarma size={230} />, <Pum size={260} texto="¡BANG!" />, <Big x={0} y={0} fijo size={200} color="#fff">?!</Big>];
  return (
    <>
      <Bg a="#6c757d" b="#212529" />
      {objs.map((o, i) => (
        <React.Fragment key={i}>
          <Pop x={540} y={260 + i * 300} w={(v[i] ?? 0) - 2}>{o}</Pop>
          <Pop x={540} y={260 + i * 300} w={(v[i] ?? 0) + 4} fuerte><XRoja size={250} /></Pop>
        </React.Fragment>
      ))}
      <Lbl x={220} y={1030} w={v[0] ?? 0} fondo="#ffd60a" g={-6}>Cero</Lbl>
    </>
  );
});

// 15) La policía sí atrapó a varios de la banda,
const E15 = escena(({ f }) => (
  <>
    <Bg a="#4361ee" b="#14213d" />
    {[0, 1, 2].map((i) => <Pop key={i} x={330 + i * 200} y={680}><Ladron size={170} /></Pop>)}
    <Pop x={540} y={660} w="atrapó" fuerte><Rejas w={760} h={560} /></Pop>
    <Pop x={900} y={760}><Gente size={220} color="#1d3557" cara="risa" acc={["policia"]} brazo={60} /></Pop>
    <Big x={540} y={200} w="atrapó" size={120}>¡Atrapados!</Big>
    <Lbl x={540} y={1040} w="banda" fondo="#fff">Varios de la banda</Lbl>
    {f % 20 < 10 && <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 40, background: "#e63946", opacity: 0.6 }} />}
  </>
));

// 16) pero la copa jamás apareció.
const E16 = escena(() => (
  <>
    <Bg a="#495057" b="#111" />
    <Pop x={540} y={620}><Copa h={460} fantasma /></Pop>
    <Big x={780} y={420} w="jamás" color="#e63946" size={220}>?</Big>
    <Big x={540} y={1010} w="apareció" size={115}>¡Jamás apareció!</Big>
  </>
));

// 17) Dicen que la fundieron y vendieron el oro en partes.
const E17 = escena(({ f, t }) => {
  const tF = t("fundieron");
  return (
    <>
      <Bg a="#9d0208" b="#370617" />
      <En x={540} y={interp(f, [tF - 4, tF + 30], [380, 640])} opacidad={interp(f, [tF + 10, tF + 34], [1, 0])}><Copa h={300} /></En>
      <Pop x={540} y={760}><Olla w={460} /></Pop>
      <Pop x={540} y={920}><Fuego f={f} w={380} /></Pop>
      {[0, 1, 2].map((i) => <Pop key={i} x={260 + i * 280} y={260} w={t("oro") - 2 + i * 3}><Lingote w={190} /></Pop>)}
      <Billetes f={f} desde={t("vendieron") || 999} />
      <Lbl x={540} y={1040} w="fundieron" fondo="#ffd60a">La fundieron</Lbl>
    </>
  );
});

// 18) ¡Qué tremendo coraje!
const E18 = escena(({ f }) => (
  <>
    <Bg a="#e63946" b="#370617" rayos />
    <Pop x={540} y={760}><div style={{ transform: `rotate(${Math.sin(f / 1.5) * 4}deg)` }}><Gente size={320} color={BRA} short="#1d4ed8" cara="enojado" brazo={160} /></div></Pop>
    <Vapor f={f} x={500} y={440} />
    <Big x={540} y={220}>¡Qué coraje!</Big>
  </>
));

// 19) Y esa era la misma copa que en 1966 se habían robado en Londres y que rescató un perrito llamado Pickles.
const E19 = escena(({ f, t }) => (
  <>
    <Bg a="#a8dadc" b="#1d3557" />
    <Pop x={540} y={230} w="1966"><Calendario arriba="Londres" abajo="1966" w={340} /></Pop>
    <Pop x={380} y={800} w="perrito"><Perro w={420} cola={f / 2} olfatea={Math.abs(Math.sin(f / 8))} /></Pop>
    <Pop x={760} y={700} w="rescató"><Copa h={300} /></Pop>
    <Big x={540} y={1040} w="pickles" color="#fff" size={140}>Pickles</Big>
    {ya(f, t("rescató")) && <Lbl x={820} y={460} w="rescató" fondo="#ffd60a" g={8} size={44}>¡La encontró!</Lbl>}
  </>
));

// 20) Allá un lomito la salvó. Acá la historia fue muy diferente.
const E20 = escena(({ f }) => (
  <>
    <div style={{ position: "absolute", left: 0, top: 0, width: 540, height: 1920, background: "#52b788" }} />
    <div style={{ position: "absolute", left: 540, top: 0, width: 540, height: 1920, background: "#6c757d" }} />
    <div style={{ position: "absolute", left: 532, top: 0, width: 16, height: 1920, background: "#000" }} />
    <Pop x={270} y={760}><Perro w={300} cola={f / 2} medalla /></Pop>
    <Pop x={300} y={500}><Copa h={220} /></Pop>
    <Lbl x={270} y={200} w="allá" fondo="#fff">Allá</Lbl>
    <Pop x={810} y={640} w="acá"><Copa h={300} fantasma /></Pop>
    <Lbl x={810} y={200} w="acá" fondo="#111" color="#fff">Acá</Lbl>
    <Big x={810} y={950} w="diferente" color="#e63946" size={170}>✗</Big>
  </>
));

// 21) Hoy Brasil nomás tiene una réplica. Y desde el 74,
const E21 = escena(({ f, t }) => (
  <>
    <Bg a={BRA} b={BRA2} />
    {!ya(f, t("74")) && <><Pop x={540} y={640}><Copa h={440} /></Pop><Pop x={540} y={900} w="réplica" g={-8}><Sello>Réplica</Sello></Pop></>}
    {ya(f, t("74")) && <Big x={540} y={620} w="74" size={300} color="#fff">1974</Big>}
    <Lbl x={540} y={170} w="hoy" fondo="#fff">Hoy en Brasil</Lbl>
  </>
));

// 22) la FIFA entrega la copa actual, que ya nadie se queda:
const E22 = escena(() => (
  <>
    <Bg a="#ffd166" b="#b5651d" rayos />
    <Pop x={540} y={620} w="copa"><CopaActual h={500} /></Pop>
    <Lbl x={540} y={170} w="fifa" fondo="#1d3557" color="#fff">La copa actual</Lbl>
    <Pop x={540} y={1000} w="nadie" g={-6} fuerte><Sello size={78}>Nadie se la queda</Sello></Pop>
  </>
));

// 23) el campeón la alza un ratito para la foto y luego le dan su copia.
const E23 = escena(({ f, t }) => (
  <>
    <Bg a="#3a86ff" b="#03045e" rayos />
    <Pop x={460} y={800}><Jugador color="#e63946" size={300} cara="risa" brazo={80} /></Pop>
    <En x={540} y={interp(f, [t("alza") - 4, t("alza") + 8], [700, 420])} escala={ya(f, t("copia")) ? 0.6 : 1}><CopaActual h={360} /></En>
    <Flash f={f} t0={t("foto")} />
    <Lbl x={800} y={200} w="foto" fondo="#fff" g={8}>📸 ¡La foto!</Lbl>
    <Lbl x={540} y={1040} w="copia" fondo="#ffd60a">Y su copia</Lbl>
  </>
));

// 24) Por si algún sabelotodo te quiere contar mal la historia de los Mundiales,
const E24 = escena(() => (
  <>
    <Bg a="#8338ec" b="#240046" />
    <Pop x={540} y={760}><Gente size={300} color="#ff006e" cara="risa" acc={["lentes"]} brazo={100} /></Pop>
    <Pop x={560} y={380} w="contar"><Bocadillo size={58}>Pues fíjate que…</Bocadillo></Pop>
    <Big x={540} y={170} w="sabelotodo" size={120}>Sabelotodo</Big>
  </>
));

// 25) nomás párale el carro y dile que...  (y vuelve al inicio)
const E25 = escena(({ f, dur, frase }) => (
  <>
    <Bg a="#e63946" b="#370617" rayos />
    <Pop x={540} y={660} w="párale" fuerte><Alto size={480} /></Pop>
    <Lbl x={540} y={200} fondo="#111" color="#ffd60a" size={50}>Joto el que no dé like</Lbl>
    <Portal f={f} desde={dur - 26} Primera={E01} frase={frase} x={SX} y={SY} r={SR} />
  </>
));

export const copaRobada: DefShort = {
  datos,
  musica: "musica.mp3",
  bucle: { x: SX, y: SY, r: SR, frames: 12 },
  escenas: {
    e01: E01, e02: E02, e03: E03, e04: E04, e05: E05, e06: E06, e07: E07, e08: E08, e09: E09, e10: E10, e11: E11, e12: E12, e13: E13,
    e14: E14, e15: E15, e16: E16, e17: E17, e18: E18, e19: E19, e20: E20, e21: E21, e22: E22, e23: E23, e24: E24, e25: E25,
  },
};

