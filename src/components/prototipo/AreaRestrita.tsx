"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { Anamnese } from "./Anamnese";
import { Botao, Campo } from "./Campos";
import { PRIORIDADE_LABEL, triagensRecebidas, type Prioridade } from "./dados";
import { EnviarVideo } from "./EnviarVideo";
import { Relatorio } from "./Relatorio";
import type { EquipeId } from "@/content/site";
import { kpis, nomePerfil, PERFIS, type Perfil } from "./dadosEquipes";
import { Kpis, Membros, PainelAcolhe, PainelComunica, PainelCoordenacao, PainelLab } from "./Paineis";

type Aba = "inicio" | "triagens" | "anamnese" | "video" | "relatorio";

const ABAS: { id: Aba; label: string }[] = [
  { id: "inicio", label: "Início" },
  { id: "triagens", label: "Triagens" },
  { id: "anamnese", label: "Anamnese" },
  { id: "video", label: "Enviar vídeo" },
  { id: "relatorio", label: "Relatórios" },
];

type Tela = EquipeId | "visao-geral" | "membros";

/** Protótipo da área restrita: login de mentira, um painel por equipe e o painel da coordenação, que vê tudo. */
export function AreaRestrita() {
  const [perfil, setPerfil] = useState<Perfil | null>(null);
  const [tela, setTela] = useState<Tela>("visao-geral");

  if (!perfil)
    return (
      <Login
        onEntrar={(p) => {
          setPerfil(p);
          setTela(p === "coordenacao" ? "visao-geral" : p);
        }}
      />
    );

  const menu: { id: Tela; label: string }[] =
    perfil === "coordenacao"
      ? [
          { id: "visao-geral", label: "Visão geral" },
          ...(["servico-escola", "acolhe", "comunica", "lab"] as EquipeId[]).map((e) => ({ id: e, label: nomePerfil(e) })),
          { id: "membros", label: "Membros e acessos" },
        ]
      : [{ id: perfil, label: nomePerfil(perfil) }];

  return (
    <div className="grid gap-6 lg:grid-cols-[15rem_1fr]">
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-card bg-seaweed p-5 text-white">
          <p className="text-sm text-white/70">Olá,</p>
          <p className="font-bold">{perfil === "coordenacao" ? "Coordenação" : "Integrante fictício"}</p>
          <p className="text-xs text-white/70">{perfil === "coordenacao" ? "Acesso a todas as equipes" : nomePerfil(perfil)}</p>
        </div>
        <nav aria-label="Área restrita" className="mt-3 flex gap-1 overflow-x-auto lg:flex-col">
          {menu.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setTela(m.id)}
              aria-current={tela === m.id ? "page" : undefined}
              className={`shrink-0 rounded-full px-4 py-2.5 text-left text-sm font-semibold transition-colors ${
                tela === m.id ? "bg-mint-strong text-seaweed" : "text-ink-soft hover:bg-mint"
              }`}
            >
              {m.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPerfil(null)}
            className="shrink-0 rounded-full px-4 py-2.5 text-left text-sm text-ink-soft/70 hover:bg-mint"
          >
            Sair
          </button>
        </nav>
      </aside>

      <div className="min-w-0">
        {tela === "visao-geral" && <PainelCoordenacao abrir={setTela} />}
        {tela === "membros" && <Membros />}
        {tela === "servico-escola" && <ServicoEscola />}
        {tela === "acolhe" && <PainelAcolhe />}
        {tela === "comunica" && <PainelComunica />}
        {tela === "lab" && <PainelLab />}
      </div>
    </div>
  );
}

/** Painel do Serviço Escola: as etapas do atendimento em abas. */
function ServicoEscola() {
  const [aba, setAba] = useState<Aba>("inicio");
  return (
    <div className="grid gap-6">
      <nav aria-label="Serviço Escola" className="flex gap-1 overflow-x-auto rounded-full bg-white p-1.5 shadow-sm">
        {ABAS.map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => setAba(a.id)}
            aria-current={aba === a.id ? "page" : undefined}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              aba === a.id ? "bg-seaweed text-white" : "text-ink-soft hover:bg-mint"
            }`}
          >
            {a.label}
            {a.id === "triagens" && (
              <span className="ml-2 rounded-full bg-caribbean px-2 py-0.5 text-xs text-ink">
                {triagensRecebidas.filter((t) => t.status === "Nova").length}
              </span>
            )}
          </button>
        ))}
      </nav>
      {aba === "inicio" && <Inicio irPara={setAba} />}
      {aba === "triagens" && <Triagens irPara={setAba} />}
      {aba === "anamnese" && <Anamnese />}
      {aba === "video" && <EnviarVideo onPronto={() => setAba("relatorio")} />}
      {aba === "relatorio" && <Relatorio />}
    </div>
  );
}

function Login({ onEntrar }: { onEntrar: (p: Perfil) => void }) {
  const [perfil, setPerfil] = useState<Perfil>("coordenacao");
  return (
    <div className="mx-auto grid max-w-4xl overflow-hidden rounded-frame border border-ink/10 bg-white shadow-[0_24px_60px_-40px_rgba(0,126,141,0.45)] md:grid-cols-2">
      <div className="hidden flex-col justify-between bg-seaweed p-10 text-white md:flex">
        <Logo tone="white" className="w-32" />
        <div>
          <p className="text-2xl font-bold">O espaço de trabalho do Ecossistema FLUA.</p>
          <p className="mt-3 font-light text-white/80">
            Serviço Escola, Acolhe, Comunica e Lab: cada equipe com o seu painel.
          </p>
        </div>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onEntrar(perfil);
        }}
        className="grid gap-5 p-8 md:p-10"
      >
        <div>
          <p className="eyebrow">Área restrita FLUA</p>
          <h2 className="mt-2 text-2xl font-bold">Entrar</h2>
        </div>
        <Campo label="E-mail" type="email" placeholder="voce@exemplo.com" />
        <Campo label="Senha" type="password" placeholder="••••••••" />
        <Botao type="submit">Entrar</Botao>
        <button
          type="button"
          onClick={() => onEntrar(perfil)}
          className="rounded-full border border-ink/15 px-6 py-3 font-semibold text-ink transition-colors hover:border-seaweed/60"
        >
          Entrar com conta Google
        </button>
        <p className="text-sm text-ink-soft">
          As contas são criadas pela coordenação do FLUA. Não tem acesso?{" "}
          <span className="font-semibold text-seaweed">Pedir acesso</span>
        </p>
        <fieldset className="rounded-2xl bg-mint p-4">
          <legend className="sr-only">Perfil da demonstração</legend>
          <p className="text-xs font-bold tracking-widest text-seaweed uppercase">Protótipo: entrar como</p>
          <div className="mt-3 grid gap-2">
            {PERFIS.map((p) => (
              <label key={p.id} className="flex cursor-pointer items-start gap-3 text-sm">
                <input
                  type="radio"
                  name="perfil"
                  checked={perfil === p.id}
                  onChange={() => setPerfil(p.id)}
                  className="mt-1 accent-seaweed"
                />
                <span>
                  <span className="font-semibold text-ink">{p.nome}</span>
                  <span className="block text-xs text-ink-soft">{p.descricao}</span>
                </span>
              </label>
            ))}
          </div>
          <p className="mt-3 text-xs text-ink-soft">Qualquer e-mail e senha entram. No sistema real, o perfil vem da conta.</p>
        </fieldset>
      </form>
    </div>
  );
}

function Inicio({ irPara }: { irPara: (a: Aba) => void }) {
  const novas = triagensRecebidas.filter((t) => t.status === "Nova").length;
  const cards: { aba: Aba; titulo: string; texto: string }[] = [
    { aba: "triagens", titulo: "Triagens recebidas", texto: `${novas} nova(s) vinda(s) do site, ordenadas por prioridade.` },
    { aba: "anamnese", titulo: "Anamnese", texto: "Ficha do paciente preenchida durante a primeira consulta." },
    { aba: "video", titulo: "Enviar vídeo", texto: "Grave ou envie um vídeo e receba a análise das disfluências." },
    { aba: "relatorio", titulo: "Relatórios", texto: "Tipos e porcentagens de disfluência, prontos para imprimir." },
  ];
  return (
    <div>
      <p className="eyebrow">Serviço Escola FLUA</p>
      <h2 className="mt-2 text-2xl font-bold md:text-3xl">O que você quer fazer hoje?</h2>
      <div className="mt-6">
        <Kpis itens={kpis["servico-escola"]} />
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {cards.map((c) => (
          <button
            key={c.aba}
            type="button"
            onClick={() => irPara(c.aba)}
            className="group rounded-card border border-ink/10 bg-white p-6 text-left transition-transform hover:-translate-y-1"
          >
            <p className="text-lg font-bold">{c.titulo}</p>
            <p className="mt-2 text-ink-soft">{c.texto}</p>
            <p className="mt-4 font-semibold text-seaweed">
              Abrir <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}

const COR_PRIORIDADE: Record<Prioridade, string> = {
  alta: "bg-seaweed text-white",
  media: "bg-caribbean/40 text-ink",
  baixa: "bg-mint text-ink-soft",
};

function Triagens({ irPara }: { irPara: (a: Aba) => void }) {
  const ordem: Prioridade[] = ["alta", "media", "baixa"];
  const lista = [...triagensRecebidas].sort((a, b) => ordem.indexOf(a.prioridade) - ordem.indexOf(b.prioridade));
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Serviço Escola · Triagens</p>
          <h2 className="mt-2 text-2xl font-bold md:text-3xl">Lista de espera da clínica</h2>
          <p className="mt-2 text-ink-soft">Chegam do formulário público de triagem do site.</p>
        </div>
        <Link href="/triagem" className="text-sm font-semibold text-seaweed underline underline-offset-4">
          Ver o formulário público
        </Link>
      </div>

      <ul className="mt-6 grid gap-4">
        {lista.map((t) => (
          <li key={t.id} className="rounded-card border border-ink/10 bg-white p-5 md:p-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`rounded-full px-3 py-1 text-xs font-bold ${COR_PRIORIDADE[t.prioridade]}`}>
                {PRIORIDADE_LABEL[t.prioridade]}
              </span>
              <span className="rounded-full border border-ink/10 px-3 py-1 text-xs text-ink-soft">{t.status}</span>
              <span className="ml-auto text-xs text-ink-soft">Recebida em {t.recebidaEm}</span>
            </div>
            <p className="mt-3 text-lg font-bold">
              {t.nome} <span className="font-normal text-ink-soft">· {t.idade}</span>
            </p>
            <p className="text-sm text-ink-soft">
              Preenchido por: {t.quemPreencheu} · {t.cidade} · Início: {t.inicio}
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {t.sinais.map((s) => (
                <li key={s} className="rounded-full bg-mint px-3 py-1 text-xs text-ink">
                  {s}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => irPara("anamnese")}
                className="rounded-full bg-seaweed px-4 py-2 text-sm font-semibold text-white"
              >
                Agendar e abrir anamnese
              </button>
              <button type="button" className="rounded-full border border-ink/15 px-4 py-2 text-sm font-semibold">
                Ver respostas
              </button>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm">
        <span className="pending">
          A prioridade é só uma sugestão (tempo desde o início, tensão, histórico familiar). O critério real é da equipe.
        </span>
      </p>
    </div>
  );
}
