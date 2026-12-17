"use client";

import Link from "next/link";
import { useState } from "react";
import { AreaTexto, Botao, Campo, Opcoes } from "./Campos";

/**
 * Triagem online para quem quer atendimento na clínica do FLUA.
 * Perguntas provisórias, a validar com a equipe. No protótipo, nada é enviado.
 */

const ETAPAS = ["Quem é", "Sobre a fala", "No dia a dia", "Contato"] as const;

export function TriagemForm() {
  const [etapa, setEtapa] = useState(0);
  const [enviado, setEnviado] = useState(false);
  const [quem, setQuem] = useState<string[]>([]);
  const [inicio, setInicio] = useState<string[]>([]);
  const [sinais, setSinais] = useState<string[]>([]);
  const [tensao, setTensao] = useState<string[]>([]);
  const [impacto, setImpacto] = useState<string[]>([]);
  const [familia, setFamilia] = useState<string[]>([]);
  const [terapia, setTerapia] = useState<string[]>([]);
  const [turnos, setTurnos] = useState<string[]>([]);
  const [aceite, setAceite] = useState(false);

  const paraSi = quem[0] === "Para mim";

  if (enviado) {
    return (
      <div className="rounded-frame bg-seaweed p-8 text-white md:p-14">
        <p className="text-xs font-bold tracking-[0.3em] text-caribbean uppercase">Triagem recebida</p>
        <h2 className="mt-4 text-3xl font-bold md:text-4xl">Obrigado. A equipe do FLUA vai ler com cuidado.</h2>
        <p className="mt-5 max-w-xl text-lg font-light text-white/85">
          Entraremos em contato pelo telefone ou e-mail informado para combinar os próximos passos. Esta triagem não é um
          diagnóstico: ela ajuda a equipe a organizar a lista de espera da clínica.
        </p>
        <p className="mt-6 text-sm text-white/70">
          (No protótipo, a triagem aparece na lista da área do fonoaudiólogo com dados fictícios.)
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/area-do-fonoaudiologo/prototipo"
            className="inline-flex rounded-full bg-white px-6 py-3 font-semibold text-seaweed transition-transform hover:-translate-y-0.5"
          >
            Ver como a equipe recebe →
          </Link>
          <button
            type="button"
            onClick={() => {
              setEnviado(false);
              setEtapa(0);
            }}
            className="inline-flex rounded-full border border-white/40 px-6 py-3 font-semibold"
          >
            Preencher de novo
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (etapa < ETAPAS.length - 1) setEtapa(etapa + 1);
        else setEnviado(true);
      }}
      className="rounded-frame border border-ink/10 bg-white p-6 shadow-[0_24px_60px_-40px_rgba(0,126,141,0.45)] md:p-12"
    >
      {/* progresso */}
      <ol className="flex gap-2" aria-label="Etapas">
        {ETAPAS.map((nome, i) => (
          <li key={nome} className="flex-1">
            <div className={`h-1.5 rounded-full ${i <= etapa ? "bg-seaweed" : "bg-mint-strong"}`} />
            <p
              className={`mt-2 hidden text-xs font-semibold sm:block ${i === etapa ? "text-seaweed" : "text-ink-soft/60"}`}
              aria-current={i === etapa ? "step" : undefined}
            >
              {i + 1}. {nome}
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-10 grid gap-8">
        {etapa === 0 && (
          <>
            <Opcoes
              label="Para quem é o atendimento?"
              opcoes={["Para mim", "Para meu filho ou filha", "Para outra pessoa da família"]}
              valor={quem}
              onChange={setQuem}
            />
            <div className="grid gap-6 md:grid-cols-2">
              <Campo label={paraSi ? "Seu nome" : "Nome da pessoa"} placeholder="Nome completo" />
              <Campo label="Data de nascimento" type="date" />
            </div>
            {!paraSi && quem.length > 0 && <Campo label="Seu nome (responsável)" placeholder="Nome completo" />}
            <Campo label="Cidade onde mora" placeholder="Ex.: João Pessoa" />
          </>
        )}

        {etapa === 1 && (
          <>
            <Opcoes
              label="Quando você percebeu a dificuldade na fala?"
              opcoes={["Há menos de 6 meses", "Há mais de 6 meses", "Desde a infância", "Não sei dizer"]}
              valor={inicio}
              onChange={setInicio}
            />
            <Opcoes
              label="O que acontece na fala?"
              dica="Marque tudo o que você já notou."
              multiplo
              opcoes={[
                "Repete sons ou sílabas (ca-ca-casa)",
                "Repete palavras inteiras",
                "Estica sons (mmmmãe)",
                "Trava, e a palavra não sai",
                "Usa muito “é”, “tipo”, “aí”",
                "Outra coisa",
              ]}
              valor={sinais}
              onChange={setSinais}
            />
            <Opcoes
              label="Aparece tensão ou esforço ao falar?"
              dica="Por exemplo: piscar, apertar os olhos, mexer a cabeça, prender a respiração."
              opcoes={["Sim", "Às vezes", "Não", "Não sei"]}
              valor={tensao}
              onChange={setTensao}
            />
          </>
        )}

        {etapa === 2 && (
          <>
            <Opcoes
              label="Isso incomoda ou atrapalha no dia a dia?"
              multiplo
              opcoes={[
                "Incomoda quem gagueja",
                "Evita falar em algumas situações",
                "Atrapalha na escola ou no trabalho",
                "Não parece incomodar",
              ]}
              valor={impacto}
              onChange={setImpacto}
            />
            <Opcoes
              label="Alguém da família gagueja ou já gaguejou?"
              opcoes={["Sim", "Não", "Não sei"]}
              valor={familia}
              onChange={setFamilia}
            />
            <Opcoes
              label="Já fez acompanhamento com fonoaudiólogo por causa da fala?"
              opcoes={["Sim, faz agora", "Sim, já fez", "Nunca fez"]}
              valor={terapia}
              onChange={setTerapia}
            />
            <AreaTexto label="Quer contar mais alguma coisa? (opcional)" placeholder="Escreva com suas palavras" />
          </>
        )}

        {etapa === 3 && (
          <>
            <div className="grid gap-6 md:grid-cols-2">
              <Campo label="Telefone / WhatsApp" type="tel" placeholder="(83) 9 0000-0000" />
              <Campo label="E-mail (opcional)" type="email" placeholder="nome@email.com" />
            </div>
            <Opcoes
              label="Quais turnos funcionam para ir à Clínica Escola da UFPB?"
              multiplo
              opcoes={["Manhã", "Tarde"]}
              valor={turnos}
              onChange={setTurnos}
            />
            <label className="flex items-start gap-3 rounded-2xl bg-mint p-5 text-sm text-ink-soft">
              <input
                type="checkbox"
                checked={aceite}
                onChange={(e) => setAceite(e.target.checked)}
                className="mt-1 size-5 shrink-0 accent-seaweed"
              />
              <span>
                Autorizo o FLUA/UFPB a usar estas informações para organizar a triagem e entrar em contato comigo, conforme
                a LGPD. Os dados são vistos apenas pela equipe da clínica.{" "}
                <span className="pending">Texto definitivo a validar com a UFPB</span>
              </span>
            </label>
          </>
        )}
      </div>

      <div className="mt-12 flex items-center justify-between gap-4">
        {etapa > 0 ? (
          <Botao type="button" variante="secundario" onClick={() => setEtapa(etapa - 1)}>
            ← Voltar
          </Botao>
        ) : (
          <span />
        )}
        <Botao type="submit" disabled={etapa === ETAPAS.length - 1 && !aceite}>
          {etapa < ETAPAS.length - 1 ? "Continuar →" : "Enviar triagem"}
        </Botao>
      </div>
    </form>
  );
}
