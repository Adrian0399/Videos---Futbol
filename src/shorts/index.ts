import type { DefShort } from "../comun/tipos";
import { telstar } from "./01-balon-telstar";
import datosChilango from "../datos/01-balon-telstar-chilango.json";
import { tarjetas } from "./02-tarjetas-semaforo";
import { perroCopa } from "./03-perro-copa";
import { balonReal } from "./01-balon-real";
import { balonFoto } from "./01-balon-foto";
import { balonBlancoNegro, balonGrosero } from "./01c-balon-blanco-negro";
import { balonV3, balonAvatar, balonAlien } from "./01e-balon-v3";
import { balonCuento, balonPlatano } from "./01h-balon-cuento";
import { copaRobada } from "./07b-copa-robada";
import { guerraFutbol } from "./08b-guerra-futbol";
import { treguaNavidad } from "./09b-tregua-navidad";
import { tarjetasReal } from "./02-tarjetas-real";
import { perroCopaReal } from "./03-perro-copa-real";
import { autogoles, autogolesReal } from "./04-autogoles";
import { juventus, juventusReal } from "./05-juventus";
import { quintoPartido, quintoPartidoReal } from "./06-quinto-partido";

// Cada idea tiene DOS versiones: con dibujos (id normal) y con imágenes realistas (id + "-real").
export const SHORTS: DefShort[] = [
  // dibujos
  telstar,
  { ...telstar, datos: datosChilango },
  tarjetas,
  perroCopa,
  autogoles,
  juventus,
  quintoPartido,
  // imágenes realistas
  balonReal,
  tarjetasReal,
  perroCopaReal,
  autogolesReal,
  juventusReal,
  quintoPartidoReal,
  balonFoto,
  balonBlancoNegro,
  balonGrosero, balonV3, copaRobada, guerraFutbol, treguaNavidad, balonAvatar, balonAlien, balonCuento, balonPlatano,
];
