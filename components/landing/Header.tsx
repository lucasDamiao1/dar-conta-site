"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { contact, navLinks } from "@/data/landing";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`site-header ${
        scrolled || open
          ? "site-header--solid"
          : "site-header--transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-[4.5rem] lg:px-10">
        <a
          href="#inicio"
          className="block shrink-0"
          aria-label="Espaço DarConta - início"
        >
          <Image
            src="/brand/logoMenuTransparent.png"
            alt="Espaço DarConta - Consultório de Psicologia"
            width={1100}
            height={347}
            className="h-auto w-[160px] sm:w-[178px] lg:w-[190px]"
            priority
          />
        </a>

        <nav className="hidden items-center gap-7 text-[0.82rem] text-charcoal/82 lg:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition hover:text-inkblue"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a className="btn btn-primary" href={contact.whatsapp} target="_blank" rel="noreferrer">
            Agendar conversa
          </a>
        </div>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-full border border-graphite/15 bg-porcelain text-graphite lg:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((current) => !current)}
        >
          <span className="relative block h-3.5 w-5">
            <span
              className={`absolute left-0 top-0 h-px w-5 bg-current transition ${
                open ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[7px] h-px w-5 bg-current transition ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 h-px w-5 bg-current transition ${
                open ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      <div
        className={`border-t border-graphite/10 bg-porcelain px-5 py-5 shadow-soft transition lg:hidden ${
          open ? "block" : "hidden"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl flex-col gap-3 text-base text-charcoal">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            className="btn btn-primary mt-2 w-full justify-center"
            href={contact.whatsapp}
            target="_blank"
            rel="noreferrer"
          >
            Agendar conversa
          </a>
        </nav>
      </div>
    </header>
  );
}
