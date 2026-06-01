import { contact, professionals } from "@/data/landing";
import { Reveal } from "./Reveal";

export function ProfessionalsSection() {
  return (
    <section id="profissionais" className="section bg-paper">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">Profissionais</p>
          <h2 className="section-title mt-5">Dois profissionais, uma mesma missão de cuidado.</h2>
          <p className="mt-6 text-base leading-8 text-charcoal/76 sm:text-lg">
            Diego e Raika formam o consultório juntos, em uma construção marcada
            por parceria, seriedade e compromisso com a história de cada pessoa.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {professionals.map((professional, index) => (
            <Reveal key={professional.name} delay={index * 100}>
              <article className="professional-card">
                <div className="professional-photo">
                  <span>Foto futura</span>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <span className="text-xs uppercase text-inkblue/80">
                    {professional.role}
                  </span>
                  <h3 className="mt-4 font-serif text-3xl text-graphite sm:text-4xl">
                    {professional.name}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-muted">{professional.crp}</p>
                  <p className="mt-5 max-w-md flex-1 text-sm leading-7 text-charcoal/72 sm:text-base">
                    {professional.description}
                  </p>
                  <a
                    className="mt-8 inline-flex w-fit items-center border-b border-inkblue pb-1 text-sm font-medium text-inkblue transition hover:border-graphite hover:text-graphite"
                    href={contact.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Saiba mais
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
