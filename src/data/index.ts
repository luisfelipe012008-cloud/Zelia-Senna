import { AVULSA_PRECO, EXIBIR_PRECOS, formatBRL } from "./pacotes";

export const WHATSAPP_NUMBER = "5531996336481";
export const WHATSAPP_DISPLAY = "(31) 99633-6481";
export const INSTAGRAM_URL = "https://www.instagram.com/zellia_sena/";
export const INSTAGRAM_HANDLE = "@zellia_sena";

export const IMAGES = {
  logo: "/images/logo-zelia.webp",
  carro: "/images/carro-zelia.jpg",
  cnh: "/images/cnh-do-brasil.png",
  instrutora: "/images/instrutora-zelia.jpg",
  aprovados: [
    "/images/aprovados/aluno-1.jpg",
    "/images/aprovados/aluno-2.jpg",
    "/images/aprovados/aluno-3.jpg",
    "/images/aprovados/aluno-4.jpg",
    "/images/aprovados/aluno-5.jpg",
    "/images/aprovados/aluno-6.jpg",
  ],
};

/** Monta o link do WhatsApp com mensagem pré-preenchida. */
export function whatsLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const MAIN_MESSAGE =
  "Olá, Instrutora Zélia! Gostaria de saber mais sobre as aulas de direção em Vespasiano e região.";

export const MODALIDADES = [
  {
    id: "primeira",
    tag: "Categoria B",
    title: "Sua Primeira Habilitação",
    description:
      "Preparação completa, passo a passo, para quem está tirando a CNH — com foco em controle de embreagem, baliza, conversão e segurança para o exame prático.",
    points: ["Controle de embreagem", "Baliza e conversões", "Preparação para o exame"],
    message:
      "Olá, Instrutora Zélia! Estou tirando minha primeira habilitação (Categoria B) e gostaria de saber mais sobre as aulas.",
  },
  {
    id: "adicao",
    tag: "Categoria B",
    title: "Adição de Categoria",
    description:
      "Aulas direcionadas para quem já possui habilitação em outra categoria e deseja dominar a condução de carro com agilidade e segurança.",
    points: ["Adaptação ao carro", "Técnica e agilidade", "Preparação para o exame"],
    message:
      "Olá, Instrutora Zélia! Já tenho habilitação em outra categoria e gostaria de fazer aulas para adição da Categoria B.",
  },
  {
    id: "habilitados",
    tag: "Já tenho CNH",
    title: "Aulas para Habilitados",
    description:
      "Treinamento personalizado para quem já tem CNH, mas sente insegurança ou medo de dirigir no trânsito do dia a dia, em ladeiras, estacionamentos e rodovias.",
    points: ["Perder o medo de dirigir", "Ladeiras e estacionamento", "Trânsito e rodovias"],
    message:
      "Olá, Instrutora Zélia! Já tenho CNH, mas sinto insegurança para dirigir e gostaria de saber mais sobre as aulas para habilitados.",
  },
] as const;

export const FAQ = [
  {
    q: "O carro possui duplo comando de segurança?",
    a: "Sim! O Fiat Mobi das aulas é equipado com duplo comando de freio e embreagem. Assim, a instrutora pode intervir sempre que necessário e você pratica com mais tranquilidade.",
  },
  {
    q: "Já sou habilitado(a) e tenho medo de dirigir, posso treinar no meu próprio carro?",
    a: "As aulas para habilitados são adaptadas ao seu ritmo, começando em vias tranquilas até o trânsito mais intenso. Se você prefere treinar no seu próprio carro, conte pelo WhatsApp para combinarmos a melhor forma.",
  },
  {
    q: "Quais regiões e bairros são atendidos?",
    a: "O atendimento é em Vespasiano, São José da Lapa, Lagoa Santa e região. O bairro e o ponto de encontro são combinados diretamente pelo WhatsApp.",
  },
  {
    q: "Como funcionam os horários e pacotes de aulas?",
    a: `Os horários são flexíveis e combinados pelo WhatsApp, conforme a disponibilidade. Você pode começar com 1 aula avulsa${EXIBIR_PRECOS ? ` por ${formatBRL(AVULSA_PRECO)}` : ""} para conhecer a didática ou escolher um pacote de 5, 10 ou 20 aulas.`,
  },
];
export * from "./pacotes";
