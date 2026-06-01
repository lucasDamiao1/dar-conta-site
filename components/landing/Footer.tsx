import { contact } from "@/data/landing";

export function Footer() {
  return (
    <footer className="bg-graphite px-5 py-12 text-paper sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <span className="block font-serif text-3xl">Espaço DarConta</span>
          <span className="mt-2 block text-sm uppercase text-paper/50">
            Psicologia
          </span>
        </div>
        <div className="grid gap-8 text-sm leading-7 text-paper/68 sm:grid-cols-2">
          <div>
            <p>{contact.address}</p>
            <p className="mt-2">WhatsApp: {contact.phoneLabel}</p>
            <p>E-mail: {contact.email}</p>
          </div>
          <div>
            <p>Diego Mello - CRP a definir</p>
            <p>Raika Mello - CRP a definir</p>
            <p className="mt-4 text-xs leading-6 text-paper/48">
              Atendimento psicológico realizado por profissionais habilitados.
              As informações do site não substituem acompanhamento profissional
              individualizado.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
