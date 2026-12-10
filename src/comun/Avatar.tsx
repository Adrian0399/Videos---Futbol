import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import type { Frase } from "./tipos";
import { AlienDibujado } from "./AlienDibujado";
import { Platano } from "./Platano";

// Avatar que "explica" el video: el alien recortado (690×860) abajo a la izquierda.
// Se mueve con la voz: rebota, se mece y la quijada baja con el volumen de cada frame.
export type DefAvatar = { img?: string; dibujo?: boolean; personaje?: "platano"; vol: number[]; ancho?: number; x?: number; boca?: { x: number; y: number; w: number; h: number } };

const W0 = 690, H0 = 860;

export const Avatar: React.FC<{ def: DefAvatar; frases: Frase[] }> = ({ def, frases }) => {
  const frame = useCurrentFrame();
  if (def.personaje === "platano") return (
    <div style={{ position: "absolute", left: def.x ?? -10, top: 1920 - 800 }}>
      <Platano vol={def.vol} frases={frases} alto={800} />
    </div>
  );
  if (def.dibujo) return (
    <div style={{ position: "absolute", left: def.x ?? 40, top: 1920 - 640, filter: "drop-shadow(0 10px 16px rgba(0,0,0,0.55))" }}>
      <AlienDibujado vol={def.vol} frases={frases} alto={640} />
    </div>
  );
  const { img, vol, ancho = 500, x = -30, boca = { x: 250, y: 328, w: 180, h: 76 } } = def;
  const s = ancho / W0;
  const v = vol[frame] ?? 0;
  const d = v * 9 * s;
  const entra = Math.min(1, frame / 8);
  const src = staticFile(img ?? "");
  return (
    <div style={{
      position: "absolute", left: x, top: 1920 - H0 * s + 10, width: ancho, height: H0 * s, transformOrigin: "50% 100%",
      transform: `translateY(${(1 - entra) * 200 - v * 14}px) rotate(${Math.sin(frame / 22) * 2 + v * 1.5}deg) scale(${1 + v * 0.02}, ${1 + v * 0.03})`,
      filter: "drop-shadow(0 0 18px rgba(0,0,0,0.55))",
    }}>
      <Img src={src} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      <div style={{
        position: "absolute", left: boca.x * s, top: boca.y * s, width: boca.w * s, height: boca.h * s, overflow: "hidden",
        WebkitMaskImage: "radial-gradient(ellipse 50% 70% at 50% 35%, #000 60%, transparent 100%)",
      }}>
        <Img src={src} style={{ position: "absolute", left: -boca.x * s, top: -boca.y * s + d, width: ancho, height: H0 * s }} />
      </div>
    </div>
  );
};
