import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { SHORTS } from "../shorts";
import { Subtitulos } from "./Subtitulos";
import { Camara } from "./Camara";
import { MarcaAgua } from "./MarcaAgua";
import { Avatar } from "./Avatar";
import { NarradorCtx, useFuentes } from "./cuento";

const CargaFuentes: React.FC = () => { useFuentes(); return null; };
import type { Frase } from "./tipos";

export const FPS = 30;
const C = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const limpia = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9ñ]/g, "");

const hacerCuando = (fr: Frase, desde: number) => (palabra: string) => {
  const s = fr.subtitulos.find((x) => x.texto.split(/\s+/).some((w) => limpia(w) === limpia(palabra)));
  return s ? Math.round(s.inicio * FPS) - desde : 0;
};

/** Grano de película suave + viñeta: da acabado de cine a todo. */
const Acabado: React.FC<{ frame: number }> = ({ frame }) => (
  <>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,0.5) 100%)" }} />
    <AbsoluteFill style={{ opacity: 0.07, mixBlendMode: "overlay" }}>
      <svg width="1080" height="1920">
        <filter id="grano">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={frame % 17} />
        </filter>
        <rect width="1080" height="1920" filter="url(#grano)" />
      </svg>
    </AbsoluteFill>
  </>
);

/** Líneas de velocidad estilo cómic que salen del centro en cada palabra resaltada. */
const Impacto: React.FC<{ frame: number; frases: Frase[]; fin: number }> = ({ frame, frases, fin }) => {
  const golpe = frases.flatMap((fr) => fr.subtitulos).filter((s) => s.resaltado)
    .map((s) => Math.round(s.inicio * FPS)).filter((g) => g <= frame && frame - g < 8 && g > 3 && g < fin).pop();
  if (golpe === undefined) return null;
  const p = (frame - golpe) / 8;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.45 * (1 - p) }}>
      {Array.from({ length: 28 }, (_, i) => {
        const a = (i / 28) * Math.PI * 2 + golpe;
        const r0 = 520 + p * 260, r1 = 1300;
        return (
          <line key={i} x1={540 + Math.cos(a) * r0} y1={760 + Math.sin(a) * r0} x2={540 + Math.cos(a) * r1} y2={760 + Math.sin(a) * r1}
            stroke="#fff" strokeWidth={6 + (i % 3) * 5} strokeLinecap="round" />
        );
      })}
    </svg>
  );
};

export const Short: React.FC<{ id: string }> = ({ id }) => {
  const frame = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const def = SHORTS.find((s) => (s.idComp ?? s.datos.id) === id)!;
  const idAudio = def.datos.id;
  const { frases } = def.datos;

  // Cada escena dura desde que empieza su frase hasta que empieza la siguiente.
  const tramos = frases.map((fr, i) => {
    const desde = i === 0 ? 0 : Math.round(fr.inicio * FPS);
    const hasta = i === frases.length - 1 ? D : Math.round(frases[i + 1].inicio * FPS);
    return { fr, desde, hasta, i };
  });
  const actual = tramos.find((t) => frame >= t.desde && frame < t.hasta) ?? tramos[tramos.length - 1];
  const Escena = def.escenas[actual.fr.escena];
  const f = frame - actual.desde;
  const dur = actual.hasta - actual.desde;

  // Transición "latigazo": la escena entra y sale deslizándose con desenfoque de movimiento.
  const entra = actual.i > 0 ? interpolate(f, [0, 8], [1, 0], C) : 0;
  const sale = actual.i < tramos.length - 1 ? interpolate(f, [dur - 6, dur], [0, 1], C) : 0;
  // Transición con zoom y desenfoque (sin desplazar: nunca deja bordes negros).
  const latigo = {
    transform: `scale(${1 + entra * 0.22 + sale * 0.18})`,
    filter: entra + sale > 0.01 ? `blur(${(entra + sale) * 20}px) brightness(${1 + (entra + sale) * 0.35})` : undefined,
  };

  // Bucle: en los últimos frames, la primera escena se abre en círculo y el final empalma con el inicio.
  const b = def.bucle;
  const radio = b ? interpolate(frame, [D - b.frames, D - 1], [b.r, 1500], C) : 0;
  const Primera = def.escenas[frases[0].escena];

  const volMusica = interpolate(frame, [0, 6, D - 6, D], [0.12, 0.12, 0.12, 0.12], C);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0b1a12", overflow: "hidden" }}>
      <AbsoluteFill style={latigo}>
        <Camara f={f} dur={dur} semilla={actual.desde} alFinal={(!!def.bucle || !!def.bucleImagen) && actual.i === tramos.length - 1}
          golpes={actual.fr.subtitulos.map((s) => ({ f: Math.round(s.inicio * FPS) - actual.desde, fuerte: s.resaltado }))}>
          <NarradorCtx.Provider value={!!def.avatar}>{Escena ? <Escena f={f} dur={dur} frase={actual.fr} cuando={hacerCuando(actual.fr, actual.desde)} /> : null}</NarradorCtx.Provider>
        </Camara>
      </AbsoluteFill>
      {b && frame >= D - b.frames && (
        <AbsoluteFill style={{ clipPath: `circle(${radio}px at ${b.x}px ${b.y}px)` }}>
          <Primera f={0} dur={tramos[0].hasta} frase={frases[0]} cuando={hacerCuando(frases[0], 0)} />
        </AbsoluteFill>
      )}
      {def.subtitulos !== "cuento" && <Impacto frame={frame} frases={frases} fin={b ? D - b.frames - 20 : D} />}
      <Acabado frame={frame} />
      {def.avatar && <Avatar def={def.avatar} frases={frases} />}
      <MarcaAgua dx={def.avatar ? 200 : 0} />
      {def.subtitulos === "cuento" && <CargaFuentes />}
      <Subtitulos frases={frases} top={def.subtitulos === "cuento" ? 1330 : def.avatar ? 1150 : 1290} estilo={def.subtitulos} izq={def.avatar && def.subtitulos === "cuento" ? 340 : 60} />
      <div
        style={{
          position: "absolute", top: 0, left: 0, height: 12, width: `${(frame / D) * 100}%`,
          background: "linear-gradient(90deg,#ffd60a,#ff8c00)",
        }}
      />
      <Audio src={staticFile(`${idAudio}/voz.wav`)} />
      {def.musica && <Audio src={staticFile(def.musica)} volume={volMusica} />}
      {tramos.slice(1).map((t) => (
        <Sequence key={t.desde} from={Math.max(0, t.desde - 4)} durationInFrames={20}>
          <Audio src={staticFile("sfx/whoosh.wav")} volume={0.35} />
        </Sequence>
      ))}
      {frases.flatMap((fr) => fr.subtitulos).filter((s) => s.resaltado).map((s) => (
        <Sequence key={s.inicio} from={Math.round(s.inicio * FPS)} durationInFrames={6}>
          <Audio src={staticFile("sfx/pop.wav")} volume={0.18} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
