import { NavLink, Outlet } from "react-router";
import { useFavoritos } from "../contexts/FavoritosContext";

const estiloLink = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-3 py-1.5 text-sm font-medium transition ${isActive ? "bg-cyan-400 text-slate-950" : "text-slate-300 hover:text-white"}`;

export function Layout() {
  const { favoritos } = useFavoritos();
  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_rgb(8_145_178_/_0.25),_transparent_60%)]">
      <header className="sticky top-0 z-10 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-3">
          <NavLink to="/" className="mr-auto text-xl font-extrabold tracking-tight">
            🍿 Mara<span className="text-cyan-400">tona</span>
          </NavLink>
          <NavLink to="/" end className={estiloLink}>
            Início
          </NavLink>
          <NavLink to="/favoritos" className={estiloLink}>
            ⭐ Favoritos <span className="ml-1 rounded-full bg-slate-800 px-2 text-xs text-white">{favoritos.length}</span>
          </NavLink>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>
      <footer className="py-8 text-center text-xs text-slate-500">Dados: TVMaze API · Projeto do Curso React</footer>
    </div>
  );
}
