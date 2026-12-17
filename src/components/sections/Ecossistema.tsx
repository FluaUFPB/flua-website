import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ecossistema } from "@/content/site";

type Equipe = (typeof ecossistema.equipes)[number];

/**
 * Ecossistema FLUA: os três projetos de extensão agrupados, e o FLUA Lab ao lado, como laboratório.
 * Cada cartão leva o arco da marca numa rotação diferente.
 */
export function Ecossistema() {
  const extensao = ecossistema.equipes.filter((e) => e.tipo === "extensao");
  const lab = ecossistema.equipes.filter((e) => e.tipo === "laboratorio");

  return (
    <section id="ecossistema" aria-labelledby="ecossistema-title" className="scroll-mt-24 py-14 md:py-20">
      <div className="container-flua">
        <SectionHeading
          id="ecossistema-title"
          eyebrow={ecossistema.eyebrow}
          title={ecossistema.title}
          lead={ecossistema.lead}
        />
        <div className="mt-12 grid gap-8 lg:grid-cols-[3fr_1fr] lg:gap-5">
          <Grupo titulo={ecossistema.grupos.extensao} equipes={extensao} colunas="sm:grid-cols-3" inicio={0} />
          <Grupo titulo={ecossistema.grupos.laboratorio} equipes={lab} colunas="" inicio={extensao.length} />
        </div>
      </div>
    </section>
  );
}

function Grupo({
  titulo,
  equipes,
  colunas,
  inicio,
}: {
  titulo: string;
  equipes: Equipe[];
  colunas: string;
  inicio: number;
}) {
  return (
    <div className="flex flex-col">
      <p className="text-xs font-bold tracking-[0.3em] text-ink-soft uppercase">{titulo}</p>
      <ul className={`mt-4 grid flex-1 gap-5 ${colunas}`}>
        {equipes.map((e, j) => {
          const i = inicio + j;
          const escuro = e.tipo === "laboratorio";
          return (
            <Reveal
              as="li"
              key={e.id}
              delay={i * 0.08}
              className={`flex h-full flex-col rounded-card p-7 ${escuro ? "bg-seaweed text-white" : "bg-mint text-ink"}`}
            >
              <svg viewBox="0 0 48 48" className="size-12" aria-hidden>
                <path
                  d="M4 14A20 20 0 0 0 44 14"
                  fill="none"
                  stroke={escuro ? "#03DDB3" : "#007E8D"}
                  strokeWidth="6"
                  strokeLinecap="round"
                  transform={`rotate(${i * 90} 24 24)`}
                />
              </svg>
              <h3 className="mt-6 text-xl font-bold">{e.nome}</h3>
              <p className={`mt-3 leading-relaxed ${escuro ? "text-white/85" : "text-ink-soft"}`}>
                {e.pending ? <span className="pending">{e.texto}</span> : e.texto}
              </p>
            </Reveal>
          );
        })}
      </ul>
    </div>
  );
}
