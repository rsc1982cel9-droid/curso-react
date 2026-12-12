import { describe, expect, it } from "vitest";
import type { Tarefa } from "../api/tipos";
import { contarPendentes, filtrar, ordenar, rotuloPendentes } from "./tarefas";

const tarefa = (id: number, feita: boolean, criadaEm: string): Tarefa => ({ id, texto: `T${id}`, feita, criadaEm, usuarioId: 1 });

const lista = [tarefa(1, true, "2026-01-02"), tarefa(2, false, "2026-01-01"), tarefa(3, false, "2026-01-03")];

describe("filtrar", () => {
  it("devolve só as pendentes", () => {
    expect(filtrar(lista, "pendentes").map((t) => t.id)).toEqual([2, 3]);
  });
  it("devolve só as feitas", () => {
    expect(filtrar(lista, "feitas").map((t) => t.id)).toEqual([1]);
  });
  it("devolve todas", () => {
    expect(filtrar(lista, "todas")).toHaveLength(3);
  });
});

describe("ordenar", () => {
  it("ordena das mais antigas para as mais recentes", () => {
    expect(ordenar(lista, "antigas").map((t) => t.id)).toEqual([2, 1, 3]);
  });
  it("ordena das mais recentes para as mais antigas", () => {
    expect(ordenar(lista, "recentes").map((t) => t.id)).toEqual([3, 1, 2]);
  });
  it("não altera a lista original", () => {
    ordenar(lista, "recentes");
    expect(lista.map((t) => t.id)).toEqual([1, 2, 3]);
  });
});

describe("pendentes", () => {
  it("conta as pendentes", () => {
    expect(contarPendentes(lista)).toBe(2);
  });
  it("monta o rótulo no singular, plural e vazio", () => {
    expect(rotuloPendentes(0)).toBe("Nenhuma pendente 🎉");
    expect(rotuloPendentes(1)).toBe("1 pendente");
    expect(rotuloPendentes(5)).toBe("5 pendentes");
  });
});
