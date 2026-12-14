/**
 * Resuelve la textura declarada por cada artículo (`imagen`) en el fichero
 * real, su variante pequeña y sus dimensiones, para poder componer el
 * `srcSet` y fijar `width`/`height` sin provocar saltos de maquetación.
 */

import type { Articulo } from "@/content/articulos";

import texNiebla from "@/assets/tex-niebla.webp";
import texNieblaSm from "@/assets/tex-niebla@sm.webp";
import texBosque from "@/assets/tex-bosque.webp";
import texBosqueSm from "@/assets/tex-bosque@sm.webp";
import texSendero from "@/assets/tex-sendero.webp";
import texSenderoSm from "@/assets/tex-sendero@sm.webp";
import texMontanas from "@/assets/tex-montanas.webp";
import texMontanasSm from "@/assets/tex-montanas@sm.webp";
import texRaices from "@/assets/tex-raices.webp";
import texRaicesSm from "@/assets/tex-raices@sm.webp";
import texLago from "@/assets/tex-lago.webp";
import texLagoSm from "@/assets/tex-lago@sm.webp";
import texArbol from "@/assets/tex-arbol.webp";
import texArbolSm from "@/assets/tex-arbol@sm.webp";
import texMar from "@/assets/tex-mar.webp";
import texMarSm from "@/assets/tex-mar@sm.webp";
import texPiedras from "@/assets/tex-piedras.webp";
import texPiedrasSm from "@/assets/tex-piedras@sm.webp";
import texHoja from "@/assets/tex-hoja.webp";
import texHojaSm from "@/assets/tex-hoja@sm.webp";
import texPluma from "@/assets/tex-pluma.webp";
import texPlumaSm from "@/assets/tex-pluma@sm.webp";
import texDiente from "@/assets/tex-diente.webp";
import texDienteSm from "@/assets/tex-diente@sm.webp";
import texVentana from "@/assets/tex-ventana.webp";
import texVentanaSm from "@/assets/tex-ventana@sm.webp";
import texBrote from "@/assets/tex-brote.webp";
import texBroteSm from "@/assets/tex-brote@sm.webp";
import texBalanza from "@/assets/tex-balanza.webp";
import texBalanzaSm from "@/assets/tex-balanza@sm.webp";
import texOvillo from "@/assets/tex-ovillo.webp";
import texOvilloSm from "@/assets/tex-ovillo@sm.webp";

export type Portada = { src: string; sm: string; w: number; h: number; wSm: number };

export const PORTADAS: Record<Articulo["imagen"], Portada> = {
  niebla: { src: texNiebla, sm: texNieblaSm, w: 1800, h: 1012, wSm: 900 },
  bosque: { src: texBosque, sm: texBosqueSm, w: 1600, h: 1000, wSm: 800 },
  sendero: { src: texSendero, sm: texSenderoSm, w: 1100, h: 1375, wSm: 640 },
  montanas: { src: texMontanas, sm: texMontanasSm, w: 1800, h: 1012, wSm: 900 },
  raices: { src: texRaices, sm: texRaicesSm, w: 1100, h: 1375, wSm: 640 },
  // «Harrisville Pond misty morning», de Matt Hecht, dominio público (CC0 1.0),
  // vía rawpixel. Virada al verde de marca para que conviva con las otras cinco.
  lago: { src: texLago, sm: texLagoSm, w: 1024, h: 683, wSm: 640 },
  // Fotografía de dominio público (CC0 1.0) vía rawpixel. Virada al verde de
  // marca igual que las demás: venía casi blanca, de escarcha.
  arbol: { src: texArbol, sm: texArbolSm, w: 1024, h: 685, wSm: 640 },
  // «Calm tranquil sea horizon Butjadingen», dominio público (CC0 1.0) vía
  // rawpixel. Virada al verde de marca; venía casi sin contraste.
  mar: { src: texMar, sm: texMarSm, w: 1024, h: 681, wSm: 640 },
  // «Balancing stones», dominio público (CC0 1.0) vía rawpixel. Virada al
  // verde de marca; el bosque del fondo ya venía en esa gama.
  piedras: { src: texPiedras, sm: texPiedrasSm, w: 1024, h: 680, wSm: 640 },
  // «Single Green Leaf Water», dominio público (CC0 1.0) vía rawpixel. Virada
  // al verde de marca; calidad alta para que el degradado del agua no haga bandas.
  hoja: { src: texHoja, sm: texHojaSm, w: 1024, h: 727, wSm: 640 },
  // «Free close white feather image», dominio público (CC0 1.0) vía rawpixel.
  // Virada al verde de marca.
  pluma: { src: texPluma, sm: texPlumaSm, w: 1024, h: 589, wSm: 640 },
  // «Dandelion with a natural background», dominio público (CC0 1.0) vía
  // rawpixel. Virada al verde de marca; calidad alta por el fondo desenfocado.
  diente: { src: texDiente, sm: texDienteSm, w: 1024, h: 683, wSm: 640 },
  // «Rain drops on a window», dominio público (CC0 1.0) vía rawpixel. Virada al
  // verde de marca. Pesa más que las otras por el detalle de las gotas.
  ventana: { src: texVentana, sm: texVentanaSm, w: 1024, h: 683, wSm: 640 },
  // «Single seedling sprouts grassy field», dominio público (CC0 1.0) vía
  // rawpixel. Virada al verde de marca.
  brote: { src: texBrote, sm: texBroteSm, w: 1024, h: 678, wSm: 640 },
  // «Balance Scales» (c. 1940), de William Kieckhofel, Index of American Design:
  // dominio público (CC0 1.0) vía rawpixel. Recortada para quitar la firma del
  // pie y virada al verde de marca.
  balanza: { src: texBalanza, sm: texBalanzaSm, w: 1024, h: 683, wSm: 640 },
  // «Orange wool ball yarn blanket», fotografía de dominio público (CC0 1.0) vía
  // rawpixel. Virada al verde de marca.
  ovillo: { src: texOvillo, sm: texOvilloSm, w: 1024, h: 683, wSm: 640 },
};

export const srcSetPortada = (p: Portada) => `${p.sm} ${p.wSm}w, ${p.src} ${p.w}w`;

const FORMATO_FECHA = new Intl.DateTimeFormat("es-ES", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

/** El mediodía evita que el cambio de huso desplace la fecha un día atrás. */
export const fechaLarga = (iso: string) => FORMATO_FECHA.format(new Date(`${iso}T12:00:00`));
