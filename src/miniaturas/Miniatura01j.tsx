import React from "react";
import { AbsoluteFill } from "remotion";
import { useFuentes } from "../comun/cuento";
import { Actor, actua } from "../v2/actor";
import { B, BalonG, Capa, Camara, Fondo, Letras, Partido, Rayos, S, Tele, Vineta } from "../v2/cosas";

// Miniatura del reel 01j. Lo importante va entre y 285 y 1635 (recorte 4:5 del perfil).
export const Miniatura01j: React.FC = () => {
  useFuentes();
  return (
    <AbsoluteFill><Camara cam={{}}><Fondo k="callejon" luz={1.25} blur={3} /><Capa><S><Rayos x={540} y={1050} col="#ffd21f" op={.3} /></S>
      <Tele x={815} y={1290} w={520} brillo={1}><Partido balon="telstar" halo={1} zoom={1.2} /></Tele>
      <S><Actor x={450} y={2090} alto={1450} animo="sorpresa" boca={.55} manoI="apunta" manoD="apunta" luz="#ffd21f" pose={actua(0, [[0, { mi: [20, 700], ri: 0, md: [930, 960], rd: 84, giro: .3, cab: -4, mx: .4, my: -.2 }]])} enManoI={<g transform="translate(-22 -440)"><BalonG r={235} rx={.35} ry={.2} /></g>} />
        <Letras x={540} y={360} t="¿POR QUÉ ES" s={120} col="#fff" col2="#1d3d63" g={-3} />
        <g transform="translate(535 505) rotate(-3)" textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={99} strokeLinejoin="round"><text x={-52} y={46} textAnchor="end" fill="#fff" stroke={B} strokeWidth={26} paintOrder="stroke">BLANCO</text><text x={52} y={46} textAnchor="start" fill="#17171a" stroke="#fff" strokeWidth={22} paintOrder="stroke">NEGRO?</text><text y={42} fontSize={84} fill="#ffd21f" stroke={B} strokeWidth={20} paintOrder="stroke">Y</text></g>
        <g transform="translate(760 1560) rotate(-5)"><rect x={-290} y={-74} width={580} height={148} rx={28} fill="#d8232a" stroke={B} strokeWidth={14} /><text textAnchor="middle" y={-6} fontFamily="Montserrat" fontWeight={900} fontSize={50} fill="#fff">CULPA DE TU</text><text textAnchor="middle" y={52} fontFamily="Montserrat" fontWeight={900} fontSize={60} fill="#ffd21f">ABUELITO</text></g></S></Capa><Vineta f={.4} /></Camara></AbsoluteFill>
  );
};
