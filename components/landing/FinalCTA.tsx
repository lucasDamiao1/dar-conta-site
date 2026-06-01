import { contact } from "@/data/landing";
import { Reveal } from "./Reveal";

export function FinalCTA() {
  return (
    <section id="contato" className="bg-linen px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
      <Reveal>
        <div className="mx-auto max-w-5xl border-y border-graphite/12 py-12 text-center sm:py-16">
          <p className="eyebrow justify-center text-inkblue">Contato</p>
          <h2 className="mx-auto mt-5 max-w-4xl font-serif text-4xl leading-[1.05] text-graphite sm:text-5xl lg:text-6xl">
            Talvez este seja o momento de não carregar tudo sozinho.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-charcoal/74 sm:text-lg">
            Entre em contato para agendar uma conversa inicial.
          </p>
          <a
            className="btn btn-primary mx-auto mt-9"
            href={contact.whatsapp}
            target="_blank"
            rel="noreferrer"
          >
            Falar pelo WhatsApp
          </a>
        </div>
      </Reveal>
    </section>
  );
}
