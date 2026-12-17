import type { Metadata } from "next";
import { SectionWave } from "@/components/brand/SectionWave";
import { About } from "@/components/sections/About";
import { Ecossistema } from "@/components/sections/Ecossistema";
import { Alumni } from "@/components/sections/Alumni";
import { History } from "@/components/sections/History";
import { PageHero } from "@/components/sections/PageHero";
import { Pillars } from "@/components/sections/Pillars";
import { Team } from "@/components/sections/Team";

export const metadata: Metadata = {
  title: "Institucional",
  description: "A história, as equipes, os pilares e as pessoas do FLUA, ensino, pesquisa e extensão em fluência na UFPB desde 2016.",
};

export default function InstitucionalPage() {
  return (
    <>
      <PageHero
        eyebrow="Institucional"
        title="Dez anos cuidando da fala, juntos."
        lead="Conheça a história, as equipes, os pilares e as pessoas por trás do FLUA: três projetos de extensão e um laboratório de pesquisa em fluência da Universidade Federal da Paraíba."
      />
      <About />
      <History />
      <Ecossistema />
      <SectionWave from="white" to="mint" seed={2} />
      <Pillars />
      <SectionWave from="mint" to="white" seed={3} />
      <Team />
      <Alumni />
    </>
  );
}
