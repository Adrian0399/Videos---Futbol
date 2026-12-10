import type React from "react";

export type Subtitulo = { texto: string; resaltado: boolean; inicio: number; fin: number };
export type Frase = { escena: string; texto: string; inicio: number; fin: number; subtitulos: Subtitulo[] };
export type Datos = { id: string; titulo: string; duracion: number; frases: Frase[] };

/** Lo que recibe cada escena: su frame local, su duración y cuándo se dice cada trozo (en frames locales). */
export type PropsEscena = {
  f: number;
  dur: number;
  frase: Frase;
  /** frame local en el que empieza el subtítulo que contiene esa palabra (o 0 si no está) */
  cuando: (palabra: string) => number;
};

export type DefShort = {
  datos: Datos;
  escenas: Record<string, React.FC<PropsEscena>>;
  musica?: string;
  /** id de la composición cuando hay dos versiones del mismo audio (p. ej. "-real") */
  idComp?: string;
  /** Cierre en bucle: la primera escena se abre en círculo desde (x, y, r) en los últimos `frames`. */
  bucle?: { x: number; y: number; r: number; frames: number };
  /** Bucle con imágenes: la última imagen es la del inicio y termina quieta (sin círculo). */
  bucleImagen?: boolean;
  /** Avatar que narra (alien), abajo a la izquierda. */
  avatar?: import("./Avatar").DefAvatar;
  /** "cuento" = subtítulos chicos blancos (Montserrat) y fuentes cargadas. */
  subtitulos?: "grande" | "cuento";
};
