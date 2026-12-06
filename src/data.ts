export const WHATSAPP_NUMBER = "5531996336481";
export const WHATSAPP_DISPLAY = "(31) 99633-6481";
export const INSTAGRAM_URL = "https://www.instagram.com/zellia_sena/";
export const INSTAGRAM_HANDLE = "@zellia_sena";

export const IMAGES = {
  logo: "/images/logo-zelia.webp",
  carro: "/images/carro-zelia.jpg",
  instrutora: "/images/instrutora-zelia.jpg",
  aprovados: [
    "/images/aprovados/aluno-1.jpg",
    "/images/aprovados/aluno-2.jpg",
    "/images/aprovados/aluno-3.jpg",
    "/images/aprovados/aluno-4.jpg",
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

export type Pacote = {
  id: string;
  name: string;
  aulas: number;
  price: string;
  perClass: string;
  note: string;
  featured?: boolean;
  message: string;
};

export const PACOTES: Pacote[] = [
  {
    id: "avulsa",
    name: "1 Aula Avulsa",
    aulas: 1,
    price: "R$ 85,00",
    perClass: "R$ 85,00 por aula",
    note: "Ideal para avaliação inicial ou treino pontual",
    message: "Olá, Instrutora Zélia! Tenho interesse em 1 aula avulsa (R$ 85,00).",
  },
  {
    id: "5",
    name: "Pacote 5 Aulas",
    aulas: 5,
    price: "R$ 400,00",
    perClass: "R$ 80,00 por aula",
    note: "Economia de R$ 25,00",
    message: "Olá, Instrutora Zélia! Tenho interesse no pacote de 5 aulas (R$ 400,00).",
  },
  {
    id: "10",
    name: "Pacote 10 Aulas",
    aulas: 10,
    price: "R$ 700,00",
    perClass: "R$ 70,00 por aula",
    note: "Economia de R$ 150,00",
    featured: true,
    message: "Olá, Instrutora Zélia! Tenho interesse no pacote de 10 aulas (R$ 700,00).",
  },
  {
    id: "20",
    name: "Pacote 20 Aulas",
    aulas: 20,
    price: "R$ 1.300,00",
    perClass: "R$ 65,00 por aula",
    note: "Economia de R$ 400,00",
    message: "Olá, Instrutora Zélia! Tenho interesse no pacote de 20 aulas (R$ 1.300,00).",
  },
];

export const FAQ = [
  {
    q: "Quais cidades e bairros você atende?",
    a: "Atendo Vespasiano e região metropolitana. O ponto de encontro para a aula é combinado diretamente pelo WhatsApp, de acordo com a sua localização e a sua conveniência.",
  },
  {
    q: "Já tenho CNH mas tenho medo de dirigir, as aulas servem para mim?",
    a: "Sim! O treinamento para habilitados é adaptado ao ritmo de cada aluno. Começamos em vias tranquilas e, conforme a sua confiança cresce, avançamos para o trânsito mais intenso, ladeiras, estacionamentos e rodovias.",
  },
  {
    q: "Como funciona o agendamento dos horários?",
    a: "Os horários são flexíveis e combinados diretamente pelo WhatsApp, conforme a sua disponibilidade.",
  },
  {
    q: "Posso começar com 1 aula avulsa antes de fechar um pacote?",
    a: "Sim! Você pode agendar 1 aula avulsa por R$ 85,00 para conhecer a didática e, depois, migrar para um dos pacotes com desconto.",
  },
];
