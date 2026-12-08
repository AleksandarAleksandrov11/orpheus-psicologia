/**
 * «¿Te reconoces?»: la lista de situaciones con la que empieza la portada.
 * Vive aquí para que la portada y las landings que la reutilizan muestren
 * exactamente el mismo texto y la misma maquetación.
 */

import { Reveal } from "@/components/site/motion";
import { Antetitulo, BotonEnlace } from "@/components/site/ui";
import { RECONOCES } from "@/content/copy";

export function Reconoces() {
  return (
    <section className="section-y relative" aria-labelledby="reconoces-titulo">
      <div className="shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <Antetitulo>{RECONOCES.eyebrow}</Antetitulo>
          </Reveal>
          <Reveal delay={80}>
            <h2 id="reconoces-titulo" className="display-md mt-6">
              {RECONOCES.titulo}
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="prose-body mt-7 max-w-sm">{RECONOCES.cierre}</p>
          </Reveal>
          <Reveal delay={240} className="mt-9">
            <BotonEnlace to="/contacto" variante="outline">
              Hablemos de ello
            </BotonEnlace>
          </Reveal>
        </div>

        <ul className="grid gap-x-10 sm:grid-cols-2 lg:gap-x-14">
          {RECONOCES.items.map((item, i) => (
            <Reveal
              as="li"
              key={item}
              delay={(i % 4) * 60}
              className="group border-b border-rule py-5"
            >
              <span className="flex gap-4">
                <span className="eyebrow mt-1.5 shrink-0 text-olive/70 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[1.12rem] leading-relaxed font-light text-ink transition-colors duration-500 group-hover:text-cypress">
                  {item}
                </span>
              </span>
            </Reveal>
          ))}

          {/* El octavo punto no sigue la frase del encabezado: lleva la suya. */}
          <Reveal as="li" delay={180} className="group border-b border-rule py-5">
            <span className="flex gap-4">
              <span className="eyebrow mt-1.5 shrink-0 text-olive/70 tabular-nums">08</span>
              <span className="text-[1.12rem] leading-relaxed font-light text-ink transition-colors duration-500 group-hover:text-cypress">
                <span className="text-cypress">{RECONOCES.ademas.entrada}</span>
                {RECONOCES.ademas.texto}
              </span>
            </span>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}
