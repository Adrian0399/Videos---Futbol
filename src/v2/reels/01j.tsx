import React from "react";
import { AbsoluteFill } from "remotion";
import datos from "../../datos/01e-balon-blanco-negro-v3.json";
import bocas from "../../datos/01e-balon-blanco-negro-v3-bocas.json";
import { Actor, actua, type Pose } from "../actor";
import { B, BalonG, BalonViejo, Brillo, Camara, Capa, Confeti, Estrella, Fondo, Gancho, Globo, Letras, Lluvia, Nieve, PapelPicado, Partido, Polvo, Pum, Rayos, S, Satelite, Tele, Velocidad, Vineta, golpe, ip, pop } from "../cosas";
import { M, TAU, cam, corre, temblor, type DefV2, type Toma } from "../ayudas";

// el alias del callejón se usa en la primera y en la última toma: mismo encuadre para el bucle
const Callejon: React.FC = () => <Fondo k="callejon" luz={1.3} oy={-60} z={1.16} />;
/** La sala, bajada de tono para que resalten los personajes. */
const Sala: React.FC<{ luz?: number; sat?: number; blur?: number; ox?: number; tinte?: string }> = ({ luz = 1, sat = 1, ...q }) => <Fondo k="sala" luz={luz * .8} sat={sat * .68} {...q} />;
const GIRA: Partial<Pose> = { mi: [30, 700], ri: 0, md: [850, 1420], cab: -3, mx: -.5, my: -.25 };
const BolaDedo: React.FC<{ F: number; e?: number; pent?: string; hex?: string }> = ({ F, e = 1, pent, hex }) => <g transform={`translate(-22 ${-206 - 205 * e}) scale(${e})`}><BalonG r={205} ry={F * .13} rx={.35} pent={pent} hex={hex} /></g>;

const TOMAS: Toma[] = [
  // 1 · El balón de fut es blanco y negro por culpa de
  { t: 0, r: ({ f, d, g }) => {
    const bl = f >= g(.68) && f < g(1.22), ne = f >= g(1.22) && f < g(1.66);
    return <Camara cam={cam(f, d, {}, { z: 1.1, y: -40 })}><Callejon /><Capa><S>
      {bl && <Rayos x={270} y={560} col="#fff" op={.35} />}{ne && <Rayos x={270} y={560} col="#000" op={.4} />}
      <M x={560} y={1800} alto={1400} animo={bl || ne ? "sorpresa" : "picaro"} manoI="apunta" luz="#ffb75a" pose={actua(f, [[0, GIRA], [g(.68), { mx: -.9, my: -.6, cab: -7 }], [g(1.66), { mx: .2, my: 0, cab: 3, md: [900, 1050], rd: 30 }]])} manoD={f > g(1.66) ? "palma" : "puno"} enManoI={<BolaDedo F={f} pent={bl ? "#f2f2f2" : "#191919"} hex={ne ? "#26262a" : "#ffffff"} />} />
    </S></Capa><Vineta /></Camara>;
  } },
  // 2 · la tele de tu abuelito, wey.
  { t: 2.4, ent: "latigo", r: ({ f, d, g }) => <Camara cam={cam(f, d, { z: 1.02 }, { z: 1.12, x: 60 })}><Sala luz={1.05} blur={2} /><Capa><S>
      <Actor tipo="abuelo" x={715} y={1560} alto={1250} semilla={3} animo={f > g(2.94) ? "enojado" : "feliz"} fuerte={f > g(2.94) ? 1 : 0} pose={actua(f, [[0, { mi: [150, 1080], md: [860, 1090], cab: 6 }], [g(2.94), { cab: -8, mx: -.9, mi: [90, 1010], md: [900, 1020] }]])} manoI="palma" manoD="palma" luz="#ffc36a" /></S>
      <Tele x={730} y={1230} w={620}><Partido /></Tele></Capa>
    <Capa p={1.35}><S><M x={ip(f, [0, 12], [-260, 170], "out")} y={2010} alto={1430} semilla={1} animo="picaro" manoD="pulgar" manoI="puno" pose={actua(f, [[0, { md: [830, 900], rd: 78, giro: .3 }], [g(2.94), { md: [960, 960], rd: 88, mx: .9, cab: 6 }], [g(3.68), { mx: 0, cab: -2 }]])} luz="#ffc36a" /></S></Capa><Vineta /></Camara> },
  // 3 · No mames.
  { t: 4.05, ent: "zoom", r: ({ f }) => <Camara cam={{ z: 1 + ip(f, [0, 28], [0, .1], "lin"), ...temblor(f, golpe(f, 3, 16)) }}><Sala luz={.7} blur={12} tinte="rgba(200,40,20,.35)" /><Capa><S><Velocidad op={.35} y={820} />
      <M x={470} y={3280} alto={3100} animo="asco" manoI="abierta" pose={actua(f, [[0, { cab: 4, my: -.3 }], [2, { cab: -8, my: -1, mx: .3, mi: [150, 560], ri: 28 }], [15, { cab: 6, mi: [210, 470], ri: 34 }]], 7)} /></S></Capa><Vineta f={.6} /></Camara> },
  // 4 · Sí, cabrón, esa caja de muerto de bulbos
  { t: 4.98, ent: "zoom", r: ({ f, d, g }) => {
    const m = pop(f, g(6.74)), bu = g(7.26);
    return <Camara cam={{ ...cam(f, d, { z: 1.02, y: 40 }, { z: 1.13, y: -10 }), ...(f > g(6.74) ? temblor(f, golpe(f, g(6.74), 12)) : {}) }}><Sala luz={1 - .5 * m} blur={3} tinte={`rgba(20,16,60,${.42 * m})`} /><Capa>
      <S>{m > 0 && <g transform={`translate(600 880) scale(${m})`}><g transform="translate(0 -440)">{Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * TAU; return <g key={i} transform={`translate(${Math.cos(a) * 205} ${Math.sin(a) * 175})`}>{[0, 1, 2, 3, 4].map((q) => <circle key={q} cx={Math.cos(q * 1.257) * 24} cy={Math.sin(q * 1.257) * 24} r={25} fill={i % 2 ? "#fff" : "#f2c4d8"} stroke={B} strokeWidth={6} />)}<circle r={15} fill="#ffc21f" stroke={B} strokeWidth={5} /></g>; })}</g></g>}</S>
      <Tele x={620} y={970} w={740} brillo={.9} mov={f > bu ? Math.sin(f * 2) * golpe(f, bu, 1.6) : 0} antena={m < .5}><Partido zoom={1.1} /></Tele>
      <S>{m > 0 && <g transform={`translate(620 700) scale(${m})`}><path d="M-250 -34 Q0 26 250 -34 L250 46 Q0 106 -250 46 Z" fill="#5a2a86" stroke={B} strokeWidth={10} /><text textAnchor="middle" y={40} fontSize={74} fontFamily="Caveat" fontWeight={700} fill="#ffe27a">descanse en paz</text></g>}
        {m > 0 && [250, 990].map((x, i) => <g key={x} transform={`translate(${x} 1260) scale(1 ${m})`}><circle cy={-260} r={150 + Math.sin(f / 2 + i) * 9} fill="#ffb03a" opacity={.16} /><rect x={-32} y={-190} width={64} height={250} rx={10} fill="#fbf3dc" stroke={B} strokeWidth={10} /><path d="M-32 -180 q14 60 22 20 q12 70 22 10 q8 40 20 -20" fill="#fff" stroke={B} strokeWidth={6} /><path d={`M0 -306 Q${34 + Math.sin(f / 2 + i) * 9} -236 0 -204 Q${-34 + Math.sin(f / 2 + i) * 9} -236 0 -306 Z`} fill="#ff9d1f" stroke={B} strokeWidth={7} /></g>)}
        {f >= bu - 2 && [0, 1, 2, 3].map((i) => { const e = pop(f, bu - 2 + i * 2, 7), n = .7 + .3 * Math.sin(f * 1.3 + i * 2); return e > 0 && <g key={i} transform={`translate(${410 + i * 140} ${655 - (i % 3) * 18}) scale(${e})`}><circle cy={-100} r={130} fill="#ff8a1f" opacity={.24 * n} /><path d="M-40 0 L-44 -110 Q-40 -176 0 -180 Q40 -176 44 -110 L40 0 Z" fill={`rgba(255,${190 * n + 40},110,.82)`} stroke={B} strokeWidth={9} /><path d="M-20 -30 L-20 -110 L0 -84 L20 -110 L20 -30" fill="none" stroke="#a02c06" strokeWidth={8} /><rect x={-46} y={-14} width={92} height={44} rx={8} fill="#3b3b42" stroke={B} strokeWidth={8} /></g>; })}</S></Capa>
      <Capa p={1.5}><S><M x={110} y={2230} alto={1480} semilla={2} animo={f > g(6.74) ? "triste" : "picaro"} manoI="palma" manoD="palma" pose={actua(f, [[0, { giro: .7, mx: .8, md: [760, 960], rd: 60 }], [g(6.74), { md: [560, 1040], mi: [480, 1060], ri: 18, rd: -18, cab: 9, my: .5, mx: .6 }], [bu, { cab: -3, my: -.6, md: [820, 860], rd: 20 }]])} /></S></Capa><Vineta /></Camara>;
  } },
  // 5 · a la que le tenías que poner un pinche gancho de ropa como antena
  { t: 7.78, ent: "corte", r: ({ f, d, g }) => {
    const w = Math.sin(f / 4) * 60, u = Math.sin(f / 6.3) * 40;
    return <Camara cam={cam(f, d, { z: 1.12, x: 50 }, { z: 1.02, x: -10 })}><Sala luz={1} blur={3} ox={30} /><Capa>
      <S><Actor tipo="abuelo" x={790} y={1640} alto={1330} semilla={5} animo="enojado" manoI="puno" manoD="puno" pose={actua(f, [[0, { mi: [-60 + w, 720 + u], md: [190 + w, 800 + u], ri: -20, rd: -30, cab: -9 + w * .06, my: -.7, mx: -.6, tor: -5 + w * .05 }]])} frente={<g transform={`translate(${20 + w} ${560 + u}) rotate(${w * .3 - 8})`}><Gancho s={1.7} /></g>} luz="#ffc36a" /></S>
      <Tele x={400} y={1160} w={620} antena={false} brillo={.8} mov={Math.sin(f / 3) * .8}><Nieve /></Tele>
      <S>{f > g(9.46) && <g transform={`translate(${250 + w * .6} 800)`}>{[0, 1, 2].map((i) => <path key={i} d={`M${-30 + i * 40} ${Math.sin(f + i) * 12} l18 -36 l10 22 l22 -40`} fill="none" stroke="#9fe4ff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" opacity={(f + i * 2) % 5 < 3 ? 1 : 0} />)}</g>}
        {f > g(9.46) && <Letras x={290} y={420} t="¡BZZZT!" s={120} g={-9 + Math.sin(f) * 2} e={pop(f, g(9.46))} col="#9fe4ff" col2="#1b4a9c" />}</S></Capa>
      <Capa p={1.5}><S><M x={930} y={2360} alto={1450} flip animo="picaro" manoI="puno" manoD="abierta" pose={actua(f, [[0, { giro: .5, mx: .8, my: -.3, mi: [180, 1300], md: [900, 900], rd: 26 }], [g(9.46), { my: -.8, cab: 7, md: [960, 760], rd: 12 }], [g(10.42), { md: [900, 980], cab: -4 }]])} /></S></Capa><Vineta /></Camara>;
  } },
  // 6 · para que agarrara señal.
  { t: 10.86, ent: "zoom", r: ({ f, d, g }) => {
    const s = g(11.5), ok = f >= s;
    return <Camara cam={{ ...cam(f, d, { z: 1.04, y: 30 }, { z: 1.12, y: 10 }), ...(ok ? temblor(f, golpe(f, s, 10)) : {}) }}><Sala luz={ok ? 1.15 : .9} blur={3} /><Capa><S>{ok && <Rayos x={350} y={1100} op={.3} />}
      <Actor tipo="abuelo" x={ok ? 790 : 790 + Math.sin(f / 2) * 8} y={1700} alto={1330} semilla={5} animo={ok ? "sorpresa" : "dolor"} pose={actua(f, [[0, { mi: [40, 700], md: [900, 420], ri: -20, rd: 20, pi: [240, 2060], pd: [700, 2060] }], [3, { pi: [20, 1660], pd: [560, 2070], mi: [-80, 700], md: [1090, 380], tor: 11, cab: -14 }]], 8)} frente={<g transform="translate(-40 560) rotate(-20)"><Gancho s={1.7} /></g>} /></S>
      <Tele x={350} y={1190} w={600} antena={false} brillo={ok ? 1.1 : .6}>{ok ? <Partido /> : <Nieve />}</Tele>
      <S><Letras x={330} y={690} t="¡SEÑAL!" s={150} g={-7} e={pop(f, s)} /><Globo x={620} y={330} w={760} h={190} t={["¡NO TE MUEVAS!"]} s={74} e={pop(f, s + 5)} cola={[190, 90]} /></S></Capa><Vineta /></Camara>;
  } },
  // 7 · Agárrate, que ahí te va el chisme.
  { t: 12.46, ent: "latigo", r: ({ f, d, g }) => {
    const c = pop(f, g(13.62), 12);
    return <Camara cam={cam(f, d, { z: 1 }, { z: 1.09 })}><Fondo k="vecindad" luz={1.05} blur={5} /><Capa><S>
      <g transform={`translate(${-420 + 400 * c} 60) rotate(${16 * c} 0 1500)`}><Actor tipo="morro" x={130} y={2350} alto={1650} semilla={8} animo="sorpresa" boca={.35} pose={actua(0, [[0, { mi: [150, 1200], giro: .8, mx: .9, cab: 6 }]])} /></g>
      <g transform={`translate(${420 - 400 * c} 0) rotate(${-14 * c} 1080 1500)`}><Actor tipo="abuelo" x={985} y={2420} alto={1750} flip semilla={4} animo="sorpresa" pose={actua(0, [[0, { giro: .8, mx: .9, cab: 6 }]])} /></g>
      <M x={545} y={2650} alto={2380} animo={f > g(13.0) ? "picaro" : "sorpresa"} fuerte={f > g(13.72) ? 1 : 0} manoD="palma" manoI="abierta" luz="#ffb75a" pose={actua(f, [[0, { mi: [40, 800], ri: -20, md: [930, 800], rd: 20 }], [g(13.0), { md: [800, 640], rd: -14, giro: .5, mx: .7, cab: 7, mi: [200, 1250] }], [g(13.72), { mx: -.6, cab: 9 }], [g(14.1), { mx: 0 }]])} /></S></Capa><Vineta f={.6} /></Camara>;
  } },
  // 8 · Antes, los balones eran cafés,
  { t: 14.6, ent: "zoom", r: ({ f, d, g }) => <Camara cam={cam(f, d, { z: 1.1, y: -20 }, { z: 1, y: 0 })}><Fondo k="bodega" luz={1.15} blur={2} tinte="rgba(140,80,20,.14)" /><Capa><S><Polvo />
      <M x={540} y={1850} alto={1430} animo={f > g(16.06) ? "asco" : "serio"} manoI="agarra" manoD="agarra" luz="#ffcf7a" pose={actua(f, [[0, { mi: [190, 1330], md: [720, 1330], ri: 70, rd: -70, my: .8, cab: 5 }], [g(15.0), { mi: [130, 1090], md: [760, 1090], ri: 60, rd: -60 }], [g(16.06), { my: .5, cab: -9, giro: -.4, mi: [170, 1180], md: [790, 1180] }]])}
        frente={<g transform={`translate(450 ${ip(f, [g(15.0), g(15.0) + 9], [1290, 1060], "out") + ip(f, [g(16.06), g(16.06) + 8], [0, 80])})`}><BalonViejo r={250} giro={Math.sin(f / 9) * 9} f={f} /></g>} /></S></Capa>
    <Capa p={1.2}><S><Letras x={270} y={330} t="¿CAFÉS?" s={150} g={-8} e={pop(f, g(16.06))} col="#d99a5c" col2="#4a240b" /></S></Capa><Vineta /></Camara> },
  // 9 · de puro cuero tieso
  { t: 16.98, r: ({ f, d, g }) => {
    const t1 = g(17.5), t2 = g(17.72), t3 = g(17.95), due = f > t3 + 1;
    return <Camara cam={{ ...cam(f, d, { z: 1.02 }, { z: 1.1 }), ...temblor(f, golpe(f, t1, 9, 5) + golpe(f, t2, 9, 5) + golpe(f, t3, 18, 6)) }}><Fondo k="bodega" luz={1} blur={5} ox={-40} /><Capa><S><Polvo />
      <g transform={`translate(780 1120) scale(${1 - golpe(f, t1, .05, 5) - golpe(f, t3, .07, 5)})`}><ellipse cy={300} rx={270} ry={36} fill="#000" opacity={.45} /><BalonViejo r={280} giro={-12} f={f} /></g>
      <M x={250} y={2130} alto={1560} animo={due ? "dolor" : "serio"} manoD={due ? "abierta" : "puno"} manoI="puno" luz="#ffcf7a" pose={actua(f, [[0, { md: [900, 820], rd: 60, giro: .6, mx: .8, my: .5 }], [t1 - 3, { md: [1010, 960], rd: 95 }], [t1 + 1, { md: [900, 820] }], [t2 - 3, { md: [1010, 960] }], [t2 + 1, { md: [880, 780] }], [t3 - 3, { md: [1020, 960] }], [t3 + 1, { md: [820, 520], rd: 15, cab: -10, my: -.4 }]], 3)} />
      <Pum x={640} y={620} r={130} t="TOC" s={86} e={pop(f, t1, 5)} g={-14} /><Pum x={850} y={480} r={130} t="TOC" s={86} e={pop(f, t2, 5)} g={9} /><Pum x={470} y={350} r={165} t="¡AUCH!" s={100} e={pop(f, t3 + 1, 5)} col="#ff7a3a" col2="#c22" /></S></Capa><Vineta /></Camara>;
  } },
  // 10 · y con unas agujetas bien culeras.
  { t: 18.22, r: ({ f, d, g }) => <Camara cam={cam(f, d, { z: 1.16, x: 120 }, { z: 1.02, x: -30 })}><Fondo k="bodega" luz={.75} blur={9} /><Capa><S>
      <g transform="translate(650 1010)"><BalonViejo r={610} giro={-14 + f * .16} f={f} /></g>
      {[0, 1, 2].map((i) => { const a = f / 6 + i * 2.1, x = 680 + Math.cos(a) * 330, y = 640 + Math.sin(a * 1.7) * 210; return <g key={i} transform={`translate(${x} ${y})`}><ellipse cx={-16} cy={-14} rx={20} ry={9 + Math.sin(f * 2) * 6} fill="#dff" opacity={.8} stroke={B} strokeWidth={4} /><ellipse cx={14} cy={-14} rx={20} ry={9 + Math.sin(f * 2) * 6} fill="#dff" opacity={.8} stroke={B} strokeWidth={4} /><ellipse rx={18} ry={13} fill="#3a4a2a" stroke={B} strokeWidth={5} /></g>; })}
      <Letras x={690} y={350} t="¡GUÁCALA!" s={124} g={-7} e={pop(f, g(19.6))} col="#b6e23a" col2="#3a5a0c" /></S></Capa>
    <Capa p={1.4}><S><M x={230} y={2400} alto={1800} animo="asco" manoD="apunta" manoI="puno" pose={actua(f, [[0, { giro: .7, mx: .9, my: .1, md: [900, 860], rd: 62 }], [g(19.14), { md: [610, 640], rd: -36, cab: -10, mx: .6 }], [g(19.64), { cab: -14, mx: 0, my: -.3 }]])} /></S></Capa><Vineta /></Camara> },
  // 11 · ¡Una mentada de madre!
  { t: 20.55, ent: "zoom", r: ({ f, g }) => {
    const p = 7, salta = Math.abs(Math.sin((f - p) / 4.4)) * 120, h = f > p;
    return <Camara cam={{ z: 1.04 + f * .001, ...temblor(f, golpe(f, p, 26)) }}><Fondo k="lluvia" luz={1.25} blur={3} /><Capa><S>{h && f < p + 10 && <Velocidad x={330} y={1430} r0={300} op={.6} />}
      <Actor tipo="retro" x={600} y={1700} alto={1300} semilla={2} animo={h ? "dolor" : "enojado"} boca={h ? .75 : 0} manoI={h ? "agarra" : "puno"} manoD={h ? "agarra" : "puno"} pose={actua(f, [[0, { pi: [560, 1900], pd: [640, 2060], tor: 9, mi: [40, 1000], md: [960, 1200] }], [3, { pi: [-20, 1870], tor: -9, mi: [330, 1150], md: [990, 900] }], [p + 2, { pi: [330, 1560], mi: [250, 1480], md: [470, 1500], ri: 160, rd: 190, tor: 5, cab: 9 }]], 5)} sombra estilo={{ transform: `translateY(${h ? -salta : 0}px)` }} />
      <g transform={`translate(${255 - golpe(f, p, 26)} 1560)`}><ellipse cy={150} rx={150} ry={24} fill="#000" opacity={.4} /><BalonViejo r={140} f={f} giro={20} /></g>
      {h && <g transform={`translate(420 ${1330 - salta})`}>{[0, 1, 2].map((i) => <path key={i} d={`M${i * 34 - 34} ${-20 - (f * 3 + i * 9) % 30} l0 -30`} stroke="#ff4a2a" strokeWidth={10} strokeLinecap="round" />)}</g>}
      <Globo x={500} y={190} w={760} h={180} t={["¡#$%&@*!"]} s={124} e={pop(f, p + 1)} cola={[90, 80]} col="#fff" /></S></Capa><Vineta /></Camara>;
  } },
  // 12 · Si llovía, esa madre absorbía agua como esponja;
  { t: 22.2, ent: "latigo", r: ({ f, d, g }) => {
    const h = ip(f, [g(23.4), g(24.7)], [0, 1]), sq = g(24.54), r = 170 + h * 170 + golpe(f, sq, 26) * Math.cos(f);
    return <Camara cam={{ ...cam(f, d, { z: 1.1, y: 30 }, { z: 1, y: 0 }), ...temblor(f, golpe(f, sq, 14)) }}><Fondo k="lluvia" luz={.95} blur={1.5} /><Capa><S><ellipse cx={540} cy={1500} rx={430} ry={70} fill="#24384a" opacity={.8} /><ellipse cx={540} cy={1494} rx={390} ry={56} fill="#6f93ad" opacity={.55} />
      <Actor tipo="retro" x={545} y={1560} alto={1290} semilla={2} mojado animo={f > g(24.1) ? "dolor" : f > g(23.3) ? "sorpresa" : "triste"} boca={f > g(24.1) ? .3 : 0} manoI="agarra" manoD="agarra" pose={actua(f, [[0, { mi: [210, 1500], md: [680, 1500], ri: 150, rd: -150, my: .9, tor: 3 }], [g(23.2), { mi: [130, 1560], md: [770, 1560] }], [g(24.1), { mi: [20, 1500], md: [890, 1500], cab: 7, dy: 60, pi: [140, 2060], pd: [820, 2060] }]])} />
      <g transform={`translate(545 ${1500 - r})`}><BalonViejo r={r} hinch={h} mojado f={f} giro={4} />
        {h > .1 && [0, 1, 2, 3, 4, 5].map((i) => { const q = ((f * 2 + i * 17) % 40) / 40, a = -Math.PI * (.08 + i * .168); return <path key={i} transform={`translate(${Math.cos(a) * (r + q * 120)} ${Math.sin(a) * (r + q * 120) + q * q * 150})`} d="M0 -26 Q18 6 0 14 Q-18 6 0 -26 Z" fill="#a9dcff" stroke="#1d4a6e" strokeWidth={5} opacity={h * (1 - q)} />; })}</g>
      <Letras x={545} y={330} t="¡SPLOSH!" s={160} g={-6} e={pop(f, sq)} col="#a9dcff" col2="#1b4a9c" /><Lluvia /></S></Capa><Vineta f={.6} /></Camara>;
  } },
  // 13 · lo cabeceabas
  { t: 25.42, r: ({ f }) => {
    const h = 15, k = ip(f, [0, h], [0, 1], "in"), des = f - h;
    return <Camara cam={{ z: f < h ? 1.02 : 1.12 + golpe(f, h, .16), y: -20, r: f >= h ? -4 : 0, ...temblor(f, golpe(f, h, 34)) }}><Fondo k="lluvia" luz={1.1} blur={3} /><Capa><S>{f >= h && <Velocidad x={520} y={640} r0={300} op={.75} />}
      <Actor tipo="retro" x={510} y={1900} alto={1500} semilla={2} mojado animo={f < h ? "enojado" : "dolor"} boca={f < h ? 0 : 1} manoI="puno" manoD="puno" pose={actua(f, [[0, { dy: 60, pi: [240, 2060], pd: [720, 2060], my: -.9, cab: 4 }], [5, { dy: -90, pi: [220, 1850], pd: [760, 1900], mi: [20, 1120], md: [980, 1120], cab: -10 }], [h, { cab: 15, tor: 7, dy: -30 }]], 7)} />
      <g transform={`translate(${f < h ? 1300 - 740 * k : 560 - des * 5} ${f < h ? -160 + 560 * k : 400 - des * 9 + des * des * .7}) scale(${f >= h && f < h + 4 ? "1.16 .78" : "1 1"})`}><BalonViejo r={215} mojado hinch={.5} giro={f * 12} f={f} /></g>
      <Pum x={760} y={700} r={210} t="¡POC!" s={140} e={pop(f, h, 5)} g={10} /><Lluvia n={50} /></S></Capa>{f >= h && f < h + 3 && <AbsoluteFill style={{ background: "#fff", opacity: .85 - (f - h) * .28 }} />}</Camara>;
  } },
  // 14 · y quedabas viendo estrellitas, todo pendejo.
  { t: 26.2, ent: "zoom", r: ({ f, d, g }) => {
    const E = (at: boolean) => Array.from({ length: 6 }, (_, i) => { const a = f / 9 + (i / 6) * TAU, z = Math.sin(a); return (at ? z < 0 : z >= 0) && <Estrella key={i} x={540 + Math.cos(a) * 430} y={400 + z * 105} r={(58 + z * 14) * pop(f, g(26.74) + i)} g={f * 6 + i * 30} col={i % 2 ? "#ffd21f" : "#fff"} />; });
    return <Camara cam={{ ...cam(f, d, { z: 1 }, { z: 1.12 }), r: Math.sin(f / 10) * 3 }}><Fondo k="lluvia" luz={1} blur={9} tinte="rgba(90,40,140,.25)" /><Capa><S><g opacity={.35}><Rayos x={540} y={720} col="#c69cff" /></g>{E(true)}
      <Actor tipo="retro" x={510} y={2700} alto={2420} semilla={2} mojado animo="mareado" boca={f > g(27.76) ? .5 : .16} pose={actua(0, [[0, { cab: Math.sin(f / 8) * 11, tor: Math.sin(f / 8 + 1) * 3, mi: [100, 1300], md: [920, 1300] }]])} />{E(false)}
      {f > g(27.76) && <g transform={`translate(${560 + Math.sin(f / 5) * 14} 1210)`}><path d={`M-10 0 q${Math.sin(f / 4) * 14} 60 0 ${ip(f, [g(27.76), d], [10, 130])}`} stroke="#bfe6ff" strokeWidth={18} fill="none" strokeLinecap="round" opacity={.9} /></g>}</S></Capa><Vineta /></Camara>;
  } },
  // 15 · Pero llega 1970, y se arma
  { t: 28.96, ent: "flash", r: ({ f, d, g }) => {
    const n = Math.round(ip(f, [g(29.25), g(30.05)], [1930, 1970], "out")), l = f >= g(30.05), e = pop(f, g(29.2));
    return <Camara cam={{ ...cam(f, d, { z: 1.16, y: 60 }, { z: 1, y: 0 }), ...temblor(f, golpe(f, g(30.05), 18)) }}><Fondo k="estadio" luz={1.05} sat={1.1} /><Capa p={.7}><S><g opacity={.5}><Rayos x={540} y={560} col="#fff3c0" /></g><Letras x={540} y={400} t={`${n}`} s={390} e={e * (l ? 1 + golpe(f, g(30.05), .16) : 1)} col={l ? "#ffd21f" : "#fff"} col2="#b3221c" borde={.12} />{l && <Confeti t0={0} n={60} />}</S></Capa>
      <Capa p={1.15}><S><M x={ip(f, [0, g(30.0)], [-250, 540], "out")} y={1830} alto={1060} animo="feliz" manoI={l ? "puno" : "abierta"} manoD={l ? "puno" : "abierta"} pose={l ? actua(f, [[0, corre(g(30.05))], [g(30.05), { ...actua(0, [[0, {}]]), mi: [40, 420], md: [970, 420], ri: -12, rd: 12, dy: -60 }], [g(30.05) + 9, { dy: 0 }], [g(31.0), { md: [960, 700], cab: 5 }]], 8) : actua(0, [[0, corre(f)]])} /></S></Capa><Vineta f={.35} /></Camara>;
  } },
  // 16 · el Mundial aquí, en México.
  { t: 31.32, ent: "latigo", r: ({ f, d, g }) => <Camara cam={cam(f, d, { z: 1.02, x: -30 }, { z: 1.1, x: 20 })}><Fondo k="estadio" luz={1} blur={4} sat={1.15} /><Capa p={.7}><S><PapelPicado y={150} /><g transform="translate(-60 190)"><PapelPicado y={150} /></g></S></Capa><Capa><S>
      <M x={320} y={2050} alto={1500} animo={f > g(32.55) ? "risa" : "feliz"} manoI={f > g(31.88) && f < g(32.55) ? "apunta" : "puno"} manoD="puno" pose={actua(f, [[0, { md: [880, 860], rd: 8, mi: [110, 1040], ri: -30 }], [g(31.88), { mi: [90, 1330], ri: 186, my: .5, cab: 5 }], [g(32.55), { mi: [90, 520], ri: -8, my: 0, cab: -5, md: [880, 740] }]])}
        enManoD={<g transform="scale(-1 1) rotate(6)"><path d="M0 330 L0 -900" stroke={B} strokeWidth={40} strokeLinecap="round" /><path d="M0 330 L0 -900" stroke="#b9803d" strokeWidth={22} strokeLinecap="round" /><circle cy={-915} r={26} fill="#ffd21f" stroke={B} strokeWidth={10} />
          {(() => { const W = 640, H = 400, o = (x: number) => Math.sin(f / 4 - x / 120) * 34 * (x / W), n = 24, P = (a: number, b: number, y: number) => Array.from({ length: n + 1 }, (_, i) => { const x = a + ((b - a) * i) / n; return `${x} ${y + o(x)}`; }); const T = (a: number, b: number, c: string) => <path key={c} d={`M${[...P(a, b, -880), ...P(a, b, -880 + H).reverse()].join("L")}Z`} fill={c} />; return <g><path d={`M${[...P(0, W, -880), ...P(0, W, -880 + H).reverse()].join("L")}Z`} fill={B} stroke={B} strokeWidth={24} strokeLinejoin="round" />{T(0, W / 3, "#0b7a43")}{T(W / 3, (2 * W) / 3, "#ffffff")}{T((2 * W) / 3, W, "#cf2130")}</g>; })()}</g>} />
      {f > g(32.55) && <Confeti t0={0} n={50} />}</S></Capa><Vineta f={.35} /></Camara> },
  // 17 · ¡A huevo!
  { t: 33.05, ent: "zoom", r: ({ f, g }) => <Camara cam={{ z: 1.02 + f * .003, ...temblor(f, golpe(f, 5, 26)) }}><AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #ffdf5a, #f0811c 60%, #b3221c)" }} /><Capa><S><Rayos x={540} y={760} col="#fff" op={.3} /><Velocidad op={.55} y={760} />
      <M x={530} y={2720} alto={2350} animo="risa" manoI="puno" manoD="puno" pose={actua(f, [[0, { mi: [120, 1250], md: [900, 1250] }], [2, { mi: [-20, 560], md: [1010, 560], ri: -8, rd: 8, cab: -6 }], [10, { mi: [60, 760], md: [930, 760], cab: 5 }], [16, { mi: [-20, 520], md: [1010, 520], cab: -4 }], [24, { mi: [50, 700], md: [940, 700], cab: 4 }], [31, { mi: [-20, 540], md: [1010, 540] }]], 6)} /><Confeti n={60} /></S></Capa></Camara> },
  // 18 · El primer Mundial transmitido en vivo y a todo color.
  { t: 34.45, ent: "corte", r: ({ f, d, g }) => {
    const t = g(36.6), R = ip(f, [t, t + 15], [0, 1700], "in"), ce = f > t;
    const cont = <Camara cam={cam(f, d, { z: 1.12 }, { z: 1.02 })}><Fondo k="estadio" luz={1.05} sat={1.45} blur={1.5} /><Capa><S>
      <M x={540} y={1840} alto={1300} animo={ce ? "feliz" : f > g(35.94) ? "sorpresa" : "picaro"} manoI={ce ? "abierta" : "puno"} manoD={ce ? "abierta" : "apunta"} pose={actua(f, [[0, { md: [900, 900], rd: 14 }], [g(35.36), { md: [820, 760], rd: -10, cab: 5 }], [t - 5, { mi: [330, 1150], md: [600, 1150], cab: 6, dy: 30 }], [t, { mi: [-60, 560], md: [1060, 560], ri: -34, rd: 34, cab: -5, dy: -30 }]], 8)} /></S></Capa></Camara>;
    return <AbsoluteFill><AbsoluteFill style={{ filter: "grayscale(1) contrast(1.05)" }}>{cont}</AbsoluteFill>{R > 0 && <AbsoluteFill style={{ clipPath: `circle(${R}px at 540px 1000px)` }}>{cont}{ce && <S><Confeti cols={["#ff3b6b", "#ffd21f", "#17c3b2", "#7a5cff", "#2dc653"]} n={70} /></S>}</AbsoluteFill>}
      {R > 0 && R < 1600 && <S><circle cx={540} cy={1000} r={R} fill="none" stroke="#fff" strokeWidth={26} />{["#ff3b6b", "#ffd21f", "#2dc653", "#2e9bff"].map((c, i) => <circle key={c} cx={540} cy={1000} r={Math.max(0, R - 34 - i * 26)} fill="none" stroke={c} strokeWidth={24} />)}</S>}
      <S><g stroke="#fff" strokeWidth={9} fill="none" opacity={.9}><path d="M70 330 V170 H230 M850 170 H1010 V330 M70 1130 V1290 H230 M850 1290 H1010 V1130" /></g><g transform={`translate(255 250) scale(${pop(f, g(35.9))})`}><rect x={-190} y={-48} width={380} height={96} rx={20} fill="#d8232a" stroke={B} strokeWidth={9} /><circle cx={-146} r={18} fill="#fff" opacity={f % 24 < 14 ? 1 : .25} /><text x={26} y={20} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={55} fill="#fff">EN VIVO</text></g></S><Vineta f={.35} /></AbsoluteFill>;
  } },
  // 19 · ¿El pedo? Que en ese entonces casi nadie tenía varo
  { t: 37.76, ent: "latigo", r: ({ f, d, g }) => {
    const v = g(40.72), e = pop(f, v);
    return <Camara cam={cam(f, d, { z: 1.02, x: 30 }, { z: 1.12, x: -10 })}><Fondo k="tienda" luz={1.05} blur={2} /><Capa p={.8}><S>
      <Actor tipo="abuelo" x={870} y={1540} alto={960} semilla={9} animo="triste" pose={actua(0, [[0, { cab: 6, my: .5 }]])} estilo={{ opacity: ip(f, [g(39.6), g(39.6) + 8], [0, 1]) }} /><Actor tipo="morro" x={175} y={1560} alto={700} semilla={7} animo="triste" pose={actua(0, [[0, { cab: -6, my: -.5 }]])} estilo={{ opacity: ip(f, [g(40.0), g(40.0) + 8], [0, 1]) }} /></S></Capa>
      <Capa><S><M x={535} y={1840} alto={1390} animo={f < g(38.6) ? "sorpresa" : f > v ? "triste" : "serio"} manoI={f > v ? "agarra" : "abierta"} manoD={f > v ? "agarra" : "abierta"} luz="#ffcf7a" pose={actua(f, [[0, { mi: [-10, 900], md: [990, 900], ri: -42, rd: 42, cab: -5 }], [g(38.8), { mi: [120, 1150], md: [900, 860], rd: 24, cab: 3 }], [g(39.62), { md: [820, 760], rd: 8, mx: .5 }], [v - 4, { mi: [170, 1500], md: [740, 1500], ri: 200, rd: 160, my: .7 }], [v, { mi: [40, 1560], md: [880, 1560], cab: 7, my: .6 }]])}
          frente={e > 0 ? <g strokeLinejoin="round">{[[190, -1], [690, 1]].map(([x, q]) => <path key={x} transform={`translate(${x} 1470) scale(${e * q} ${e})`} d="M0 -50 Q90 -60 170 20 Q190 120 110 130 Q30 110 0 60 Z" fill="#fff" stroke={B} strokeWidth={14} />)}</g> : null} />
        {f > v && [0, 1].map((i) => { const q = f - v - i * 4; return q > 0 && <g key={i} transform={`translate(${(i ? 760 : 330) + Math.sin(q / 3 + i) * 60} ${1330 - q * 15}) scale(${.9 + i * .2})`}><path d={`M0 0 Q-60 ${-60 + Math.sin(q * 1.5) * 40} -70 0 Q-40 36 0 8 Q40 36 70 0 Q60 ${-60 + Math.sin(q * 1.5) * 40} 0 0 Z`} fill="#c7b299" stroke={B} strokeWidth={7} /><ellipse rx={8} ry={24} fill="#6b5642" stroke={B} strokeWidth={5} /></g>; })}
        <Letras x={540} y={330} t="CERO VARO" s={136} g={-5} e={e} col="#fff" col2="#c22" /></S></Capa><Vineta /></Camara>;
  } },
  // 20 · para comprarse una tele a color, no mames.
  { t: 41.2, ent: "corte", r: ({ f, d, g }) => {
    const c = g(42.02), y = f < c ? ip(f, [c - 7, c], [-900, 1140], "in") : 1140, ap = f >= c;
    return <Camara cam={{ ...cam(f, d, { z: 1.02 }, { z: 1.08 }), ...temblor(f, golpe(f, c, 40)) }}><Fondo k="tienda" luz={1.05} blur={4} oy={-30} /><Capa>
      <Tele x={560} y={ap ? 440 : 620} w={620} patas={false} brillo={1}><Partido gris={0} balon="telstar" /></Tele><S><g opacity={ap ? 0 : .5}><Rayos x={560} y={620} /></g>
      <M x={540} y={ap ? 1500 : 1840} alto={ap ? 980 : 900} animo={ap ? (f > g(42.6) ? "asco" : "sorpresa") : "feliz"} pose={actua(f, [[0, { mi: [0, 600], md: [960, 600], ri: -20, rd: 20, my: -1, cab: 4 }], [c, { mi: [-20, 740], md: [930, 740], ri: 0, rd: 0, my: 0, cab: 0 }]], 4)} manoI="abierta" manoD="abierta" />
      <g transform={`translate(540 ${y}) rotate(${ap ? -6 + golpe(f, c, 5) * Math.cos(f) : -14})`} strokeLinejoin="round">{!ap && <path d="M0 -320 Q-60 -420 20 -560" stroke={B} strokeWidth={16} fill="none" />}<path d="M-430 -170 L-300 -310 H430 V250 H-430 Z" fill="#ffd21f" stroke={B} strokeWidth={20} /><path d="M-400 -156 L-288 -280 H400 V-200 H-330 Z" fill="#fff0a0" opacity={.7} /><circle cx={-300} cy={-190} r={36} fill={B} /><Letras x={20} y={-20} t="$$$$$" s={225} libre col="#d8232a" col2="#6e0c10" /><text x={0} y={170} textAnchor="middle" fontFamily="Caveat" fontWeight={700} fontSize={110} fill={B}>tele a color</text></g>
      {ap && f < c + 12 && Array.from({ length: 10 }, (_, i) => <circle key={i} cx={540 + (i - 4.5) * (90 + (f - c) * 12)} cy={1290 - Math.sin(i) * 20 - (f - c) * 4} r={64 - (f - c) * 4} fill="#e8dcc6" opacity={.75 - (f - c) * .05} />)}</S></Capa><Vineta /></Camara>;
  } },
  // 21 · La banda lo veía en blanco y negro,
  { t: 43.46, ent: "latigo", r: ({ f, d, g }) => {
    const gr = ip(f, [g(44.3), g(45.1)], [0, 1]), lz = .82 + .16 * Math.sin(f * 1.9) * Math.sin(f * .7);
    return <AbsoluteFill style={{ filter: `grayscale(${gr})` }}><Camara cam={cam(f, d, { z: 1.12, y: 20 }, { z: 1.02 })}><Sala luz={.62} blur={5} /><Capa><S>
      <Actor tipo="abuelo" x={215} y={1860} alto={1330} semilla={4} animo="serio" pose={actua(f, [[0, { mi: [200, 1300], md: [600, 1300], cab: 4, my: .4 }]])} /><Actor tipo="morro" x={900} y={1900} alto={1130} semilla={6} animo={f > g(44.7) ? "asco" : "feliz"} pose={actua(f, [[0, { cab: -5, my: .4 }]])} />
      <M x={560} y={1960} alto={1530} animo={f > g(44.7) ? "serio" : "picaro"} manoI="puno" manoD="abierta" pose={actua(f, [[0, { my: .5, md: [900, 1180], rd: 70 }], [g(44.3), { my: .3, cab: 5, md: [860, 1260], rd: 100 }], [g(45.0), { md: [860, 1350], rd: 160, my: .7 }]])} />
      <rect width={1080} height={1920} fill="#b9d4ff" opacity={.17 * lz} /></S></Capa>
      <Capa p={1.6}><S><g strokeLinejoin="round"><path d="M390 1700 L170 1330 M690 1700 L910 1330" stroke={B} strokeWidth={22} strokeLinecap="round" /><path d="M390 1700 L170 1330 M690 1700 L910 1330" stroke="#aab" strokeWidth={9} strokeLinecap="round" /><rect x={90} y={1690} width={900} height={420} rx={50} fill="#4a260d" stroke={B} strokeWidth={18} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M340 ${1760 + i * 34} H740`} stroke={B} strokeWidth={14} strokeLinecap="round" />)}</g></S></Capa><Vineta f={.65} /></Camara></AbsoluteFill>;
  } },
  // 22 · y en esas pantallas todo era una plasta gris:
  { t: 45.5, ent: "zoom", r: ({ f, d, g }) => {
    const p = ip(f, [g(46.8), g(47.7)], [0, 1]);
    return <Camara cam={cam(f, d, { z: 1 }, { z: 1.16 })}><Sala luz={.45} blur={10} sat={.3} /><Capa><Tele x={650} y={840} w={1230} patas={false} antena={false} brillo={.8}><Partido plasta={p} /></Tele><S>{p > .2 && Array.from({ length: 6 }, (_, i) => { const h = ip(f, [g(46.6) + i * 2, g(47.9) + i], [0, 260 + (i * 97) % 200], "out"); return <g key={i}><path d={`M${170 + i * 125} 1165 v${h} a38 38 0 0 0 76 0 v${-h} Z`} fill="#8f8f8f" stroke={B} strokeWidth={13} /><path d={`M${190 + i * 125} 1180 v${h * .8}`} stroke="#c4c4c4" strokeWidth={11} strokeLinecap="round" /></g>; })}</S></Capa>
      <Capa p={1.4}><S><M x={940} y={2440} alto={1560} flip animo={p > .1 ? "asco" : "serio"} manoD="apunta" pose={actua(f, [[0, { giro: .6, mx: .8, md: [930, 860], rd: 34, my: -.3 }], [g(46.8), { md: [860, 1010], rd: 50, cab: -8 }]])} /></S></Capa><Vineta /></Camara>;
  } },
  // 23 · pasto gris, cabrones grises corriendo…
  { t: 48.3, ent: "corte", r: ({ f, d, g }) => <AbsoluteFill style={{ filter: "grayscale(1) contrast(.72) brightness(1.02)" }}><Camara cam={cam(f, d, { z: 1.04, x: -40 }, { z: 1.12, x: 40 })}><Fondo k="estadio" ox={-f * 1.2} z={1.35} blur={2} /><Capa><S>
      {([["retro", 3], ["cronista", 11], ["morro", 17], ["marca", 24]] as const).map(([t, o], i) => { const x = -260 + (f + o * 0) * (17 - i * 1.2) - i * 270 + 420; return <Actor key={t} tipo={t} x={x} y={1500 + i * 95} alto={820 + i * 70} semilla={o} animo={(["dolor", "sorpresa", "feliz", "sorpresa"] as const)[i]} boca={.5} pose={actua(0, [[0, corre(f + o, .7)]])} />; })}
      {f > g(49.4) && <Velocidad op={.25} r0={620} />}</S></Capa></Camara><AbsoluteFill style={{ background: "repeating-linear-gradient(0deg, rgba(0,0,0,.2) 0 4px, transparent 4px 10px)" }} /><div style={{ position: "absolute", left: 0, right: 0, height: 170, top: ((f * 26) % 2200) - 180, background: "rgba(255,255,255,.1)" }} /><Vineta f={.7} /></AbsoluteFill> },
  // 24 · y un balón café que ni se distinguía, wey.
  { t: 50.72, ent: "zoom", r: ({ f, d, g }) => {
    const lx = 690 + Math.sin(f / 13) * 200, ly = 740 + Math.cos(f / 10) * 150;
    const P = <AbsoluteFill style={{ filter: "grayscale(1) contrast(.7)" }}><AbsoluteFill style={{ background: "repeating-linear-gradient(96deg,#5b9a55 0 170px,#66a55f 170px 340px)" }} /><S><path d="M-20 380 L1100 300 M620 300 L760 1920" stroke="#d9e8d6" strokeWidth={14} /><ellipse cx={690} cy={960} rx={400} ry={260} fill="none" stroke="#d9e8d6" strokeWidth={14} />{Array.from({ length: 120 }, (_, i) => <path key={i} d={`M${(i * 97) % 1080} ${(i * 173) % 1920} l5 -20 l5 20`} stroke="#47803f" strokeWidth={5} fill="none" />)}
      <g transform={`translate(${700 + Math.sin(f / 13 - .5) * 200} ${750 + Math.cos(f / 10 - .5) * 150})`} opacity={ip(f, [g(51.4), g(52.2)], [1, .13])}><BalonViejo r={95} giro={f * 5} f={f} /></g></S><AbsoluteFill style={{ background: "repeating-linear-gradient(0deg, rgba(0,0,0,.2) 0 4px, transparent 4px 10px)" }} /></AbsoluteFill>;
    return <AbsoluteFill>{P}<AbsoluteFill style={{ clipPath: `circle(196px at ${lx}px ${ly}px)` }}><AbsoluteFill style={{ transform: `translate(${-lx * .6}px, ${-ly * .6}px) scale(1.6)`, transformOrigin: "0 0" }}>{P}</AbsoluteFill></AbsoluteFill>
      <S><circle cx={lx} cy={ly} r={200} fill="rgba(200,230,255,.12)" stroke={B} strokeWidth={48} /><circle cx={lx} cy={ly} r={200} fill="none" stroke="#d5a021" strokeWidth={28} /><path d={`M${lx - 120} ${ly - 90} Q${lx - 70} ${ly - 150} ${lx} ${ly - 156}`} stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" opacity={.8} />
        <path d={`M${lx - 150} ${ly + 150} L400 1290`} stroke={B} strokeWidth={78} strokeLinecap="round" /><path d={`M${lx - 150} ${ly + 150} L400 1290`} stroke="#7a431c" strokeWidth={52} strokeLinecap="round" />
        <M x={150} y={2350} alto={1700} animo={f > g(52.3) ? "sorpresa" : "serio"} manoD="puno" pose={actua(f, [[0, { giro: .7, md: [800, 830], rd: 34, cab: 5 }]])} />
        <Letras x={300} y={300} t="¿Y EL BALÓN?" s={98} g={-6} e={pop(f, g(52.3))} col="#fff" col2="#333" /></S><Vineta /></AbsoluteFill>;
  } },
  // 25 · ¡Qué pinche coraje!
  { t: 53.72, ent: "zoom", r: ({ f, g }) => {
    const h = g(54.44);
    return <Camara cam={{ z: 1.02 + f * .002, ...temblor(f, 4 + golpe(f, h, 34)) }}><Sala luz={.85} blur={5} tinte="rgba(200,20,0,.32)" /><Capa><S><Velocidad op={.4} x={420} y={620} />
      <Actor tipo="abuelo" x={400} y={1800} alto={1500} semilla={3} animo="enojado" boca={.75} fuerte={1} manoI="puno" manoD="puno" pose={actua(f, [[0, { mi: [120, 1080], md: [930, 420], rd: 20, cab: -7, giro: .4, mx: .6, my: .3 }], [h - 3, { md: [1060, 1020], rd: 120, tor: 9, cab: 7 }], [h + 6, { md: [990, 880] }]], 5)} />
      {[0, 1].map((k) => [0, 1, 2].map((i) => { const q = ((f * 2.4 + i * 14) % 42) / 42; return <circle key={`${k}${i}`} cx={(k ? 590 : 210) + (k ? 1 : -1) * q * 170} cy={560 - q * 190} r={30 + q * 52} fill="#fff" stroke={B} strokeWidth={6} opacity={1 - q} />; }))}</S>
      <Tele x={820} y={1330} w={560} mov={f > h ? Math.sin(f * 1.6) * golpe(f, h, 9, 18) : 0}>{f > h && f < h + 10 ? <Nieve /> : <Partido plasta={.4} />}</Tele><S><Pum x={800} y={900} r={200} t="¡PUM!" s={132} e={pop(f, h, 5)} g={8} /></S></Capa><Vineta /></Camara>;
  } },
  // 26 · El cronista gritaba "¡Gooool!"
  { t: 54.86, ent: "latigo", r: ({ f, d, g }) => {
    const h = g(56.36), go = f >= h, n = Math.min(9, 1 + Math.floor((f - h) / 3));
    return <Camara cam={{ ...cam(f, d, { z: 1 }, { z: 1.06 }), ...(go ? { z: ip(f, [h, h + 10], [1.05, 1.3], "out"), y: -30, ...temblor(f, 7) } : {}) }}><Fondo k="cabina" luz={1.05} blur={go ? 6 : 2} />{go && <AbsoluteFill style={{ background: "rgba(255,120,0,.22)" }} />}<Capa><S>{go && <Velocidad op={.6} y={820} r0={430} />}
      <Actor tipo="cronista" habla={!go} x={560} y={2040} alto={1660} semilla={6} boca={go ? .85 + Math.sin(f) * .1 : undefined} animo={go ? "risa" : "feliz"} manoI={go ? "puno" : "abierta"} manoD="puno" pose={actua(f, [[0, { mi: [80, 1000], ri: -24, md: [620, 990], rd: -30, giro: -.1 }], [g(55.88), { mi: [40, 860], cab: 4 }], [h, { mi: [-30, 440], ri: -10, cab: -9, tor: -5, md: [650, 940] }]])}
        frente={<g transform="translate(560 800) rotate(-18)" strokeLinejoin="round"><rect x={-26} y={70} width={52} height={210} rx={16} fill="#2b2b30" stroke={B} strokeWidth={12} /><rect x={-68} y={-90} width={136} height={180} rx={62} fill="#c5cad6" stroke={B} strokeWidth={14} />{[-54, -26, 2, 30, 58].map((y) => <path key={y} d={`M-54 ${y} H54`} stroke="#5a606e" strokeWidth={9} />)}<path d="M-72 0 H72" stroke={B} strokeWidth={14} /></g>} /></S></Capa>
      <Capa p={1.1}><S>{go && Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${120 + i * 110 + Math.sin(f / 5 + i) * 40} ${1700 - (f - h) * (17 + (i % 4) * 7)}) rotate(${f * 7 + i * 50})`}><rect x={-46} y={-60} width={92} height={120} fill="#fff" stroke={B} strokeWidth={6} />{[-30, -8, 14].map((y) => <path key={y} d={`M-30 ${y} H30`} stroke="#999" strokeWidth={6} />)}</g>)}
        {go && <Letras x={540} y={330} t={`¡G${"O".repeat(n)}L!`} s={300} g={-4 + Math.sin(f) * 1.2} e={pop(f, h) * (1 + (f - h) * .002)} />}</S></Capa><Vineta /></Camara>;
  } },
  // 27 · y tú en tu sala: "¿Cuál gol, cabrón, si no se ve ni madres?"
  { t: 58.36, ent: "corte", r: ({ f, d, g }) => {
    const c = g(59.52), m = g(60.86);
    return <Camara cam={{ ...cam(f, d, { z: 1.02 }, { z: 1.08 }), ...(f > m ? { z: 1.22, x: -60, y: -40, ...temblor(f, golpe(f, m, 16)) } : {}) }}><Sala luz={.85} blur={3} sat={.8} /><Capa><S>
      <Actor tipo="abuelo" x={835} y={1720} alto={1230} semilla={3} flip animo={f > c ? "sorpresa" : "serio"} manoD="puno" pose={actua(f, [[0, { my: .6, mx: .4, giro: .3 }], [c, { mx: .8, my: 0, cab: -6 }], [m, { cab: 6, mi: [330, 740], ri: 20 }]])} />
      <M x={390} y={1830} alto={1460} animo={f > c ? "enojado" : "serio"} fuerte={f > m ? 1 : 0} manoI={f > c ? "abierta" : "puno"} manoD={f > c ? "abierta" : "puno"} luz="#cfe0ff" pose={actua(f, [[0, { my: .7, mx: .3, cab: 5, mi: [180, 1320], md: [760, 1320] }], [c, { my: 0, mx: 0, cab: -6, mi: [-40, 860], md: [980, 860], ri: -40, rd: 40 }], [g(60.18), { mi: [30, 1000], md: [900, 760], rd: 12, cab: 3 }], [m, { mi: [-50, 620], md: [1010, 620], ri: -26, rd: 26, cab: -7, dy: -20 }]])} />
      <rect width={1080} height={1920} fill="#a9c8ff" opacity={.1 + .05 * Math.sin(f * 1.8)} /></S></Capa>
      <Capa p={1.5}><Tele x={940} y={1780} w={560} antena patas={false}><Partido plasta={.45} balon="no" /></Tele><S>{f > c && f < m && <Letras x={560} y={330} t="¿¿CUÁL??" s={160} g={-6} e={pop(f, c)} col="#fff" col2="#c22" />}</S></Capa><Vineta /></Camara>;
  } },
  // 28 · Entonces Adidas se puso verga
  { t: 62.04, ent: "flash", r: ({ f, d, g }) => {
    const v = g(63.5), go = f >= v;
    return <Camara cam={{ ...cam(f, d, { z: 1.12, y: 20 }, { z: 1.02 }), ...temblor(f, golpe(f, v, 26)) }}><Fondo k="taller" luz={go ? .75 : 1.05} blur={go ? 6 : 2} /><Capa><S>{go && <><Rayos x={540} y={850} col="#ffd21f" op={.6} /><Velocidad op={.6} y={850} /></>}
      {go && <path d={`M330 ${880} Q${60 + Math.sin(f / 2) * 30} 1200 ${110 + Math.sin(f / 3) * 40} 1640 L${980 + Math.sin(f / 3) * 40} 1640 Q${1020 + Math.sin(f / 2) * 30} 1200 730 880 Z`} fill="#c9272d" stroke={B} strokeWidth={14} />}
      <Actor tipo="disenador" x={540} y={1790} alto={1430} semilla={4} luz={go ? "#ffd21f" : "#ffcf7a"} animo={go ? "picaro" : "serio"} fuerte={go ? 1 : 0} manoI={go ? "puno" : f > g(62.9) ? "puno" : "palma"} manoD={go ? "puno" : "apunta"} pose={actua(f, [[0, { md: [720, 720], rd: -20, mi: [420, 1150], ri: 60, my: -.5, mx: .4, cab: 5 }], [g(62.9), { mi: [260, 1250], md: [650, 1250], cab: -3, my: 0, mx: 0 }], [v, { mi: [60, 480], md: [950, 480], ri: 24, rd: -24, dy: -30, codoI: 1, codoD: 1 }]], 7)} />
      </S></Capa><Vineta f={.55} /></Camara>;
  } },
  // 29 · y se aventó un diseño bien pasado de lanza: el Telstar.
  { t: 64.02, ent: "latigo", r: ({ f, d, g }) => {
    const T = g(66.9), dib = ip(f, [g(64.5), g(66.5)], [0, 1], "lin"), sale = pop(f, T, 12), R = 270, cx = 540, cy = 760;
    const pen = (n: number, r: number, a0: number, x: number, y: number) => Array.from({ length: n }, (_, i) => `${x + Math.cos(a0 + (i / n) * TAU) * r},${y + Math.sin(a0 + (i / n) * TAU) * r}`).join(" ");
    const an = dib * TAU * 3, lx = cx + Math.cos(an) * R * (dib < .4 ? 1 : .55), ly = cy + Math.sin(an) * R * (dib < .4 ? 1 : .55);
    return <Camara cam={{ ...cam(f, d, { z: 1, y: 0 }, { z: 1.08 }), ...temblor(f, golpe(f, T, 24)) }}><Fondo k="taller" luz={.8} blur={8} /><Capa><S>
      <g transform={`rotate(-3 540 760)`}><rect x={120} y={260} width={840} height={960} rx={14} fill="#1f56a3" stroke={B} strokeWidth={14} />{Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${120 + i * 42} 260 V1220 M120 ${260 + i * 48} H960`} stroke="#5b8bd0" strokeWidth={i % 5 ? 2 : 5} opacity={.6} />)}
        <g fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" opacity={1 - sale * .8}><circle cx={cx} cy={cy} r={R} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - Math.min(1, dib * 2.6)} /><polygon points={pen(5, 88, -Math.PI / 2, cx, cy)} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - Math.max(0, Math.min(1, dib * 3 - 1))} />
          {[0, 1, 2, 3, 4].map((i) => { const a = -Math.PI / 2 + (i / 5) * TAU, q = Math.max(0, Math.min(1, dib * 3 - 1.8 - i * .1)); return <path key={i} d={`M${cx + Math.cos(a) * 88} ${cy + Math.sin(a) * 88} L${cx + Math.cos(a) * 182} ${cy + Math.sin(a) * 182} M${cx + Math.cos(a - .28) * 200} ${cy + Math.sin(a - .28) * 200} L${cx + Math.cos(a) * 182} ${cy + Math.sin(a) * 182} L${cx + Math.cos(a + .28) * 200} ${cy + Math.sin(a + .28) * 200}`} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - q} />; })}
          <path d={`M${cx - R} 1110 H${cx + R} M${cx - R} 1090 V1130 M${cx + R} 1090 V1130`} strokeWidth={6} opacity={dib > .5 ? 1 : 0} /></g></g>
      {sale <= 0 && <g transform={`translate(${lx} ${ly}) rotate(32)`}><path d="M0 0 L-22 -56 L-22 -330 L22 -330 L22 -56 Z" fill="#ffc21f" stroke={B} strokeWidth={11} strokeLinejoin="round" /><path d="M0 0 L-22 -56 L22 -56 Z" fill="#f2d3a2" stroke={B} strokeWidth={9} /><rect x={-22} y={-372} width={44} height={46} rx={10} fill="#ff7a8c" stroke={B} strokeWidth={10} /></g>}
      {sale > 0 && <><g opacity={.7}><Rayos x={cx} y={cy} /></g><g transform={`translate(${cx} ${cy}) scale(${sale})`}><BalonG r={330} ry={f * .06} rx={.35} /></g><Letras x={540} y={270} t="TELSTAR" s={190} g={-4} e={pop(f, T + 4)} col="#fff" col2="#1b4a9c" />{[0, 1, 2, 3].map((i) => <Brillo key={i} x={[240, 850, 300, 830][i]} y={[520, 560, 1010, 1000][i]} r={70 * Math.abs(Math.sin(f / 5 + i * 1.3))} />)}</>}</S></Capa>
      <Capa p={1.35}><S><M x={140} y={2540} alto={1500} animo={sale > 0 ? "sorpresa" : "picaro"} manoD={sale > 0 ? "abierta" : "apunta"} pose={actua(f, [[0, { giro: .5, mx: .7, my: -.7, md: [900, 800], rd: 26 }], [g(65.5), { md: [830, 700], cab: 6 }], [T, { md: [1000, 560], rd: 26, mi: [0, 640], ri: -20, cab: -7 }]])} manoI={sale > 0 ? "abierta" : "puno"} /></S></Capa><Vineta /></Camara>;
  } },
  // 30 · Doce pentágonos negros y veinte hexágonos blancos.
  { t: 67.62, ent: "zoom", r: ({ f, g }) => {
    const h = g(69.72), hexa = f >= h, a = Math.round(ip(f, [g(67.65), g(68.5)], [0, 12], "lin")), b = Math.round(ip(f, [h, h + 24], [0, 20], "lin")), ex = pop(f, 0, 14) * .62;
    return <Camara cam={{ z: 1 + f * .0006, ...temblor(f, golpe(f, h, 12)) }}><AbsoluteFill style={{ background: hexa ? "radial-gradient(circle at 50% 38%, #ff8a3a, #c22b1c 70%, #7a1010)" : "radial-gradient(circle at 50% 38%, #ffd84a, #f0a01c 65%, #b86a0a)" }} /><Capa><S><Rayos x={540} y={730} col="#fff" op={.16} />
      <g transform="translate(540 730)"><BalonG r={270} explotar={ex} ry={f * .035} rx={.4} pent={hexa ? "#6b6b70" : "#0d0d0f"} hex={hexa ? "#ffffff" : "#d8b98a"} /></g>
      <Letras x={hexa ? 250 : 260} y={250} t={`${hexa ? b : a}`} s={330} g={-6} e={hexa ? pop(f, h) : pop(f, 0)} col={hexa ? "#fff" : "#1b1b1f"} col2={hexa ? "#1b1b1f" : "#fff"} borde={.1} />
      <g transform={`translate(720 270) scale(${hexa ? pop(f, h + 4) : pop(f, g(68.6))}) rotate(${f})`}><polygon points={Array.from({ length: hexa ? 6 : 5 }, (_, i) => { const q = -Math.PI / 2 + (i / (hexa ? 6 : 5)) * TAU; return `${Math.cos(q) * 135},${Math.sin(q) * 135}`; }).join(" ")} fill={hexa ? "#fff" : "#17171a"} stroke={hexa ? B : "#fff"} strokeWidth={14} strokeLinejoin="round" /></g></S></Capa>
      <Capa p={1.3}><S><M x={170} y={2520} alto={1420} animo={hexa ? "feliz" : "picaro"} manoD={hexa ? "abierta" : "apunta"} pose={actua(f, [[0, { giro: .4, mx: .6, my: -.7, md: [880, 640], rd: 20 }], [h, { md: [980, 620], rd: 26, cab: -5 }]])} /></S></Capa><Vineta f={.3} /></Camara>;
  } },
  // 31 · Treinta y dos gajos cosidos a mano
  { t: 71.18, ent: "latigo", r: ({ f, d, g }) => {
    const co = g(72.6), an = f * .19, nx = 545 + Math.cos(an) * 250, ny = 1090 + Math.sin(an * 1.6) * 130;
    const hilo = Array.from({ length: 26 }, (_, i) => { const q = an - i * .13; return `${545 + Math.cos(q) * 250} ${1090 + Math.sin(q * 1.6) * 130 + i * 1.4}`; });
    return <Camara cam={cam(f, d, { z: 1.1 }, { z: 1.02 })}><Fondo k="taller" luz={1} blur={4} /><Capa><S>
      <Actor tipo="disenador" x={545} y={1900} alto={1480} semilla={4} luz="#ffcf7a" animo={f > co ? "serio" : "feliz"} manoI="agarra" manoD="puno" pose={actua(f, [[0, { mi: [120, 1080], md: [800, 1080], ri: 50, rd: -50, my: .8, cab: 5 }], [co, { cab: -4, mx: .3 }]])}
        frente={<g transform="translate(450 1130)"><BalonG r={210} explotar={ip(f, [0, d], [.42, .2], "lin")} ry={f * .02} rx={.4} /></g>} />
      <path d={`M${hilo.join("L")}`} fill="none" stroke={B} strokeWidth={15} strokeLinecap="round" /><path d={`M${hilo.join("L")}`} fill="none" stroke="#ff4a4a" strokeWidth={7} strokeLinecap="round" />
      <g transform={`translate(${nx} ${ny}) rotate(${an * 57 + 90})`}><path d="M0 -90 L13 60 Q0 86 -13 60 Z" fill="#dfe5ee" stroke={B} strokeWidth={8} strokeLinejoin="round" /><ellipse cy={50} rx={4} ry={12} fill={B} /></g>
      <Letras x={540} y={300} t="32 GAJOS" s={176} g={-5} e={pop(f, g(71.24))} /></S></Capa><Capa p={1.4}><S><M x={985} y={2620} alto={1400} flip animo="sorpresa" pose={actua(f, [[0, { giro: .6, mx: .8, my: -.5, md: [700, 640], rd: -14 }]])} manoD="palma" /></S></Capa><Vineta /></Camara>;
  } },
  // 32 · para armar una esfera casi perfecta.
  { t: 73.46, r: ({ f, g }) => {
    const c = g(74.62), ex = f < c ? 1.05 - ip(f, [0, c], [0, 1.05], "in") : 0, ok = f >= c;
    return <Camara cam={{ z: 1.02 + golpe(f, c, .12), ...temblor(f, golpe(f, c, 26)) }}><AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #3b6fc9, #16264f 60%, #0a1026)" }} /><Capa><S><Rayos x={540} y={740} col="#fff" op={ok ? .32 : .08} />
      <g transform={`translate(540 740)`}>{ok && <circle r={390 + (f - c) * 16} fill="none" stroke="#fff" strokeWidth={Math.max(0, 40 - (f - c) * 1.8)} opacity={.8} />}<BalonG r={ok ? 350 + golpe(f, c, 40) : 300} explotar={ex} ry={f * .07} rx={.35} /></g>
      {ok && [0, 1, 2, 3, 4].map((i) => <Brillo key={i} x={[190, 900, 240, 860, 540][i]} y={[430, 470, 1060, 1040, 290][i]} r={90 * Math.abs(Math.sin((f - c) / 7 + i * 1.1))} />)}</S></Capa>
      <Capa p={1.3}><S><M x={190} y={2620} alto={1500} animo={ok ? "feliz" : "sorpresa"} manoI="palma" manoD="palma" pose={actua(f, [[0, { mi: [40, 760], md: [960, 700], ri: -20, rd: 26, my: -.8, mx: .7, giro: .4 }], [c, { md: [900, 520], rd: 10, cab: -5 }]])} /></S></Capa><Vineta f={.4} /></Camara>;
  } },
  // 33 · ¿El resultado? En las teles viejitas
  { t: 75.92, ent: "latigo", r: ({ f, d, g }) => {
    const j = g(76.95), q = ip(f, [j, j + 14], [0, 1], "in");
    return <Camara cam={cam(f, d, { z: 1.02 }, { z: 1.12 })}><Sala luz={1.05} blur={3} /><Capa><Tele x={640} y={1010} w={760}><Partido balon="telstar" vis={0} /></Tele><S>
      {q < 1 && <g transform={`translate(${q * 900} ${-q * 700}) rotate(${q * 50} 640 900)`}><path d={`M210 ${640} Q640 560 1070 640 L${1110 + Math.sin(f / 5) * 8} 1380 Q1010 1330 940 1390 Q840 1330 760 1396 Q640 1330 540 1396 Q440 1330 360 1390 Q270 1330 180 1380 Z`} fill="#b3221c" stroke={B} strokeWidth={14} strokeLinejoin="round" />{[330, 480, 640, 800, 950].map((x) => <path key={x} d={`M${x} 640 Q${x + 14} 1000 ${x - 10} 1330`} stroke="#7a1410" strokeWidth={16} fill="none" />)}</g>}</S></Capa>
      <Capa p={1.25}><S><M x={210} y={2010} alto={1500} animo={f < j ? "picaro" : "feliz"} manoD={f < j ? "agarra" : "palma"} manoI="puno" luz="#ffc36a" pose={actua(f, [[0, { md: [930, 1020], rd: 70, giro: .3, cab: -3 }], [g(76.4), { cab: 5, mx: .3 }], [j, { md: [960, 420], rd: 30, tor: -7, cab: -8 }], [j + 14, { md: [930, 960], rd: 70, tor: 0, mx: .7, cab: 3 }]])} /></S></Capa><Vineta /></Camara>;
  } },
  // 34 · por fin resaltaba el balón bien cabrón.
  { t: 78.16, ent: "zoom", r: ({ f, d, g }) => {
    const r = g(78.9), fe = g(79.98), h = pop(f, r);
    return <Camara cam={{ ...(f < fe ? cam(f, fe, { z: 1.25, y: -60 }, { z: 1.34, y: -60 }) : cam(f - fe, d - fe, { z: 1.02 }, { z: 1.08 })), ...temblor(f, golpe(f, r, 14) + golpe(f, fe, 14)) }}><Sala luz={f >= fe ? 1.1 : .7} blur={f >= fe ? 4 : 9} /><Capa><S>{f >= fe && <Rayos x={540} y={900} op={.45} />}</S><Tele x={590} y={f >= fe ? 1080 : 780} w={f >= fe ? 600 : 1000} antena={f >= fe} brillo={1.1}><Partido balon="telstar" halo={h} zoom={1 + h * .22} vis={ip(f, [2, r], [.25, 1])} /></Tele>
      <S>{f < fe && <Letras x={540} y={300} t="¡AHÍ ESTÁ!" s={160} g={-5} e={h} />}
        {f >= fe && <><M x={235} y={1800 - Math.abs(Math.sin((f - fe) / 4)) * 90} alto={1300} animo="risa" manoI="puno" manoD="puno" pose={actua(f - fe, [[0, { mi: [60, 900], md: [900, 900] }], [1, { mi: [-10, 420], md: [980, 420], ri: -10, rd: 10, cab: 5 }]], 6)} /><Actor tipo="abuelo" x={870} y={1770 - Math.abs(Math.cos((f - fe) / 4)) * 90} alto={1200} semilla={4} animo="risa" boca={.8} manoI="abierta" manoD="abierta" pose={actua(f - fe, [[0, { mi: [60, 900], md: [900, 900] }], [1, { mi: [20, 420], md: [980, 420], ri: -10, rd: 10, cab: -6 }]], 6)} /><Confeti n={45} /></>}</S></Capa><Vineta /></Camara>;
  } },
  // 35 · ¿Y el nombrecito? Se lo fusilaron sin pena
  { t: 81.02, ent: "flash", r: ({ f, d, g }) => {
    const r = g(82.42), ro = f >= r, my = Math.sin(f / 14) * 24;
    const Et = <g strokeLinejoin="round"><path d="M-190 -62 H150 L206 0 L150 62 H-190 Z" fill="#fff7dc" stroke={B} strokeWidth={13} /><circle cx={160} r={13} fill={B} /><text x={-24} y={25} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={70} fill="#c22">TELSTAR</text></g>;
    return <Camara cam={cam(f, d, { z: 1.02, x: 20 }, { z: 1.1, x: -20 })}><Fondo k="espacio" luz={1.1} /><Capa><S>
      <g transform={`translate(800 ${650 + my * .7}) rotate(-12)`}><Satelite r={230} g={f * .025} /></g>
      <M x={350} y={1880 + my} alto={1430} sombra={false} animo={ro ? (f > r + 10 ? "picaro" : "risa") : f > g(81.24) ? "sorpresa" : "serio"} manoI="puno" manoD={ro ? "agarra" : "abierta"} luz="#7fd0ff" pose={actua(f, [[0, { pi: [200, 1980], pd: [820, 1930], giro: .5, mx: .7, my: -.4, md: [860, 1080], rd: 40, tor: -5 }], [g(81.7), { md: [960, 900], rd: 60, mx: .9 }], [r, { md: [780, 1220], rd: 30, mx: -.8, tor: 4, cab: 5 }], [g(83.0), { mx: .8, my: -.6, cab: -4 }]])}
        frente={<g><circle cx={455} cy={440} r={490} fill="rgba(170,220,255,.13)" stroke={B} strokeWidth={24} /><circle cx={455} cy={440} r={478} fill="none" stroke="#dbeeff" strokeWidth={14} /><path d="M100 250 Q200 60 420 10" stroke="#fff" strokeWidth={34} fill="none" strokeLinecap="round" opacity={.7} /></g>} />
      {!ro && <g transform={`translate(845 ${985 + my * .7}) rotate(-7) scale(.95)`}>{Et}</g>}
      {ro && <g transform={`translate(${ip(f, [r, r + 7], [850, 690], "out")} ${ip(f, [r, r + 7], [965, 1215], "out") + my}) rotate(${-12 + Math.sin(f / 5) * 5}) scale(1.25)`}>{Et}</g>}
      {f > g(83.0) && [0, 1].map((i) => <g key={i} transform={`translate(${200 - i * 70} ${640 - ((f + i * 9) % 30) * 6})`} opacity={.9}><text fontSize={90} fill="#fff" stroke={B} strokeWidth={6} paintOrder="stroke">♪</text></g>)}</S></Capa><Vineta f={.4} /></Camara>;
  } },
  // 36 · a un satélite espacial que mandaban para las transmisiones de tele,
  { t: 83.5, r: ({ f, d, g }) => {
    const s = g(85.4);
    return <Camara cam={cam(f, d, { z: 1.2, y: -90, x: 30 }, { z: 1, y: 0 })}><Fondo k="espacio" luz={1.1} oy={40} /><Capa><S>
      {f > s && [0, 1, 2].map((i) => { const q = ((f - s) / 26 + i / 3) % 1; return <path key={i} d={`M${540 - 80 - q * 300} ${860 + q * 260} Q540 ${900 + q * 360} ${540 + 80 + q * 300} ${860 + q * 260}`} fill="none" stroke="#ffe27a" strokeWidth={22 - q * 10} strokeLinecap="round" opacity={1 - q * .8} />; })}
      <g transform={`translate(540 ${540 + Math.sin(f / 15) * 14}) rotate(${-10 + Math.sin(f / 22) * 4})`}><Satelite r={300} g={f * .04} /></g></S>
      {f > s && [[215, 1150, .27], [540, 1205, .33], [865, 1150, .27]].map(([x, y, e], i) => { const q = pop(f, s + 5 + i * 4); return q > 0 && <Tele key={i} x={x} y={y} w={900 * e * q} brillo={1}><Partido balon="telstar" /></Tele>; })}</Capa><Vineta f={.4} /></Camara>;
  } },
  // 37 · porque el pinche aparato tenía paneles igualitos al balón.
  { t: 86.54, ent: "zoom", r: ({ f, d, g }) => {
    const i = g(88.9), ju = ip(f, [i - 4, i + 6], [0, 1]), ba = 540 + Math.sin((f - i - 6) / 9) * 230 * (f > i + 6 ? 1 : 0), R = 300;
    return <Camara cam={{ ...cam(f, d, { z: 1.02 }, { z: 1.1 }), ...temblor(f, golpe(f, i + 5, 20)) }}><Fondo k="espacio" luz={.9} blur={3} /><Capa>
      {ju < 1 ? <S><g transform={`translate(${285 + 255 * ju} 730)`}><Satelite r={225 + 75 * ju} g={f * .03} /></g><g transform={`translate(${800 - 260 * ju} 730) scale(${pop(f, g(87.2))})`} opacity={1 - ju}><BalonG r={225} ry={f * .03} /></g></S>
        : <><S><Rayos x={540} y={730} op={.4} /><g transform="translate(540 730)"><Satelite r={R} g={f * .03} /></g></S><AbsoluteFill style={{ clipPath: `inset(0 0 0 ${ba}px)` }}><S><g transform="translate(540 730)"><circle r={R * 1.5} fill="none" /><BalonG r={R} ry={f * .03} /></g></S></AbsoluteFill><S><path d={`M${ba} 350 V1110`} stroke={B} strokeWidth={22} /><path d={`M${ba} 350 V1110`} stroke="#fff" strokeWidth={11} /><g transform={`translate(${ba} 1110)`}><circle r={44} fill="#ffd21f" stroke={B} strokeWidth={10} /><path d="M-12 -14 L-26 0 L-12 14 M12 -14 L26 0 L12 14" stroke={B} strokeWidth={8} fill="none" strokeLinecap="round" /></g></S></>}
      <S><Letras x={540} y={270} t="¡IGUALITOS!" s={150} g={-5} e={pop(f, i + 5)} /></S></Capa>
      <Capa p={1.3}><S><M x={150} y={2560} alto={1480} animo={f > i ? "sorpresa" : "picaro"} manoD={f > i ? "palma" : "apunta"} pose={actua(f, [[0, { giro: .4, mx: .6, my: -.7, md: [840, 700], rd: 20 }], [g(87.7), { md: [780, 620], rd: 0 }], [i, { md: [930, 560], rd: 24, cab: -7 }]])} /></S></Capa><Vineta f={.4} /></Camara>;
  } },
  // 38 · A la raza le mamó tanto el diseño
  { t: 90.66, ent: "latigo", r: ({ f, d }) => <Camara cam={cam(f, d, { z: 1.02, x: -30 }, { z: 1.1, x: 30 })}><Fondo k="barrio" luz={1.08} blur={1.5} /><Capa><S>
      {([["morro", 160, 1580, 800, 5], ["retro", 870, 1590, 960, 2]] as const).map(([t, x, y, a, s]) => <Actor key={t} tipo={t} x={x + Math.sin(f / 9 + s) * 26} y={y} alto={a} semilla={s} flip={x > 500} animo="risa" boca={.7} manoI="abierta" manoD="abierta" pose={actua(0, [[0, { ...corre(f + s * 5, .5), mi: [20, 560 + Math.sin(f / 3) * 60], md: [960, 560 + Math.cos(f / 3) * 60], tor: 0 }]])} />)}
      <M x={560} y={1760} alto={1290} animo="feliz" manoI="abierta" manoD="abierta" luz="#ffb75a" pose={actua(0, [[0, { mi: [-10, 1000], md: [960, 960], ri: -40, rd: 40, pd: [660, 2060], pi: [330 - Math.max(0, Math.sin(f / 5)) * 250, 2060 - Math.max(0, Math.sin(f / 5)) * 460], tor: Math.sin(f / 5) * 5, my: -.4, mx: -.5 }]])} />
      <g transform={`translate(${255 + Math.sin(f / 10) * 24} ${1390 - Math.abs(Math.cos(f / 5)) * 720})`}><BalonG r={118} ry={f * .25} rz={f * .2} /></g></S></Capa><Capa p={1.3}><S><PapelPicado y={60} /></S></Capa><Vineta f={.35} /></Camara> },
  // 39 · que se volvió el estándar mundial.
  { t: 92.6, ent: "zoom", r: ({ f, d, g }) => {
    const m = g(93.96), R = 430;
    return <Camara cam={{ ...cam(f, d, { z: 1.1 }, { z: 1 }), ...temblor(f, golpe(f, m, 14)) }}><Fondo k="espacio" luz={1} blur={2} oy={300} z={1.5} /><Capa><S><g opacity={.35}><Rayos x={540} y={1340} /></g>
      <M x={545} y={1010} alto={820} animo="feliz" manoI="puno" manoD="palma" pose={actua(f, [[0, { mi: [150, 1150], ri: 150, md: [880, 640], rd: 0, cab: -3 }], [m, { mi: [-10, 460], ri: -10, cab: 4 }]])} enManoD={<g transform="translate(0 -300)"><BalonG r={170} ry={f * .12} /></g>} />
      <g transform="translate(540 1400)"><circle r={R + 8} fill={B} /><circle r={R} fill="#2f8fe0" /><clipPath id="mundo"><circle r={R} /></clipPath><g clipPath="url(#mundo)">{[0, 1].map((k) => <g key={k} transform={`translate(${((f * 7 + k * 1300) % 2600) - 1300} 0)`} fill="#3fae5a" stroke={B} strokeWidth={9} strokeLinejoin="round"><path d="M-310 -240 L-230 -330 L-70 -360 L70 -310 L20 -235 L96 -205 L44 -130 L-6 -112 L-16 -58 L-48 -78 L-92 -50 L-64 2 L-22 8 L6 44 L-34 40 L-98 -2 L-150 -66 L-176 -136 L-262 -170 Z" /><path d="M-8 52 L62 34 L154 96 L196 146 L152 216 L112 296 L62 376 L38 384 L30 292 L8 192 L-34 124 Z" /><path d="M556 -306 L690 -344 L772 -284 L734 -204 L644 -178 L602 -206 L560 -178 L540 -230 Z" /><path d="M556 -148 L704 -160 L792 -80 L856 -60 L804 44 L772 152 L702 254 L658 250 L640 122 L602 22 L530 -8 L508 -80 Z" /></g>)}<ellipse cx={-150} cy={-170} rx={330} ry={260} fill="#fff" opacity={.12} /><path d={`M${R} -${R} A${R} ${R} 0 0 1 ${R} ${R} L-100 ${R} Q330 200 200 -${R} Z`} fill="#0b2a5a" opacity={.35} /></g>
        {Array.from({ length: 9 }, (_, i) => { const a = -Math.PI * (.12 + i * .095) + Math.sin(f / 20) * .03, e = pop(f, 6 + i * 3), rr = R + 62; return Math.abs(a + Math.PI / 2) > .32 && e > 0 && <g key={i} transform={`translate(${Math.cos(a) * rr} ${Math.sin(a) * rr}) scale(${e})`}><BalonG r={52} ry={f * .15 + i} /></g>; })}</g></S></Capa><Vineta f={.35} /></Camara>;
  } },
  // 40 · Por eso hoy, cuando un morrito dibuja un balón,
  { t: 94.88, ent: "latigo", r: ({ f, d, g }) => <Camara cam={cam(f, d, { z: 1.02, x: 20 }, { z: 1.14, x: -20, y: 20 })}><Fondo k="salon" luz={1.08} blur={3} /><Capa><S><Polvo />
      <M x={790} y={1700} alto={1360} flip animo={f > g(95.9) ? "feliz" : "picaro"} manoI="puno" manoD={f > g(95.9) ? "apunta" : "abierta"} pose={actua(f, [[0, { md: [900, 860], rd: 24 }], [g(95.9), { md: [960, 1180], rd: 96, giro: .5, mx: .8, my: .6, cab: 6 }]])} />
      <Actor tipo="morro" x={400} y={1790} alto={1010} semilla={5} animo="feliz" pose={actua(0, [[0, { mi: [230, 1400], md: [620 + Math.sin(f / 2.2) * 40, 1350 + Math.cos(f / 3) * 18], rd: -36, my: .9, cab: 9 + Math.sin(f / 4) * 2 }]])} manoI="palma" manoD="agarra" enManoD={<g transform="rotate(150)"><path d="M0 60 L-18 14 L-18 -190 L18 -190 L18 14 Z" fill="#e63946" stroke={B} strokeWidth={13} strokeLinejoin="round" /></g>} /></S></Capa>
    <Capa p={1.15}><S><g strokeLinejoin="round"><path d="M20 1500 L840 1500 L930 1660 L-60 1660 Z" fill="#d99a52" stroke={B} strokeWidth={14} /><path d="M-60 1660 H930 V1740 H-60 Z" fill="#a86a2c" stroke={B} strokeWidth={14} /><path d="M20 1740 V2000 M850 1740 V2000" stroke={B} strokeWidth={60} /><path d="M20 1740 V2000 M850 1740 V2000" stroke="#7d868f" strokeWidth={36} /><path d="M270 1530 L610 1530 L640 1630 L250 1630 Z" fill="#fffdf2" stroke={B} strokeWidth={9} /><ellipse cx={440} cy={1580} rx={96} ry={32} fill="none" stroke={B} strokeWidth={8} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - ip(f, [g(96.4), g(97.2)], [0, 1])} /></g></S></Capa><Vineta f={.35} /></Camara> },
  // 41 · le pone sus manchas negras de cajón.
  { t: 97.26, ent: "zoom", r: ({ f, d, g }) => {
    const cx = 540, cy = 760, R = 330, ts = [g(97.86), g(98.0), g(98.14), g(98.3), g(98.42), g(98.56)], fin = g(98.74);
    const pt = [[0, 0, 104], ...[0, 1, 2, 3, 4].map((i) => { const a = -Math.PI / 2 + (i / 5) * TAU; return [Math.cos(a) * 270, Math.sin(a) * 270, 88]; })];
    const act = ts.filter((q) => f >= q).length, [ax, ay] = pt[Math.min(5, act)];
    return <Camara cam={{ ...cam(f, d, { z: 1, r: -2 }, { z: 1.08, r: 1 }), ...temblor(f, ts.reduce((s, q) => s + golpe(f, q, 9, 5), 0) + golpe(f, fin, 20)) }}><AbsoluteFill style={{ background: "#c98a46" }} /><Capa><S>
      <g transform="rotate(-4 540 800)"><rect x={60} y={190} width={960} height={1240} rx={12} fill="#fffdf2" stroke={B} strokeWidth={13} />{Array.from({ length: 17 }, (_, i) => <path key={i} d={`M66 ${290 + i * 68} H1014`} stroke="#9cc3ea" strokeWidth={5} />)}<path d="M180 196 V1424" stroke="#ef8f8f" strokeWidth={6} />{Array.from({ length: 11 }, (_, i) => <circle key={i} cx={110} cy={270 + i * 110} r={17} fill="#c98a46" stroke={B} strokeWidth={6} />)}</g>
      <clipPath id="dibu"><circle cx={cx} cy={cy} r={R - 6} /></clipPath><path d={Array.from({ length: 60 }, (_, i) => { const a = (i / 59) * TAU * 1.04, q = R + Math.sin(i * 1.7) * 5; return `${i ? "L" : "M"}${cx + Math.cos(a) * q} ${cy + Math.sin(a) * q}`; }).join(" ")} fill="none" stroke="#1c1c22" strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" />
      <g clipPath="url(#dibu)">{[0, 1, 2, 3, 4].map((i) => { const a = -Math.PI / 2 + (i / 5) * TAU; return <path key={i} d={`M${cx + Math.cos(a) * 100} ${cy + Math.sin(a) * 100} L${cx + Math.cos(a) * 200} ${cy + Math.sin(a) * 200}`} stroke="#1c1c22" strokeWidth={15} strokeLinecap="round" />; })}
        {pt.map(([x, y, r], i) => { const e = pop(f, ts[i], 5), a0 = i ? Math.atan2(y, x) + Math.PI : -Math.PI / 2; return e > 0 && <g key={i} transform={`translate(${cx + x} ${cy + y}) scale(${e})`}><polygon points={Array.from({ length: 5 }, (_, k) => `${Math.cos(a0 + (k / 5) * TAU) * r},${Math.sin(a0 + (k / 5) * TAU) * r}`).join(" ")} fill="#1c1c22" stroke="#1c1c22" strokeWidth={16} strokeLinejoin="round" /><path d={`M${-r * .5} ${-r * .2} L${r * .3} ${-r * .5} M${-r * .5} ${r * .2} L${r * .5} ${-r * .2}`} stroke="#55555f" strokeWidth={7} strokeLinecap="round" /></g>; })}</g>
      <Letras x={540} y={300} t="¡DE CAJÓN!" s={150} g={-6} e={pop(f, fin)} /></S></Capa>
      <Capa p={1.2}><S><g transform={`translate(${cx + ax + 6} ${cy + ay + (f >= fin ? 380 : 0) - 20}) rotate(-28)`}><path d="M0 0 L-34 74 L-34 520 L34 520 L34 74 Z" fill="#23232a" stroke={B} strokeWidth={14} strokeLinejoin="round" /><path d="M0 0 L-34 74 L34 74 Z" fill="#111" /><rect x={-34} y={150} width={68} height={190} fill="#ffd21f" stroke={B} strokeWidth={10} /><g transform="translate(20 400) rotate(12) scale(2.3)"><path d="M-46 -40 Q-60 40 -34 200 L70 200 Q80 40 40 -46 Z" fill="#ffd93b" stroke={B} strokeWidth={8} />{[-30, 0, 30].map((y) => <path key={y} d={`M-44 ${y - 10} Q-10 ${y - 22} 14 ${y - 2}`} stroke="#cc8316" strokeWidth={7} fill="none" strokeLinecap="round" />)}</g></g></S></Capa><Vineta f={.35} /></Camara>;
  } },
  // 42-43 · Así que la próxima vez que un mamador te pregunte por qué el balón es así, dile que...  (termina igual que empieza)
  { t: 99.64, ent: "latigo", r: ({ f, d, g, F, D }) => {
    const sal = g(102.08), q = ip(f, [sal, sal + 26], [0, 1]), ba = g(102.62), cae = ip(f, [ba - 9, ba], [0, 1], "in"), like = pop(f, g(100.1)) * (1 - ip(f, [d - 26, d - 16], [0, 1]));
    return <Camara cam={{ x: 60 * (1 - q), y: 0, z: 1.06 - .06 * q, r: 0 }}><Callejon /><Capa><S>
      <Actor tipo="mamador" x={250 - ip(f, [sal, sal + 16], [0, 800], "in")} y={1690} alto={1240} semilla={3} animo={f > sal ? "sorpresa" : "serio"} boca={f > g(101.0) && f < sal ? .28 + .28 * Math.abs(Math.sin(f / 2)) : 0} manoI="puno" manoD="apunta" pose={actua(f, [[0, { md: [820, 760], rd: 0, giro: .5, mx: .7, cab: -5 }], [g(101.54), { md: [860, 640], cab: 5 }]])} />
      <M x={760 - 200 * q} y={1800} alto={1400} animo={f > sal + 8 ? "picaro" : f > g(101.0) ? "asco" : "picaro"} luz="#ffb75a" manoI={f > sal - 4 ? "apunta" : "pulgar"} manoD={f > sal && f < d - 24 ? "palma" : "puno"}
        pose={actua(f, [[0, { mi: [40, 1040], ri: -80, md: [850, 1350], mx: 0 }], [g(101.0), { mx: -.9, cab: -7, mi: [10, 960], ri: -84 }], [sal - 4, { ...GIRA, mx: -.8, my: -.7 }], [g(103.02), { md: [900, 1050], rd: 30, mx: .1, my: 0, cab: 3 }], [d - 22, { ...actua(0, [[0, GIRA]]) }]], 12)}
        enManoI={f > ba - 9 ? <g transform={`translate(0 ${-1500 * (1 - cae)})`}><BolaDedo F={F - D} /></g> : null} />
      {f < sal && <Globo x={440} y={300} w={640} h={230} t={["¿Por qué el balón", "es así?"]} s={62} e={pop(f, g(101.5))} cola={[-40, 100]} />}
      <g transform={`translate(${ip(f, [sal, sal + 14], [540, 540])} ${ip(f, [sal, sal + 14], [1220, 210])}) rotate(-4) scale(${like * ip(f, [sal, sal + 14], [1, .82])})`}><rect x={-450} y={-84} width={900} height={168} rx={34} fill="#ffd21f" stroke={B} strokeWidth={14} /><rect x={-432} y={-66} width={864} height={132} rx={24} fill="none" stroke={B} strokeWidth={5} strokeDasharray="18 12" /><text y={23} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={57} fill={B}>JOTO EL QUE NO DÉ LIKE</text></g>
    </S></Capa><Vineta /></Camara>;
  } },
];

export const reel01j: DefV2 = { id: "01j-balon-platano", datos, bocas, tomas: TOMAS, mezcla: "01j/mezcla.wav" };
