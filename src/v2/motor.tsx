import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { useFuentes } from "../comun/cuento";
import { MarcaAgua } from "../comun/MarcaAgua";
import { BocasCtx, RelojCtx } from "./actor";
import type { DefV2 } from "./ayudas";
import { ip, pop } from "./cosas";
import { REELS } from "./reels";

// Motor estándar de los reels: une las tomas, los cortes, los subtítulos, la marca y el audio.

export const duracionV2 = (r: DefV2) => Math.ceil(r.datos.duracion * 30);

/** Subtítulo grande de 1-2 palabras; amarillo en las fuertes. */
const Sub: React.FC<{ r: DefV2 }> = ({ r }) => {
  const SUBS = r.datos.frases.flatMap((q) => q.subtitulos);
  const f = useCurrentFrame(), t = f / 30;
  const i = SUBS.findIndex((s, k) => t >= s.inicio - .03 && t < Math.min(s.fin + .3, SUBS[k + 1]?.inicio ?? 1e9) - .03);
  if (i < 0) return null;
  const s = SUBS[i], e = .72 + .28 * pop(f, Math.round(s.inicio * 30) - 2, 6), tx = s.texto.replace(/["“”;:]/g, "").replace(/\?\.$/, "?").toUpperCase();
  return (
    <div style={{ position: "absolute", left: 30, right: 30, top: 1385, height: 130, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: "Montserrat", fontWeight: 900, fontSize: Math.min(s.resaltado ? 112 : 96, 1290 / Math.max(7, tx.length) * 1.12), lineHeight: 1, whiteSpace: "nowrap", color: s.resaltado ? "#ffd21f" : "#fff", WebkitTextStroke: "20px #15110d", paintOrder: "stroke fill", letterSpacing: -1,
        textShadow: "0 9px 0 rgba(0,0,0,.55)", transform: `scale(${e}) rotate(${s.resaltado ? -2.5 : 0}deg)` }}>{tx}</div>
    </div>
  );
};

export const VideoV2: React.FC<{ id: string }> = ({ id }) => {
  useFuentes();
  const def = REELS.find((r) => r.id === id)!, TOMAS = def.tomas, INI = TOMAS.map((t) => Math.round(t.t * 30));
  const F = useCurrentFrame(), { durationInFrames: D } = useVideoConfig();
  let i = 0; while (i < TOMAS.length - 1 && F >= INI[i + 1]) i++;
  const tm = TOMAS[i], f = F - INI[i], d = (INI[i + 1] ?? D) - INI[i], sig = TOMAS[i + 1];
  const e = tm.ent ?? "corte", lado = i % 2 ? 1 : -1;
  // entradas y salidas: látigo (barrido), zoom, destello o corte con un golpecito
  const a = i ? 1 - ip(f, [0, 7], [0, 1], "out") : 0, b = sig?.ent === "latigo" ? ip(f, [d - 5, d], [0, 1], "in") : 0, ls = (i + 1) % 2 ? 1 : -1;
  const tx = (e === "latigo" ? lado * a * 520 : 0) - ls * b * 520, z = e === "zoom" ? 1 + a * .3 : e === "corte" ? 1 + a * .05 : 1;
  const bl = (e === "latigo" ? a * 26 : e === "zoom" ? a * 9 : 0) + b * 26;
  return (
    <AbsoluteFill style={{ background: "#0a0a10", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `translateX(${tx}px) scale(${z * (1 + Math.abs(tx) / 480)})`, filter: bl > .4 ? `blur(${bl}px)` : undefined }}>
        <BocasCtx.Provider value={def.bocas}><RelojCtx.Provider value={i === TOMAS.length - 1 ? -D : 0}>{tm.r({ f, d, F, D, g: (s) => Math.round(s * 30) - INI[i] })}</RelojCtx.Provider></BocasCtx.Provider>
      </AbsoluteFill>
      {e === "flash" && f < 8 && <AbsoluteFill style={{ background: "#fff", opacity: 1 - f / 8 }} />}
      <MarcaAgua />
      <Sub r={def} />
      <div style={{ position: "absolute", top: 0, left: 0, height: 10, width: `${((F + 1) / D) * 100}%`, background: "linear-gradient(90deg,#ffd60a,#ff8c00)" }} />
      <Audio src={staticFile(def.mezcla)} />
    </AbsoluteFill>
  );
};
