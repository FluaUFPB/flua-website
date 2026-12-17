/**
 * Dados fictícios dos painéis de cada equipe do Ecossistema FLUA.
 * O que cada equipe faz no dia a dia ainda precisa ser confirmado com o FLUA.
 */
import type { EquipeId } from "@/content/site";

export type Perfil = EquipeId | "coordenacao";

export const PERFIS: { id: Perfil; nome: string; descricao: string }[] = [
  { id: "coordenacao", nome: "Coordenação", descricao: "Vê todas as equipes e gerencia acessos" },
  { id: "servico-escola", nome: "Serviço Escola FLUA", descricao: "Triagem, anamnese, vídeo e relatórios" },
  { id: "acolhe", nome: "FLUA Acolhe", descricao: "Encontros e acompanhamento das famílias" },
  { id: "comunica", nome: "FLUA Comunica", descricao: "Posts, site e materiais" },
  { id: "lab", nome: "FLUA Lab", descricao: "Pesquisas, amostras e publicações" },
];

export const nomePerfil = (p: Perfil) => PERFIS.find((x) => x.id === p)!.nome;

export type Kpi = { valor: string; rotulo: string };

export const kpis: Record<EquipeId, Kpi[]> = {
  "servico-escola": [
    { valor: "1", rotulo: "triagem nova" },
    { valor: "23", rotulo: "pacientes em atendimento" },
    { valor: "14", rotulo: "sessões esta semana" },
  ],
  acolhe: [
    { valor: "18", rotulo: "famílias acompanhadas" },
    { valor: "2", rotulo: "encontros este mês" },
    { valor: "5", rotulo: "inscrições novas" },
  ],
  comunica: [
    { valor: "9", rotulo: "posts planejados em janeiro" },
    { valor: "7", rotulo: "pendências de conteúdo no site" },
    { valor: "3", rotulo: "materiais em revisão" },
  ],
  lab: [
    { valor: "3", rotulo: "pesquisas ativas" },
    { valor: "46", rotulo: "amostras anonimizadas" },
    { valor: "2", rotulo: "artigos em andamento" },
  ],
};

export const encontrosAcolhe = [
  { data: "14/01", titulo: "Roda de conversa com pais de crianças de 2 a 6 anos", vagas: "8 de 12 vagas" },
  { data: "28/01", titulo: "Encontro de adultos que gaguejam", vagas: "5 de 10 vagas" },
];

export const inscricoesAcolhe = [
  { nome: "Família fictícia 1", encontro: "Roda de pais", quando: "Hoje" },
  { nome: "Família fictícia 2", encontro: "Roda de pais", quando: "Ontem" },
  { nome: "Participante fictício 3", encontro: "Encontro de adultos", quando: "15/12" },
];

export type StatusPost = "Ideia" | "Em produção" | "Revisão" | "Agendado";

export const postsComunica: { data: string; tema: string; formato: string; responsavel: string; status: StatusPost }[] = [
  { data: "08/01", tema: "Mitos e verdades sobre a gagueira", formato: "Carrossel", responsavel: "Integrante A", status: "Revisão" },
  { data: "15/01", tema: "Como falar com uma criança que gagueja", formato: "Reels", responsavel: "Integrante B", status: "Em produção" },
  { data: "22/01", tema: "Bastidores do FLUA Lab", formato: "Carrossel", responsavel: "Integrante C", status: "Ideia" },
  { data: "29/01", tema: "Retrospectiva dos 10 anos", formato: "Carrossel", responsavel: "Integrante A", status: "Ideia" },
];

/** Pendências reais do site (marcadas como "a receber" no código), para a equipe acompanhar. */
export const pendenciasSite = [
  "Texto da Dra. Débora sobre a teoria da fluência",
  "Números: extensionistas formados e pessoas atendidas",
  "Fotos e nomes da equipe atual",
  "Fotos das turmas anteriores",
  "Relatos autorizados de famílias e ex-extensionistas",
  "Marcos da história (2016 a 2026)",
  "E-mail e WhatsApp oficiais",
];

export const pesquisasLab = [
  { titulo: "Análise automática de disfluências com IA", fase: "Coleta", amostras: 46, cep: "A submeter" },
  { titulo: "Perfil da fluência em crianças de 3 a 6 anos", fase: "Análise", amostras: 31, cep: "Aprovado" },
  { titulo: "Impacto dos grupos de acolhimento na qualidade de vida", fase: "Projeto", amostras: 0, cep: "A submeter" },
];

export const pedidosAcesso = [
  { nome: "Fga. fictícia (externa)", detalhe: "CRFa fictício · Campina Grande", pede: "Serviço Escola" },
  { nome: "Estudante fictício", detalhe: "Graduação em Fonoaudiologia · UFPB", pede: "FLUA Comunica" },
];

export const membros: { nome: string; equipe: Perfil; papel: string }[] = [
  { nome: "Profa. Débora Vasconcelos Correia", equipe: "coordenacao", papel: "Coordenadora" },
  { nome: "Integrante A", equipe: "comunica", papel: "Extensionista" },
  { nome: "Integrante B", equipe: "comunica", papel: "Extensionista" },
  { nome: "Integrante C", equipe: "lab", papel: "Pesquisadora" },
  { nome: "Integrante D", equipe: "servico-escola", papel: "Extensionista" },
  { nome: "Integrante E", equipe: "servico-escola", papel: "Supervisora" },
  { nome: "Integrante F", equipe: "acolhe", papel: "Extensionista" },
];

export const atividade = [
  { quando: "há 10 min", equipe: "servico-escola" as Perfil, texto: "Nova triagem recebida pelo site" },
  { quando: "há 1 h", equipe: "lab" as Perfil, texto: "3 amostras anonimizadas adicionadas à base" },
  { quando: "ontem", equipe: "comunica" as Perfil, texto: "Post “Mitos e verdades” enviado para revisão" },
  { quando: "ontem", equipe: "acolhe" as Perfil, texto: "2 novas inscrições na roda de pais" },
  { quando: "15/12", equipe: "servico-escola" as Perfil, texto: "Relatório de fluência finalizado" },
];
