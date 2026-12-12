import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { Tarefa } from "../api/tipos";
import { ItemTarefa } from "./ItemTarefa";

const tarefa: Tarefa = { id: 7, texto: "Escrever testes", feita: false, criadaEm: "2026-01-01", usuarioId: 1 };

describe("ItemTarefa", () => {
  it("avisa o pai ao marcar e ao excluir", async () => {
    const usuario = userEvent.setup();
    const onAlternar = vi.fn();
    const onRemover = vi.fn();
    render(
      <ul>
        <ItemTarefa tarefa={tarefa} onAlternar={onAlternar} onRemover={onRemover} />
      </ul>,
    );

    // o checkbox é encontrado pelo texto do label: acessível = testável
    await usuario.click(screen.getByRole("checkbox", { name: "Escrever testes" }));
    expect(onAlternar).toHaveBeenCalledWith(tarefa);

    await usuario.click(screen.getByRole("button", { name: "Excluir Escrever testes" }));
    expect(onRemover).toHaveBeenCalledWith(7);
  });

  it("mostra a tarefa feita como marcada", () => {
    render(
      <ul>
        <ItemTarefa tarefa={{ ...tarefa, feita: true }} onAlternar={() => {}} onRemover={() => {}} />
      </ul>,
    );
    expect(screen.getByRole("checkbox")).toBeChecked();
  });
});
