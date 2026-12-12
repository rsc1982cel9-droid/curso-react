// Tipos (só o que usamos) da API do TVMaze
export type Serie = {
  id: number;
  name: string;
  genres: string[];
  premiered: string | null;
  rating: { average: number | null };
  image: { medium: string; original: string } | null;
  summary: string | null;
  language: string | null;
};

export type ResultadoBusca = { score: number; show: Serie };

// Resumo simplificado para guardar nos favoritos
export type SerieResumo = Pick<Serie, "id" | "name" | "genres" | "premiered" | "rating" | "image">;

const BASE = "https://api.tvmaze.com";

export const urls = {
  populares: (pagina = 0) => `${BASE}/shows?page=${pagina}`,
  busca: (termo: string) => `${BASE}/search/shows?q=${encodeURIComponent(termo)}`,
  detalhes: (id: string | number) => `${BASE}/shows/${id}`,
};

export const resumir = ({ id, name, genres, premiered, rating, image }: Serie): SerieResumo => ({
  id,
  name,
  genres,
  premiered,
  rating,
  image,
});

export const limparHtml = (html: string | null) => (html ?? "").replace(/<[^>]+>/g, "").trim();
