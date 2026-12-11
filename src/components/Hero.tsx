import { IMAGES, MAIN_MESSAGE, whatsLink } from "../data";
import { ArrowRightIcon, ClockIcon, HeartIcon, MapPinIcon, ShieldIcon, WhatsAppIcon } from "./Icons";
import { CnhBadge } from "./CnhBadge";
import { Monogram, SmartImage } from "./SmartImage";

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-white pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24">
      {/* Fundo decorativo */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -right-32 h-[28rem] w-[28rem] rounded-full bg-royal/8 blur-3xl" />
        <div className="absolute -bottom-40 -left-24 h-[22rem] w-[22rem] rounded-full bg-gold/15 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white py-1.5 pr-4 pl-2 text-xs font-bold text-navy shadow-sm sm:text-sm">
            <CnhBadge />
            <span className="h-5 w-px bg-slate-200" aria-hidden />
            Atendimento em Vespasiano e Região
          </span>

          <h1 className="mt-6 text-4xl leading-[1.1] font-extrabold sm:text-5xl lg:text-[3.6rem]">
            Mais confiança e <span className="text-royal">segurança</span> ao volante!
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-slate-600 lg:mx-0">
            Aulas práticas de direção com didática calma, pontualidade e respeito. Do primeiro
            contato com o carro à conquista da sua independência no trânsito.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
            <a
              href={whatsLink(MAIN_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whats text-base sm:text-lg"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Agendar minha aula no WhatsApp
            </a>
            <a href="#pacotes" className="btn-outline">
              Ver valores e pacotes
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>

          <ul className="mt-9 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-semibold text-slate-600 lg:justify-start">
            <li className="flex items-center gap-2">
              <ClockIcon className="h-5 w-5 text-royal" /> Horários flexíveis
            </li>
            <li className="flex items-center gap-2">
              <HeartIcon className="h-5 w-5 text-royal" /> Didática acolhedora
            </li>
            <li className="flex items-center gap-2">
              <ShieldIcon className="h-5 w-5 text-royal" /> Carro identificado
            </li>
          </ul>
        </div>

        {/* Área visual */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border-4 border-white bg-slate-100 shadow-xl shadow-slate-900/10">
            <SmartImage
              sources={[IMAGES.aprovados[5], IMAGES.aprovados[2]]}
              alt="Instrutora Zélia Senna ao lado de um aluno aprovado"
              loading="eager"
              className="h-full w-full object-cover object-top"
              fallback={
                <div className="flex h-full flex-col items-center justify-center gap-5 bg-gradient-to-br from-navy to-royal p-8 text-center text-white">
                  <Monogram className="h-36 w-36 text-5xl" />
                  <div>
                    <p className="text-2xl font-extrabold">Zélia Senna</p>
                    <p className="text-white/75">Instrutora Autônoma de Direção</p>
                  </div>
                </div>
              }
            />
            <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-lg shadow-slate-900/10">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-royal-50 text-royal">
              <MapPinIcon className="h-5 w-5" />
            </span>
            <span className="text-left leading-tight">
              <span className="block text-sm font-extrabold text-navy">Vespasiano - MG</span>
              <span className="block text-xs text-slate-500">e região metropolitana</span>
            </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
