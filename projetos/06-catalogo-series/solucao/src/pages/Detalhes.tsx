import { useNavigate, useParams } from "react-router";
import { limparHtml, resumir, urls, type Serie } from "../api";
import { Mensagem } from "../components/Estado";
import { FormAvaliacao } from "../components/FormAvaliacao";
import { useFavoritos } from "../contexts/FavoritosContext";
import { useFetch } from "../hooks/useFetch";

export function Detalhes() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { dados: serie, carregando, erro } = useFetch<Serie>(id ? urls.detalhes(id) : null);
  const { ehFavorito, alternar } = useFavoritos();

  if (carregando) return <div className="h-96 animate-pulse rounded-2xl bg-slate-900" aria-label="Carregando" />;
  if (erro || !serie) return <Mensagem icone="😕" texto={erro === "Não encontrado" ? "Série não encontrada." : `Erro: ${erro}`} />;

  const favorito = ehFavorito(serie.id);

  return (
    <article>
      <button onClick={() => navigate(-1)} className="mb-4 text-sm text-slate-400 hover:text-white">
        ← Voltar
      </button>
      <div className="grid gap-6 md:grid-cols-[280px_1fr]">
        {serie.image ? (
          <img src={serie.image.original} alt={`Pôster de ${serie.name}`} className="w-full rounded-2xl border border-slate-800" />
        ) : (
          <div className="grid aspect-[2/3] place-items-center rounded-2xl bg-slate-800 text-6xl">📺</div>
        )}
        <div>
          <h1 className="text-4xl font-extrabold">{serie.name}</h1>
          <p className="mt-2 text-slate-400">
            {serie.premiered?.slice(0, 4) ?? "—"} · {serie.language ?? "—"} · ⭐ {serie.rating.average ?? "sem nota"}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {serie.genres.map((g) => (
              <span key={g} className="rounded-full border border-slate-700 px-3 py-1 text-xs">
                {g}
              </span>
            ))}
          </div>
          <button
            onClick={() => alternar(resumir(serie))}
            className={`mt-5 rounded-full px-5 py-2 font-semibold transition ${favorito ? "bg-slate-800 text-white" : "bg-cyan-400 text-slate-950 hover:bg-cyan-300"}`}
          >
            {favorito ? "⭐ Nos favoritos" : "☆ Favoritar"}
          </button>
          <p className="mt-6 leading-relaxed text-slate-300">{limparHtml(serie.summary) || "Sem resumo disponível."}</p>
          <FormAvaliacao serieId={serie.id} />
        </div>
      </div>
    </article>
  );
}
