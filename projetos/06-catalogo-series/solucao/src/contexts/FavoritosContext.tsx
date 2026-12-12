import { createContext, useContext, type ReactNode } from "react";
import type { SerieResumo } from "../api";
import { useLocalStorage } from "../hooks/useLocalStorage";

export type Avaliacao = { nota: number; comentario: string; data: string };

type FavoritosContexto = {
  favoritos: SerieResumo[];
  ehFavorito: (id: number) => boolean;
  alternar: (serie: SerieResumo) => void;
  avaliacoes: Record<number, Avaliacao>;
  avaliar: (id: number, avaliacao: Avaliacao) => void;
};

const FavoritosContext = createContext<FavoritosContexto | null>(null);

export function FavoritosProvider({ children }: { children: ReactNode }) {
  const [favoritos, setFavoritos] = useLocalStorage<SerieResumo[]>("maratona-favoritos", []);
  const [avaliacoes, setAvaliacoes] = useLocalStorage<Record<number, Avaliacao>>("maratona-avaliacoes", {});

  const ehFavorito = (id: number) => favoritos.some((s) => s.id === id);

  const alternar = (serie: SerieResumo) =>
    setFavoritos((atual) => (atual.some((s) => s.id === serie.id) ? atual.filter((s) => s.id !== serie.id) : [...atual, serie]));

  const avaliar = (id: number, avaliacao: Avaliacao) => setAvaliacoes((atual) => ({ ...atual, [id]: avaliacao }));

  return (
    <FavoritosContext.Provider value={{ favoritos, ehFavorito, alternar, avaliacoes, avaliar }}>
      {children}
    </FavoritosContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useFavoritos() {
  const ctx = useContext(FavoritosContext);
  if (!ctx) throw new Error("useFavoritos precisa estar dentro de <FavoritosProvider>");
  return ctx;
}
