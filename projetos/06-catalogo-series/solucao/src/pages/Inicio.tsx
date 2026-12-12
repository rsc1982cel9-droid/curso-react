import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { resumir, urls, type ResultadoBusca, type Serie } from "../api";
import { CardSerie } from "../components/CardSerie";
import { Carregando, Mensagem } from "../components/Estado";
import { useDebounce } from "../hooks/useDebounce";
import { useFetch } from "../hooks/useFetch";

export function Inicio() {
  const [params, setParams] = useSearchParams();
  const [texto, setTexto] = useState(params.get("q") ?? "");
  const busca = useDebounce(texto.trim(), 400);

  // a busca vai para a URL (?q=...), assim o link pode ser compartilhado
  useEffect(() => {
    setParams(busca ? { q: busca } : {}, { replace: true });
  }, [busca, setParams]);

  const populares = useFetch<Serie[]>(busca ? null : urls.populares());
  const resultados = useFetch<ResultadoBusca[]>(busca ? urls.busca(busca) : null);

  const { carregando, erro } = busca ? resultados : populares;
  const series = busca ? (resultados.dados ?? []).map((r) => r.show) : (populares.dados ?? []).slice(0, 48);

  return (
    <>
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold">{busca ? `Resultados para “${busca}”` : "Séries populares"}</h1>
        <input
          type="search"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Buscar uma série..."
          aria-label="Buscar série"
          className="mt-4 w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 outline-none focus:border-cyan-400"
        />
      </div>

      {carregando ? (
        <Carregando />
      ) : erro ? (
        <Mensagem icone="⚠️" texto={`Não foi possível carregar: ${erro}`} />
      ) : series.length === 0 ? (
        <Mensagem icone="🔍" texto="Nenhuma série encontrada." />
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {series.map((s) => (
            <CardSerie key={s.id} serie={resumir(s)} />
          ))}
        </div>
      )}
    </>
  );
}
