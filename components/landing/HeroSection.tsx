import { contact } from "@/data/landing";
import { Reveal } from "./Reveal";

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden bg-paper pt-24 sm:pt-28 lg:min-h-[680px] lg:pt-32"
    >
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(120deg,rgba(255,255,255,0.48),transparent_48%),linear-gradient(180deg,rgba(24,50,74,0.055),transparent_58%)]" />
      <div className="absolute right-[7%] top-28 -z-10 hidden h-80 w-px bg-graphite/10 lg:block" />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-10 lg:pb-20">
        <Reveal className="max-w-[700px]">
          <p className="eyebrow">Psicoterapia em Curitiba</p>
          <h1 className="mt-5 font-serif text-[clamp(3.05rem,6vw,5rem)] leading-[0.94] text-graphite">
            Você não precisa dar conta de tudo sozinho.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-charcoal/78 sm:text-xl sm:leading-9">
            A psicoterapia pode ser um espaço seguro para compreender o que pesa,
            reorganizar a vida e caminhar com mais clareza.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a className="btn btn-primary" href={contact.whatsapp} target="_blank" rel="noreferrer">
              Agendar conversa pelo WhatsApp
            </a>
            <a className="btn btn-secondary" href="#sobre">
              Conhecer o espaço
            </a>
          </div>
        </Reveal>

        <Reveal delay={90} className="w-full max-w-[500px] lg:justify-self-end">
          <div
            className="hero-visual"
            aria-label="Espaço reservado para futura foto do casal ou consultório"
          >
            <div className="hero-visual__grain" />
            <div className="hero-visual__shape hero-visual__shape--one" />
            <div className="hero-visual__shape hero-visual__shape--two" />
            <div className="hero-visual__line" />
            <div className="hero-visual__content">
              <span>Espaço para foto futura</span>
              <strong>Diego e Raika Mello</strong>
              <p>Um consultório construído para escuta, presença e cuidado.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
