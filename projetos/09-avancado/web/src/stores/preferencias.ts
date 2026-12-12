import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Filtro } from "../api/tipos";
import type { Ordem } from "../utils/tarefas";

type Preferencias = {
  filtro: Filtro;
  ordem: Ordem;
  setFiltro: (filtro: Filtro) => void;
  alternarOrdem: () => void;
};

// Estado global de interface, salvo no localStorage ("tarefas-preferencias")
export const usePreferencias = create<Preferencias>()(
  persist(
    (set) => ({
      filtro: "todas",
      ordem: "antigas",
      setFiltro: (filtro) => set({ filtro }),
      alternarOrdem: () => set((s) => ({ ordem: s.ordem === "antigas" ? "recentes" : "antigas" })),
    }),
    { name: "tarefas-preferencias" },
  ),
);
