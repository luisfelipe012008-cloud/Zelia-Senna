import pacotesJson from "./pacotes.json";

/** Formato salvo em src/data/pacotes.json (editado pelo painel /admin). */
export type PacoteData = {
  id: string;
  titulo: string;
  /** Texto opcional exibido no card; se vazio, mostra a economia calculada. */
  subtitulo?: string;
  quantidade: number;
  preco: number;
  destaque?: boolean;
};

export type PacoteCalculado = PacoteData & {
  porAula: number;
  economia: number;
  nota: string;
  mensagem: string;
};

export const PACOTES_DATA = pacotesJson as PacoteData[];

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

/** Ex.: 1300 → "R$ 1.300,00" (com espaço normal, para mensagens e textos). */
export function formatBRL(valor: number) {
  return brl.format(valor).replace(/ /g, " ");
}

/** Preço de referência da aula avulsa (pacote com quantidade 1). */
export function precoAvulsa(pacotes: PacoteData[]) {
  const avulsa = pacotes.find((p) => p.quantidade === 1);
  return avulsa?.preco ?? 0;
}

/** Calcula valor por aula, economia, texto de destaque e mensagem do WhatsApp. */
export function calcularPacotes(pacotes: PacoteData[]): PacoteCalculado[] {
  const avulsa = precoAvulsa(pacotes);
  return pacotes.map((p) => {
    const quantidade = Math.max(1, p.quantidade);
    const porAula = p.preco / quantidade;
    const economia = Math.max(0, Math.round((avulsa * quantidade - p.preco) * 100) / 100);
    const nota =
      p.subtitulo?.trim() ||
      (economia > 0 ? `Economia de ${formatBRL(economia)}` : "Valor por aula sem desconto");
    const mensagem =
      quantidade === 1
        ? `Olá, Instrutora Zélia! Tenho interesse em 1 aula avulsa (${formatBRL(p.preco)}).`
        : `Olá, Instrutora Zélia! Tenho interesse no pacote de ${quantidade} aulas (${formatBRL(p.preco)}).`;
    return { ...p, porAula, economia, nota, mensagem };
  });
}

export const PACOTES = calcularPacotes(PACOTES_DATA);
export const AVULSA_PRECO = precoAvulsa(PACOTES_DATA);
