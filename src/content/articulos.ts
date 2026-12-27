/**
 * DIARIO — artículos
 * ------------------------------------------------------------------
 * Contenido editorial desarrollado a partir del texto que Melissa
 * escribió en su briefing. Cada artículo es una página propia
 * (/diario/[slug]) con sus metadatos, datos estructurados de tipo
 * Article y tiempo de lectura calculado.
 *
 * Para añadir uno nuevo basta con sumar un objeto a ARTICULOS.
 */

export type Bloque =
  | { tipo: "p"; texto: string }
  | { tipo: "h2"; texto: string }
  | { tipo: "h3"; texto: string }
  | { tipo: "cita"; texto: string }
  | { tipo: "lista"; items: string[] };

export type Articulo = {
  slug: string;
  titulo: string;
  /** Título alternativo, más corto, para tarjetas y navegación. */
  tituloCorto?: string;
  /** Título para la pestaña y Google cuando el titular pasa de 60 caracteres. */
  tituloSeo?: string;
  /** Minutos de lectura indicados por la autora; si falta, se calculan. */
  lectura?: number;
  descripcion: string;
  entradilla: string;
  categoria: string;
  fecha: string;
  actualizado?: string;
  imagen:
    | "niebla"
    | "bosque"
    | "sendero"
    | "montanas"
    | "raices"
    | "lago"
    | "arbol"
    | "mar"
    | "piedras"
    | "hoja"
    | "pluma"
    | "diente"
    | "ventana"
    | "brote"
    | "balanza"
    | "ovillo";
  alt: string;
  /** Slugs de artículos ya publicados con los que enlaza al final. */
  relacionados?: string[];
  bloques: Bloque[];
};

export const ARTICULOS: Articulo[] = [
  {
    slug: "que-es-la-autoexigencia",
    titulo: "Autoexigencia: qué es, señales y qué implica vivir así",
    tituloCorto: "Qué es la autoexigencia",
    tituloSeo: "Autoexigencia: qué es, señales y cómo te afecta",
    descripcion:
      "Qué es la autoexigencia, cómo reconocerla y qué coste tiene en tu descanso, tus logros y tus relaciones. Explicado por una psicóloga.",
    entradilla:
      "Puede que hoy hayas sacado adelante un montón de cosas y que, al acostarte, la única que te venga a la cabeza sea la que se quedó pendiente. Si te suena, quédate un momento. Quizá no lo llames autoexigencia, porque para ti es simplemente hacer las cosas bien, y es muy comprensible.",
    categoria: "Autoexigencia",
    fecha: "2026-12-27",
    imagen: "sendero",
    alt: "Sendero entre árboles altos con luz filtrándose entre las ramas",
    relacionados: [
      "cuando-la-autoexigencia-se-disfraza-de-responsabilidad",
      "lo-que-logras-pesa-poco-lo-que-fallas-pesa-una-tonelada",
      "el-descanso-no-se-gana",
      "si-no-lo-hago-yo-saldra-mal",
    ],
    bloques: [
      { tipo: "h2", texto: "Qué es la autoexigencia" },
      {
        tipo: "p",
        texto:
          "Es la forma en la que te pides rendir, responder y comportarte. Querer llegar lejos puede ser precioso, te mueve y te ayuda a aprender. Empieza a doler cuando sientes que tu valor depende de conseguirlo, y un despiste en una reunión se convierte en un «no sirvo para esto». No es un diagnóstico ni un defecto tuyo, es una manera de tratarte que aprendiste y que, con calma, se puede revisar.",
      },
      { tipo: "h2", texto: "Señales de que la tuya te está pesando" },
      {
        tipo: "p",
        texto:
          "A veces se nota en que consigues algo que llevabas meses deseando y a los diez minutos ya estás pensando en lo siguiente, casi sin darte tiempo a alegrarte, o en que alguien te felicita y contestas que tampoco era para tanto. Otras veces aparece cuando prefieres quedarte hasta las nueve antes que pedirle a un compañero que se encargue, porque explicarlo te llevaría más y te preocupa que no salga igual.",
      },
      {
        tipo: "p",
        texto:
          "También se cuela en el sofá, cuando por fin te sientas y tu cabeza sigue con la lavadora, el correo y el mensaje sin contestar, o en ese domingo por la tarde en el que te sientes mal por «no haber aprovechado». Y en lo que todavía no te has permitido empezar: el curso, el proyecto o la conversación que esperan a que puedas hacerlo perfecto.",
      },
      { tipo: "h2", texto: "Lo que implica en tu día a día" },
      {
        tipo: "p",
        texto:
          "Desde fuera suele parecer responsabilidad, y por eso es fácil que nadie te pregunte cómo estás. Por dentro puede sentirse como un cansancio que no se va, tensión, noches en las que cuesta dormir, menos paciencia con quienes más quieres y una dificultad para disfrutar incluso de lo que sale bien. Estas señales también pueden tener otras causas, así que, si se mantienen, mereces que un profesional sanitario las mire contigo.",
      },
      { tipo: "h2", texto: "De dónde viene" },
      {
        tipo: "p",
        texto:
          "Cada historia es distinta. Puede que aprendieras que te miraban más cuando sacabas buenas notas, que había poco margen para fallar o que poder con todo era tu forma de no preocupar a nadie. Seguramente aquello te ayudó entonces, y no hay nada que reprocharte. Hoy puedes preguntarte, con cariño, cuánto te está costando.",
      },
      { tipo: "h2", texto: "Por dónde empezar" },
      {
        tipo: "p",
        texto:
          "No hace falta que dejes de querer hacer las cosas bien. Prueba a fijarte, durante una semana, en qué te dices justo después de terminar algo: si te das un momento o si subes el listón sin avisarte. Si quieres mirarlo con más calma, tienes el test de autoexigencia, pensado para orientarte, y en terapia podemos entender qué está sosteniendo esa presión en tu caso.",
      },
    ],
  },
  {
    slug: "la-pregunta-que-casi-nunca-te-haces-que-necesito",
    titulo: "La pregunta que casi nunca te haces: ¿qué necesito?",
    tituloCorto: "¿Qué necesito?",
    descripcion:
      "Cómo conocerte mejor, entender lo que sientes y aprender a sentirte bien contigo: pequeños ejercicios para empezar hoy.",
    entradilla: "Sabes qué necesita tu trabajo, tu familia, tu casa. ¿Y tú?",
    categoria: "Autoestima",
    fecha: "2026-12-20",
    lectura: 3,
    imagen: "hoja",
    alt: "Una hoja verde flotando sobre el agua en calma",
    bloques: [
      {
        tipo: "p",
        texto:
          "Te preguntan «¿qué te apetece cenar?» y te quedas en blanco. Respondes «lo que queráis», «me da igual», «lo que os venga bien». Y no es que no tengas preferencias: es que llevas tanto tiempo atenta a lo que hay que hacer, a lo que necesitan los demás, a lo que se espera de ti, que has perdido práctica en escucharte.",
      },
      {
        tipo: "p",
        texto:
          "Pasa muchísimo con las personas autoexigentes. Estamos muy entrenadas en rendir, en resolver, en estar a la altura, y muy poco en preguntarnos cómo estamos. Sabes perfectamente qué necesita tu trabajo, tu familia y tu casa. ¿Y tú?",
      },
      {
        tipo: "p",
        texto:
          "Esto importa más de lo que parece. Cuando no sabes qué sientes ni qué necesitas, buscas la respuesta fuera: en la opinión de los demás, en los resultados, en la comparación con otras. Cuanto mejor te conoces, menos necesitas que alguien de fuera te diga si vas bien. Y una emoción, aunque incomode, no es un incendio que hay que apagar rápido: es un mensaje. Te dice qué te importa, dónde has llegado a tu límite, qué te falta.",
      },
      {
        tipo: "p",
        texto:
          "Conocerte no es sentarte una hora a mirarte el ombligo ni descubrir de golpe quién eres. Es ir juntando datos pequeños, igual que cuando conoces a alguien nuevo y poco a poco vas viendo cómo es.",
      },
      {
        tipo: "p",
        texto:
          "Puedes empezar con algo de un minuto: una vez al día, mientras se hace el café o vas en el metro, pregúntate «¿cómo estoy?, ¿dónde lo noto en el cuerpo?, ¿qué necesito ahora?». No tiene que salir bien, basta con contestar. Y si te sale «mal» o «agobiada», que son cajones enormes, intenta afinar un poco: ¿estoy cansada, decepcionada, sobrepasada, sola, con miedo? Ponerle un nombre más preciso suele hacer que pese menos.",
      },
      {
        tipo: "p",
        texto:
          "Con el tiempo empiezas a ver patrones, y ahí es donde de verdad te conoces: que te exiges más los domingos por la noche, que te comparas más cuando vas agotada, que hay personas con las que terminas vacía y otras con las que te sientes más tú. No hace falta cambiarlo todo; solo mirarlo.",
      },
      {
        tipo: "p",
        texto:
          "Un último detalle, que es el que más cambia las cosas: el tono. Háblate como a alguien a quien quieres conocer, no como a alguien a quien evalúas. No es lo mismo un «¿qué me pasa?» dicho con reproche que un «¿qué me está pasando?» dicho con curiosidad.",
      },
      {
        tipo: "p",
        texto:
          "Sentirte bien contigo no significa estar contenta todos los días. Significa poder estar contigo en lo que sea, también en lo incómodo, sin hacerte la guerra. No se consigue de un día para otro, pero cada vez que te preguntas «¿qué necesito?» y de verdad escuchas la respuesta, estás practicando algo que se parece mucho a la amabilidad.",
      },
      {
        tipo: "p",
        texto:
          "Y si hacerlo sola se te hace cuesta arriba, para eso está la terapia: un espacio para conocerte con alguien al lado.",
      },
    ],
  },
  {
    slug: "si-no-lo-hago-yo-saldra-mal",
    titulo: "«Si no lo hago yo, saldrá mal»",
    descripcion:
      "Por qué te cuesta tanto soltar el control, qué hay debajo de la necesidad de supervisarlo todo y pequeños pasos para empezar a confiar más.",
    entradilla:
      "El control no nace de querer mandar. Suele nacer de haber aprendido que, si no vigilas, algo se rompe.",
    categoria: "Autoexigencia",
    fecha: "2026-12-14",
    lectura: 3,
    imagen: "ovillo",
    alt: "Un ovillo de lana sobre una tela de rayas, con el hilo suelto en primer plano",
    bloques: [
      {
        tipo: "p",
        texto:
          "Lo has delegado. Lo has explicado bien, incluso has dicho «tú tranquila, hazlo a tu manera». Y a la media hora ya estás mirando cómo va, «solo por si acaso». O acabas rehaciéndolo tú, porque así tardas menos. O llevas una lista, y luego otra lista con la lista de la lista, porque dejar algo solo en la cabeza te da vértigo.",
      },
      {
        tipo: "p",
        texto:
          "De fuera pareces eficiente, organizada, de esas personas en las que se puede confiar. Por dentro, puede que sientas que si sueltas un segundo, algo se va a caer.",
      },
      {
        tipo: "p",
        texto:
          "Lo que más me encuentro detrás de esto es que el control casi nunca nace de las ganas de mandar. Nace de haber aprendido, en algún momento, que si no estás pendiente algo sale mal. Quizá te tocó ser la que lo tenía todo bajo control porque nadie más lo hacía, o porque equivocarse salía caro. Y controlar es una manera de reducir la incertidumbre: lo revisas y te tranquilizas. Funciona. Ese es el problema.",
      },
      {
        tipo: "p",
        texto:
          "Porque tiene letra pequeña. Cada vez que revisas y todo está bien, tu cabeza concluye «menos mal que miré», no «habría salido bien igualmente». Así el control se alimenta solo: cuanto más lo haces, más necesario parece.",
      },
      {
        tipo: "p",
        texto:
          "Y no sale gratis. Cansa, porque estar pendiente de todo es un trabajo invisible que no se acaba nunca. Y de ahí viene también eso de que te cueste tanto descansar: ¿cómo vas a parar si eres tú quien lo sostiene todo? Por eso, cuando por fin te sientas en el sofá, aparece la culpa, ese «debería estar mirando lo del jueves».",
      },
      {
        tipo: "p",
        texto:
          "Además, a quien recibe tu supervisión le llega un mensaje que tú no querías mandar: «no me fío de que lo hagas bien».",
      },
      {
        tipo: "p",
        texto:
          "Soltar no se hace de golpe, y no hace falta. Prueba con algo pequeño, de bajo riesgo: un encargo que no revisas, un plan de sábado que dejas sin cerrar del todo, la lavadora puesta de una forma que no es la tuya. Deja que salga «al 80 %» y observa qué pasa de verdad, no lo que habías imaginado que pasaría. Casi siempre pasa bastante menos.",
      },
      {
        tipo: "p",
        texto:
          "Cambia también la pregunta que te haces. En lugar de «¿cómo evito que salga mal?», prueba con «si sale mal, ¿qué haría?». Es sorprendente lo mucho que se calma la cabeza cuando sabes que, pase lo que pase, tendrías recursos para afrontarlo.",
      },
      {
        tipo: "p",
        texto:
          "Y avísate de que al soltar vas a notar inquietud en el cuerpo, ese cosquilleo de «algo se me olvida». No significa que lo estés haciendo mal. Significa que estás haciendo algo nuevo.",
      },
      {
        tipo: "p",
        texto:
          "Soltar el control no es dejar de cuidar. Es confiar un poco más en que sabrías responder a lo que venga, sin tener que haberlo previsto todo.",
      },
      {
        tipo: "p",
        texto:
          "Si te reconoces en esto, hablarlo en terapia puede ayudarte a entender de dónde viene tu necesidad de control, para que no tengas que sostenerlo todo tú sola.",
      },
    ],
  },
  {
    slug: "lo-que-buscas-cuando-te-comparas",
    titulo: "Lo que buscas cuando te comparas",
    descripcion:
      "Por qué te comparas tanto con los demás, qué pregunta se esconde detrás y cómo dejar de medirte con una vara que siempre te hace perder.",
    entradilla:
      "Quizá no miras a los demás por envidia, sino para responder una pregunta que llevas dentro.",
    categoria: "Autoestima",
    fecha: "2026-12-07",
    lectura: 3,
    imagen: "lago",
    alt: "Lago en calma al amanecer con la niebla posada sobre el agua y la orilla arbolada al fondo",
    bloques: [
      {
        tipo: "p",
        texto:
          "Estás en la cola del súper, o en la cama a punto de dormir, y abres el móvil «un segundito». Y ahí aparece: una chica de tu edad que acaba de ascender, o que se ha comprado el piso, o que parece tener la vida tan ordenada que hasta su café sale de anuncio. Te llega ese pellizco. Cierras la app y te quedas con una sensación rara, mezcla de «qué bien por ella» y «qué mal por mí».",
      },
      {
        tipo: "p",
        texto:
          "No es envidia mala ni falta de generosidad. Compararnos es de lo más humano que hay: es la forma que tenemos de situarnos, de saber dónde estamos. El problema no es mirar, es cómo miras. Y si eres autoexigente, tu mirada suele tener unas cuantas trampas que casi nunca ves.",
      },
      {
        tipo: "p",
        texto:
          "La primera es que comparas tu por dentro con su por fuera. Tú sabes que ese ascenso tuyo te costó dos meses de dudar si valías, que ayer lloraste de puro agotamiento en el baño de la oficina, que hay un proyecto que no te atreves a enseñar. De ella solo ves la foto con la sonrisa. Es como comparar tu casa un martes por la noche con una de catálogo.",
      },
      {
        tipo: "p",
        texto:
          "La segunda es que eliges con quién. Te comparas con quien va más adelante, con la que «ya lo tiene todo», y casi nunca con quien va por detrás. Y si por casualidad lo haces, no cuenta: «es que ella no se exige tanto como yo». Gana siempre la comparación que te deja peor.",
      },
      {
        tipo: "p",
        texto:
          "Y la tercera es que la meta se mueve. Te dices «cuando llegue a donde está ella, estaré tranquila», y cuando llegas descubres que ya has puesto la vara un poco más arriba, porque ahora ya no eres la que está empezando. Con esas reglas, perder está garantizado. Y no es porque te falte valor: es que el juego está trucado.",
      },
      {
        tipo: "p",
        texto:
          "Lo más interesante, y lo que más me encuentro, es lo que hay debajo. Casi toda comparación esconde una pregunta que no nos atrevemos a decir en voz alta: «¿voy bien?», «¿valgo?», «¿me van a aceptar?». Miramos fuera para ver si dentro estamos a salvo. Y como el móvil nunca da una respuesta definitiva, la calma dura lo que tardas en deslizar el dedo y que aparezca la siguiente persona.",
      },
      {
        tipo: "p",
        texto:
          "¿Qué podemos hacer? Yo empezaría por tratar ese pellizco como una pista y no como un castigo. Cuando te llegue, pregúntate qué es exactamente lo que te ha tocado. Casi nunca es «ser ella» entera; suele ser algo concreto: tener tiempo para ti, atreverte a decir que no, sentirte segura hablando en público. Ahí hay un deseo tuyo esperando a que lo mires.",
      },
      {
        tipo: "p",
        texto:
          "Otro truco: compárate con la tú de hace un año. No para exigirte más, sino para ver el camino que ya has hecho y que desde dentro no se nota. Y si hay cuentas que siempre te dejan peor, no hace falta que te vayas de las redes, pero sí puedes decidir con cuáles te quedas.",
      },
      {
        tipo: "p",
        texto:
          "La comparación no se apaga a base de fuerza de voluntad. Se va aflojando a medida que te conoces mejor y necesitas menos que alguien de fuera te diga cómo vas.",
      },
      {
        tipo: "p",
        texto:
          "Si te cuesta salir de ahí, podemos mirarlo juntas con calma. Sin prisa y sin compararte con nadie.",
      },
    ],
  },
  {
    slug: "lo-que-logras-pesa-poco-lo-que-fallas-pesa-una-tonelada",
    titulo: "Lo que logras pesa poco; lo que fallas pesa una tonelada",
    tituloCorto: "Logros que pesan poco",
    descripcion:
      "Por qué minimizas tus logros y magnificas tus fallos, y cómo empezar a llevar una cuenta más justa contigo.",
    entradilla:
      "Apruebas, consigues, avanzas… y lo archivas en dos segundos. Un fallo, en cambio, se queda a vivir contigo semanas.",
    categoria: "Autoexigencia",
    fecha: "2026-11-30",
    lectura: 3,
    imagen: "balanza",
    alt: "Una balanza antigua de brazos con dos platos, en un dibujo",
    bloques: [
      {
        tipo: "p",
        texto:
          "Te dicen «enhorabuena, qué bien te ha salido» y tú contestas «ay, gracias, pero tampoco era para tanto». Sonríes, cambias de tema, y a los diez minutos ya estás pensando en lo siguiente que te queda pendiente.",
      },
      {
        tipo: "p",
        texto:
          "Ahora imagina lo contrario. Una reunión en la que te trabaste con una frase, un mensaje que enviaste y que quizá sonó más seco de lo que querías, un proyecto que quedó al 90 %. Eso sí que lo guardas. Y con una nitidez increíble: la cara que puso la otra persona, lo que deberías haber dicho, lo que estará pensando de ti. Te acompaña en la ducha, en el sofá y a las tres de la madrugada, justo cuando por fin podrías estar tranquila.",
      },
      {
        tipo: "p",
        texto:
          "Si te pasa esto, no eres exagerada. Lo que ocurre es que llevas una contabilidad muy particular, y casi nadie nos ha explicado nunca cómo funciona.",
      },
      {
        tipo: "p",
        texto:
          "Cuando algo sale bien, lo apuntas en la columna de «lo normal»: era mi trabajo, cualquiera lo habría hecho, tuve suerte. Cuando algo sale mal, lo apuntas en otra columna, la de «lo que demuestra cómo soy». Lo bueno se queda en neutro y lo malo se convierte en prueba. Con esas reglas la balanza no puede inclinarse a tu favor jamás, por mucho que te esfuerces, porque lo que sumas no cuenta y lo que fallas pesa el doble.",
      },
      {
        tipo: "p",
        texto:
          "Y lo hacemos por algo que tiene bastante lógica. A todas nos resulta más fácil fijarnos en lo que sale mal que en lo que sale bien, es una manera antigua que tiene la mente de protegernos: «mira bien esto, que no vuelva a pasar». En las personas autoexigentes, además, se suma algo que se aprende por el camino: la idea de que si te quedas disfrutando de lo conseguido bajas la guardia, y si bajas la guardia dejarás de dar la talla. Así que el fallo suena como una alarma y el logro, que no avisa de nada, ni lo oyes.",
      },
      {
        tipo: "p",
        texto:
          "Lo que no se ve es el precio. Cuando tus logros no se registran, la confianza no se acumula. Por eso hay mujeres con una trayectoria enorme que siguen sintiéndose a un error de que alguien descubra que «no eran para tanto». No les falta currículum. Les falta que alguien, ellas mismas para empezar, apunte lo que hacen en la columna correcta.",
      },
      {
        tipo: "p",
        texto:
          "No se trata de ignorar lo que no salió bien, ni de ponerte a aplaudirte con un pompón. Se trata de ir cambiando, poco a poco, las reglas de la cuenta. La próxima vez que te escuches decir «bah, no fue nada», prueba a preguntarte qué hubo detrás del resultado: el esfuerzo, las decisiones que tomaste, lo que aprendiste aunque no saliera perfecto. Un resultado nunca cuenta la historia entera. Y cuando te toque un fallo, míralo como mirarías el de una amiga: como un dato del que aprender, no como una sentencia sobre quién eres. Si te cuesta, el viernes escribe tres líneas: qué hice esta semana, qué aprendí y qué me costó y aun así hice. Verás que la lista es más larga de lo que pensabas.",
      },
      {
        tipo: "p",
        texto: "Quizá la pregunta no es «¿por qué nunca es suficiente?», sino:",
      },
      { tipo: "cita", texto: "«¿Quién decidió que solo cuenta lo que falta?»" },
      {
        tipo: "p",
        texto:
          "Si al leerlo has pensado «esto soy yo», no tienes que resolverlo sola. Estoy aquí para cuando quieras empezar.",
      },
    ],
  },
  {
    slug: "esperar-a-sentirte-lista",
    titulo: "Esperar a sentirte lista",
    descripcion:
      "Hay cosas que llevas tiempo queriendo empezar. Por qué esperar a sentirte lista es una forma de exigencia y cómo empezar sin que salga perfecto.",
    entradilla:
      "Hay cosas que llevas tiempo queriendo empezar. Quizá no te falta capacidad, sino permiso para hacerlas sin que salgan perfectas.",
    categoria: "Autoexigencia",
    fecha: "2026-11-23",
    lectura: 3,
    imagen: "brote",
    alt: "Un brote joven con tres hojas creciendo entre musgo",
    bloques: [
      {
        tipo: "p",
        texto:
          "«Cuando tenga más tiempo.» «Cuando me sienta más preparada.» «Cuando sepa un poco más.» Hay proyectos, conversaciones o decisiones que se quedan en espera durante meses, a veces años, aguardando ese momento en que por fin nos sintamos listas.",
      },
      {
        tipo: "p",
        texto:
          "En consulta lo escucho mucho en personas muy capaces. No les faltan talento ni ganas. Lo que se interpone es una exigencia muy alta sobre cómo debería salir lo que empiezan. Si no va a estar a la altura, mejor no empezarlo todavía.",
      },
      {
        tipo: "p",
        texto:
          "Y tiene su lógica: empezar es exponerse. Mientras algo sigue siendo una idea, es perfecto; cuando se vuelve real, puede salir imperfecto, puede costar, puede mostrar que aún no sabes. Esperar parece una forma de cuidarte de esa incomodidad.",
      },
      {
        tipo: "p",
        texto:
          "El coste es silencioso. Mientras esperas, ese «debería estar haciéndolo» se queda contigo, ocupa espacio y, con el tiempo, se convierte en reproche: «otra vez lo he dejado». Y la espera se alimenta justo de eso.",
      },
      {
        tipo: "p",
        texto:
          "Quizá la pregunta no sea «¿cómo me preparo mejor?», sino «¿qué me da miedo que pase cuando lo haga?». A veces es no estar a la altura, otras que alguien lo juzgue, otras descubrir que te importa más de lo que pensabas. Ponerle nombre suele aflojar bastante.",
      },
      {
        tipo: "p",
        texto:
          "Y cuando te animes, puede ayudar hacerlo pequeño: una versión de prueba, diez minutos, un borrador que nadie va a ver. No para que salga bien, sino para que salga. Muchas veces la sensación de estar lista llega después de empezar, no antes.",
      },
      {
        tipo: "p",
        texto:
          "Algo imperfecto y en marcha suele enseñar mucho más que algo perfecto y en pausa. Y tú, que tanto cuidas hacerlo bien, mereces también la experiencia de hacerlo sin que tenga que ser perfecto.",
      },
    ],
  },
  {
    slug: "conversacion-que-repites-en-tu-cabeza-al-llegar-a-casa",
    titulo: "Esa conversación que repites en tu cabeza al llegar a casa",
    tituloCorto: "Repasar la conversación",
    descripcion:
      "Revisar lo que dijiste y qué habrán pensado. Por qué repasamos las conversaciones al llegar a casa, por qué no calma y cómo hablarte con más amabilidad.",
    entradilla:
      "Revisar lo que dijiste, cómo lo dijiste y qué habrán pensado. A veces el día acaba con una segunda reunión, contigo sola.",
    categoria: "Inseguridad",
    fecha: "2026-11-16",
    lectura: 3,
    imagen: "ventana",
    alt: "Gotas de lluvia en una ventana, con una casa desenfocada al otro lado",
    bloques: [
      {
        tipo: "p",
        texto:
          "Llegas a casa, te sientas y, de repente, empieza: «¿Por qué dije eso?», «Seguro que sonó raro», «¿Se habrá molestado?». La conversación de hace unas horas vuelve entera, con subtítulos y todo, y la repasas buscando el momento exacto en que lo estropeaste.",
      },
      {
        tipo: "p",
        texto:
          "Si te pasa, no eres rara. Es una forma muy común de inseguridad social y tiene su lógica: necesitamos sentirnos aceptadas, y la mente intenta protegernos revisando cualquier posible error para que no se repita.",
      },
      {
        tipo: "p",
        texto:
          "El problema es que ese repaso casi nunca es justo. Se queda en la frase que no te convenció y olvida todo lo demás. Casi nadie repasa nuestras palabras como lo hacemos nosotras: la mayoría está demasiado ocupada pensando en las suyas. Y además lo hace con una voz más dura que la que usarías con alguien a quien quieres.",
      },
      {
        tipo: "p",
        texto:
          "Muchas veces, de hecho, no estás analizando lo que pasó, sino respondiendo a lo que temes que pasara: que pensaran mal de ti, que te vieran insegura, que te dejaran de lado. Por eso repasarlo no calma: no hay respuesta que lo cierre.",
      },
      {
        tipo: "p",
        texto:
          "Quizá te ayude cambiar la pregunta. En lugar de «¿qué hice mal?», probar con «¿qué es lo que temo ahora mismo?». O con: «si esto lo hubiera vivido una amiga, ¿qué le diría?». Suele salir una versión bastante más amable.",
      },
      {
        tipo: "p",
        texto:
          "También puede ayudar permitirte un pequeño margen. No todas las conversaciones salen redondas, y no tienen por qué. Una frase torpe no te define, y la mayoría de las personas se quedan con una impresión de ti mucho más generosa que la que tú guardas.",
      },
      {
        tipo: "p",
        texto:
          "Si este repaso se ha vuelto frecuente y te desgasta, trabajarlo con acompañamiento puede ser un alivio. Hablarte bien después de un encuentro también es una forma de cuidarte.",
      },
    ],
  },
  {
    slug: "por-que-te-cuesta-aceptar-un-cumplido",
    titulo: "Por qué te cuesta tanto aceptar un cumplido",
    tituloCorto: "Aceptar un cumplido",
    descripcion:
      "Alguien te dice algo bonito y, sin pensarlo, lo esquivas. Por qué el cumplido choca con la imagen que tienes de ti y cómo empezar a dejar que entre.",
    entradilla:
      "Alguien te dice algo bonito y, sin pensarlo, lo esquivas. Merece la pena preguntarse por qué.",
    categoria: "Autoestima",
    fecha: "2026-11-02",
    lectura: 3,
    imagen: "diente",
    alt: "Un diente de león solitario sobre un fondo desenfocado",
    bloques: [
      {
        tipo: "p",
        texto:
          "«Qué bien te ha salido esto.» «Uy, qué va, si es una tontería.» ¿Te suena? Alguien te dice algo amable y, casi antes de escucharlo, ya lo has apartado: le quitas importancia, lo devuelves, cambias de tema o lo explicas con un «ha sido suerte» o «me han ayudado».",
      },
      {
        tipo: "p",
        texto:
          "No es falsa modestia ni mala educación. Muchas veces es algo mucho más humano: el cumplido choca con la imagen que tienes de ti. Si por dentro llevas la idea de que no eres para tanto, escuchar lo contrario resulta extraño, incluso incómodo. Es como si te dieran algo que no sabes dónde guardar.",
      },
      {
        tipo: "p",
        texto:
          "En consulta veo a personas que se esfuerzan muchísimo y que, cuando alguien lo reconoce, sienten vergüenza o desconfianza. A veces hay una duda silenciosa detrás: «si supiera cómo soy de verdad, no lo diría». Ahí la inseguridad hace su trabajo: deja pasar solo lo que confirma lo que ya piensas de ti.",
      },
      {
        tipo: "p",
        texto:
          "Y hay algo más. Aceptar un halago también puede traer presión por estar a la altura. Si dices «gracias, me ha salido bien», quizá sientas que la próxima vez tendrás que repetirlo. Quitarle peso protege, de alguna manera, de esa expectativa.",
      },
      {
        tipo: "p",
        texto:
          "Entenderlo cambia la mirada. No hay nada raro en ti por esquivar cumplidos: lo hacías por una buena razón, aunque ahora quizá ya no te sirva tanto.",
      },
      {
        tipo: "p",
        texto:
          "Si quieres empezar a trabajarlo, no hace falta que te lo creas todo de golpe. Puedes probar algo más sencillo: responder solo «gracias». Sin explicación, sin devolución. Notar qué pasa en el cuerpo en esos segundos incómodos y dejar que el cumplido exista un rato, aunque todavía no lo creas del todo.",
      },
      {
        tipo: "p",
        texto:
          "La autoestima no se construye con frases bonitas que otros te dicen. Pero muchas veces empieza por permitir que alguna entre.",
      },
    ],
  },
  {
    slug: "truco-o-trato-acuerdos-silenciosos-contigo",
    titulo: "Truco o trato: los acuerdos silenciosos que haces contigo",
    tituloCorto: "Truco o trato",
    descripcion:
      "«Cuando termine esto, descansaré.» Los tratos silenciosos que haces contigo para merecer el descanso, por qué casi nunca se cumplen y cómo empezar a mirarlos.",
    entradilla:
      "«Cuando termine esto, descansaré.» ¿Alguna vez te has preguntado quién puso esa condición?",
    categoria: "Autoexigencia",
    fecha: "2026-10-30",
    lectura: 3,
    imagen: "pluma",
    alt: "Una pluma blanca apoyada sobre un fondo oscuro",
    bloques: [
      {
        tipo: "p",
        texto:
          "Estos días se oye por todas partes lo de «¿truco o trato?». Y me ha hecho pensar en los tratos que muchas personas hacemos durante todo el año, casi sin darnos cuenta, con nosotras mismas.",
      },
      {
        tipo: "p",
        texto:
          "«Cuando termine este proyecto, descansaré.» «Cuando esté más tranquila, me permitiré disfrutar.» «Hoy no he hecho gran cosa, así que no me merezco el plan del fin de semana.» Si alguna te suena, no estás sola. Es algo que escucho mucho en consulta, y suele venir de un lugar comprensible: en algún momento aprendimos que el descanso, el cariño o la tranquilidad llegaban después de esforzarnos.",
      },
      {
        tipo: "p",
        texto:
          "Lo difícil de estos acuerdos es que casi nunca se cumplen del todo. Terminas el proyecto y aparece otro. Llegas a la meta y descubres que se ha movido un poco más allá. Y el permiso para parar, el que estabas esperando, sigue sin llegar.",
      },
      {
        tipo: "p",
        texto:
          "Con el tiempo pasa algo más sutil: sin darte cuenta, tu valor empieza a medirse en lo que produces. Y entonces un día flojo ya no es solo un día flojo. Se vive como una prueba de que algo en ti falla. Por eso cuesta tanto parar sin sentir culpa.",
      },
      {
        tipo: "p",
        texto:
          "Quizá, más que romper el trato de golpe, te ayude mirarlo con curiosidad. ¿Qué me estoy exigiendo ganar antes de permitirme parar? ¿De dónde viene esa condición? ¿Quién me enseñó que descansar había que merecerlo?",
      },
      {
        tipo: "p",
        texto:
          "Y después, si te apetece, probar algo pequeño: diez minutos de parar sin haberlo «merecido». Un café sentada, un paseo, no hacer nada. Es posible que aparezca incomodidad, y no significa que lo estés haciendo mal. Muchas veces es la señal de cuánto tiempo llevaba ese trato mandando.",
      },
      {
        tipo: "p",
        texto:
          "El descanso, el disfrute y el cariño hacia una misma no tendrían por qué ser un premio. Pueden ser, simplemente, parte de tu vida. Y el mejor trato que puedes hacer contigo no es el que te exige más, sino el que dice:",
      },
      { tipo: "cita", texto: "Hoy me trato como trataría a alguien a quien quiero." },
    ],
  },
  {
    slug: "no-tienes-que-poder-con-todo",
    titulo: "No tienes que poder con todo: autoestima, límites y necesidad de control",
    tituloCorto: "No tienes que poder con todo",
    tituloSeo: "No tienes que poder con todo: autoestima y límites",
    descripcion:
      "Si siempre eres quien resuelve, pedir ayuda puede costar más que seguir cargando. Qué tiene que ver con la autoestima y cómo empezar a poner límites.",
    entradilla:
      "Hay personas que se han acostumbrado tanto a ser las que resuelven que pedir ayuda les resulta casi más incómodo que seguir cargando.",
    categoria: "Autoestima",
    fecha: "2026-10-26",
    imagen: "hoja",
    alt: "Una hoja pequeña flotando sobre agua en calma",
    bloques: [
      {
        tipo: "p",
        texto:
          "Son las que organizan, anticipan, recuerdan, hacen seguimiento, solucionan problemas y suelen saber qué necesita cada persona de su alrededor.",
      },
      {
        tipo: "p",
        texto: "Y muchas veces reciben un mensaje que parece positivo:",
      },
      { tipo: "cita", texto: "«Es que tú puedes con todo»." },
      {
        tipo: "p",
        texto:
          "El problema es que, cuando escuchas eso durante mucho tiempo, puedes terminar creyendo que deberías poder con todo.",
      },
      { tipo: "h2", texto: "La capacidad también puede convertirse en una exigencia" },
      {
        tipo: "p",
        texto:
          "Ser una persona resolutiva tiene muchas ventajas. Pero existe una diferencia entre ser capaz de hacer algo y sentir que tienes que hacerlo tú.",
      },
      {
        tipo: "p",
        texto:
          "Cuando esta segunda idea aparece, puede resultar difícil delegar, pedir ayuda o incluso reconocer que estás cansada.",
      },
      {
        tipo: "p",
        texto:
          "No porque no necesites apoyo. Sino porque has aprendido a asociar la autonomía con no necesitarlo.",
      },
      {
        tipo: "p",
        texto:
          "Y aquí aparece una paradoja: cuanto más intentas demostrar que puedes sola, menos espacio queda para que otras personas puedan acompañarte.",
      },
      { tipo: "h2", texto: "¿Qué relación tiene esto con la autoestima?" },
      {
        tipo: "p",
        texto: "A veces construimos nuestra autoestima alrededor de determinadas cualidades:",
      },
      {
        tipo: "lista",
        items: [
          "«Soy válida porque soy responsable».",
          "«Soy valiosa porque soy fuerte».",
          "«Soy buena porque estoy disponible».",
          "«Soy capaz porque siempre encuentro una solución».",
        ],
      },
      {
        tipo: "p",
        texto: "El problema es que todas esas cualidades dependen de que puedas seguir cumpliendo.",
      },
      {
        tipo: "p",
        texto:
          "¿Qué ocurre el día que no puedes? ¿Qué pasa cuando necesitas que alguien te cuide a ti? ¿Qué ocurre cuando tienes que decir que no?",
      },
      {
        tipo: "p",
        texto:
          "Si tu valoración personal depende demasiado de ser la persona que siempre puede, tus propios límites pueden empezar a parecerte defectos.",
      },
      { tipo: "h2", texto: "Poner límites no es dejar de cuidar a los demás" },
      {
        tipo: "p",
        texto:
          "Existe una idea bastante extendida de que poner límites consiste en decir que no más a menudo. Pero es algo más amplio.",
      },
      {
        tipo: "p",
        texto: "También significa poder reconocer qué puedes asumir y qué no.",
      },
      {
        tipo: "lista",
        items: [
          "Poder pedir ayuda antes de llegar al límite.",
          "Poder expresar una necesidad sin sentir que estás molestando.",
          "Poder aceptar que alguien haga las cosas de una manera diferente a la tuya.",
        ],
      },
      {
        tipo: "p",
        texto:
          "Y, en algunos casos, tolerar que otra persona pueda sentirse decepcionada contigo sin correr inmediatamente a solucionarlo.",
      },
      {
        tipo: "p",
        texto:
          "Porque los límites no solo protegen tu tiempo. También te permiten construir relaciones en las que no tienes que desaparecer para que todo funcione.",
      },
      { tipo: "h2", texto: "Una pequeña práctica para empezar a observarlo" },
      {
        tipo: "p",
        texto:
          "Durante una semana, fíjate en las veces que dices «sí» automáticamente. No necesitas cambiar nada todavía. Solo observa.",
      },
      {
        tipo: "p",
        texto: "Cuando aparezca un «sí», pregúntate:",
      },
      {
        tipo: "lista",
        items: [
          "¿Quiero hacerlo o siento que debería?",
          "¿Tengo realmente capacidad para asumirlo?",
          "¿Qué creo que ocurriría si dijera que no?",
          "¿Estoy evitando que alguien se enfade, se decepcione o tenga que hacerse cargo de algo?",
        ],
      },
      {
        tipo: "p",
        texto:
          "Estas preguntas pueden ayudarte a detectar cuánto de lo que haces nace de una elección y cuánto de una necesidad de cumplir.",
      },
      { tipo: "h2", texto: "No necesitas demostrar constantemente que puedes" },
      {
        tipo: "p",
        texto:
          "Hay una forma de fortaleza que no consiste en aguantar más. Consiste en poder reconocer tus límites sin sentir que eso disminuye tu valor.",
      },
      {
        tipo: "p",
        texto:
          "Puedes ser una persona capaz y necesitar ayuda. Puedes ser responsable y decir que no. Puedes cuidar a los demás y cuidarte a ti.",
      },
      {
        tipo: "p",
        texto:
          "Y quizá una autoestima más estable tenga menos que ver con pensar «puedo con todo» y mucho más con saber:",
      },
      { tipo: "cita", texto: "«No tengo que poder con todo para seguir confiando en mí»." },
    ],
  },
  {
    slug: "cuando-la-responsabilidad-se-convierte-en-perfeccionismo",
    titulo: "¿Cuándo la responsabilidad se convierte en perfeccionismo?",
    tituloCorto: "Responsabilidad o perfeccionismo",
    descripcion:
      "Ser responsable no es un problema. Cuándo hacer las cosas bien pasa a ser una obligación, cómo se disfraza el perfeccionismo y qué precio pagas por exigirte.",
    entradilla:
      "Ser responsable, comprometida y cuidadosa no es un problema. De hecho, son cualidades que pueden ayudarte mucho en diferentes áreas de tu vida.",
    categoria: "Autoexigencia",
    fecha: "2026-10-19",
    imagen: "piedras",
    alt: "Torre de piedras apiladas en equilibrio sobre una roca con musgo, con un bosque desenfocado al fondo",
    bloques: [
      {
        tipo: "p",
        texto:
          "La dificultad aparece cuando hacer las cosas bien deja de ser una elección y empieza a sentirse como una obligación constante.",
      },
      {
        tipo: "p",
        texto:
          "Cuando equivocarte no solo significa que algo ha salido mal, sino que activa pensamientos sobre quién eres tú:",
      },
      {
        tipo: "lista",
        items: [
          "«No debería haberme equivocado».",
          "«Debería haberlo previsto».",
          "«Si lo hago mal, pensarán que no soy suficientemente buena».",
        ],
      },
      {
        tipo: "p",
        texto: "Ahí podemos estar acercándonos al perfeccionismo.",
      },
      { tipo: "h2", texto: "El perfeccionismo no siempre se ve como perfeccionismo" },
      {
        tipo: "p",
        texto:
          "A veces pensamos en una persona perfeccionista como alguien obsesionado con que todo esté impecable. Pero no siempre funciona así.",
      },
      {
        tipo: "p",
        texto:
          "Puede aparecer como revisar varias veces un correo antes de enviarlo, darle vueltas durante horas a una conversación, posponer algo porque todavía no sabes hacerlo suficientemente bien o necesitar estar completamente preparada antes de empezar.",
      },
      {
        tipo: "p",
        texto: "También puede aparecer como una enorme dificultad para delegar.",
      },
      { tipo: "cita", texto: "«Si lo hago yo, sé que quedará bien»." },
      {
        tipo: "p",
        texto: "Y, poco a poco, acabas sosteniendo más de lo que realmente puedes sostener.",
      },
      { tipo: "h2", texto: "La diferencia está en lo que ocurre cuando no cumples el estándar" },
      {
        tipo: "p",
        texto:
          "Una persona puede querer hacer un buen trabajo y cometer un error. Le puede molestar. Puede intentar corregirlo. Y continuar.",
      },
      {
        tipo: "p",
        texto:
          "En el perfeccionismo problemático, el error suele adquirir un significado mayor. No es simplemente «Esto me ha salido mal». Puede convertirse en:",
      },
      {
        tipo: "lista",
        items: [
          "«Soy un desastre».",
          "«No estoy preparada».",
          "«Los demás se van a dar cuenta».",
          "«No puedo permitirme volver a equivocarme».",
        ],
      },
      {
        tipo: "p",
        texto:
          "Por eso el perfeccionismo está relacionado con la autoestima: porque el resultado de lo que haces empieza a influir demasiado en cómo te valoras.",
      },
      { tipo: "h2", texto: "Y aquí aparece una paradoja" },
      {
        tipo: "p",
        texto: "El perfeccionismo pretende protegerte del error.",
      },
      {
        tipo: "p",
        texto:
          "Pero precisamente ese miedo puede hacer que vivas con más ansiedad, que tardes mucho más en terminar las cosas, que evites determinadas situaciones o que tengas dificultades para disfrutar de aquello que haces.",
      },
      {
        tipo: "p",
        texto:
          "Incluso puede hacer que postergues. Si para empezar necesitas saber que vas a hacerlo bien, cualquier tarea nueva puede convertirse en una amenaza. Y cuanto más importante sea para ti hacerlo bien, más difícil puede resultar simplemente empezar.",
      },
      { tipo: "h2", texto: "¿Cómo saber si tu exigencia está yendo demasiado lejos?" },
      {
        tipo: "p",
        texto:
          "Una pregunta útil no es solamente cuánto te exiges, sino qué precio estás pagando por esa exigencia. Pregúntate:",
      },
      {
        tipo: "lista",
        items: [
          "¿Puedo terminar algo aunque no esté perfecto?",
          "¿Me permito equivocarme sin castigarme durante horas?",
          "¿Puedo recibir una crítica sin interpretarla como una valoración de mi persona?",
          "¿Delego o siento que tengo que hacerlo todo yo?",
          "¿Estoy disfrutando de lo que hago o estoy constantemente evaluándolo?",
          "¿Cuánto tiempo dedico a revisar cosas que probablemente ya están suficientemente bien?",
        ],
      },
      {
        tipo: "p",
        texto:
          "Si muchas respuestas apuntan hacia la vigilancia, el miedo o la dificultad para parar, quizá no necesites aprender a exigirte mejor. Quizá necesites aprender a relacionarte de otra manera con el error.",
      },
      { tipo: "h2", texto: "Hacerlo bien no debería exigirte estar bien contigo" },
      {
        tipo: "p",
        texto:
          "Reducir el perfeccionismo no significa dejar de cuidar lo que haces. Significa poder decir:",
      },
      {
        tipo: "cita",
        texto:
          "«Quiero hacerlo bien, pero no necesito hacerlo perfecto para estar tranquila conmigo».",
      },
      {
        tipo: "p",
        texto:
          "Puedes ser responsable y tener límites. Puedes ser ambiciosa y equivocarte. Puedes querer mejorar y reconocer que hoy ya has hecho un buen trabajo.",
      },
      {
        tipo: "p",
        texto:
          "Y puedes cometer un error sin convertirlo automáticamente en una conclusión sobre tu valor.",
      },
      {
        tipo: "p",
        texto:
          "Porque hacer las cosas bien puede ser una forma de compromiso. Pero necesitar hacerlas perfectas para sentirte suficiente es otra cosa.",
      },
    ],
  },
  {
    slug: "por-que-nunca-siento-que-es-suficiente",
    titulo: "¿Por qué nunca siento que es suficiente?",
    tituloCorto: "Nunca es suficiente",
    descripcion:
      "Haces muchas cosas y aun así terminas el día sintiendo que no fue bastante. Por qué la autoexigencia funciona como una meta móvil y cómo se trabaja en consulta.",
    entradilla:
      "Hay una sensación especialmente agotadora que aparece mucho en personas autoexigentes: hacer muchas cosas y, aun así, terminar el día con la impresión de no haber hecho suficiente.",
    categoria: "Autoexigencia",
    fecha: "2026-10-13",
    imagen: "mar",
    alt: "Mar en calma bajo un cielo claro, con una baliza lejana en el horizonte y una boya solitaria",
    bloques: [
      {
        tipo: "p",
        texto:
          "No necesariamente porque hayan hecho poco. De hecho, muchas veces ocurre justo lo contrario. Han trabajado, han respondido mensajes, han cuidado de alguien, han hecho ejercicio, han resuelto varios asuntos pendientes… pero al final del día su cabeza no hace un recuento de todo lo que sí han hecho. Hace inventario de lo que falta.",
      },
      { tipo: "p", texto: "Y entonces aparece ese pensamiento tan conocido:" },
      { tipo: "cita", texto: "«Debería haber hecho más»." },
      {
        tipo: "p",
        texto:
          "Y cuando el criterio de «suficiente» nunca está claro, la autoexigencia puede funcionar como una especie de meta móvil. Cuando alcanzas algo, deja de ser suficiente.",
      },
      {
        tipo: "p",
        texto:
          "Si hoy has trabajado ocho horas, quizá mañana pienses que podrías haber aprovechado mejor la tarde. Si terminas un proyecto, enseguida aparece el siguiente. Si alguien reconoce tu trabajo, tú encuentras aquello que podrías haber mejorado.",
      },
      {
        tipo: "p",
        texto:
          "El problema no es tener objetivos. El problema aparece cuando tu bienestar depende de alcanzar constantemente el siguiente. Porque entonces nunca llegas del todo.",
      },
      {
        tipo: "p",
        texto:
          "Desde fuera puede parecer ambición, responsabilidad o ganas de mejorar. Por dentro puede sentirse como una carrera en la que no existe una línea de meta.",
      },
      { tipo: "h2", texto: "¿Qué tiene que ver esto con la autoestima?" },
      {
        tipo: "p",
        texto:
          "Mucho. Cuando nuestra valoración personal está demasiado vinculada al rendimiento, empezamos a construir una especie de ecuación:",
      },
      {
        tipo: "lista",
        items: [
          "Si hago mucho → valgo.",
          "Si lo hago bien → valgo.",
          "Si fallo → algo falla en mí.",
        ],
      },
      {
        tipo: "p",
        texto:
          "Y cuanto más depende nuestra autoestima de lo que conseguimos, más difícil resulta tolerar los momentos en los que no producimos, no destacamos o simplemente no estamos en nuestro mejor momento.",
      },
      {
        tipo: "p",
        texto:
          "Por eso algunas personas pueden sentirse muy competentes en su trabajo y, al mismo tiempo, profundamente inseguras. No es una contradicción. Puedes saber que eres capaz y seguir sintiendo que tienes que demostrarlo constantemente.",
      },
      { tipo: "h2", texto: "El problema de minimizar lo que sí haces" },
      {
        tipo: "p",
        texto: "Hay otra pieza importante: la dificultad para reconocer los propios logros.",
      },
      {
        tipo: "lista",
        items: [
          "«Bueno, tampoco era para tanto».",
          "«Cualquiera podría haberlo hecho».",
          "«He tenido suerte».",
          "«Sí, pero podría haberlo hecho mejor».",
        ],
      },
      {
        tipo: "p",
        texto:
          "Cuando recibes un reconocimiento y automáticamente buscas la explicación que lo invalida, estás perdiendo una parte importante de la información sobre ti. No se trata de obligarte a pensar que todo lo haces maravillosamente. Se trata de poder hacer una valoración más completa.",
      },
      {
        tipo: "lista",
        items: [
          "También cuenta lo que haces bien.",
          "También cuenta el esfuerzo.",
          "También cuenta haberlo intentado aunque el resultado no haya sido perfecto.",
        ],
      },
      { tipo: "h2", texto: "Algunas preguntas que pueden ayudarte" },
      {
        tipo: "p",
        texto:
          "Cuando aparezca esa sensación de no haber hecho suficiente, en lugar de responder inmediatamente haciendo más, prueba a detenerte y preguntarte:",
      },
      {
        tipo: "lista",
        items: [
          "¿Qué esperaba de mí hoy?",
          "¿Ese estándar era realista?",
          "¿Estoy valorando únicamente lo que falta?",
          "¿Consideraría insuficiente el mismo esfuerzo si lo hubiera hecho otra persona?",
        ],
      },
      {
        tipo: "p",
        texto:
          "Esta última pregunta puede ser especialmente reveladora. Porque muchas veces no nos tratamos con el mismo criterio que utilizaríamos con alguien a quien queremos.",
      },
      { tipo: "h2", texto: "Cómo lo trabajamos en consulta" },
      {
        tipo: "p",
        texto:
          "En consulta, no se trata simplemente de decirte que bajes el ritmo o que seas menos exigente. La autoexigencia suele haber cumplido una función: ayudarte a sentir seguridad, evitar críticas, mantener el control o demostrar que vales. Por eso, antes de intentar cambiarla, necesitamos comprender qué miedo aparece cuando no haces más.",
      },
      {
        tipo: "p",
        texto:
          "Trabajamos en identificar los pensamientos y reglas internas que mantienen este ciclo, como «si descanso, soy irresponsable» o «si no lo hago perfecto, decepcionaré a los demás». Después, revisamos si esas exigencias son realistas, aprendemos a diferenciar responsabilidad de sobrecarga y practicamos formas más equilibradas de evaluar el propio esfuerzo.",
      },
      {
        tipo: "p",
        texto:
          "También puede ser útil registrar al final del día no solo las tareas pendientes, sino aquello que has sostenido, resuelto, aprendido o intentado. No como una nueva obligación, sino como una manera de entrenar a tu atención para que incluya la información que la autoexigencia suele dejar fuera.",
      },
      {
        tipo: "p",
        texto:
          "Y, poco a poco, vamos incorporando algo que para muchas personas resulta difícil: descansar antes de llegar al agotamiento total, poner límites sin justificarse en exceso y aceptar que hacer algo suficientemente bien también puede ser una forma de hacerlo bien.",
      },
      {
        tipo: "p",
        texto:
          "Además, aprendemos a entender cuándo es suficiente. Trabajar la autoexigencia no significa dejar de tener objetivos ni conformarte con cualquier cosa. Significa poder esforzarte sin convertir cada resultado en una medida de tu valor. Y, sobre todo, aprender a identificar cuándo has llegado.",
      },
      {
        tipo: "p",
        texto:
          "Porque quizá una de las preguntas más importantes no sea «¿Qué más puedo hacer?», sino:",
      },
      { tipo: "cita", texto: "«¿Cómo sabría que hoy ya ha sido suficiente?»" },
      {
        tipo: "p",
        texto:
          "Si no existe una respuesta para esa pregunta, quizá el problema no sea que estés haciendo demasiado poco. Quizá llevas demasiado tiempo viviendo con un estándar que nunca te permite llegar.",
      },
      {
        tipo: "p",
        texto:
          "Y si esta sensación se repite, afecta a tu descanso, a tus relaciones o te mantiene en un estado constante de culpa y tensión, puede ser una señal de que necesitas acompañamiento psicológico. No porque haya nada defectuoso en ti, sino porque no tienes por qué seguir sosteniendo a solas una forma de exigirte que te está dejando sin espacio para vivir.",
      },
      {
        tipo: "p",
        texto:
          "A veces, el objetivo no es hacer menos por obligación, sino dejar de sentir que tienes que ganarte el derecho a descansar, a equivocarte o a sentir que vales.",
      },
    ],
  },
  {
    slug: "compararte-no-te-informa-te-resta",
    titulo: "Compararte no te informa, te resta",
    tituloCorto: "Compararte te resta",
    descripcion:
      "Por qué la comparación nunca llega con datos sino con una sentencia, cómo se descarta el elogio propio y qué significa volver a medirte con tu propia vara.",
    entradilla:
      "Mirar lo que hacen los demás para saber si vas bien es humano. El problema es cuando esa mirada se convierte en la única vara con la que te mides.",
    categoria: "Autoestima",
    fecha: "2026-10-05",
    imagen: "arbol",
    alt: "Árbol solo en un campo cubierto de escarcha, con la niebla difuminando la arboleda del fondo",
    bloques: [
      {
        tipo: "p",
        texto:
          "En consulta aparece casi siempre igual: la comparación no llega con datos, llega con una sentencia. No importa cuánto se avance; siempre hay alguien un paso más allá, y ese paso basta para sentir que no es suficiente.",
      },
      { tipo: "cita", texto: "No estás corriendo la misma carrera que nadie más." },
      { tipo: "h2", texto: "Elogio recibido, elogio descartado" },
      {
        tipo: "lista",
        items: [
          "«Qué bien te ha quedado» se convierte en «no fue para tanto».",
          "Un logro propio se minimiza en segundos.",
          "El logro ajeno, en cambio, se magnifica al instante.",
        ],
      },
      {
        tipo: "p",
        texto:
          "Esta asimetría no es casualidad ni modestia: es una forma entrenada de invalidarse. Cuando el propio criterio nunca es suficiente para reconocer algo bien hecho, el problema no está en lo que se hace, sino en quién decide si vale.",
      },
      { tipo: "h2", texto: "Volver a tu propia vara" },
      {
        tipo: "p",
        texto:
          "Compararse da información falsa, porque compara el resultado final de otro con el proceso interno propio (dudas, esfuerzo y todo incluido). La autoestima sólida no se construye ganándole a nadie: se construye mirando el propio progreso, con su propia vara, sin traducción a la de al lado.",
      },
      {
        tipo: "p",
        texto:
          "Cargar con una exigencia que nadie más ve no te hace más fuerte, te aísla más. Bajar el listón no es conformismo: es, muchas veces, el primer paso real hacia sentirte suficiente.",
      },
    ],
  },
  {
    slug: "cuando-nada-te-parece-suficientemente-bien",
    titulo: "Cuando nada te parece «suficientemente bien»",
    tituloCorto: "Suficientemente bien",
    descripcion:
      "Revisar sin fin no es cuidar un trabajo: es buscar una certeza que ninguna revisión da. Cómo distinguir cuidar de controlar y aprender a soltar antes.",
    entradilla:
      "Revisar un mensaje cinco veces antes de enviarlo. Volver a mirar el informe aunque ya esté cerrado. Dudar de una decisión que ya está tomada.",
    categoria: "Autoexigencia",
    fecha: "2026-09-28",
    imagen: "lago",
    alt: "Lago en calma al amanecer con la niebla posada sobre el agua y la orilla arbolada al fondo",
    bloques: [
      {
        tipo: "p",
        texto:
          "Repasar es sano. Repasar sin fin, no. Cuando la revisión no busca mejorar algo sino calmar una duda que nunca se calma del todo, deja de ser cuidado y pasa a ser control.",
      },
      {
        tipo: "cita",
        texto:
          "Lo perfecto no existe. Lo que existe es el momento en que decides que ya es suficiente.",
      },
      { tipo: "h2", texto: "La diferencia entre cuidar y controlar" },
      {
        tipo: "lista",
        items: [
          "Cuidar un trabajo es revisarlo una vez con calma.",
          "Controlarlo es revisarlo cinco veces con ansiedad.",
          "Uno busca calidad. El otro busca seguridad, y nunca la encuentra ahí.",
        ],
      },
      {
        tipo: "p",
        texto:
          "El error no está en querer hacerlo bien. Está en necesitar la certeza absoluta de que no hay ningún fallo, algo que ninguna revisión, por exhaustiva que sea, puede garantizar.",
      },
      { tipo: "h2", texto: "Soltar antes de terminar de convencerte" },
      {
        tipo: "p",
        texto:
          "La mente autoexigente pide una señal clara de «ya está bien» antes de soltar. Esa señal no llega nunca desde fuera, porque el problema no es el trabajo: es la tolerancia a la incertidumbre. Aprender a decir «esto ya es suficiente» sin sentir el cien por cien de la certeza es, en realidad, el verdadero ejercicio.",
      },
      {
        tipo: "p",
        texto:
          "Nadie recuerda el detalle que revisaste ocho veces. Todos recuerdan si el trabajo estaba hecho a tiempo, y hecho con cuidado. Suficientemente bien casi siempre es, sencillamente, bien.",
      },
    ],
  },
  {
    slug: "el-descanso-no-se-gana",
    titulo: "El descanso no se gana, se necesita",
    tituloCorto: "El descanso no se gana",
    descripcion:
      "Por qué el descanso se vive como un premio que hay que merecer, de dónde viene la culpa de parar y qué cambia cuando dejas de tratarlo como una recompensa.",
    entradilla:
      "«Es que no he hecho nada especial hoy, no sé por qué estoy tan cansada.» Es una de las frases que más se repite en consulta.",
    categoria: "Autoexigencia",
    fecha: "2026-09-21",
    imagen: "bosque",
    alt: "Bosque de coníferas visto desde el aire, con un camino que lo cruza en curva",
    bloques: [
      {
        tipo: "p",
        texto:
          "Detrás de ella casi siempre hay la misma idea equivocada: que el descanso es un premio que hay que merecer, y no una necesidad que hay que atender.",
      },
      { tipo: "cita", texto: "El cansancio mental no se ve, pero cansa igual." },
      { tipo: "h2", texto: "Por qué cuesta tanto parar" },
      {
        tipo: "p",
        texto:
          "Cuando el día se ha ido en controlar, revisar y anticipar, el cuerpo llega igual de agotado que si hubiera corrido una maratón. Pero como no hay nada «que mostrar», la mente lo descarta.",
      },
      {
        tipo: "lista",
        items: [
          "Descansar porque toca cierra el día.",
          "Descansar porque lo he ganado lo deja siempre pendiente.",
          "El primero regula. El segundo, exige.",
        ],
      },
      { tipo: "h2", texto: "Perder el tiempo, o recuperarlo" },
      {
        tipo: "p",
        texto:
          "Nadie pregunta si «se ha ganado» respirar. El descanso funciona igual: no depende de lo que hayas producido, depende de lo que necesitas para seguir funcionando bien. Parar sin motivo no es flojera, es mantenimiento.",
      },
      {
        tipo: "p",
        texto:
          "Que hoy no tengas nada especial que contar no significa que no haya pasado nada. Significa que, quizás por primera vez en mucho tiempo, no hiciste nada por demostrar algo. Y eso también es un logro.",
      },
    ],
  },
  {
    slug: "cuando-la-autoexigencia-se-disfraza-de-responsabilidad",
    titulo: "Cuando la autoexigencia se disfraza de responsabilidad",
    tituloCorto: "La autoexigencia disfrazada",
    descripcion:
      "Cómo distinguir la responsabilidad sana de la autoexigencia que agota, por qué cuesta tanto pararla y qué se trabaja en terapia para bajar el listón.",
    entradilla:
      "Casi nadie llega a consulta diciendo «me exijo demasiado». Llegan diciendo que están cansadas, que nada les llena, que deberían estar mejor. La exigencia rara vez se presenta con su nombre.",
    categoria: "Autoexigencia",
    fecha: "2026-08-18",
    imagen: "sendero",
    alt: "Sendero entre árboles altos con luz filtrándose entre las ramas",
    bloques: [
      {
        tipo: "p",
        texto:
          "La autoexigencia tiene una habilidad notable: parecerse mucho a algo bueno. Se presenta como responsabilidad, como compromiso, como ambición, a veces incluso como amor. Y precisamente por eso resulta tan difícil de cuestionar. Nadie quiere dejar de ser responsable.",
      },
      {
        tipo: "p",
        texto:
          "Pero hay una diferencia importante entre exigirte y cuidarte, y suele notarse en el cuerpo antes que en la cabeza. La responsabilidad sana te orienta: sabes qué quieres hacer y lo haces. La autoexigencia te persigue: hagas lo que hagas, no basta.",
      },
      { tipo: "h2", texto: "Las señales que casi nunca se nombran" },
      {
        tipo: "p",
        texto:
          "Cuando la exigencia toma el control, no siempre aparece un síntoma llamativo. Aparecen detalles pequeños que se normalizan durante años:",
      },
      {
        tipo: "lista",
        items: [
          "Descansar produce culpa, así que el descanso nunca descansa del todo.",
          "Los logros se evaporan antes de poder sentirlos: apenas llegan, ya son «lo mínimo».",
          "El error se vive como una prueba sobre tu valor y no como información.",
          "Te hablas con una dureza que jamás usarías con alguien a quien quieres.",
          "Hay una sensación de fondo, difícil de explicar, de estar siempre en deuda.",
        ],
      },
      {
        tipo: "p",
        texto:
          "Vivir bajo esa presión constante erosiona la autoestima, tensa las relaciones y convierte la vida en una sucesión de metas que nunca alcanzan para calmar la voz interior. El coste es invisible durante mucho tiempo, hasta que deja de serlo.",
      },
      { tipo: "h2", texto: "De dónde viene" },
      {
        tipo: "p",
        texto:
          "La exigencia no aparece de la nada ni es un defecto de carácter. Casi siempre fue una solución. Un modo de sentirte a salvo en un contexto donde el cariño, la atención o la tranquilidad parecían depender de hacerlo bien. Si rendir era la manera de estar en paz, tiene todo el sentido que tu sistema aprendiera a rendir.",
      },
      {
        tipo: "p",
        texto:
          "Comprender eso cambia la conversación. Ya no se trata de pelear contra una parte de ti que «funciona mal», sino de reconocer una estrategia que fue útil y que hoy te está costando cara.",
      },
      {
        tipo: "cita",
        texto:
          "No se trata de dejar de esforzarse. Se trata de dejar de exigirse desde un lugar que hace daño.",
      },
      { tipo: "h2", texto: "Qué trabajamos en terapia" },
      {
        tipo: "p",
        texto:
          "El trabajo no consiste en bajar tus estándares ni en volverte indiferente hacia lo que te importa. Consiste en separar dos cosas que llevan años pegadas: lo que haces y lo que vales.",
      },
      {
        tipo: "lista",
        items: [
          "Identificar el momento exacto en el que la exigencia se activa y qué la dispara.",
          "Reconocer el diálogo interno y aprender a responderle en lugar de obedecerlo.",
          "Trabajar la culpa asociada al descanso, que suele ser el punto más difícil.",
          "Redefinir el éxito desde tu propio criterio y no desde un listón heredado.",
          "Practicar la tolerancia al error en dosis pequeñas y sostenibles.",
        ],
      },
      {
        tipo: "p",
        texto:
          "Es un trabajo lento porque toca algo estructural, y por eso suele dar resultados que se sostienen. Lo que suele cambiar primero no es el rendimiento: es el ruido de fondo. La sensación de que puedes parar sin que se caiga nada.",
      },
      { tipo: "h3", texto: "Si te has reconocido en esto" },
      {
        tipo: "p",
        texto:
          "No hace falta estar en crisis para pedir ayuda. Si llevas tiempo funcionando con el motor a máximas revoluciones y la sensación de que aun así no llegas, eso ya es motivo suficiente para sentarse a mirarlo con alguien.",
      },
    ],
  },
  {
    slug: "sentir-comprender-elegir",
    titulo: "Sentir, comprender, elegir: otra forma de ver las emociones",
    tituloCorto: "Sentir, comprender, elegir",
    descripcion:
      "Las emociones no son un problema que resolver, sino información. Los tres pasos que devuelven la capacidad de elegir cómo responder a lo que sientes.",
    entradilla:
      "Nos han enseñado a gestionar las emociones como si fueran un incendio: apagarlas rápido, que no se note. Pero una emoción no es un incendio. Es un mensaje.",
    categoria: "Gestión emocional",
    fecha: "2026-07-24",
    imagen: "niebla",
    alt: "Bosque de coníferas envuelto en niebla densa",
    bloques: [
      {
        tipo: "p",
        texto:
          "Buena parte del malestar con el que trabajo en consulta no viene de lo que la gente siente, sino de la relación que ha aprendido a tener con lo que siente. La tristeza que hay que disimular. La rabia que no está bien tener. La ansiedad que hay que eliminar cuanto antes.",
      },
      {
        tipo: "p",
        texto:
          "Las emociones no son algo que tengamos que eliminar o controlar a la fuerza. Son información: señalan qué nos importa, qué se ha movido, qué necesitamos. Cuando las silenciamos, no desaparecen. Solo dejan de avisarnos.",
      },
      { tipo: "h2", texto: "1. Sentir" },
      {
        tipo: "p",
        texto:
          "El primer paso es el que más se salta: permitir que la emoción esté. Sin taparla, sin justificarla, sin corregirla mientras aparece. Esto no significa quedarse a vivir dentro de ella, sino dejar de gastar energía en negar lo evidente.",
      },
      {
        tipo: "p",
        texto:
          "Muchas personas descubren aquí que ni siquiera saben nombrar lo que sienten. No es un fallo: es una consecuencia lógica de años entrenando la desconexión. La buena noticia es que nombrar se aprende, y que el simple hecho de poner una palabra ya baja la intensidad.",
      },
      { tipo: "h2", texto: "2. Comprender" },
      {
        tipo: "p",
        texto:
          "Una vez que la emoción tiene nombre, podemos preguntarnos qué la ha activado. No para justificarla ni para discutirla, sino para entender qué necesidad está señalando. La rabia suele hablar de un límite. La tristeza, de algo valioso que se ha perdido. La ansiedad, de una amenaza que el sistema anticipa.",
      },
      {
        tipo: "p",
        texto:
          "Este paso es donde el trabajo terapéutico se vuelve más interesante, porque casi siempre aparecen patrones: emociones que se repiten en el mismo tipo de situación, reacciones que se heredaron, historias antiguas que se activan en escenas nuevas.",
      },
      { tipo: "h2", texto: "3. Elegir" },
      {
        tipo: "p",
        texto:
          "Aquí está lo que de verdad se recupera: la capacidad de decidir cómo quieres responder, en lugar de reaccionar en automático. No siempre podemos controlar lo que ocurre, ni lo que sentimos cuando ocurre. Pero sí podemos trabajar cómo nos relacionamos con aquello que ocurre.",
      },
      {
        tipo: "cita",
        texto:
          "No se trata de controlar lo que sientes. Se trata de aprender a relacionarte con ello.",
      },
      { tipo: "h2", texto: "Por qué este orden importa" },
      {
        tipo: "p",
        texto:
          "Casi todos los consejos habituales sobre emociones se saltan los dos primeros pasos y aterrizan directamente en el tercero: «no le des tantas vueltas», «piensa en positivo», «relativiza». Son intentos de elegir sin haber sentido ni comprendido, y por eso rara vez funcionan más de un rato.",
      },
      {
        tipo: "lista",
        items: [
          "Sentir sin comprender deja la emoción en bucle.",
          "Comprender sin sentir se queda en una explicación intelectual que no alivia.",
          "Elegir sin lo anterior es voluntarismo, y el voluntarismo se agota.",
        ],
      },
      {
        tipo: "p",
        texto:
          "Cuando los tres pasos están, ocurre algo que cuesta explicar hasta que se experimenta: la emoción sigue apareciendo, pero deja de mandar. Y esa distancia mínima es, en la práctica, lo que llamamos libertad.",
      },
    ],
  },
  {
    slug: "el-mito-de-orfeo-y-el-proceso-terapeutico",
    titulo: "El mito de Orfeo y lo que dice sobre el proceso terapéutico",
    tituloCorto: "El mito de Orfeo",
    descripcion:
      "Por qué una consulta de psicología se llama Orpheus: el descenso, la oscuridad y el regreso transformado como metáfora precisa de lo que ocurre en terapia.",
    entradilla:
      "Orfeo desciende al inframundo movido por el amor. No va a buscar sabiduría ni a probarse a sí mismo: va porque hay algo que le importa demasiado como para no ir.",
    categoria: "Filosofía Orpheus",
    fecha: "2026-06-30",
    imagen: "raices",
    alt: "Árbol centenario visto desde abajo, con sus raíces y la luz atravesando las ramas",
    bloques: [
      {
        tipo: "p",
        texto:
          "Cuando pensé el nombre de este proyecto, quería algo que dijera la verdad sobre lo que ocurre en un proceso terapéutico. Y la verdad, casi siempre, tiene forma de descenso.",
      },
      {
        tipo: "p",
        texto:
          "Orfeo baja al inframundo para recuperar a Eurídice. Para mí simboliza ese viaje hacia dentro que muchas veces supone la terapia: atreverse a mirar lo que duele, atravesar la oscuridad y regresar transformado. No para volver a ser quien eras, sino para encontrarte de una manera más consciente y auténtica.",
      },
      { tipo: "h2", texto: "Bajar antes de subir" },
      {
        tipo: "p",
        texto:
          "Existe una idea muy extendida de que el crecimiento personal es una escalera: subir, mejorar, optimizar. En consulta rara vez funciona así. Lo primero que suele pasar cuando alguien empieza a mirarse de verdad es que aparece incomodidad, no alivio.",
      },
      {
        tipo: "p",
        texto:
          "Eso no es un mal signo. Es lo que ocurre cuando algo que llevaba años quieto empieza a moverse. Solo cuando somos capaces de descender hacia nuestras heridas, patrones, miedos y contradicciones podemos después elevarnos: vivir con más libertad, coherencia, serenidad y sentido.",
      },
      {
        tipo: "cita",
        texto: "Para poder transformarnos, primero necesitamos atrevernos a mirarnos.",
      },
      { tipo: "h2", texto: "La condición: no mirar atrás" },
      {
        tipo: "p",
        texto:
          "En el mito, Hades pone una condición: Orfeo puede sacar a Eurídice del inframundo siempre que no se gire a mirarla hasta salir. Se gira. Y la pierde.",
      },
      {
        tipo: "p",
        texto:
          "Esa parte del relato me interesa especialmente, porque habla de algo muy humano: la dificultad de confiar en un proceso cuyos resultados todavía no puedes ver. Buena parte del trabajo terapéutico consiste precisamente en sostener la incertidumbre el tiempo suficiente para que el cambio tenga sitio donde ocurrir.",
      },
      { tipo: "h2", texto: "Regresar transformado, no reparado" },
      {
        tipo: "p",
        texto:
          "Orfeo no vuelve del inframundo siendo el mismo. Y ahí está la diferencia entre la idea de arreglarse y la idea de transformarse. Aquí no partimos de que haya algo roto en ti que haya que reparar. Partimos de que muchas veces necesitamos comprender antes de cambiar.",
      },
      {
        tipo: "p",
        texto:
          "El objetivo de la terapia no es convertirte en una versión más productiva, más perfecta o más adaptada de ti, sino ayudarte a comprender qué hay detrás de lo que sientes y a construir otra forma de relacionarte contigo.",
      },
      {
        tipo: "p",
        texto:
          "Por eso no encontrarás aquí etiquetas que te definan, recetas universales ni la exigencia de convertirte en otra persona. Encontrarás rigor psicológico y, al mismo tiempo, humanidad. Que son, en el fondo, las dos cosas que hacen falta para bajar acompañado o acompañada.",
      },
    ],
  },
  {
    slug: "no-eres-un-producto-terminado",
    titulo: "No eres un producto terminado: eres un proceso",
    tituloCorto: "No eres un producto terminado",
    descripcion:
      "Sobre las etiquetas, los diagnósticos y la trampa de creerse una versión definitiva de uno mismo. Una invitación a comprenderte, conocerte y elegirte.",
    entradilla:
      "«Es que yo soy así.» Es una de las frases que más escucho en consulta, y casi siempre esconde menos una descripción que una condena.",
    categoria: "Autoestima",
    fecha: "2026-05-15",
    imagen: "montanas",
    alt: "Cordillera con capas de montañas difuminadas por la bruma",
    bloques: [
      {
        tipo: "p",
        texto:
          "Nos definimos con una facilidad asombrosa. Soy insegura, soy desastre, soy demasiado intensa, soy la fuerte. Frases cortas que parecen inocentes y que funcionan como una sentencia: si eso es lo que soy, no hay nada que hacer.",
      },
      {
        tipo: "p",
        texto:
          "Pero no eres un conjunto fijo de características, etiquetas o diagnósticos. Eres una persona que puede cambiar, aprender, descubrir nuevas partes de sí misma y construir nuevas formas de relacionarse con su mundo.",
      },
      { tipo: "cita", texto: "No eres un producto terminado. Eres un proceso." },
      { tipo: "h2", texto: "Para qué sirve una etiqueta (y para qué no)" },
      {
        tipo: "p",
        texto:
          "Un diagnóstico puede ser útil. Ordena, orienta el tratamiento, permite entender que lo que te pasa tiene nombre y le pasa a más gente. El problema empieza cuando deja de describir algo que te ocurre y pasa a describir quién eres.",
      },
      {
        tipo: "lista",
        items: [
          "Una etiqueta útil explica un patrón y abre opciones.",
          "Una etiqueta que se vuelve identidad cierra el futuro.",
          "«Tengo ansiedad» y «soy ansiosa» no llevan al mismo sitio.",
        ],
      },
      { tipo: "h2", texto: "Comprenderte, conocerte, elegirte" },
      {
        tipo: "p",
        texto:
          "El trabajo que hago no consiste en darte una lista de consejos para que seas una versión mejor de ti. Consiste en ayudarte a entender qué hay detrás de lo que sientes, identificar los patrones que hoy te están limitando y construir nuevas formas de relacionarte contigo y con los demás.",
      },
      {
        tipo: "p",
        texto:
          "Comprenderte es entender de dónde vienen tus reacciones. Conocerte es saber qué necesitas y qué te importa de verdad. Elegirte es actuar en consecuencia, incluso cuando cuesta y sobre todo cuando cuesta.",
      },
      { tipo: "h2", texto: "El cambio no es un antes y un después" },
      {
        tipo: "p",
        texto:
          "En terapia hay avances, retrocesos, mesetas y descubrimientos que llegan cuando menos los esperas. Esos vaivenes no son un fallo del proceso: son el proceso. No hay dos recorridos iguales, y el tuyo tampoco debería serlo.",
      },
      {
        tipo: "p",
        texto:
          "Que no seas un producto terminado no significa que estés incompleta. Significa que sigues teniendo margen. Y ese margen, cuando se mira de frente, es exactamente donde empieza el trabajo.",
      },
    ],
  },
];

/** Palabras por minuto para estimar el tiempo de lectura. */
const PPM = 200;

export function tiempoLectura(a: Articulo): number {
  if (a.lectura) return a.lectura;
  const palabras = a.bloques.reduce((n, b) => {
    const t = b.tipo === "lista" ? b.items.join(" ") : b.texto;
    return n + t.trim().split(/\s+/).length;
  }, a.entradilla.split(/\s+/).length);
  return Math.max(2, Math.round(palabras / PPM));
}

export function articuloPorSlug(slug: string): Articulo | undefined {
  return ARTICULOS.find((a) => a.slug === slug);
}

/** Artículos ordenados del más reciente al más antiguo. */
export const ARTICULOS_RECIENTES = [...ARTICULOS].sort((a, b) => b.fecha.localeCompare(a.fecha));
