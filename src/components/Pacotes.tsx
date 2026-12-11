import { EXIBIR_PRECOS, PACOTES, formatBRL, whatsLink } from "../data";
import { CheckIcon, WhatsAppIcon } from "./Icons";

export function Pacotes() {
  return (
    <section id="pacotes" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">Pacotes e valores</span>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Investimento e Pacotes de Aulas
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Escolha o plano ideal para o seu momento — seu futuro no trânsito começa aqui!
          </p>
        </div>

        <div className="mt-14 grid gap-6 gap-y-8 sm:grid-cols-2 xl:grid-cols-4 xl:items-stretch">
          {PACOTES.map((p) => (
            <article
              key={p.id}
              className={`relative flex flex-col rounded-3xl p-7 transition ${
                p.destaque
                  ? "bg-navy text-white shadow-2xl shadow-navy/30 ring-2 ring-gold xl:-my-4 xl:py-11"
                  : "border border-slate-200 bg-white shadow-sm hover:-translate-y-1 hover:shadow-lg"
              }`}
            >
              {p.destaque && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gold px-4 py-1 text-xs font-extrabold tracking-wide whitespace-nowrap text-navy uppercase shadow">
                  ★ Mais Procurado
                </span>
              )}

              <h3 className={`text-lg font-extrabold ${p.destaque ? "text-white" : ""}`}>{p.titulo}</h3>
              <p className={`mt-1 text-sm ${p.destaque ? "text-white/70" : "text-slate-500"}`}>
                {p.quantidade === 1 ? "1 aula prática" : `${p.quantidade} aulas práticas`}
              </p>

              {EXIBIR_PRECOS ? (
                <>
                  <p className={`mt-6 text-[2.1rem] leading-none font-extrabold tracking-tight ${p.destaque ? "text-white" : "text-navy"}`}>
                    {formatBRL(p.preco)}
                  </p>
                  <p className={`mt-2 text-sm font-semibold ${p.destaque ? "text-gold" : "text-royal"}`}>
                    {formatBRL(p.porAula)} por aula
                  </p>
                </>
              ) : (
                <p
                  className={`mt-6 self-start rounded-full border px-3.5 py-1.5 text-sm font-semibold ${
                    p.destaque ? "border-gold/50 text-gold" : "border-royal/20 bg-royal-50 text-royal"
                  }`}
                >
                  Valores sob consulta
                </p>
              )}

              <p
                className={`mt-5 mb-7 flex items-start gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold ${
                  p.destaque ? "bg-white/10 text-white" : "bg-mist text-slate-700"
                }`}
              >
                <CheckIcon className={`mt-0.5 h-4 w-4 shrink-0 ${p.destaque ? "text-gold" : "text-whats"}`} />
                {p.nota}
              </p>

              <a
                href={whatsLink(p.mensagem)}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-auto inline-flex w-full items-center justify-center gap-2 rounded-full ${EXIBIR_PRECOS ? "px-5" : "px-3 text-sm"} py-3 font-bold transition ${
                  p.destaque
                    ? "bg-whats text-white shadow-lg shadow-black/20 hover:bg-whats-dark"
                    : "border-2 border-whats text-[#128C4A] hover:bg-whats hover:text-white"
                }`}
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                {EXIBIR_PRECOS ? "Escolher este pacote" : "Consultar valor no WhatsApp"}
              </a>
            </article>
          ))}
        </div>

        <p className="mt-12 text-center text-sm text-slate-500">
          Ainda em dúvida? Comece com 1 aula avulsa para conhecer a didática e depois migre para um
          pacote com desconto.
        </p>
      </div>
    </section>
  );
}
