import { formatarReais } from "@/lib/formato";

type Props = { entradas: number; saidas: number; saldo: number };

export function Resumo({ entradas, saidas, saldo }: Props) {
  const cartoes = [
    { rotulo: "Entradas", valor: entradas, cor: "text-emerald-500", icone: "↑" },
    { rotulo: "Saídas", valor: saidas, cor: "text-rose-500", icone: "↓" },
    { rotulo: "Saldo", valor: saldo, cor: saldo >= 0 ? "text-sky-500" : "text-rose-500", icone: "=" },
  ];

  return (
    <section aria-label="Resumo do mês" className="grid gap-3 sm:grid-cols-3">
      {cartoes.map((c) => (
        <div key={c.rotulo} className="rounded-2xl border border-borda bg-cartao p-4 shadow-sm">
          <p className="text-sm text-suave">
            <span aria-hidden className={c.cor}>{c.icone}</span> {c.rotulo}
          </p>
          <p className={`mt-1 text-2xl font-bold tabular-nums ${c.cor}`}>{formatarReais(c.valor)}</p>
        </div>
      ))}
    </section>
  );
}
