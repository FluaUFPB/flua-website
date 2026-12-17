import type { Metadata } from "next";
import { AreaRestrita } from "@/components/prototipo/AreaRestrita";
import { PrototipoBanner } from "@/components/prototipo/PrototipoBanner";

export const metadata: Metadata = {
  title: "Área restrita (protótipo)",
  robots: { index: false, follow: false },
};

export default function AreaFonoPrototipoPage() {
  return (
    <div className="bg-mist/60 pt-28 pb-16 md:pt-32">
      <PrototipoBanner>
        Demonstração com dados fictícios. Escolha um perfil no login para ver o painel de cada equipe. Nada é enviado ou salvo.
      </PrototipoBanner>
      <div className="container-flua mt-8">
        <AreaRestrita />
      </div>
    </div>
  );
}
