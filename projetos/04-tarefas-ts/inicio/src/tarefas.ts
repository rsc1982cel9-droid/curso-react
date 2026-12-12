import type { Filtro, Tarefa } from "./tipos";

// Todas as funções são PURAS: recebem a lista e devolvem uma lista NOVA.
// Elas já compilam, mas ainda não fazem nada. Complete cada TODO.

export function adicionar(lista: Tarefa[], texto: string): Tarefa[] {
  // TODO 3: devolva [...lista, novaTarefa] com id: Date.now(), texto sem espaços nas pontas e feita: false
  void texto;
  return lista;
}

export function alternar(lista: Tarefa[], id: number): Tarefa[] {
  // TODO 4: use map
  void id;
  return lista;
}

export function remover(lista: Tarefa[], id: number): Tarefa[] {
  // TODO 5: use filter
  void id;
  return lista;
}

export function limparFeitas(lista: Tarefa[]): Tarefa[] {
  // TODO 6
  return lista;
}

export function filtrar(lista: Tarefa[], filtro: Filtro): Tarefa[] {
  // TODO 7: use switch (filtro) — com o union do TODO 2, o TS confere se você tratou todos os casos
  void filtro;
  return lista;
}

export function contarPendentes(lista: Tarefa[]): number {
  // TODO 8
  void lista;
  return 0;
}
