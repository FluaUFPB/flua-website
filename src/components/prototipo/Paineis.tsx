"use client";

import { useState } from "react";
import type { EquipeId } from "@/content/site";
import {
  atividade,
  encontrosAcolhe,
  inscricoesAcolhe,
  kpis,
  membros,
  nomePerfil,
  pedidosAcesso,
  pendenciasSite,
  pesquisasLab,
  postsComunica,
  type Kpi,
  type StatusPost,
} from "./dadosEquipes";

/** Painéis de cada equipe do Ecossistema FLUA e da coordenação. Dados fictícios. */

export function Cabecalho({ eyebrow, titulo, texto }: { eyebrow: string; titulo: string; texto?: string }) {
  return (
    <div>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-2 text-2xl font-bold md:text-3xl">{titulo}</h2>
      {texto && <p className="mt-2 text-ink-soft">{texto}</p>}
    </div>
  );
}

export function Kpis({ itens }: { itens: Kpi[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {itens.map((k, i) => (
        <div key={k.rotulo} className={`rounded-card p-5 ${i === 0 ? "bg-seaweed text-white" : "border border-ink/10 bg-white"}`}>
          <p className="text-3xl font-bold tabular-nums">{k.valor}</p>
          <p className={`mt-1 text-sm ${i === 0 ? "text-white/80" : "text-ink-soft"}`}>{k.rotulo}</p>
        </div>
      ))}
    </div>
  );
}

export function Cartao({ titulo, children, acao }: { titulo: string; children: React.ReactNode; acao?: React.ReactNode }) {
  return (
    <section className="rounded-card border border-ink/10 bg-white p-6">
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-bold">{titulo}</h3>
        {acao}
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

const Provisorio = ({ children }: { children: React.ReactNode }) => (
  <p className="text-sm">
    <span className="pending">{children}</span>
  </p>
);

/* ---------- FLUA Acolhe ---------- */

export function PainelAcolhe() {
  return (
    <div className="grid gap-6">
      <Cabecalho eyebrow="FLUA Acolhe" titulo="Acolhimento de pacientes e famílias" />
      <Kpis itens={kpis.acolhe} />
      <div className="grid gap-6 lg:grid-cols-2">
        <Cartao titulo="Próximos encontros" acao={<BotaoPequeno>+ Novo encontro</BotaoPequeno>}>
          <ul className="grid gap-3">
            {encontrosAcolhe.map((e) => (
              <li key={e.titulo} className="flex gap-4 rounded-2xl bg-mint p-4">
                <span className="text-lg font-bold text-seaweed tabular-nums">{e.data}</span>
                <span>
                  <span className="block font-semibold">{e.titulo}</span>
                  <span className="text-sm text-ink-soft">{e.vagas}</span>
                </span>
              </li>
            ))}
          </ul>
        </Cartao>
        <Cartao titulo="Inscrições recentes">
          <ul className="divide-y divide-ink/10">
            {inscricoesAcolhe.map((i) => (
              <li key={i.nome} className="flex items-center justify-between gap-3 py-3">
                <span>
                  <span className="block font-semibold">{i.nome}</span>
                  <span className="text-sm text-ink-soft">{i.encontro}</span>
                </span>
                <span className="text-sm text-ink-soft">{i.quando}</span>
              </li>
            ))}
          </ul>
        </Cartao>
      </div>
      <Provisorio>O que o FLUA Acolhe faz no dia a dia ainda será confirmado com a equipe.</Provisorio>
    </div>
  );
}

/* ---------- FLUA Comunica ---------- */

const COR_STATUS: Record<StatusPost, string> = {
  Ideia: "bg-mist text-ink-soft",
  "Em produção": "bg-mint-strong text-ink",
  Revisão: "bg-caribbean/40 text-ink",
  Agendado: "bg-seaweed text-white",
};

export function PainelComunica() {
  const [feitas, setFeitas] = useState<string[]>([]);
  return (
    <div className="grid gap-6">
      <Cabecalho eyebrow="FLUA Comunica" titulo="Comunicação e divulgação" />
      <Kpis itens={kpis.comunica} />
      <Cartao titulo="Calendário de posts · janeiro" acao={<BotaoPequeno>+ Nova pauta</BotaoPequeno>}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <thead className="text-xs tracking-widest text-ink-soft uppercase">
              <tr>
                <th className="py-2 font-bold">Data</th>
                <th className="py-2 font-bold">Tema</th>
                <th className="py-2 font-bold">Formato</th>
                <th className="py-2 font-bold">Responsável</th>
                <th className="py-2 font-bold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {postsComunica.map((p) => (
                <tr key={p.tema}>
                  <td className="py-3 font-semibold tabular-nums">{p.data}</td>
                  <td className="py-3">{p.tema}</td>
                  <td className="py-3 text-ink-soft">{p.formato}</td>
                  <td className="py-3 text-ink-soft">{p.responsavel}</td>
                  <td className="py-3">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${COR_STATUS[p.status]}`}>{p.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Cartao>
      <Cartao titulo="Conteúdo que o site ainda espera">
        <ul className="grid gap-2">
          {pendenciasSite.map((p) => (
            <li key={p}>
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  className="size-4 accent-seaweed"
                  checked={feitas.includes(p)}
                  onChange={() => setFeitas(feitas.includes(p) ? feitas.filter((x) => x !== p) : [...feitas, p])}
                />
                <span className={feitas.includes(p) ? "text-ink-soft line-through" : ""}>{p}</span>
              </label>
            </li>
          ))}
        </ul>
      </Cartao>
    </div>
  );
}

/* ---------- FLUA Lab ---------- */

export function PainelLab() {
  return (
    <div className="grid gap-6">
      <Cabecalho eyebrow="FLUA Lab" titulo="Laboratório de estudos integrados em fluência" />
      <Kpis itens={kpis.lab} />
      <Cartao titulo="Pesquisas" acao={<BotaoPequeno>+ Nova pesquisa</BotaoPequeno>}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[34rem] text-left text-sm">
            <thead className="text-xs tracking-widest text-ink-soft uppercase">
              <tr>
                <th className="py-2 font-bold">Pesquisa</th>
                <th className="py-2 font-bold">Fase</th>
                <th className="py-2 text-right font-bold">Amostras</th>
                <th className="py-2 pl-4 font-bold">Comitê de Ética</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {pesquisasLab.map((p) => (
                <tr key={p.titulo}>
                  <td className="py-3 font-semibold">{p.titulo}</td>
                  <td className="py-3 text-ink-soft">{p.fase}</td>
                  <td className="py-3 text-right tabular-nums">{p.amostras}</td>
                  <td className="py-3 pl-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        p.cep === "Aprovado" ? "bg-seaweed text-white" : "bg-mint-strong text-ink"
                      }`}
                    >
                      {p.cep}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Cartao>
      <Cartao titulo="Base de amostras anonimizadas" acao={<BotaoPequeno>Exportar CSV</BotaoPequeno>}>
        <p className="text-ink-soft">
          Resultados das análises do Serviço Escola, sem nome, rosto ou voz: só idade, tipo de amostra e as medidas de
          fluência. Só entram amostras de pacientes que autorizaram o uso em pesquisa.
        </p>
      </Cartao>
    </div>
  );
}

/* ---------- Coordenação ---------- */

const EQUIPES: EquipeId[] = ["servico-escola", "acolhe", "comunica", "lab"];

export function PainelCoordenacao({ abrir }: { abrir: (e: EquipeId) => void }) {
  const [pedidos, setPedidos] = useState(pedidosAcesso.map((p) => ({ ...p, decisao: "" })));
  return (
    <div className="grid gap-6">
      <Cabecalho eyebrow="Coordenação" titulo="Visão geral do Ecossistema FLUA" texto="Todas as equipes em um só lugar." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {EQUIPES.map((e) => (
          <button
            key={e}
            type="button"
            onClick={() => abrir(e)}
            className="group rounded-card border border-ink/10 bg-white p-5 text-left transition-transform hover:-translate-y-1"
          >
            <p className="font-bold">{nomePerfil(e)}</p>
            <ul className="mt-3 grid gap-1 text-sm">
              {kpis[e].map((k) => (
                <li key={k.rotulo} className="flex justify-between gap-3">
                  <span className="text-ink-soft">{k.rotulo}</span>
                  <span className="font-semibold tabular-nums">{k.valor}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm font-semibold text-seaweed">
              Abrir painel <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </p>
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Cartao titulo="Pedidos de acesso">
          <ul className="grid gap-3">
            {pedidos.map((p, i) => (
              <li key={p.nome} className="rounded-2xl bg-mint p-4">
                <p className="font-semibold">{p.nome}</p>
                <p className="text-sm text-ink-soft">
                  {p.detalhe} · pede acesso a {p.pede}
                </p>
                {p.decisao ? (
                  <p className="mt-2 text-sm font-semibold text-seaweed">{p.decisao}</p>
                ) : (
                  <div className="mt-3 flex gap-2">
                    {["Aprovado", "Recusado"].map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setPedidos(pedidos.map((x, j) => (j === i ? { ...x, decisao: d } : x)))}
                        className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
                          d === "Aprovado" ? "bg-seaweed text-white" : "border border-ink/15 bg-white"
                        }`}
                      >
                        {d === "Aprovado" ? "Aprovar" : "Recusar"}
                      </button>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </Cartao>
        <Cartao titulo="Atividade recente">
          <ul className="grid gap-3">
            {atividade.map((a) => (
              <li key={a.texto} className="flex gap-3 text-sm">
                <span className="w-16 shrink-0 text-ink-soft">{a.quando}</span>
                <span>
                  <span className="font-semibold">{nomePerfil(a.equipe)}</span> · {a.texto}
                </span>
              </li>
            ))}
          </ul>
        </Cartao>
      </div>
    </div>
  );
}

export function Membros() {
  return (
    <div className="grid gap-6">
      <Cabecalho
        eyebrow="Coordenação"
        titulo="Membros e acessos"
        texto="Cada pessoa vê só o painel da própria equipe. A coordenação vê tudo."
      />
      <Cartao titulo="Equipe" acao={<BotaoPequeno>+ Convidar pessoa</BotaoPequeno>}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[30rem] text-left text-sm">
            <thead className="text-xs tracking-widest text-ink-soft uppercase">
              <tr>
                <th className="py-2 font-bold">Nome</th>
                <th className="py-2 font-bold">Equipe</th>
                <th className="py-2 font-bold">Papel</th>
                <th className="py-2 font-bold">Acesso</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {membros.map((m) => (
                <tr key={m.nome}>
                  <td className="py-3 font-semibold">{m.nome}</td>
                  <td className="py-3">{nomePerfil(m.equipe)}</td>
                  <td className="py-3 text-ink-soft">{m.papel}</td>
                  <td className="py-3 text-ink-soft">{m.equipe === "coordenacao" ? "Tudo" : "Só a própria equipe"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Cartao>
      <Provisorio>Quem acessa o quê (por exemplo, se o Lab vê dados do Serviço Escola) é decisão da coordenação.</Provisorio>
    </div>
  );
}

function BotaoPequeno({ children }: { children: React.ReactNode }) {
  return (
    <button type="button" className="shrink-0 rounded-full border border-seaweed/30 px-4 py-1.5 text-sm font-semibold text-seaweed">
      {children}
    </button>
  );
}
