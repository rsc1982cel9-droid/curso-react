import { useCallback, useState, type FormEvent } from "react";
import type { Tarefa } from "../api/tipos";
import { Filtros } from "../components/Filtros";
import { ItemTarefa } from "../components/ItemTarefa";
import { useAuth } from "../contexts/AuthContext";
import { useAtualizarTarefa, useCriarTarefa, useLimparFeitas, useRemoverTarefa, useTarefasVisiveis } from "../hooks/useTarefas";
import { usePreferencias } from "../stores/preferencias";
import { rotuloPendentes } from "../utils/tarefas";

export default function Tarefas() {
  const { usuario, sair } = useAuth();
  const [texto, setTexto] = useState("");
  const ordem = usePreferencias((s) => s.ordem);
  const alternarOrdem = usePreferencias((s) => s.alternarOrdem);

  const { tarefas, pendentes, temFeitas, isPending, isError, error, refetch } = useTarefasVisiveis();
  const criar = useCriarTarefa();
  const { mutate: atualizar } = useAtualizarTarefa();
  const { mutate: remover } = useRemoverTarefa();
  const limpar = useLimparFeitas();

  // funções estáveis: sem elas, o memo do ItemTarefa não teria efeito
  const alternar = useCallback((t: Tarefa) => atualizar({ id: t.id, feita: !t.feita }), [atualizar]);
  const excluir = useCallback((id: number) => remover(id), [remover]);

  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!texto.trim()) return;
    criar.mutate(texto.trim(), { onSuccess: () => setTexto("") });
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_rgb(236_72_153_/_0.2),_transparent_60%)] px-4 py-10">
      <main className="mx-auto max-w-xl rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">
        <header className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold">✅ Minhas tarefas</h1>
            <p className="text-sm text-slate-400">Olá, {usuario?.nome}!</p>
          </div>
          <button onClick={sair} className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm hover:border-red-400 hover:text-red-300">
            Sair
          </button>
        </header>

        <form onSubmit={enviar} className="flex gap-2">
          <label htmlFor="nova" className="sr-only">
            Nova tarefa
          </label>
          <input
            id="nova"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="O que precisa ser feito?"
            className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-violet-400"
          />
          <button disabled={criar.isPending} aria-label="Adicionar tarefa" className="w-12 rounded-xl bg-violet-500 text-2xl font-bold hover:bg-violet-400 disabled:opacity-60">
            +
          </button>
        </form>
        {criar.isError && (
          <p role="alert" className="mt-2 text-sm text-red-400">
            {criar.error.message}
          </p>
        )}

        {isPending ? (
          <ul className="mt-5 space-y-2" aria-label="Carregando tarefas">
            {[1, 2, 3].map((i) => (
              <li key={i} className="h-10 animate-pulse rounded-lg bg-slate-800" />
            ))}
          </ul>
        ) : isError ? (
          <div role="alert" className="mt-6 text-center text-sm text-red-300">
            <p>{error.message}</p>
            <button onClick={() => refetch()} className="mt-2 text-violet-400 hover:underline">
              Tentar de novo
            </button>
          </div>
        ) : tarefas.length === 0 ? (
          <p className="py-8 text-center text-slate-400">Nada por aqui. 🎉</p>
        ) : (
          <ul className="mt-5 divide-y divide-slate-800">
            {tarefas.map((t) => (
              <ItemTarefa key={t.id} tarefa={t} onAlternar={alternar} onRemover={excluir} />
            ))}
          </ul>
        )}

        <footer className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-400">
          <span role="status" aria-live="polite">
            {rotuloPendentes(pendentes)}
          </span>
          <Filtros />
          <div className="flex gap-3">
            <button onClick={alternarOrdem} className="hover:text-white" title="Alternar ordem">
              {ordem === "antigas" ? "↓ Antigas" : "↑ Recentes"}
            </button>
            {temFeitas && (
              <button onClick={() => limpar.mutate()} className="hover:text-red-300">
                Limpar feitas
              </button>
            )}
          </div>
        </footer>
      </main>
    </div>
  );
}
