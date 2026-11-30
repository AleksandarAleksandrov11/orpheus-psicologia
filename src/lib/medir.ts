/**
 * EVENTOS DE CONVERSIÓN
 * ------------------------------------------------------------------
 * Avisos al contenedor de Google Tag Manager para medir conversiones
 * (Google Analytics y Google Ads). Solo se envían si GTM está cargado, es
 * decir, si la persona ha aceptado la analítica: sin consentimiento no
 * existe `dataLayer` y esto no hace nada.
 *
 * Nunca llevan datos personales ni de salud: ni nombre, ni correo, ni
 * respuestas del test, ni motivo de consulta. Solo el tipo de acción y la
 * página en la que ocurrió.
 */

export type EventoConversion =
  | "click_whatsapp"
  | "click_telefono"
  | "click_email"
  | "click_reservar"
  | "form_contacto_enviado"
  | "test_completado";

export function medir(evento: EventoConversion) {
  if (typeof window === "undefined" || !window.dataLayer) return;
  window.dataLayer.push({ event: evento, page_path: window.location.pathname });
}

/** Qué conversión supone pulsar un enlace, si supone alguna. */
export function eventoDeEnlace(enlace: HTMLAnchorElement): EventoConversion | null {
  const href = enlace.getAttribute("href") ?? "";
  if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) return "click_whatsapp";
  if (href.startsWith("tel:")) return "click_telefono";
  if (href.startsWith("mailto:")) return "click_email";
  // Botones y enlaces que llevan al formulario de reserva, salvo los del
  // propio formulario.
  if (enlace.pathname === "/contacto" && enlace.origin === window.location.origin) {
    return window.location.pathname === "/contacto" ? null : "click_reservar";
  }
  return null;
}
