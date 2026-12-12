import { Link } from "react-router";
import { CardSerie } from "../components/CardSerie";
import { Mensagem } from "../components/Estado";
import { useFavoritos } from "../contexts/FavoritosContext";

export function Favoritos() {
  const { favoritos } = useFavoritos();

  return (
    <>
      <h1 className="mb-6 text-3xl font-extrabold">⭐ Seus favoritos</h1>
      {favoritos.length === 0 ? (
        <>
          <Mensagem icone="📭" texto="Você ainda não favoritou nenhuma série." />
          <p className="text-center">
            <Link to="/" className="text-cyan-400 hover:underline">
              Explorar séries →
            </Link>
          </p>
        </>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {favoritos.map((s) => (
            <CardSerie key={s.id} serie={s} />
          ))}
        </div>
      )}
    </>
  );
}
