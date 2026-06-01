import { Reveal } from "./Reveal";

export function ValuesSection() {
  return (
    <section className="section dark-section relative overflow-hidden text-paper">
      <div className="editorial-mark editorial-mark--dark" aria-hidden="true">
        Ψ
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
        <Reveal>
          <p className="eyebrow eyebrow-on-dark">Abordagem e valores</p>
          <h2 className="mt-5 font-serif text-4xl leading-[1.06] sm:text-5xl lg:text-6xl">
            Cuidado psicológico com escuta, ética e sensibilidade.
          </h2>
        </Reveal>
        <Reveal delay={90}>
          <div className="values-panel">
            <p className="text-lg leading-8 text-paper/78 sm:text-xl sm:leading-9">
              O acompanhamento psicológico é conduzido com responsabilidade técnica,
              sigilo e respeito à singularidade de cada pessoa. Para quem busca uma
              escuta que também compreenda a dimensão dos valores, da fé e do
              propósito, o espaço oferece um cuidado sensível à integralidade da vida.
            </p>
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {["História", "Emoções", "Relações", "Valores e propósito"].map((item) => (
                <div key={item} className="border-t border-paper/16 pt-4">
                  <span className="font-serif text-xl text-paper sm:text-2xl">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
