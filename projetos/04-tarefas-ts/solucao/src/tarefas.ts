import type { Filtro, Tarefa } from "./tipos";

export function criar(texto: string): Tarefa {
  return { id: Date.now(), texto: texto.trim(), feita: false };
}

export function adicionar(lista: Tarefa[], texto: string): Tarefa[] {
  return [...lista, criar(texto)];
}

export function alternar(lista: Tarefa[], id: number): Tarefa[] {
  return lista.map((t) => (t.id === id ? { ...t, feita: !t.feita } : t));
}

export function remover(lista: Tarefa[], id: number): Tarefa[] {
  return lista.filter((t) => t.id !== id);
}

export function atualizar(lista: Tarefa[], id: number, mudancas: Partial<Omit<Tarefa, "id">>): Tarefa[] {
  return lista.map((t) => (t.id === id ? { ...t, ...mudancas } : t));
}

export function limparFeitas(lista: Tarefa[]): Tarefa[] {
  return lista.filter((t) => !t.feita);
}

export function filtrar(lista: Tarefa[], filtro: Filtro): Tarefa[] {
  switch (filtro) {
    case "pendentes":
      return lista.filter((t) => !t.feita);
    case "feitas":
      return lista.filter((t) => t.feita);
    case "todas":
      return lista;
  }
}

export function contarPendentes(lista: Tarefa[]): number {
  return lista.filter((t) => !t.feita).length;
}
