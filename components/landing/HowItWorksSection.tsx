import { processSteps } from "@/data/landing";
import { Reveal } from "./Reveal";

export function HowItWorksSection() {
  return (
    <section id="como-funciona" className="section bg-paper">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">Como funciona</p>
          <h2 className="section-title mt-5">Um começo simples, com tempo para ser escutado.</h2>
        </Reveal>

        <div className="mt-11 grid gap-5 lg:grid-cols-3">
          {processSteps.map((step, index) => (
            <Reveal key={step.number} delay={index * 80}>
              <article className="step-card">
                <span className="font-serif text-6xl leading-none text-inkblue/18">
                  {step.number}
                </span>
                <div className="mt-8 h-px w-full bg-graphite/12" />
                <h3 className="mt-7 font-serif text-2xl text-graphite sm:text-3xl">{step.title}</h3>
                <p className="mt-4 text-base leading-7 text-charcoal/70">{step.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
