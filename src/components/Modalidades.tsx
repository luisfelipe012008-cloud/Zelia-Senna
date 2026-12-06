import { MODALIDADES, whatsLink } from "../data";
import { ArrowRightIcon, CheckIcon, LayersIcon, RoadIcon, SteeringIcon } from "./Icons";

const ICONS = {
  primeira: SteeringIcon,
  adicao: LayersIcon,
  habilitados: RoadIcon,
} as const;

export function Modalidades() {
  return (
    <section id="modalidades" className="bg-mist py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">Modalidades de atendimento</span>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Uma aula pensada para o seu momento
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Seja a primeira habilitação ou a vontade de perder o medo de dirigir, o treinamento é
            feito no seu ritmo.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {MODALIDADES.map((m) => {
            const Icon = ICONS[m.id];
            return (
              <article
                key={m.id}
                className="group flex flex-col rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-royal/30 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-navy text-gold transition group-hover:bg-royal">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="rounded-full bg-royal-50 px-3 py-1 text-xs font-bold text-royal">
                    {m.tag}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-extrabold">{m.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{m.description}</p>
                <ul className="mt-5 space-y-2 text-sm font-medium text-slate-700">
                  {m.points.map((p) => (
                    <li key={p} className="flex items-center gap-2">
                      <CheckIcon className="h-4 w-4 shrink-0 text-whats" />
                      {p}
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsLink(m.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-bold text-royal hover:text-navy"
                >
                  Quero saber mais
                  <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-1" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
