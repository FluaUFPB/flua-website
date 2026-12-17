import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ecossistema } from "@/content/site";

/** As quatro equipes do Ecossistema FLUA, cada uma num cartão com o arco da marca. */
export function Ecossistema() {
  return (
    <section id="ecossistema" aria-labelledby="ecossistema-title" className="scroll-mt-24 py-14 md:py-20">
      <div className="container-flua">
        <SectionHeading
          id="ecossistema-title"
          eyebrow={ecossistema.eyebrow}
          title={ecossistema.title}
          lead={ecossistema.lead}
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ecossistema.equipes.map((e, i) => (
            <Reveal
              key={e.id}
              delay={i * 0.08}
              className={`flex h-full flex-col rounded-card p-7 ${
                e.id === "lab" ? "bg-seaweed text-white" : "bg-mint text-ink"
              }`}
            >
              <svg viewBox="0 0 48 48" className="size-12" aria-hidden>
                <path
                  d="M4 14A20 20 0 0 0 44 14"
                  fill="none"
                  stroke={e.id === "lab" ? "#03DDB3" : "#007E8D"}
                  strokeWidth="6"
                  strokeLinecap="round"
                  transform={`rotate(${i * 90} 24 24)`}
                />
              </svg>
              <h3 className="mt-6 text-xl font-bold">{e.nome}</h3>
              <p className={`mt-3 leading-relaxed ${e.id === "lab" ? "text-white/85" : "text-ink-soft"}`}>
                {e.pending ? <span className="pending">{e.texto}</span> : e.texto}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
