import { useEffect, useState } from "react";
import { IMAGES, MAIN_MESSAGE, whatsLink } from "../data";
import { CloseIcon, MenuIcon, WhatsAppIcon } from "./Icons";
import { Monogram, SmartImage } from "./SmartImage";

const LINKS = [
  { href: "#modalidades", label: "Modalidades" },
  { href: "#pacotes", label: "Pacotes" },
  { href: "#veiculo", label: "O Veículo" },
  { href: "#aprovados", label: "Aprovados" },
  { href: "#duvidas", label: "Dúvidas" },
];

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span className="flex h-12 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
        <SmartImage
          sources={[IMAGES.logo]}
          alt="Logomarca Instrutora Zélia Senna"
          loading="eager"
          className="h-full w-full scale-[1.12] object-contain"
          fallback={<Monogram className="h-12 w-12 text-sm" />}
        />
      </span>
      <span className="leading-tight">
        <span className={`block text-base font-extrabold ${light ? "text-white" : "text-navy"}`}>
          Zélia Senna
        </span>
        <span className={`block text-xs font-medium ${light ? "text-white/70" : "text-slate-500"}`}>
          Instrutora Autônoma
        </span>
      </span>
    </span>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled || open
          ? "border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur"
          : "bg-white/80 backdrop-blur-sm"
      }`}
    >
      <nav className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#inicio" aria-label="Zélia Senna — início" onClick={() => setOpen(false)}>
          <Brand />
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-semibold text-slate-600 transition hover:text-royal"
            >
              {l.label}
            </a>
          ))}
          <a
            href={whatsLink(MAIN_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-whats px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-whats/25 transition hover:bg-whats-dark"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Agendar no WhatsApp
          </a>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-navy lg:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-100 bg-white px-4 pt-2 pb-5 lg:hidden">
          <ul className="flex flex-col">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-2 py-3 font-semibold text-navy hover:bg-mist"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={whatsLink(MAIN_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whats mt-3 w-full"
            onClick={() => setOpen(false)}
          >
            <WhatsAppIcon className="h-5 w-5" />
            Agendar no WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
