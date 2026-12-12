import type { Transacao } from "@/lib/dados";
import { formatarReais } from "@/lib/formato";
import { BotaoExcluir } from "./BotaoExcluir";

const dia = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", timeZone: "UTC" });

export function ListaTransacoes({ transacoes }: { transacoes: Transacao[] }) {
  if (transacoes.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-borda p-10 text-center text-suave">
        <p className="text-3xl">🪙</p>
        <p className="mt-2">Nenhuma transação neste mês.</p>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-borda overflow-hidden rounded-2xl border border-borda bg-cartao shadow-sm">
      {transacoes.map((t) => (
        <li key={t.id} className="flex items-center gap-3 px-4 py-3">
          <span aria-hidden className="text-xl">{t.tipo === "entrada" ? "💰" : "💸"}</span>
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium">{t.descricao}</p>
            <p className="text-sm text-suave">
              {t.categoria} · {dia.format(t.data)}
            </p>
          </div>
          <span className={`font-semibold tabular-nums ${t.tipo === "entrada" ? "text-emerald-500" : "text-rose-500"}`}>
            {t.tipo === "entrada" ? "+" : "−"} {formatarReais(t.valor)}
          </span>
          <BotaoExcluir id={t.id} descricao={t.descricao} />
        </li>
      ))}
    </ul>
  );
}
