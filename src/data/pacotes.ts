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

/** Conteúdo completo do arquivo pacotes.json. */
export type PacotesConfig = {
  /** false = site mostra "Valores sob consulta" no lugar dos preços. */
  exibirPrecos: boolean;
  pacotes: PacoteData[];
};

export type PacoteCalculado = PacoteData & {
  porAula: number;
  economia: number;
  nota: string;
  mensagem: string;
};

/** Aceita também o formato antigo (só a lista), em que os preços eram sempre públicos. */
export function normalizarConfig(json: unknown): PacotesConfig {
  if (Array.isArray(json)) return { exibirPrecos: true, pacotes: json as PacoteData[] };
  const config = json as PacotesConfig;
  return { exibirPrecos: config.exibirPrecos === true, pacotes: config.pacotes };
}

export const PACOTES_CONFIG = normalizarConfig(pacotesJson);
export const EXIBIR_PRECOS = PACOTES_CONFIG.exibirPrecos;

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
export function calcularPacotes(pacotes: PacoteData[], exibirPrecos: boolean): PacoteCalculado[] {
  const avulsa = precoAvulsa(pacotes);
  return pacotes.map((p) => {
    const quantidade = Math.max(1, p.quantidade);
    const porAula = p.preco / quantidade;
    const economia = Math.max(0, Math.round((avulsa * quantidade - p.preco) * 100) / 100);
    const subtitulo = p.subtitulo?.trim() ?? "";
    let nota: string;
    if (exibirPrecos) {
      nota =
        subtitulo ||
        (economia > 0 ? `Economia de ${formatBRL(economia)}` : "Valor por aula sem desconto");
    } else {
      // Com os preços ocultos, a nota não pode revelar nenhum valor em R$
      nota =
        (!subtitulo.includes("R$") && subtitulo) ||
        (economia > 0 ? "Mais economia que na aula avulsa" : "Aulas no seu ritmo");
    }
    const nome = p.titulo.trim();
    const mensagem = !exibirPrecos
      ? `Olá Zélia! Vim pelo site e gostaria de saber o valor ${
          quantidade === 1 ? `da ${nome.replace(/^1\s+/, "")}` : `do ${nome}`
        }.`
      : quantidade === 1
        ? `Olá, Instrutora Zélia! Tenho interesse em 1 aula avulsa (${formatBRL(p.preco)}).`
        : `Olá, Instrutora Zélia! Tenho interesse no pacote de ${quantidade} aulas (${formatBRL(p.preco)}).`;
    return { ...p, porAula, economia, nota, mensagem };
  });
}

export const PACOTES = calcularPacotes(PACOTES_CONFIG.pacotes, EXIBIR_PRECOS);
export const AVULSA_PRECO = precoAvulsa(PACOTES_CONFIG.pacotes);
