import React from "react";
import { AbsoluteFill, Easing, interpolate, random, spring } from "remotion";

export type Golpe = { f: number; fuerte: boolean };

const C = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Punto de enfoque de cada golpe (solo cambia hacia dónde "empuja" el zoom). */
const enfoque = (semilla: number, i: number) => {
  if (i === 0) return { fx: 540, fy: 760 };
  const rnd = (k: string) => random(`${k}${semilla}-${i}`);
  return { fx: 540 + (rnd("fx") - 0.5) * 400, fy: 720 + (rnd("fy") - 0.5) * 500 };
};

/**
 * Cámara viva SIN recortar el cuadro:
 * - solo usa zoom ≥ 1 (nunca se ven bordes negros) y como máximo ~6 %, para que no se corten las etiquetas,
 * - pequeño "empujón" de zoom en cada trozo de subtítulo, más fuerte en las palabras resaltadas,
 * - entrada con zoom al empezar la escena y deriva lenta.
 * `alFinal`: en la última escena vuelve a su sitio antes de terminar, para que el bucle empalme exacto.
 */
export const Camara: React.FC<{
  f: number; dur: number; semilla: number; alFinal?: boolean; golpes?: Golpe[]; children: React.ReactNode;
}> = ({ f, dur, semilla, alFinal = false, golpes = [], children }) => {
  // La primera escena (semilla 0) arranca quieta para que el bucle empalme sin salto.
  const entrada = semilla === 0 ? 0 : interpolate(f, [0, 10], [0.1, 0], { ...C, easing: Easing.out(Easing.cubic) });
  const k = alFinal ? interpolate(f, [dur - 24, dur - 13], [1, 0], { ...C, easing: Easing.inOut(Easing.cubic) }) : 1;

  const validos = golpes.filter((g) => g.f >= 3 && g.f < dur - 4);
  let i = 0;
  while (i < validos.length && validos[i].f <= f) i++;
  const desde = i > 0 ? validos[i - 1].f : 0;
  const fuerte = i > 0 && validos[i - 1].fuerte;

  // Empujón: sube rápido y vuelve suave
  const subir = i > 0 ? spring({ frame: f - desde, fps: 30, config: { stiffness: 400, damping: 30, mass: 0.5 } }) : 0;
  const pulso = i > 0 ? subir * Math.exp(-(f - desde) / 9) * (fuerte ? 0.05 : 0.022) : 0;

  // El punto de enfoque se desliza suave de un golpe al siguiente
  const a = enfoque(semilla, Math.max(0, i - 1)), b = enfoque(semilla, i);
  const t = i > 0 ? spring({ frame: f - desde, fps: 30, config: { stiffness: 120, damping: 20 } }) : 1;
  const fx = a.fx + (b.fx - a.fx) * t, fy = a.fy + (b.fy - a.fy) * t;

  const deriva = interpolate(f, [0, dur], [0, 0.035], C);
  const extra = (entrada + deriva + pulso) * k; // siempre ≥ 0 → escala ≥ 1
  const escala = 1 + extra;

  // Sacudida solo en palabras fuertes y nunca mayor que el margen que deja el zoom
  const margen = extra * 480;
  const sac = fuerte ? Math.min(margen, 12) * Math.exp(-(f - desde) / 4) : 0;
  const sx = Math.sin((f - desde) * 2.7) * sac, sy = Math.cos((f - desde) * 3.1) * sac;

  const ox = 540 + (fx - 540) * k, oy = 760 + (fy - 760) * k;
  return (
    <AbsoluteFill style={{ transformOrigin: `${ox}px ${oy}px`, transform: `translate(${sx}px, ${sy}px) scale(${escala})` }}>
      {children}
    </AbsoluteFill>
  );
};
