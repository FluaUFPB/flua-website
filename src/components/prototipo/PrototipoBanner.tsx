/** Faixa fixa que deixa claro que a tela é demonstração: nada é enviado nem salvo. */
export function PrototipoBanner({ children }: { children?: React.ReactNode }) {
  return (
    <div className="container-flua">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border-2 border-dashed border-seaweed/40 bg-mint px-5 py-3 text-sm text-ink-soft">
        <span className="rounded-full bg-seaweed px-3 py-1 text-xs font-bold tracking-widest text-white uppercase">
          Protótipo
        </span>
        <span>
          {children ?? "Demonstração com dados fictícios. Nada do que for preenchido é enviado ou salvo."}
        </span>
      </div>
    </div>
  );
}
