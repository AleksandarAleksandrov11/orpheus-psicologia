/**
 * LANDINGS POR TEMA
 * ------------------------------------------------------------------
 * Una página por especialidad, pensada para posicionar y para recibir
 * tráfico de Google Ads. Comparten estructura (ver
 * `components/site/LandingServicio.tsx`) y cambian solo los textos.
 *
 * Los textos parten del plan de landings que preparó el equipo de
 * Melissa y de su propia historia en Sobre mí. Los precios y la duración
 * no se escriben aquí: se leen de `SESIONES`, para que no se desfasen.
 */

import { HERO } from "./copy";

export type RutaLanding =
  | "/psicologa-autoestima-online"
  | "/psicologa-autoexigencia-perfeccionismo"
  | "/psicologa-inseguridad-confianza-en-ti";

export type FotoLanding = "sofa" | "trabajo" | "retrato";

export type Landing = {
  ruta: RutaLanding;
  /** Slug del área en ESPACIOS, para enlazar con su ficha. */
  espacio: "autoestima" | "autoexigencia" | "inseguridad";
  /** Nombre corto del tema: migas, menú y enlaces entre landings. */
  tema: string;
  /** Texto del enlace que llega desde los artículos del mismo tema. */
  enlace: string;
  seoTitulo: string;
  seoDescripcion: string;
  keywords: string[];
  h1: string;
  entradilla: string;
  /** Foto de la presentación («Quién te acompaña»). */
  foto: FotoLanding;
  /** Foto del hero, a la derecha. Distinta de la anterior en la misma página. */
  fotoHero: FotoLanding;
  /**
   * Lema bajo el H1, copiado del hero de la portada. Con él, la entradilla es el
   * subtítulo de la portada.
   */
  lema?: string;
  /** Lista de situaciones propia. Sin ella, la landing usa la de la portada. */
  identificacion?: { h2: string; items: string[] };
  enfoque: { h2: string; parrafos: string[] };
  faq: { q: string; a: string }[];
  /**
   * Versión enfocada en el contacto, pensada para tráfico de pago: sin menú, sin
   * enlaces a otras secciones, sin precio, con llamada informativa gratuita,
   * valoración de Google junto a los botones y botón flotante de WhatsApp.
   */
  enfocada?: boolean;
  /** Slugs de 2-3 artículos del Diario sobre el tema. */
  articulos: string[];
  /** Ofrecer el test de autoexigencia como entrada suave. */
  test?: boolean;
};

export const LANDINGS: Landing[] = [
  {
    ruta: "/psicologa-autoexigencia-perfeccionismo",
    espacio: "autoexigencia",
    tema: "Autoexigencia y perfeccionismo",
    enlace: "Cómo trabajo la autoexigencia en terapia",
    seoTitulo: "Terapia para la autoexigencia y el perfeccionismo",
    seoDescripcion:
      "¿Nunca es suficiente y no sabes descansar sin culpa? Psicóloga online especializada en autoexigencia y perfeccionismo. Reserva tu primera sesión.",
    keywords: [
      "psicóloga autoexigencia",
      "terapia autoexigencia",
      "psicóloga perfeccionismo",
      "terapia perfeccionismo",
      "no sé descansar sin culpa",
    ],
    h1: "Psicología para la autoexigencia y el perfeccionismo",
    lema: HERO.titulo.join(" "),
    entradilla: HERO.subtitulo,
    foto: "trabajo",
    fotoHero: "retrato",
    enfoque: {
      h2: "Querer hacerlo bien no es el problema.",
      parrafos: [
        "El problema es cuando la exigencia deja de impulsarte y empieza a castigarte: cuando el listón se mueve cada vez que llegas, el error se vive como una amenaza y el descanso hay que merecerlo. Distinguir entre motivarte y castigarte es el primer paso.",
        "En terapia primero entendemos de dónde viene: quién te enseñó que el valor se gana esforzándote, y qué miedo hay detrás de bajar el ritmo. Después trabajamos lo cotidiano: cambiar la voz interna, tolerar el error, definir tus mínimos y descansar sin compensar. No para que hagas menos, sino para que dejes de vivir en alerta.",
      ],
    },
    faq: [
      {
        q: "¿Cómo sé si mi autoexigencia es un problema?",
        a: "Si te agota, si nada te llena aunque lo consigas, o si no puedes descansar sin culpa, merece la pena mirarlo.",
      },
      {
        q: "¿Voy a perder mi motivación o mi nivel?",
        a: "No es el objetivo. Se trata de sostenerte en los días buenos y en los malos, sin castigarte para avanzar.",
      },
      {
        q: "¿Sirve si tengo una carrera o un negocio exigente?",
        a: "Sí. Muchas de las personas que atiendo tienen vidas profesionales muy cargadas.",
      },
      {
        q: "¿Es lo mismo que la ansiedad?",
        a: "Pueden convivir, pero no son lo mismo. Lo vemos en la primera sesión.",
      },
    ],
    articulos: [
      "cuando-la-autoexigencia-se-disfraza-de-responsabilidad",
      "el-descanso-no-se-gana",
      "lo-que-logras-pesa-poco-lo-que-fallas-pesa-una-tonelada",
    ],
    test: true,
  },
  {
    ruta: "/psicologa-inseguridad-confianza-en-ti",
    espacio: "inseguridad",
    tema: "Inseguridad",
    enlace: "Cómo trabajo la inseguridad en terapia",
    seoTitulo: "Psicóloga para la inseguridad y la confianza en ti",
    seoDescripcion:
      "¿Dudas de ti incluso cuando todo va bien? Terapia online para la inseguridad: aprende a confiar en tu criterio. Primera sesión con Melissa González.",
    keywords: [
      "psicóloga inseguridad",
      "terapia para la inseguridad",
      "cómo confiar en mí misma",
      "confianza en uno mismo terapia",
    ],
    h1: "Psicología para la inseguridad",
    entradilla:
      "Soy Melissa González, psicóloga general sanitaria. Te ayudo a entender tus dudas, a compararte menos y a decidir sin tener que preguntar a tres personas antes.",
    foto: "retrato",
    fotoHero: "sofa",
    identificacion: {
      h2: "Dudas de ti incluso cuando todo va bien.",
      items: [
        "Tomas una decisión y pasas días repasando si era la correcta.",
        "Pides opinión a medio mundo antes de elegir.",
        "Te comparas y siempre encuentras algo que mejorar.",
        "Te cuesta decir que no o elegirte sin sentir culpa.",
      ],
    },
    enfoque: {
      h2: "Sabes lo que deberías hacer, pero no lo sientes.",
      parrafos: [
        "La inseguridad no suele ser un defecto de carácter. Se aprende: críticas repetidas, mucha comparación, entornos donde equivocarse costaba caro. Por eso la lógica de «confía más en ti» no funciona: sabes lo que deberías hacer, pero tu cuerpo no lo cree. En terapia trabajamos justo ahí.",
        "Comprendemos qué situaciones disparan la duda y qué te dices en ese momento. Después practicamos cosas pequeñas y reales: decidir con menos consultas, tolerar la incertidumbre de haber elegido, poner un límite y no darle diez vueltas. La confianza se construye con evidencia propia, no con ánimos de fuera.",
      ],
    },
    faq: [
      {
        q: "¿Inseguridad o baja autoestima?",
        a: "Se solapan, pero no son lo mismo. La autoestima es lo que opinas de tu valor; la inseguridad aparece sobre todo al decidir o exponerte. A menudo se trabajan juntas.",
      },
      {
        q: "¿La comparación en redes cuenta?",
        a: "Sí, y mucho. Es de lo más común en consulta y se trabaja.",
      },
      {
        q: "¿Necesito saber qué me pasa para empezar?",
        a: "No. Poner palabras a lo que sientes es parte del trabajo.",
      },
      {
        q: "¿Cuánto dura el proceso?",
        a: "Lo hablamos en la primera sesión, según tus objetivos.",
      },
    ],
    articulos: [
      "conversacion-que-repites-en-tu-cabeza-al-llegar-a-casa",
      "compararte-no-te-informa-te-resta",
      "esperar-a-sentirte-lista",
    ],
  },
  {
    ruta: "/psicologa-autoestima-online",
    espacio: "autoestima",
    tema: "Autoestima",
    enlace: "Cómo trabajo la autoestima en terapia",
    seoTitulo: "Terapia para la autoestima online",
    seoDescripcion:
      "Psicóloga colegiada M-39711. Terapia online para la autoestima: deja de depender de la aprobación ajena y de tus resultados. Pide tu primera sesión.",
    keywords: [
      "psicóloga online autoestima",
      "terapia para la autoestima",
      "cómo mejorar la autoestima con terapia",
      "psicóloga autoestima",
    ],
    h1: "Psicóloga para la autoestima online",
    entradilla:
      "Soy Melissa González, psicóloga general sanitaria. Te acompaño a construir una valoración propia que no se hunda cuando algo sale mal ni dependa de que los demás te den el visto bueno.",
    enfocada: true,
    foto: "sofa",
    fotoHero: "trabajo",
    identificacion: {
      h2: "Tu valor no depende de que alguien te dé el visto bueno.",
      items: [
        "Te dicen que lo has hecho muy bien y tú piensas «bueno, tampoco fue para tanto».",
        "Revisas lo que has dicho en una reunión durante horas, buscando el fallo.",
        "Tu estado de ánimo del día depende de si alguien te ha contestado o no.",
        "Te hablas con una dureza que no usarías con nadie más.",
        "Sabes que deberías confiar más en ti, pero no lo sientes.",
      ],
    },
    enfoque: {
      h2: "La autoestima no se construye obligándote a ver lo bueno de ti.",
      parrafos: [
        "Obligarte a pensar en positivo o repetirte frases bonitas frente al espejo no suele funcionar: la voz que te juzga sigue ahí. La autoestima se construye entendiendo de dónde viene esa voz, qué aprendiste sobre lo que había que hacer para valer y qué cosas has dejado de reconocerte. Cuando eso se ve, se puede empezar a cambiar cómo te tratas en el día a día.",
        "No aplico un protocolo cerrado. Empezamos comprendiendo tu historia y lo que sostiene hoy tu malestar. Después trabajamos en lo concreto: cómo te hablas, cómo gestionas el error, cómo recibes un halago y cómo pones límites sin culpa. El ritmo lo marcamos de común acuerdo.",
      ],
    },
    faq: [
      {
        q: "¿Cuánto se tarda en notar el cambio?",
        a: "Depende de cada persona y de su historia. En la primera sesión te cuento cómo planteo el trabajo y qué puedes esperar, sin promesas de plazos.",
      },
      {
        q: "¿Es lo mismo autoestima baja que inseguridad?",
        a: "Se parecen, pero no son lo mismo. La autoestima es lo que opinas de tu valor. La inseguridad aparece sobre todo al decidir o exponerte. A menudo se trabajan juntas.",
      },
      {
        q: "¿Puedo hacerlo online?",
        a: "Sí. Es por videollamada cifrada, desde cualquier lugar de España.",
      },
    ],
    articulos: [
      "por-que-te-cuesta-aceptar-un-cumplido",
      "compararte-no-te-informa-te-resta",
      "no-eres-un-producto-terminado",
    ],
  },
];

/**
 * Primera sesión de las landings. Texto de Melissa: deja claro que no es solo
 * una conversación para conocerse, sino una evaluación psicológica con
 * orientación terapéutica.
 */
export const PRIMERA_EVALUACION = {
  eyebrow: "Nuestro primer encuentro",
  titulo: "¿Cómo es la primera sesión?",
  lede: "Es una sesión de evaluación psicológica y orientación terapéutica.",
  pasos: [
    {
      n: "01",
      t: "Primera evaluación",
      d: "Exploraremos qué te ocurre, qué dificultades estás experimentando y cómo afectan a tu día a día.",
    },
    {
      n: "02",
      t: "Conocer tu historia",
      d: "Identificaremos experiencias, aprendizajes y patrones que puedan estar influyendo en la forma en la que te percibes y te relacionas contigo.",
    },
    {
      n: "03",
      t: "Identificar necesidades",
      d: "Valoraremos qué aspectos necesitas trabajar y qué objetivos terapéuticos podemos establecer.",
    },
    {
      n: "04",
      t: "Plan de intervención",
      d: "Definiremos cómo abordar tu proceso terapéutico, adaptando el trabajo a tus necesidades y circunstancias.",
    },
  ],
} as const;

export const landingPorRuta = (ruta: RutaLanding) => LANDINGS.find((l) => l.ruta === ruta)!;

/** Landing de cada categoría del Diario, para enlazar desde los artículos. */
export const LANDING_DE_CATEGORIA: Record<string, RutaLanding> = {
  Autoexigencia: "/psicologa-autoexigencia-perfeccionismo",
  Autoestima: "/psicologa-autoestima-online",
  Inseguridad: "/psicologa-inseguridad-confianza-en-ti",
};
