import Link from "next/link";
import { nomeDoMes, somarMes } from "@/lib/formato";

export function SeletorMes({ mes }: { mes: string }) {
  const botao = "grid size-9 place-items-center rounded-lg border border-borda bg-cartao transition hover:border-destaque";

  return (
    <nav aria-label="Escolher mês" className="flex items-center gap-3">
      <Link href={`/?mes=${somarMes(mes, -1)}`} className={botao} aria-label="Mês anterior">‹</Link>
      <h2 className="min-w-44 text-center text-lg font-semibold capitalize" aria-live="polite">{nomeDoMes(mes)}</h2>
      <Link href={`/?mes=${somarMes(mes, 1)}`} className={botao} aria-label="Próximo mês">›</Link>
    </nav>
  );
}
