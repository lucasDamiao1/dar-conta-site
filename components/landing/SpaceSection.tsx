import { spaceImages } from "@/data/landing";
import { Reveal } from "./Reveal";

export function SpaceSection() {
  return (
    <section className="section bg-porcelain">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
          <Reveal>
            <p className="eyebrow">Espaço físico</p>
            <h2 className="section-title mt-5">Um ambiente pensado para acolher.</h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="max-w-2xl text-base leading-8 text-charcoal/76 sm:text-lg">
              As imagens reais do consultório serão adicionadas aqui. Até lá,
              os espaços reservados indicam uma direção visual calma, discreta
              e coerente com a experiência de cuidado.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {spaceImages.map((label, index) => (
            <Reveal key={label} delay={index * 90}>
              <div className="space-placeholder">
                <span>{label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
