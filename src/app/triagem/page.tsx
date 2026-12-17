import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { PrototipoBanner } from "@/components/prototipo/PrototipoBanner";
import { TriagemForm } from "@/components/prototipo/TriagemForm";

export const metadata: Metadata = {
  title: "Triagem para atendimento",
  description: "Triagem online para atendimento em fluência na Clínica Escola de Fonoaudiologia da UFPB.",
  robots: { index: false, follow: false },
};

export default function TriagemPage() {
  return (
    <>
      <PageHero
        eyebrow="Atendimento na clínica"
        title="Quer atendimento no FLUA? Comece pela triagem."
        lead="Leva uns 5 minutos. Com estas respostas, a equipe organiza a lista de espera da Clínica Escola de Fonoaudiologia da UFPB e entra em contato."
      />
      <PrototipoBanner />
      <section className="container-flua py-10 md:py-14">
        <div className="mx-auto max-w-3xl">
          <TriagemForm />
          <p className="mt-6 text-center text-sm text-ink-soft">
            A triagem não substitui uma avaliação fonoaudiológica e não gera diagnóstico.
          </p>
        </div>
      </section>
    </>
  );
}
