import datos from "../datos/01-balon-telstar-chilango.json";
import texto from "../../textos/01-balon-telstar-chilango.json";
import type { DefShort } from "../comun/tipos";
import { escenaDeImagenes, type Imagen } from "../comun/Imagenes";

// Reel 1 (chilango) con ilustraciones realistas (FLUX).
export const balonReal: DefShort = {
  datos,
  idComp: `${datos.id}-real`,
  musica: "musica.mp3",
  bucleImagen: true,
  escenas: Object.fromEntries(
    texto.frases.map((f, i) => [f.escena, escenaDeImagenes(datos.id, f.escena, f.imagenes as Imagen[], i === 0)]),
  ),
};
