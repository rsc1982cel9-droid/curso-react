import type { Filtro, Tarefa } from "../api/tipos";

export type Ordem = "antigas" | "recentes";

// Funções puras: fáceis de entender, reutilizar e testar.

export function filtrar(lista: Tarefa[], filtro: Filtro): Tarefa[] {
  if (filtro === "pendentes") return lista.filter((t) => !t.feita);
  if (filtro === "feitas") return lista.filter((t) => t.feita);
  return lista;
}

export function ordenar(lista: Tarefa[], ordem: Ordem): Tarefa[] {
  const copia = [...lista].sort((a, b) => a.criadaEm.localeCompare(b.criadaEm));
  return ordem === "recentes" ? copia.reverse() : copia;
}

export function contarPendentes(lista: Tarefa[]): number {
  return lista.filter((t) => !t.feita).length;
}

export function rotuloPendentes(n: number): string {
  if (n === 0) return "Nenhuma pendente 🎉";
  return `${n} ${n === 1 ? "pendente" : "pendentes"}`;
}
