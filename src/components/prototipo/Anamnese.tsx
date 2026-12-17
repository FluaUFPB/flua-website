"use client";

import { useState } from "react";
import { AreaTexto, Botao, Campo, Opcoes } from "./Campos";

/** Ficha de anamnese genérica, só para a equipe reagir: os campos reais virão da ficha que o FLUA já usa. */
export function Anamnese() {
  const [salvo, setSalvo] = useState(false);
  const [gestacao, setGestacao] = useState<string[]>([]);
  const [desenvolvimento, setDesenvolvimento] = useState<string[]>([]);
  const [situacoes, setSituacoes] = useState<string[]>([]);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSalvo(true);
      }}
      className="grid max-w-3xl gap-8"
    >
      <div>
        <p className="eyebrow">Anamnese</p>
        <h2 className="mt-2 text-2xl font-bold md:text-3xl">Paciente fictício A</h2>
        <p className="mt-2 text-sm">
          <span className="pending">Campos genéricos. A versão final segue a ficha de anamnese do FLUA.</span>
        </p>
      </div>

      <Secao titulo="Identificação">
        <div className="grid gap-6 md:grid-cols-2">
          <Campo label="Nome" defaultValue="Paciente fictício A" />
          <Campo label="Data de nascimento" type="date" defaultValue="2022-05-10" />
          <Campo label="Responsável" defaultValue="Responsável fictício" />
          <Campo label="Escola / série" placeholder="Ex.: Educação infantil" />
        </div>
      </Secao>

      <Secao titulo="Queixa">
        <AreaTexto
          label="Queixa principal"
          defaultValue="Mãe relata que a criança “trava” no começo das palavras há cerca de 8 meses."
        />
        <Opcoes
          label="Situações em que piora"
          multiplo
          opcoes={["Cansaço", "Ansiedade / pressa", "Falar com estranhos", "Contar histórias", "Telefone"]}
          valor={situacoes}
          onChange={setSituacoes}
        />
      </Secao>

      <Secao titulo="Histórico">
        <Opcoes
          label="Gestação e parto"
          multiplo
          opcoes={["Sem intercorrências", "Prematuro", "Intercorrências na gestação"]}
          valor={gestacao}
          onChange={setGestacao}
        />
        <Opcoes
          label="Desenvolvimento da linguagem"
          multiplo
          opcoes={["Dentro do esperado", "Atraso para falar", "Trocas de sons", "Já fez fonoterapia"]}
          valor={desenvolvimento}
          onChange={setDesenvolvimento}
        />
        <AreaTexto label="Casos de gagueira na família" defaultValue="Tio paterno gagueja." />
      </Secao>

      <Secao titulo="Observações do avaliador">
        <AreaTexto label="Notas" placeholder="Comportamento durante a sessão, impressões, encaminhamentos" />
      </Secao>

      <div className="flex items-center gap-4">
        <Botao type="submit">Salvar anamnese</Botao>
        {salvo && <p className="font-semibold text-seaweed">Salvo (no protótipo, nada é guardado).</p>}
      </div>
    </form>
  );
}

function Secao({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-6 rounded-card border border-ink/10 bg-white p-6 md:p-8">
      <h3 className="text-lg font-bold">{titulo}</h3>
      {children}
    </section>
  );
}
