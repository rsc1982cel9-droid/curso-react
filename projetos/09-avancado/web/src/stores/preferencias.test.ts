import { beforeEach, describe, expect, it } from "vitest";
import { usePreferencias } from "./preferencias";

describe("store de preferências", () => {
  beforeEach(() => usePreferencias.setState({ filtro: "todas", ordem: "antigas" }));

  it("troca o filtro", () => {
    usePreferencias.getState().setFiltro("feitas");
    expect(usePreferencias.getState().filtro).toBe("feitas");
  });

  it("alterna a ordem e salva no localStorage", () => {
    usePreferencias.getState().alternarOrdem();
    expect(usePreferencias.getState().ordem).toBe("recentes");
    expect(localStorage.getItem("tarefas-preferencias")).toContain("recentes");
  });
});
