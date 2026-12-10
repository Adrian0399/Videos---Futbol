import React from "react";
import { Composition } from "remotion";
import { Short, FPS } from "./comun/Short";
import { SHORTS } from "./shorts";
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
    <Composition id="miniatura-01e" component={Miniatura01e} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="miniatura-07b" component={Miniatura07b} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="miniatura-08b" component={Miniatura08b} durationInFrames={1} fps={FPS} width={1080} height={1920} />
    <Composition id="miniatura-09b" component={Miniatura09b} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  </>
);
