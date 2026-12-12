import type { Filtro } from "../api/tipos";
import { usePreferencias } from "../stores/preferencias";

const FILTROS: { valor: Filtro; rotulo: string }[] = [
  { valor: "todas", rotulo: "Todas" },
  { valor: "pendentes", rotulo: "Pendentes" },
  { valor: "feitas", rotulo: "Feitas" },
];

export function Filtros() {
  const filtro = usePreferencias((s) => s.filtro);
  const setFiltro = usePreferencias((s) => s.setFiltro);

  return (
    <div role="group" aria-label="Filtrar tarefas" className="flex gap-1">
      {FILTROS.map((f) => (
        <button
          key={f.valor}
          onClick={() => setFiltro(f.valor)}
          aria-pressed={filtro === f.valor}
          className="rounded-lg border border-transparent px-2.5 py-1 hover:text-white aria-pressed:border-violet-400 aria-pressed:text-white"
        >
          {f.rotulo}
        </button>
      ))}
    </div>
  );
}
