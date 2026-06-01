import { audienceItems } from "@/data/landing";
import { Reveal } from "./Reveal";

export function AudienceSection() {
  return (
    <section className="section bg-porcelain">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">Para quem é</p>
          <h2 className="section-title mt-5">Quando a vida pede um lugar de escuta.</h2>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {audienceItems.map((item, index) => (
            <Reveal key={item.title} delay={index * 55}>
              <article className="soft-card">
                <span className="soft-card__mark" aria-hidden="true" />
                <h3 className="font-serif text-2xl text-graphite">{item.title}</h3>
                <p className="mt-4 text-sm leading-6 text-charcoal/70">{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
