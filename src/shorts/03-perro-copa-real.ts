import datos from "../datos/03-perro-copa-chilango.json";
import texto from "../../textos/03-perro-copa-chilango.json";
import type { DefShort } from "../comun/tipos";
import { escenaDeImagenes, type Imagen } from "../comun/Imagenes";

// Versión con ilustraciones realistas (FLUX): 2-3 imágenes por frase, bucle con la imagen del inicio.
export const perroCopaReal: DefShort = {
  datos,
  idComp: `${datos.id}-real`,
  musica: "musica.mp3",
  bucleImagen: true,
  escenas: Object.fromEntries(
    texto.frases.map((f, i) => [f.escena, escenaDeImagenes(datos.id, f.escena, f.imagenes as Imagen[], i === 0)]),
  ),
};
