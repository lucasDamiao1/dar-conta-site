import { Reveal } from "./Reveal";

export function ConceptSection() {
  return (
    <section id="sobre" className="section bg-porcelain">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:px-10">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">O sentido do DarConta</p>
          <h2 className="section-title mt-5">
            Um espaço para respirar, compreender e reconstruir caminhos.
          </h2>
          <p className="mt-7 max-w-3xl text-base leading-8 text-charcoal/76 sm:text-lg">
            Muitas vezes, procurar ajuda começa quando a vida parece pesada demais.
            O Espaço DarConta nasce como um lugar de escuta, cuidado e elaboração,
            para que cada pessoa possa olhar para sua história com mais clareza e
            encontrar novos caminhos possíveis.
          </p>
        </Reveal>
        <Reveal delay={90}>
          <div className="grid gap-0 border-y border-graphite/10 lg:border-l lg:border-y-0 lg:pl-8">
            {["Escuta", "Clareza", "Caminho"].map((item) => (
              <div key={item} className="border-b border-graphite/10 py-6 last:border-b-0 first:pt-0 lg:first:pt-1">
                <span className="font-serif text-3xl text-inkblue">{item}</span>
                <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
                  Uma palavra simples para sustentar processos profundos.
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
