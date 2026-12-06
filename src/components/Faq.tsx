import { useId, useState } from "react";
import { FAQ, MAIN_MESSAGE, whatsLink } from "../data";
import { ChevronDownIcon } from "./Icons";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();

  return (
    <section id="duvidas" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <span className="section-eyebrow">Dúvidas frequentes</span>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Perguntas Frequentes</h2>
        </div>

        <div className="mt-12 space-y-3">
          {FAQ.map((item, i) => {
            const isOpen = open === i;
            const panelId = `${uid}-panel-${i}`;
            const btnId = `${uid}-btn-${i}`;
            return (
              <div
                key={item.q}
                className={`rounded-2xl border transition ${
                  isOpen ? "border-royal/30 bg-royal-50/50 shadow-sm" : "border-slate-200 bg-white"
                }`}
              >
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-bold text-navy sm:px-6"
                  >
                    {item.q}
                    <ChevronDownIcon
                      className={`h-5 w-5 shrink-0 text-royal transition-transform ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 leading-relaxed text-slate-600 sm:px-6">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-10 text-center text-slate-600">
          Não encontrou sua dúvida?{" "}
          <a
            href={whatsLink(MAIN_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-royal underline-offset-4 hover:underline"
          >
            Fale comigo no WhatsApp
          </a>
        </p>
      </div>
    </section>
  );
}
