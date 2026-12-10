import React from "react";
import { AbsoluteFill, Img, random, staticFile } from "remotion";
import type { PropsEscena } from "./tipos";
import { Bocadillo, En, Etiqueta, Texto, interp, salto } from "./piezas";
import { FUENTE } from "./Subtitulos";

export type TextoImagen = {
  t: string;
  /** palabra de la frase en la que aparece */
  en: string;
  y?: number;
  estilo?: "grande" | "etiqueta" | "bocadillo" | "sello";
  /** palabra en la que se tacha la imagen con una X roja */
  tache?: string;
};
export type Imagen = { prompt?: string; reusar?: string; texto?: TextoImagen | null; /** palabra en la que entra esta imagen */ cambia?: string };

const FPS = 30;

/** Elige dónde cambia cada imagen: en el inicio de subtítulo más cercano a un reparto parejo. */
const cortes = (frase: PropsEscena["frase"], dur: number, n: number) => {
  const inicioFrase = Math.round(frase.inicio * FPS);
  const candidatos = frase.subtitulos.map((s) => Math.round(s.inicio * FPS) - inicioFrase).filter((x) => x > 8 && x < dur - 8);
  const res = [0];
  for (let k = 1; k < n; k++) {
    const meta = (k * dur) / n;
    const libre = candidatos.filter((c) => c > res[res.length - 1] + 12);
    res.push(libre.length ? libre.reduce((a, b) => (Math.abs(b - meta) < Math.abs(a - meta) ? b : a)) : Math.round(meta));
  }
  return res;
};

const Rotulo: React.FC<{ t: TextoImagen; f: number; desde: number }> = ({ t, f, desde }) => {
  const e = salto(f, desde - 2, 240, 9);
  const y = t.y ?? 260;
  const giro = (random(t.t) - 0.5) * 8;
  if (t.estilo === "etiqueta") return <En x={540} y={y} escala={e} giro={giro}><Etiqueta fondo="#ffd60a" size={54}>{t.t}</Etiqueta></En>;
  if (t.estilo === "bocadillo") return <En x={540} y={y} escala={e} giro={giro}><Bocadillo size={48}>{t.t}</Bocadillo></En>;
  if (t.estilo === "sello")
    return (
      <En x={540} y={y} escala={e} giro={-12}>
        <div style={{ border: "12px solid #e63946", borderRadius: 18, padding: "6px 30px", fontFamily: FUENTE, fontWeight: 900, fontSize: 110,
          color: "#e63946", background: "rgba(255,255,255,0.88)", textTransform: "uppercase" }}>{t.t}</div>
      </En>
    );
  return <En x={540} y={y} escala={e} giro={giro}><Texto size={Math.min(112, Math.floor(1500 / t.t.length))} color="#ffd60a" borde={13}>{t.t}</Texto></En>;
};

/**
 * Crea una escena a partir de varias imágenes: reparte la frase entre ellas, cada una con su
 * movimiento de cámara (zoom y paneo, sin bordes) y su rótulo opcional.
 * - `primera`: la primera imagen arranca quieta (inicio del bucle).
 * - Una imagen con `reusar` hace el movimiento al revés y termina quieta (cierre del bucle).
 */
export const escenaDeImagenes = (id: string, escena: string, imagenes: Imagen[], primera = false, carpeta = "img"): React.FC<PropsEscena> => {
  const Escena: React.FC<PropsEscena> = ({ f, dur, frase, cuando }) => {
    const cs = cortes(frase, dur, imagenes.length);
    imagenes.forEach((im, k) => { if (k > 0 && im.cambia) cs[k] = Math.max(cs[k - 1] + 6, cuando(im.cambia)); });
    let j = 0;
    while (j + 1 < cs.length && cs[j + 1] <= f) j++;
    const ini = cs[j], fin = j + 1 < cs.length ? cs[j + 1] : dur;
    const ff = f - ini, largo = Math.max(1, fin - ini);
    const img = imagenes[j];
    const src = staticFile(`${id}/${carpeta}/${img.reusar ?? `${escena}-${j}`}.png`);

    // Movimiento: zoom 1 → 1.14 (o al revés) con paneo dentro del margen que deja el zoom
    const semilla = `${escena}-${j}`;
    let p = ff / largo;
    let hacia = random(`z${semilla}`) > 0.5;
    if (primera && j === 0) hacia = true;
    if (img.reusar) { hacia = false; p = Math.min(1, ff / Math.max(1, largo - 6)); }
    const s = hacia ? 1 + 0.14 * p : 1 + 0.14 * (1 - p);
    const m = (s - 1) * 540;
    const ax = (random(`x${semilla}`) - 0.5) * 2, ay = (random(`y${semilla}`) - 0.5) * 2;
    // el paneo crece con el zoom: en zoom 1 no hay paneo (nunca se ven bordes)
    const tx = ax * m * 0.85, ty = ay * m * 0.85;

    // Cambio de imagen: golpe de zoom + destello corto
    const golpe = j > 0 ? Math.exp(-ff / 3) : 0;
    const t = img.texto;
    const tache = t?.tache ? cuando(t.tache) : -1;
    return (
      <AbsoluteFill style={{ backgroundColor: "#000", overflow: "hidden" }}>
        <AbsoluteFill style={{
          transform: `translate(${Math.max(-m, Math.min(m, tx))}px, ${Math.max(-m, Math.min(m, ty))}px) scale(${s + golpe * 0.08})`,
          filter: golpe > 0.02 ? `brightness(${1 + golpe * 0.6})` : undefined,
        }}>
          <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </AbsoluteFill>
        <AbsoluteFill style={{ background: "linear-gradient(rgba(0,0,0,0.35), transparent 22%, transparent 62%, rgba(0,0,0,0.55))" }} />
        {t && <Rotulo t={t} f={f} desde={Math.max(ini + 2, cuando(t.en))} />}
        {tache >= 0 && f >= tache - 2 && (
          <En x={540} y={820} escala={salto(f, tache - 2, 300, 8)} quieto>
            <svg width={720} height={720} viewBox="0 0 100 100">
              <path d="M12 12 L88 88 M88 12 L12 88" stroke="#e63946" strokeWidth="13" strokeLinecap="round" />
            </svg>
          </En>
        )}
        {j > 0 && <AbsoluteFill style={{ backgroundColor: "#fff", opacity: interp(ff, [0, 1, 4], [0, 0.35, 0]) }} />}
      </AbsoluteFill>
    );
  };
  return Escena;
};
