import { relatorioExemplo as r, TRECHO_ESTILO, transcricaoExemplo } from "./dados";

/** Relatório de exemplo gerado pela análise automática. Números fictícios; formato a validar com a equipe. */
export function Relatorio() {
  const gagas = r.disfluencias.filter((d) => d.grupo === "gaga");
  const comuns = r.disfluencias.filter((d) => d.grupo === "comum");
  const totalGagas = gagas.reduce((a, d) => a + d.ocorrencias, 0);
  const totalComuns = comuns.reduce((a, d) => a + d.ocorrencias, 0);
  const pct = (n: number) => ((n / r.silabas) * 100).toFixed(1).replace(".", ",");
  const max = Math.max(...r.disfluencias.map((d) => d.ocorrencias));

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Relatório de fluência</p>
          <h2 className="mt-2 text-2xl font-bold md:text-3xl">{r.paciente}</h2>
          <p className="mt-1 text-ink-soft">
            {r.idade} · {r.data} · {r.amostra} · {r.duracao}
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-full border border-seaweed/30 px-5 py-2.5 text-sm font-semibold text-seaweed"
        >
          Imprimir / salvar PDF
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Numero valor={`${pct(totalGagas)}%`} rotulo="Disfluências gagas" sub={`${totalGagas} em ${r.silabas} sílabas`} destaque />
        <Numero valor={`${pct(totalGagas + totalComuns)}%`} rotulo="Descontinuidade de fala" sub="gagas + comuns" />
        <Numero valor={`${r.silabasPorMinuto}`} rotulo="Sílabas por minuto" sub="velocidade de fala" />
        <Numero valor={`${r.palavrasPorMinuto}`} rotulo="Palavras por minuto" sub="velocidade de fala" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <section className="rounded-card border border-ink/10 bg-white p-6">
          <h3 className="font-bold">Tipos de disfluência</h3>
          {[
            { titulo: "Gagas (atípicas)", itens: gagas, cor: "bg-seaweed" },
            { titulo: "Comuns (típicas)", itens: comuns, cor: "bg-caribbean" },
          ].map((g) => (
            <div key={g.titulo} className="mt-5">
              <p className="text-xs font-bold tracking-widest text-ink-soft uppercase">{g.titulo}</p>
              <ul className="mt-3 grid gap-2.5">
                {g.itens.map((d) => (
                  <li key={d.tipo} className="grid grid-cols-[9.5rem_1fr_3.5rem] items-center gap-3 text-sm">
                    <span className="text-ink">{d.tipo}</span>
                    <span className="h-3 overflow-hidden rounded-full bg-mint">
                      <span
                        className={`block h-full rounded-full ${g.cor}`}
                        style={{ width: `${(d.ocorrencias / max) * 100}%` }}
                      />
                    </span>
                    <span className="text-right text-ink-soft tabular-nums">
                      {d.ocorrencias} · {pct(d.ocorrencias)}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="rounded-card border border-ink/10 bg-white p-6">
          <h3 className="font-bold">Trecho da transcrição</h3>
          <p className="mt-4 text-lg leading-loose">
            {transcricaoExemplo.map((t, i) =>
              t.tipo ? (
                <mark
                  key={i}
                  title={TRECHO_ESTILO[t.tipo].label}
                  className={`rounded-md px-1 py-0.5 text-ink ${TRECHO_ESTILO[t.tipo].cor}`}
                >
                  {t.texto}
                </mark>
              ) : (
                <span key={i}>{t.texto}</span>
              ),
            )}
          </p>
          <ul className="mt-5 flex flex-wrap gap-3 text-xs text-ink-soft">
            {Object.values(TRECHO_ESTILO).map((e) => (
              <li key={e.label} className="flex items-center gap-1.5">
                <span className={`size-3 rounded ${e.cor}`} /> {e.label}
              </li>
            ))}
          </ul>
          <p className="mt-6 rounded-2xl bg-mint p-4 text-sm text-ink-soft">
            A análise automática é um apoio. O fonoaudiólogo revisa e pode corrigir cada marcação antes de fechar o
            relatório.
          </p>
        </section>
      </div>

      <p className="text-sm text-ink-soft">
        <span className="pending">
          Classificação, cálculo das porcentagens e formato do relatório a validar com a equipe do FLUA.
        </span>
      </p>
    </div>
  );
}

function Numero({ valor, rotulo, sub, destaque }: { valor: string; rotulo: string; sub: string; destaque?: boolean }) {
  return (
    <div className={`rounded-card p-5 ${destaque ? "bg-seaweed text-white" : "border border-ink/10 bg-white"}`}>
      <p className="text-3xl font-bold tracking-tight tabular-nums">{valor}</p>
      <p className="mt-1 font-semibold">{rotulo}</p>
      <p className={`text-sm ${destaque ? "text-white/75" : "text-ink-soft"}`}>{sub}</p>
    </div>
  );
}
