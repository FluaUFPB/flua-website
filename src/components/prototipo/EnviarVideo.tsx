"use client";

import { useEffect, useState } from "react";
import { Botao } from "./Campos";

const PASSOS = ["Enviando o vídeo", "Separando o áudio", "Transcrevendo a fala", "Marcando as disfluências", "Montando o relatório"];

/** Envio de vídeo com análise simulada: nada sai do navegador. */
export function EnviarVideo({ onPronto }: { onPronto: () => void }) {
  const [arquivo, setArquivo] = useState<string | null>(null);
  const [passo, setPasso] = useState(-1);

  useEffect(() => {
    if (passo < 0 || passo >= PASSOS.length) return;
    const t = setTimeout(() => setPasso(passo + 1), 900);
    return () => clearTimeout(t);
  }, [passo]);

  const analisando = passo >= 0 && passo < PASSOS.length;
  const pronto = passo >= PASSOS.length;

  return (
    <div className="grid max-w-3xl gap-6">
      <div>
        <p className="eyebrow">Análise de vídeo</p>
        <h2 className="mt-2 text-2xl font-bold md:text-3xl">Envie um vídeo de fala</h2>
        <p className="mt-2 text-ink-soft">
          A ferramenta transcreve a fala, marca as disfluências e calcula as porcentagens. Você revisa o resultado.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="font-semibold">Paciente</span>
          <select className="mt-2 w-full rounded-2xl border border-ink/15 bg-white px-4 py-3">
            <option>Paciente fictício A</option>
            <option>Paciente fictício B</option>
          </select>
        </label>
        <label className="block">
          <span className="font-semibold">Tipo de amostra</span>
          <select className="mt-2 w-full rounded-2xl border border-ink/15 bg-white px-4 py-3">
            <option>Fala espontânea</option>
            <option>Leitura</option>
            <option>Conversa guiada</option>
          </select>
        </label>
      </div>

      <label
        className={`grid cursor-pointer place-items-center rounded-card border-2 border-dashed p-10 text-center transition-colors ${
          arquivo ? "border-seaweed bg-mint" : "border-ink/20 hover:border-seaweed/60"
        }`}
      >
        <input
          type="file"
          accept="video/*,audio/*"
          className="sr-only"
          onChange={(e) => {
            setArquivo(e.target.files?.[0]?.name ?? null);
            setPasso(-1);
          }}
        />
        <svg viewBox="0 0 48 24" className="w-16" aria-hidden>
          <path d="M4 6A20 20 0 0 0 44 6" fill="none" stroke="#03DDB3" strokeWidth="6" strokeLinecap="round" />
        </svg>
        <p className="mt-4 font-semibold">{arquivo ?? "Clique para escolher um vídeo ou áudio"}</p>
        <p className="mt-1 text-sm text-ink-soft">MP4, MOV, M4A ou MP3 · até 10 minutos</p>
      </label>

      <div className="flex flex-wrap gap-3">
        <Botao type="button" disabled={analisando} onClick={() => setPasso(0)}>
          {arquivo ? "Analisar vídeo" : "Analisar vídeo de exemplo"}
        </Botao>
        {pronto && (
          <Botao type="button" variante="secundario" onClick={onPronto}>
            Ver relatório →
          </Botao>
        )}
      </div>

      {passo >= 0 && (
        <ol className="grid gap-3 rounded-card border border-ink/10 bg-white p-6">
          {PASSOS.map((p, i) => {
            const feito = passo > i;
            const atual = passo === i;
            return (
              <li key={p} className={`flex items-center gap-3 ${feito || atual ? "text-ink" : "text-ink-soft/50"}`}>
                <span
                  className={`grid size-6 place-items-center rounded-full text-xs font-bold ${
                    feito ? "bg-seaweed text-white" : atual ? "animate-pulse bg-caribbean text-ink" : "bg-mint"
                  }`}
                >
                  {feito ? "✓" : i + 1}
                </span>
                {p}
              </li>
            );
          })}
        </ol>
      )}

      <p className="text-sm text-ink-soft">
        Protótipo: o arquivo não sai do seu computador e o resultado é sempre o mesmo relatório de exemplo.
      </p>
    </div>
  );
}
