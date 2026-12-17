/**
 * Dados 100% fictícios para o protótipo da área do fonoaudiólogo e da triagem.
 * Nenhum nome, idade ou número aqui corresponde a um paciente real.
 */

export type Prioridade = "alta" | "media" | "baixa";

export type TriagemRecebida = {
  id: string;
  nome: string;
  idade: string;
  quemPreencheu: string;
  cidade: string;
  recebidaEm: string;
  inicio: string;
  sinais: string[];
  prioridade: Prioridade;
  status: "Nova" | "Em análise" | "Agendada";
};

export const triagensRecebidas: TriagemRecebida[] = [
  {
    id: "t-104",
    nome: "Paciente fictício A",
    idade: "4 anos",
    quemPreencheu: "Mãe",
    cidade: "João Pessoa",
    recebidaEm: "16/12",
    inicio: "Há mais de 6 meses",
    sinais: ["Bloqueios", "Tensão no rosto", "Gagueira na família"],
    prioridade: "alta",
    status: "Nova",
  },
  {
    id: "t-103",
    nome: "Paciente fictício B",
    idade: "27 anos",
    quemPreencheu: "A própria pessoa",
    cidade: "Bayeux",
    recebidaEm: "15/12",
    inicio: "Desde a infância",
    sinais: ["Repetições de sílabas", "Evita falar ao telefone"],
    prioridade: "media",
    status: "Em análise",
  },
  {
    id: "t-102",
    nome: "Paciente fictício C",
    idade: "3 anos",
    quemPreencheu: "Pai",
    cidade: "Cabedelo",
    recebidaEm: "12/12",
    inicio: "Há menos de 6 meses",
    sinais: ["Repetições de palavras inteiras"],
    prioridade: "baixa",
    status: "Agendada",
  },
  {
    id: "t-101",
    nome: "Paciente fictício D",
    idade: "11 anos",
    quemPreencheu: "Mãe",
    cidade: "Santa Rita",
    recebidaEm: "10/12",
    inicio: "Há mais de 6 meses",
    sinais: ["Prolongamentos", "Incomoda a criança"],
    prioridade: "alta",
    status: "Agendada",
  },
];

export const PRIORIDADE_LABEL: Record<Prioridade, string> = {
  alta: "Prioridade alta",
  media: "Prioridade média",
  baixa: "Prioridade baixa",
};

export type Disfluencia = { tipo: string; grupo: "gaga" | "comum"; ocorrencias: number };

/** Relatório de exemplo sobre uma amostra fictícia de 200 sílabas fluentes. */
export const relatorioExemplo = {
  paciente: "Paciente fictício A",
  idade: "4 anos",
  data: "17/12/2026",
  amostra: "Fala espontânea (conversa sobre o fim de semana)",
  duracao: "3 min 12 s",
  silabas: 200,
  silabasPorMinuto: 112,
  palavrasPorMinuto: 64,
  disfluencias: [
    { tipo: "Repetição de sílaba", grupo: "gaga", ocorrencias: 7 },
    { tipo: "Repetição de som", grupo: "gaga", ocorrencias: 3 },
    { tipo: "Prolongamento", grupo: "gaga", ocorrencias: 4 },
    { tipo: "Bloqueio", grupo: "gaga", ocorrencias: 5 },
    { tipo: "Hesitação", grupo: "comum", ocorrencias: 4 },
    { tipo: "Interjeição", grupo: "comum", ocorrencias: 6 },
    { tipo: "Revisão", grupo: "comum", ocorrencias: 2 },
    { tipo: "Repetição de palavra", grupo: "comum", ocorrencias: 3 },
  ] satisfies Disfluencia[],
};

export type Trecho = { texto: string; tipo?: "rep" | "pro" | "blk" | "int" };

export const transcricaoExemplo: Trecho[] = [
  { texto: "A gente " },
  { texto: "fo-fo-foi", tipo: "rep" },
  { texto: " pra casa da minha vó e " },
  { texto: "éé", tipo: "int" },
  { texto: " lá tinha um " },
  { texto: "▮", tipo: "blk" },
  { texto: " cachorro bem grande. Ele " },
  { texto: "ssssempre", tipo: "pro" },
  { texto: " corre atrás da bola, e eu " },
  { texto: "jo-jo-jogo", tipo: "rep" },
  { texto: " pra ele pegar." },
];

export const TRECHO_ESTILO: Record<NonNullable<Trecho["tipo"]>, { cor: string; label: string }> = {
  rep: { cor: "bg-caribbean/40", label: "Repetição" },
  pro: { cor: "bg-meadow/35", label: "Prolongamento" },
  blk: { cor: "bg-seaweed text-white", label: "Bloqueio" },
  int: { cor: "bg-mint-strong", label: "Interjeição (comum)" },
};
