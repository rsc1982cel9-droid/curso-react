import { Link } from "react-router";
import type { SerieResumo } from "../api";
import { useFavoritos } from "../contexts/FavoritosContext";

export function CardSerie({ serie }: { serie: SerieResumo }) {
  const { ehFavorito, alternar } = useFavoritos();
  const favorito = ehFavorito(serie.id);

  return (
    <article className="group relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900 transition hover:-translate-y-1 hover:border-cyan-400">
      <Link to={`/serie/${serie.id}`}>
        {serie.image ? (
          <img src={serie.image.medium} alt={`Pôster de ${serie.name}`} loading="lazy" className="aspect-[2/3] w-full object-cover" />
        ) : (
          <div className="grid aspect-[2/3] place-items-center bg-slate-800 text-4xl">📺</div>
        )}
        <div className="p-3">
          <h3 className="truncate font-semibold">{serie.name}</h3>
          <p className="text-xs text-slate-400">
            {serie.premiered?.slice(0, 4) ?? "—"} · ⭐ {serie.rating.average ?? "s/ nota"}
          </p>
        </div>
      </Link>
      <button
        onClick={() => alternar(serie)}
        aria-label={favorito ? `Remover ${serie.name} dos favoritos` : `Favoritar ${serie.name}`}
        className="absolute right-2 top-2 grid size-9 place-items-center rounded-full bg-slate-950/70 text-lg backdrop-blur transition hover:scale-110"
      >
        {favorito ? "⭐" : "☆"}
      </button>
    </article>
  );
}
