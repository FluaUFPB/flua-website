"use client";

/** Campos de formulário do protótipo, no visual da marca. */

const inputCls =
  "mt-2 w-full rounded-2xl border border-ink/15 bg-white px-4 py-3 text-ink placeholder:text-ink-soft/50 transition-colors focus:border-seaweed focus:outline-none";

export function Campo({
  label,
  dica,
  ...props
}: { label: string; dica?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="font-semibold text-ink">{label}</span>
      {dica && <span className="mt-0.5 block text-sm text-ink-soft">{dica}</span>}
      <input className={inputCls} {...props} />
    </label>
  );
}

export function AreaTexto({
  label,
  dica,
  ...props
}: { label: string; dica?: string } & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <label className="block">
      <span className="font-semibold text-ink">{label}</span>
      {dica && <span className="mt-0.5 block text-sm text-ink-soft">{dica}</span>}
      <textarea rows={3} className={inputCls} {...props} />
    </label>
  );
}

/** Grupo de opções em cápsulas. `multiplo` permite marcar várias. */
export function Opcoes({
  label,
  dica,
  opcoes,
  valor,
  onChange,
  multiplo = false,
}: {
  label: string;
  dica?: string;
  opcoes: string[];
  valor: string[];
  onChange: (v: string[]) => void;
  multiplo?: boolean;
}) {
  const toggle = (o: string) => {
    if (!multiplo) return onChange([o]);
    onChange(valor.includes(o) ? valor.filter((v) => v !== o) : [...valor, o]);
  };
  return (
    <fieldset>
      <legend className="font-semibold text-ink">{label}</legend>
      {dica && <p className="mt-0.5 text-sm text-ink-soft">{dica}</p>}
      <div className="mt-3 flex flex-wrap gap-2">
        {opcoes.map((o) => {
          const on = valor.includes(o);
          return (
            <button
              key={o}
              type="button"
              role={multiplo ? "checkbox" : "radio"}
              aria-checked={on}
              onClick={() => toggle(o)}
              className={`rounded-full border px-4 py-2 text-left text-sm transition-colors ${
                on
                  ? "border-seaweed bg-seaweed text-white"
                  : "border-ink/15 bg-white text-ink hover:border-seaweed/60"
              }`}
            >
              {o}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function Botao({
  variante = "primario",
  className = "",
  ...props
}: { variante?: "primario" | "secundario" } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold transition-transform hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-40";
  const estilo =
    variante === "primario" ? "bg-seaweed text-white" : "border border-seaweed/30 bg-white text-seaweed";
  return <button className={`${base} ${estilo} ${className}`} {...props} />;
}
