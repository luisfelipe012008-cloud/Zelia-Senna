import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  MAIN_MESSAGE,
  WHATSAPP_DISPLAY,
  whatsLink,
} from "../data";
import { IMAGES } from "../data";
import { InstagramIcon, MapPinIcon, WhatsAppIcon } from "./Icons";
import { SmartImage } from "./SmartImage";
import { Brand } from "./Navbar";

export function CtaFinal() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white lg:py-24">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-royal/40 blur-3xl" />
        <div className="absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold tracking-wide text-gold uppercase">
          Conduzindo sonhos, gerando confiança
        </span>
        <h2 className="mt-5 text-3xl font-extrabold text-white sm:text-5xl">
          Seu sucesso no trânsito começa aqui!
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-white/75">
          Mande uma mensagem, tire suas dúvidas e agende sua aula em Vespasiano e região.
        </p>
        <a
          href={whatsLink(MAIN_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whats mt-9 px-8 py-4 text-lg shadow-black/30"
        >
          <WhatsAppIcon className="h-6 w-6" />
          Agendar minha aula no WhatsApp
        </a>
      </div>
      <div className="road-pattern absolute inset-x-0 bottom-0 h-1.5 opacity-80" aria-hidden />
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#061a2e] pt-14 pb-24 text-white/80 sm:pb-14">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-3">
        <div>
          <span className="inline-block rounded-2xl bg-white px-4 py-2">
            <SmartImage
              sources={[IMAGES.logo]}
              alt="Logomarca Zélia Senna — Instrutora Autônoma"
              className="h-24 w-auto"
              fallback={<Brand />}
            />
          </span>
          <p className="mt-4 text-base font-extrabold text-white">Instrutora Autônoma Zélia Senna</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/60">
            Aulas práticas de direção (Categoria B) com calma,
            pontualidade e respeito.
          </p>
        </div>

        <div>
          <p className="text-sm font-bold tracking-wider text-white uppercase">Atendimento</p>
          <p className="mt-4 flex items-start gap-2 text-sm">
            <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
            Vespasiano - MG e região metropolitana
          </p>
        </div>

        <div>
          <p className="text-sm font-bold tracking-wider text-white uppercase">Contato</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a
                href={whatsLink(MAIN_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-whats"
              >
                <WhatsAppIcon className="h-4 w-4 text-whats" />
                {WHATSAPP_DISPLAY}
              </a>
            </li>
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-gold"
              >
                <InstagramIcon className="h-4 w-4 text-gold" />
                {INSTAGRAM_HANDLE}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-6xl border-t border-white/10 px-4 pt-6 text-center text-xs text-white/50 sm:px-6">
        © {new Date().getFullYear()} Instrutora Autônoma Zélia Senna • Vespasiano - MG
      </div>
    </footer>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsLink(MAIN_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar no WhatsApp"
      className="fixed right-4 bottom-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-whats text-white shadow-xl shadow-black/20 ring-4 ring-white/70 transition hover:scale-105 hover:bg-whats-dark sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
