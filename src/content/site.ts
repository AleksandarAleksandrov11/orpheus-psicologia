/**
 * CONFIGURACIÓN GLOBAL DEL SITIO
 * ------------------------------------------------------------------
 * Este es el único fichero que hay que tocar para actualizar datos de
 * contacto, identidad fiscal o enlaces externos. Todo lo demás (SEO,
 * datos estructurados, pie de página, avisos legales) lee de aquí.
 *
 * Los valores marcados con «PENDIENTE» deben completarse antes de
 * publicar: son obligatorios por la LSSI-CE y el RGPD.
 */

/** Marcador de dato pendiente de confirmar por la clienta. */
export const PENDIENTE = (etiqueta: string) => `[falta ${etiqueta}]`;

export const SITE = {
  /**
   * Dominio canónico, sin barra final. Configurable en Vercel con VITE_SITE_URL.
   *
   * Va con «www» porque es la forma que sirve el contenido: el dominio desnudo
   * responde 308 y redirige aquí. Una canónica que apunta a una URL que
   * redirige es una canónica que Google descarta, y acababa eligiendo él la
   * dirección buena. Lo mismo valía para og:url, el hreflang, robots.txt y el
   * mapa del sitio, que salen todos de aquí.
   */
  url:
    (import.meta.env?.VITE_SITE_URL as string | undefined)?.replace(/\/$/, "") ??
    "https://www.orpheuspsicologia.com",

  name: "Orpheus Psicología",
  shortName: "Orpheus",
  locale: "es_ES",
  /** Etiqueta BCP 47. Debe coincidir con el <html lang> y con content-language. */
  lang: "es-ES",
  country: "ES",

  /** Profesional */
  psicologa: {
    nombre: "Melissa González",
    titulo: "Psicóloga General Sanitaria",
    // Nº de colegiada: obligatorio mostrarlo públicamente (Ley 44/2003).
    colegiada: "M-39711",
    colegio: "Colegio Oficial de la Psicología de Madrid",
  },

  /** Identidad del titular de la web (obligatorio en el aviso legal) */
  titular: {
    /** Nombre completo tal y como consta en el DNI. */
    nombre: "Melissa Milagros González Rodríguez",
    nif: "50554289J",
    domicilio: "Calle Camarena 193, 6D, Madrid",
    actividad: "Servicios de psicología clínica y sanitaria",
  },

  /** Contacto (datos de la tarjeta de la consulta) */
  contacto: {
    email: "orpheuspsicologia@gmail.com",
    telefono: "+34 624 37 30 87",
    telefonoHref: "+34624373087",
    whatsapp: "https://wa.me/34624373087",
    ciudad: "Madrid",
    region: "Comunidad de Madrid",
    direccion: PENDIENTE("dirección de consulta"),
    horario: "Lunes a viernes, de 10:00 a 20:00 · Sábados, de 10:00 a 14:00",
    respuesta: "Respondo personalmente en un máximo de 48 h laborables.",
  },

  /** Redes y perfiles externos */
  social: {
    instagram: "https://www.instagram.com/orpheus_psicologia/",
    instagramHandle: "@orpheus_psicologia",
    linkedin: "https://www.linkedin.com/company/orpheus-psicolog%C3%ADa/",
    tiktok: "https://www.tiktok.com/@orpheus_psicologia",
    tiktokHandle: "@orpheus_psicologia",
    /**
     * Reseñas públicas en Google. Enlace facilitado por Melissa.
     * Si algún día dejara de funcionar, el sustituto estable es el enlace
     * corto «Pedir reseñas» de su perfil de Google Business.
     */
    google:
      "https://www.google.com/search?sca_esv=3c55bf5454ea7bc9&rlz=1C1CHBF_esES1078ES1078&sxsrf=APpeQntwI8PTLc-YNOTitstxxBsvV_Lgfg:1788551795224&q=orpheus+psicologia&si=APenkKm7iecQ4G6P-TsbSMFKIQtv3EFIqRAFw-i8uEbk55Z-_wQUKsrugIk-GK2TKAx1AuFfRbwP7Eb4sZ1g9hOn_lGKP7oA9yXkpye9QUZj72bprJRldX8%3D&uds=AJ5uw1-YMpuyF7uCL7tivJR8dYckATjsfvSeKr5f9rA8L5FmJhTtUvDWjz1pQfCMZPTsxc8SlFa0eULMeew8RuqpVtuS9KybXs4mF1TTXYhR4Uc8wRcawno&sa=X&ved=2ahUKEwifparT2tWWAxXk9LsIHe_ILwkQ3PALegQIKhAF&biw=1745&bih=835&dpr=1.1#sv=CAESzQEKuQEStgEKd0FKaVQ0dElWdjlKQjhTYkY2RkZDbG5BMlFNVk81YnNwR0RQbFZRYmo0SGJ4VWZ0VHpDWmJSbEZhTWt2NndYc0YxcWdJbk9OMXlmUlJHY2V0Z29FellYdFVLa2R6ZmltREowVzJJNkwwUGZ3LUlTeGRpNUlsc3RVEhdkaUtiYXRDQklweTc5dThQak5xVzBBNBoiQURzcjlmUTZlTjJVdUh3RVpfUHBIXzhDbkFxdGYwVTYwdxIEODA1MRoBMyoAMAA4AUAAGAAgu8KE9Q1KAhAB",
    googleReviews:
      "https://www.google.com/search?sca_esv=3c55bf5454ea7bc9&rlz=1C1CHBF_esES1078ES1078&sxsrf=APpeQntwI8PTLc-YNOTitstxxBsvV_Lgfg:1788551795224&q=orpheus+psicologia&si=APenkKm7iecQ4G6P-TsbSMFKIQtv3EFIqRAFw-i8uEbk55Z-_wQUKsrugIk-GK2TKAx1AuFfRbwP7Eb4sZ1g9hOn_lGKP7oA9yXkpye9QUZj72bprJRldX8%3D&uds=AJ5uw1-YMpuyF7uCL7tivJR8dYckATjsfvSeKr5f9rA8L5FmJhTtUvDWjz1pQfCMZPTsxc8SlFa0eULMeew8RuqpVtuS9KybXs4mF1TTXYhR4Uc8wRcawno&sa=X&ved=2ahUKEwifparT2tWWAxXk9LsIHe_ILwkQ3PALegQIKhAF&biw=1745&bih=835&dpr=1.1#sv=CAESzQEKuQEStgEKd0FKaVQ0dElWdjlKQjhTYkY2RkZDbG5BMlFNVk81YnNwR0RQbFZRYmo0SGJ4VWZ0VHpDWmJSbEZhTWt2NndYc0YxcWdJbk9OMXlmUlJHY2V0Z29FellYdFVLa2R6ZmltREowVzJJNkwwUGZ3LUlTeGRpNUlsc3RVEhdkaUtiYXRDQklweTc5dThQak5xVzBBNBoiQURzcjlmUTZlTjJVdUh3RVpfUHBIXzhDbkFxdGYwVTYwdxIEODA1MRoBMyoAMAA4AUAAGAAgu8KE9Q1KAhAB",
  },

  /**
   * Modalidades de atención. La web está dirigida principalmente a la
   * terapia online, sin cerrar la puerta a la presencial en Madrid.
   */
  modalidades: ["Terapia online en toda España", "Presencial en Madrid según disponibilidad"],

  /** Correo para ejercer derechos RGPD */
  privacidad: {
    email: "orpheuspsicologia@gmail.com",
    autoridad: "Agencia Española de Protección de Datos (www.aepd.es)",
  },
} as const;

/** ¿Está un valor todavía sin completar? Útil para ocultar bloques vacíos. */
export const esPendiente = (v: string) => v.startsWith("[") && v.endsWith("pendiente]");

export type NavLink = {
  to: string;
  label: string;
  descripcion?: string;
  /** Enlaces que cuelgan de esta entrada en el menú desplegable. */
  hijos?: readonly NavLink[];
};

/**
 * `as const satisfies` conserva los literales de ruta, que es lo que exige el
 * tipado estricto de `<Link to>` del enrutador.
 */
export const NAV = [
  { to: "/", label: "Inicio", descripcion: "Volver a la página principal" },
  {
    to: "/sobre-mi",
    label: "Sobre mí",
    descripcion: "Mi historia y mi forma de trabajar",
    hijos: [
      { to: "/sobre-mi", label: "Sobre mí", descripcion: "Mi historia y mi forma de trabajar" },
      {
        to: "/por-que-orpheus",
        label: "Por qué Orpheus",
        descripcion: "El mito que da nombre al proyecto",
      },
    ],
  },
  {
    to: "/servicios",
    label: "Servicios",
    descripcion: "Terapia individual, online y presencial",
    hijos: [
      {
        to: "/servicios",
        label: "Terapia individual",
        descripcion: "Online en toda España, presencial en Madrid",
      },
      {
        to: "/psicologa-autoestima-online",
        label: "Autoestima",
        descripcion: "Valorarte sin depender del visto bueno ajeno",
      },
      {
        to: "/psicologa-autoexigencia-perfeccionismo",
        label: "Autoexigencia",
        descripcion: "Descansar sin culpa y tolerar el error",
      },
      {
        to: "/psicologa-inseguridad-confianza-en-ti",
        label: "Inseguridad",
        descripcion: "Confiar en tu propio criterio",
      },
      {
        to: "/empresas",
        label: "Para empresas",
        descripcion: "Bienestar emocional en entornos de trabajo",
      },
      {
        to: "/test-autoexigencia",
        label: "Test de autoexigencia",
        descripcion: "Veinte preguntas para explorar cuánto te exiges",
      },
    ],
  },
  // Las tarifas, en una pestaña propia: dentro de Servicios no se veían.
  { to: "/tarifas", label: "Tarifas", descripcion: "Precio de la sesión individual" },
  // Las preguntas frecuentes van sueltas y no colgando de Servicios: se
  // consultan antes de decidir nada, no después de elegir un servicio.
  {
    to: "/preguntas-frecuentes",
    label: "Preguntas frecuentes",
    descripcion: "Las dudas de siempre, respondidas",
  },
  { to: "/diario", label: "Diario", descripcion: "Artículos para comprenderte mejor" },
  { to: "/testimonios", label: "Reseñas", descripcion: "Quienes han caminado este proceso" },
  { to: "/contacto", label: "Contacto", descripcion: "Da el primer paso" },
] as const satisfies readonly NavLink[];

/**
 * Mapa del sitio para el pie de página: la navegación completa, ya sin
 * anidar. Los rótulos no repiten los del menú de la cabecera a propósito:
 * un mismo texto de enlace dos veces en la página lo señalan los rastreadores. Se escribe aparte porque aplanar la tupla de `NAV` haría perder
 * los literales de ruta que necesita `<Link to>`.
 */
export const NAV_PLANO = [
  { to: "/", label: "Portada" },
  { to: "/sobre-mi", label: "Quién soy" },
  { to: "/por-que-orpheus", label: "El mito de Orfeo" },
  { to: "/servicios", label: "Terapia online individual" },
  { to: "/empresas", label: "Bienestar en empresas" },
  { to: "/test-autoexigencia", label: "Haz el test" },
  { to: "/tarifas", label: "Precio de la sesión" },
  { to: "/preguntas-frecuentes", label: "Resolver mis dudas" },
  { to: "/diario", label: "Artículos del Diario" },
  { to: "/testimonios", label: "Opiniones en Google" },
  { to: "/contacto", label: "Escríbeme" },
] as const satisfies readonly NavLink[];

export const LEGAL_NAV = [
  { to: "/aviso-legal", label: "Aviso legal" },
  { to: "/politica-de-privacidad", label: "Privacidad" },
  { to: "/politica-de-cookies", label: "Cookies" },
] as const satisfies readonly NavLink[];

/** Fecha de última revisión de los textos legales (formato ISO). */
export const LEGAL_ACTUALIZADO = "2026-11-19";

/**
 * Contenedor de Google Tag Manager, que sirve Google Analytics. Solo se carga
 * si la persona acepta las cookies analíticas (ver `components/site/Analytics.tsx`).
 */
export const GTM_ID = "GTM-TCDNT2PF";
