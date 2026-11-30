/**
 * LANDING DE UNA ESPECIALIDAD
 * ------------------------------------------------------------------
 * Plantilla común de las páginas por tema (autoestima, autoexigencia,
 * inseguridad). Deliberadamente sencilla: un titular claro con la búsqueda
 * («Psicología para…»), un H2 emocional por bloque y siempre a mano la
 * reserva. Los textos viven en `content/landings.ts`.
 */

import { Link } from "@tanstack/react-router";
import { BadgeCheck } from "lucide-react";

import { Layout } from "@/components/site/Layout";
import { Parallax, Reveal } from "@/components/site/motion";
import {
  Acordeon,
  Antetitulo,
  BotonEnlace,
  BotonExterno,
  Figura,
  Migas,
} from "@/components/site/ui";
import { articuloPorSlug } from "@/content/articulos";
import { HISTORIA, PRIMERA_SESION, SESIONES } from "@/content/copy";
import { LANDINGS, type Landing } from "@/content/landings";
import { RESENAS_GOOGLE } from "@/content/resenas";
import { SITE } from "@/content/site";
import { faqSchema, migasSchema, seo, servicioSchema } from "@/lib/seo";

import melissaSofa from "@/assets/melissa-sobre-mi.webp";
import melissaTrabajo from "@/assets/melissa-trabajo.webp";
import melissaRetrato from "@/assets/melissa-inicio.webp";

import { CtaFinal } from "@/routes/index";

const FOTOS = {
  sofa: { src: melissaSofa, width: 960, height: 1200, ratio: "4 / 5" },
  trabajo: { src: melissaTrabajo, width: 800, height: 800, ratio: "1 / 1" },
  retrato: { src: melissaRetrato, width: 960, height: 1200, ratio: "4 / 5" },
} as const;

const SESION = SESIONES[0];

/** Metadatos y datos estructurados de cada landing. */
export function headLanding(l: Landing) {
  return seo({
    title: l.seoTitulo,
    description: l.seoDescripcion,
    path: l.ruta,
    image: "/og/og-servicios.jpg",
    imageAlt: `${SITE.name}: ${l.h1.toLowerCase()}`,
    keywords: l.keywords,
    jsonLd: [
      migasSchema([
        { nombre: "Inicio", path: "/" },
        { nombre: "Terapia individual", path: "/servicios" },
        { nombre: l.tema, path: l.ruta },
      ]),
      servicioSchema({
        nombre: l.h1,
        descripcion: l.seoDescripcion,
        slug: l.espacio,
        path: l.ruta,
      }),
      faqSchema(l.faq),
    ],
  });
}

export function LandingServicio({ landing }: { landing: Landing }) {
  const foto = FOTOS[landing.foto];
  const resena = RESENAS_GOOGLE.find((r) => r.nombre === landing.resena && r.publicar);
  const articulos = landing.articulos.flatMap((slug) => {
    const a = articuloPorSlug(slug);
    return a ? [a] : [];
  });
  const otras = LANDINGS.filter((l) => l.ruta !== landing.ruta);

  return (
    <Layout>
      {/* ═══════════════════ HERO ═══════════════════ */}
      <section className="aurora grain relative overflow-hidden pt-28 pb-16 md:pt-40 md:pb-28">
        <Parallax
          amount={-30}
          className="pointer-events-none absolute -top-40 -right-36 -z-10 h-[32rem] w-[32rem] rounded-full bg-aloe/50 blur-3xl"
        >
          <span className="anim-breathe block h-full w-full" />
        </Parallax>

        <div className="relative z-10 shell">
          <Migas
            items={[
              { nombre: "Inicio", path: "/" },
              { nombre: "Terapia individual", path: "/servicios" },
              { nombre: landing.tema },
            ]}
          />

          <div className="max-w-3xl">
            <p className="eyebrow anim-fade flex items-center gap-3 text-olive">
              <span aria-hidden="true" className="inline-block h-px w-8 bg-olive/50" />
              Terapia online en toda España
            </p>
            <h1 className="display-lg anim-fade-up mt-7 text-ink">{landing.h1}</h1>
            <p className="lede anim-fade-up mt-8 max-w-2xl" style={{ animationDelay: "0.25s" }}>
              {landing.entradilla}
            </p>

            <div
              className="anim-fade-up mt-10 flex flex-wrap items-center gap-3"
              style={{ animationDelay: "0.4s" }}
            >
              <BotonEnlace to="/contacto">Reservar primera sesión</BotonEnlace>
              <BotonExterno
                href={SITE.contacto.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                variante="outline"
                flecha={false}
              >
                Hablar por WhatsApp
              </BotonExterno>
            </div>

            <p
              className="anim-fade mt-8 text-[0.93rem] font-light text-ink-faint"
              style={{ animationDelay: "0.55s" }}
            >
              {SITE.psicologa.titulo} · Colegiada {SITE.psicologa.colegiada} ·{" "}
              {SITE.psicologa.colegio}
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════ ¿TE RECONOCES? ═══════════════════ */}
      <section
        className="relative overflow-hidden border-y border-rule bg-paper"
        aria-labelledby="landing-identificacion"
      >
        <div className="grain absolute inset-0" aria-hidden="true" />
        <div className="relative z-10 shell section-y grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <h2 id="landing-identificacion" className="display-md text-ink">
              {landing.identificacion.h2}
            </h2>
          </Reveal>
          <ul className="border-t border-rule">
            {landing.identificacion.items.map((item, i) => (
              <Reveal
                as="li"
                key={item}
                delay={i * 60}
                className="flex gap-5 border-b border-rule py-5 text-[1.08rem] leading-relaxed font-light text-ink-muted md:text-[1.15rem]"
              >
                <span
                  aria-hidden="true"
                  className="mt-[0.7em] inline-block h-px w-5 shrink-0 bg-olive/60"
                />
                {item}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ═══════════════════ ENFOQUE ═══════════════════ */}
      <section className="shell section-y" aria-labelledby="landing-enfoque">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <h2 id="landing-enfoque" className="display-md text-ink">
              {landing.enfoque.h2}
            </h2>
          </Reveal>
          {landing.enfoque.parrafos.map((p, i) => (
            <Reveal key={i} delay={80 + i * 80}>
              <p className="prose-body mt-7">{p}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ═══════════════════ PRESENTACIÓN ═══════════════════ */}
      <section
        className="on-dark grain-dark relative isolate overflow-hidden bg-moss"
        aria-labelledby="landing-presentacion"
      >
        <div className="shell section-y grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal variant="scale" className="mx-auto w-full max-w-sm lg:max-w-none">
            <Figura
              src={foto.src}
              alt={landing.fotoAlt}
              ratio={foto.ratio}
              width={foto.width}
              height={foto.height}
              sizes="(min-width: 1024px) 30rem, 90vw"
              className="rounded-[2rem]"
            />
          </Reveal>
          <div>
            <Antetitulo oscuro>Quién te acompaña</Antetitulo>
            <Reveal>
              <h2 id="landing-presentacion" className="display-md mt-6 text-on-dark">
                Conozco ese lugar desde <em className="italic">dentro</em>.
              </h2>
            </Reveal>
            {[HISTORIA.parrafos[0], HISTORIA.parrafos[1], HISTORIA.parrafos[7]].map((p, i) => (
              <Reveal key={i} delay={80 + i * 80}>
                <p className="mt-6 text-[1.08rem] leading-[1.8] font-light text-on-dark-muted">
                  {p}
                </p>
              </Reveal>
            ))}
            <Reveal delay={320}>
              <Link to="/sobre-mi" className="link-draw mt-8 inline-block text-[0.99rem] text-aloe">
                Conocer mi historia
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════════════════ PRIMERA SESIÓN ═══════════════════ */}
      <section className="shell section-y" aria-labelledby="landing-primera">
        <Reveal>
          <h2 id="landing-primera" className="display-md max-w-2xl text-ink">
            La primera sesión es solo una conversación.
          </h2>
        </Reveal>
        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {PRIMERA_SESION.pasos.map((p, i) => (
            <Reveal
              as="li"
              key={p.n}
              delay={i * 100}
              className="rounded-2xl border border-rule bg-linen p-7 md:p-8"
            >
              <span className="eyebrow text-olive tabular-nums">{p.n}</span>
              <h3 className="mt-5 font-display text-[1.35rem] leading-snug text-ink">{p.t}</h3>
              <p className="mt-3 text-[1rem] leading-relaxed font-light text-ink-muted">{p.d}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal delay={200}>
          <p className="prose-body mt-10 max-w-2xl">
            {SESION.titulo}: {SESION.duracion}, online por videollamada cifrada, {SESION.precio}. La
            primera sesión tiene la misma tarifa que las siguientes.{" "}
            <Link to="/tarifas" className="link-draw text-cypress">
              Ver tarifa y condiciones
            </Link>
          </p>
        </Reveal>
      </section>

      {/* ═══════════════════ RESEÑA ═══════════════════ */}
      {resena ? (
        <section
          className="relative overflow-hidden border-y border-rule bg-paper"
          aria-labelledby="landing-resena"
        >
          <div className="grain absolute inset-0" aria-hidden="true" />
          <div className="relative z-10 shell section-y">
            <div className="mx-auto max-w-3xl">
              <Reveal>
                <h2 id="landing-resena" className="display-sm text-ink">
                  Lo que cuentan quienes ya han dado el paso.
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <figure className="mt-10 border-l-2 border-olive/40 pl-6 md:pl-9">
                  <blockquote className="font-display text-[1.2rem] leading-[1.55] text-ink md:text-[1.4rem]">
                    «{resena.texto}»
                  </blockquote>
                  <figcaption className="mt-6 text-[0.98rem] text-ink">
                    {resena.nombre}
                    {resena.verificada ? (
                      <span className="mt-1.5 flex items-center gap-1.5 text-[0.86rem] font-light text-cypress">
                        <BadgeCheck className="size-3.5" strokeWidth={1.7} aria-hidden="true" />
                        Reseña verificada en Google
                      </span>
                    ) : null}
                  </figcaption>
                </figure>
              </Reveal>
              <Reveal delay={200}>
                <Link
                  to="/testimonios"
                  className="link-draw mt-9 inline-block text-[0.96rem] text-cypress"
                >
                  Leer más opiniones
                </Link>
              </Reveal>
            </div>
          </div>
        </section>
      ) : null}

      {/* ═══════════════════ PREGUNTAS ═══════════════════ */}
      <section className="shell section-y" aria-labelledby="landing-faq">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <h2 id="landing-faq" className="display-md text-ink">
              Lo que suele preguntarse antes de empezar.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <Acordeon items={landing.faq} />
          </Reveal>
        </div>
      </section>

      {/* ═══════════════════ SEGUIR EXPLORANDO ═══════════════════ */}
      <section className="shell pb-4" aria-labelledby="landing-explorar">
        <div className="border-t border-rule pt-12 md:pt-16">
          <h2 id="landing-explorar" className="display-sm text-ink">
            Si quieres seguir explorándolo.
          </h2>
          <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-16">
            <div>
              <p className="eyebrow text-ink-faint">En el Diario</p>
              <ul className="mt-5 space-y-4">
                {articulos.map((a) => (
                  <li key={a.slug}>
                    <Link
                      to="/diario/$slug"
                      params={{ slug: a.slug }}
                      className="link-draw font-display text-[1.15rem] leading-snug text-ink hover:text-cypress"
                    >
                      {a.titulo}
                    </Link>
                  </li>
                ))}
                {landing.test ? (
                  <li>
                    <Link
                      to="/test-autoexigencia"
                      className="link-draw font-display text-[1.15rem] leading-snug text-ink hover:text-cypress"
                    >
                      Hacer el test de autoexigencia
                    </Link>
                  </li>
                ) : null}
              </ul>
            </div>
            <div>
              <p className="eyebrow text-ink-faint">Otras especialidades</p>
              <ul className="mt-5 space-y-4">
                {otras.map((l) => (
                  <li key={l.ruta}>
                    <Link
                      to={l.ruta}
                      className="link-draw font-display text-[1.15rem] leading-snug text-ink hover:text-cypress"
                    >
                      {l.h1}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CtaFinal />
    </Layout>
  );
}
