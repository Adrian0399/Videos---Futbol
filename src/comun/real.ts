import type { Datos, DefShort } from "./tipos";
import { escenaDeImagenes, type Imagen } from "./Imagenes";

type Texto = { frases: { escena: string; imagenes?: unknown }[] };

/** Versión realista (imágenes FLUX) de un reel: composición "<id>-real", bucle con la primera imagen. */
export const versionReal = (datos: Datos, texto: Texto): DefShort => ({
  datos,
  idComp: `${datos.id}-real`,
  musica: "musica.mp3",
  bucleImagen: true,
  escenas: Object.fromEntries(
    texto.frases.map((f, i) => [f.escena, escenaDeImagenes(datos.id, f.escena, (f.imagenes ?? []) as Imagen[], i === 0)]),
  ),
});
