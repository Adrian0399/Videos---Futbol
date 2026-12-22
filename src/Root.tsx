import React from "react";
import { Composition } from "remotion";
import { Short, FPS } from "./comun/Short";
import { SHORTS } from "./shorts";
import { Perfil, Portada } from "./miniaturas/Redes";
import { Miniatura01j } from "./miniaturas/Miniatura01j";
import { VideoV2, duracionV2 } from "./v2/motor";
import { REELS } from "./v2/reels";
import { Miniatura01e } from "./miniaturas/Miniatura01e";
import { Miniatura07b, Miniatura08b, Miniatura09b } from "./miniaturas/Miniaturas3";

export const Root: React.FC = () => (
  <>
    {SHORTS.map((s) => (
      <Composition
        key={s.idComp ?? s.datos.id}
        id={s.idComp ?? s.datos.id}
        component={Short}
        durationInFrames={Math.ceil(s.datos.duracion * FPS)}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ id: s.idComp ?? s.datos.id }}
      />
    ))}
    {REELS.map((r) => <Composition key={r.id} id={r.id} component={VideoV2} durationInFrames={duracionV2(r)} fps={FPS} width={1080} height={1920} defaultProps={{ id: r.id }} />)}
    <Composition id="perfil" component={Perfil} durationInFrames={1} fps={FPS} width={1080} height={1080} defaultProps={{ nombre: true }} />
    <Composition id="perfil-sin-nombre" component={Perfil} durationInFrames={1} fps={FPS} width={1080} height={1080} defaultProps={{ nombre: false }} />
    {/* lo importante va en la franja que nunca se recorta: Facebook 1640×607 al centro, YouTube 1546×423 al centro */}
    <Composition id="portada-facebook" component={Portada} durationInFrames={1} fps={FPS} width={1640} height={924} defaultProps={{ w: 1640, h: 924, cx: 1195, piso: 800, prota: 580, tx: 420, ty: 330, ts: 158 }} />
    <Composition id="portada-youtube" component={Portada} durationInFrames={1} fps={FPS} width={2560} height={1440} defaultProps={{ w: 2560, h: 1440, cx: 1665, piso: 965, prota: 440, tx: 900, ty: 610, ts: 128 }} />
    <Composition id="portada-x" component={Portada} durationInFrames={1} fps={FPS} width={1500} height={500} defaultProps={{ w: 1500, h: 500, cx: 1090, piso: 488, prota: 425, tx: 420, ty: 130, ts: 122 }} />
    <Composition id="miniatura-01j" component={Miniatura01j} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="miniatura-01e" component={Miniatura01e} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="miniatura-07b" component={Miniatura07b} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="miniatura-08b" component={Miniatura08b} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="miniatura-09b" component={Miniatura09b} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  </>
);
