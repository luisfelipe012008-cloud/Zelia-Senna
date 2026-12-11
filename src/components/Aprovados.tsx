import { IMAGES, MAIN_MESSAGE, whatsLink } from "../data";
import { WhatsAppIcon } from "./Icons";

export function Aprovados() {
  return (
    <section id="aprovados" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">Alunos aprovados</span>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Conquistas que dão orgulho</h2>
          <p className="mt-4 text-lg text-slate-600">
            Alguns dos alunos que treinaram com a Zélia e saíram do exame prático com o resultado
            em mãos.
          </p>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {IMAGES.aprovados.map((src, i) => (
            <li
              key={src}
              className={`group relative overflow-hidden rounded-3xl bg-mist shadow-sm ring-1 ring-slate-200/70 ${
                i % 3 === 1 ? "lg:translate-y-6" : ""
              }`}
            >
              <img
                src={src}
                alt="Aluno aprovado ao lado da Instrutora Zélia Senna"
                loading="lazy"
                decoding="async"
                width={960}
                height={1280}
                className="aspect-[3/4] h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-navy shadow">
                <span className="h-2 w-2 rounded-full bg-whats" />
                Aprovado(a)
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-16 text-center">
          <a href={whatsLink(MAIN_MESSAGE)} target="_blank" rel="noopener noreferrer" className="btn-whats">
            <WhatsAppIcon className="h-5 w-5" />
            Quero ser o próximo aprovado
          </a>
        </div>
      </div>
    </section>
  );
}
