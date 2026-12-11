import { IMAGES, whatsLink } from "../data";
import { BookIcon, CarIcon, CheckIcon, ClockIcon, HeartIcon, ShieldIcon, WhatsAppIcon } from "./Icons";
import { SmartImage } from "./SmartImage";

const PILARES = [
  {
    icon: ClockIcon,
    title: "Pontualidade",
    text: "Seu tempo é valioso. Cada aula começa e termina no horário combinado.",
  },
  {
    icon: BookIcon,
    title: "Didática",
    text: "Explicações claras e calmas, passo a passo, respeitando o seu ritmo de aprendizado.",
  },
  {
    icon: HeartIcon,
    title: "Respeito",
    text: "Um ambiente acolhedor, sem pressão, para você aprender com tranquilidade.",
  },
  {
    icon: ShieldIcon,
    title: "Segurança & Responsabilidade",
    text: "Conduzindo sonhos, gerando confiança.",
  },
];

const CREDENCIAIS = [
  {
    icon: BookIcon,
    title: "Formação pelo CENTEC",
    text: "Curso de Formação de Instrutor de Trânsito, 180 horas/aula, concluído em 2017",
  },
  {
    icon: ShieldIcon,
    title: "Veículo com duplo comando",
    text: "Freio e embreagem também do lado da instrutora, para mais segurança",
  },
];

const VEICULO_ITENS = [
  "Fiat Mobi identificado para aulas práticas",
  "Duplo comando de freio e embreagem",
  "Carro compacto, ideal para aprender baliza e manobras",
  "Ambiente confortável para você ganhar confiança",
];

export function Sobre() {
  return (
    <section id="sobre" className="bg-mist py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">Sobre a instrutora</span>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Os pilares da Zélia Senna
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Aprender a dirigir é um passo importante. Por isso, cada aula é conduzida com calma,
            atenção e compromisso com a sua evolução.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILARES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/20 text-navy">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-extrabold">{title}</h3>
              <p className={`mt-2 leading-relaxed text-slate-600 ${title.startsWith("Segurança") ? "italic" : ""}`}>
                {title.startsWith("Segurança") ? `“${text}”` : text}
              </p>
            </div>
          ))}
        </div>

        {/* Credenciais */}
        <ul className="mt-5 grid gap-5 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm md:grid-cols-2">
          {CREDENCIAIS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-start gap-4">
              <Icon className="mt-0.5 h-6 w-6 shrink-0 text-royal" />
              <div>
                <p className="font-extrabold text-navy">{title}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{text}</p>
              </div>
            </li>
          ))}
        </ul>

        {/* O Veículo */}
        <div
          id="veiculo"
          className="mt-20 grid scroll-mt-24 overflow-hidden rounded-3xl bg-white shadow-xl shadow-slate-900/10 ring-1 ring-slate-200/70 lg:grid-cols-12"
        >
          <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 lg:col-span-7 lg:aspect-auto lg:min-h-[24rem]">
            <img
              src={IMAGES.carro}
              alt=""
              aria-hidden
              loading="lazy"
              className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl"
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
            <SmartImage
              sources={[IMAGES.carro]}
              alt="Fiat Mobi branco identificado com o adesivo Auto Escola, CNH do Brasil e Instrutora Autônoma Zélia Senna"
              className="absolute inset-0 h-full w-full object-contain object-center"
              fallback={
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-navy to-royal p-8 text-center text-white">
                  <CarIcon className="h-24 w-24 text-gold" strokeWidth={1.4} />
                  <p className="text-xl font-extrabold">Fiat Mobi</p>
                  <p className="text-sm text-white/70">Veículo identificado para aulas práticas</p>
                </div>
              }
            />
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-5 lg:p-10">
            <span className="section-eyebrow">
              <CarIcon className="h-4 w-4" /> O Veículo
            </span>
            <h3 className="mt-3 text-3xl font-extrabold">Aulas em um Fiat Mobi preparado para você</h3>
            <p className="mt-4 leading-relaxed text-slate-600">
              As aulas práticas acontecem em um <strong className="text-navy">Fiat Mobi</strong>{" "}
              devidamente identificado e preparado para o ensino — um carro compacto, fácil de
              manobrar e perfeito para quem está aprendendo ou retomando a confiança ao volante.
            </p>
            <ul className="mt-6 space-y-3">
              {VEICULO_ITENS.map((item) => (
                <li key={item} className="flex items-start gap-3 font-medium text-slate-700">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-whats/15 text-whats">
                    <CheckIcon className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <a
              href={whatsLink("Olá, Instrutora Zélia! Gostaria de agendar uma aula de direção.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whats mt-8 self-start"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Agendar uma aula
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
