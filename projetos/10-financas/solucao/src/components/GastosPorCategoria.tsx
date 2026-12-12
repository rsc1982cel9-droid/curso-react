import { formatarReais } from "@/lib/formato";

export function GastosPorCategoria({ gastos }: { gastos: { categoria: string; total: number }[] }) {
  if (gastos.length === 0) return null;
  const maior = gastos[0].total;

  return (
    <section className="rounded-2xl border border-borda bg-cartao p-5 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold">Para onde foi o dinheiro</h2>
      <ul className="grid gap-3">
        {gastos.map((g) => (
          <li key={g.categoria}>
            <div className="mb-1 flex justify-between text-sm">
              <span>{g.categoria}</span>
              <span className="tabular-nums text-suave">{formatarReais(g.total)}</span>
            </div>
            <div className="h-2 rounded-full bg-borda">
              <div className="h-2 rounded-full bg-destaque" style={{ width: `${(g.total / maior) * 100}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
