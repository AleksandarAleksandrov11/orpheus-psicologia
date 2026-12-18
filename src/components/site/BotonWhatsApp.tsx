/**
 * BOTÓN FLOTANTE DE WHATSAPP
 * ------------------------------------------------------------------
 * Siempre a mano en la esquina inferior derecha, para escribir sin tener que
 * volver a buscar el botón. Va por debajo del aviso de cookies (z-90) y de la
 * cabecera, y respeta el área segura de los móviles con muesca.
 */

import { MessageCircle } from "lucide-react";

import { SITE } from "@/content/site";

export function BotonWhatsApp() {
  return (
    <a
      href={SITE.contacto.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[65] flex size-14 items-center justify-center gap-3 rounded-full bg-moss text-on-dark shadow-[0_14px_34px_-10px_rgba(44,52,36,0.65)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 focus-visible:scale-105 md:right-6 md:bottom-6 md:h-14 md:w-auto md:px-6"
    >
      <MessageCircle className="size-6" strokeWidth={1.5} aria-hidden="true" />
      <span
        aria-hidden="true"
        className="hidden text-[0.72rem] font-medium tracking-[0.14em] uppercase md:inline"
      >
        WhatsApp
      </span>
    </a>
  );
}
