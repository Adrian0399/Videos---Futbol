import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { Frase } from "./tipos";

export const FUENTE = "'Arial Black', 'Helvetica Neue', Helvetica, Arial, sans-serif";

/** Subtítulos de 1-2 palabras que saltan al ritmo de la voz. */
export const Subtitulos: React.FC<{ frases: Frase[]; top?: number; estilo?: "grande" | "cuento"; izq?: number }> = ({ frases, top = 1290, estilo = "grande", izq = 60 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const todos = frases.flatMap((f) => f.subtitulos);
  const s = todos.find((x) => t >= x.inicio && t < x.fin + 0.12);
  if (!s) return null;
  const local = frame - Math.round(s.inicio * fps);
  const pop = spring({ frame: local, fps, config: { damping: 11, stiffness: 220, mass: 0.6 } });
  const escala = 0.6 + 0.4 * pop;
  if (estilo === "cuento") return (
    <div style={{ position: "absolute", left: izq, right: 60, top, display: "flex", justifyContent: "center", pointerEvents: "none" }}>
      <div style={{ fontFamily: "Montserrat", fontWeight: 800, fontSize: 64, lineHeight: 1.1, color: "#fff", textAlign: "center",
        WebkitTextStroke: "3px #111", paintOrder: "stroke fill", textShadow: "0 4px 12px rgba(0,0,0,0.85)", transform: `scale(${0.85 + 0.15 * pop})` }}>
        {s.texto}
      </div>
    </div>
  );
  return (
    <div
      style={{
        position: "absolute", left: 40, right: 40, top,
        display: "flex", justifyContent: "center", pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: FUENTE, fontWeight: 900, fontSize: s.resaltado ? 132 : 112, lineHeight: 1.05,
          textTransform: "uppercase", textAlign: "center",
          color: s.resaltado ? "#ffd60a" : "#ffffff",
          WebkitTextStroke: "14px #000", paintOrder: "stroke fill",
          textShadow: "0 10px 0 rgba(0,0,0,0.55)",
          transform: `scale(${escala}) rotate(${s.resaltado ? -3 : 0}deg)`,
        }}
      >
        {s.texto}
      </div>
    </div>
  );
};
