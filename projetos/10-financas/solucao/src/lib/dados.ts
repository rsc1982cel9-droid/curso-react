import "server-only";
import { db } from "./db";
import { somarMes, type Tipo } from "./formato";

export async function listarTransacoes(mes: string) {
  const inicio = new Date(`${mes}-01T00:00:00Z`);
  const fim = new Date(`${somarMes(mes, 1)}-01T00:00:00Z`);

  const transacoes = await db.transacao.findMany({
    where: { data: { gte: inicio, lt: fim } },
    orderBy: [{ data: "desc" }, { id: "desc" }],
  });

  return transacoes.map((t) => ({ ...t, tipo: t.tipo as Tipo }));
}

export type Transacao = Awaited<ReturnType<typeof listarTransacoes>>[number];

export function resumir(transacoes: Transacao[]) {
  let entradas = 0;
  let saidas = 0;
  const porCategoria = new Map<string, number>();

  for (const t of transacoes) {
    if (t.tipo === "entrada") {
      entradas += t.valor;
    } else {
      saidas += t.valor;
      porCategoria.set(t.categoria, (porCategoria.get(t.categoria) ?? 0) + t.valor);
    }
  }

  const gastos = [...porCategoria]
    .map(([categoria, total]) => ({ categoria, total }))
    .sort((a, b) => b.total - a.total);

  return { entradas, saidas, saldo: entradas - saidas, gastos };
}
