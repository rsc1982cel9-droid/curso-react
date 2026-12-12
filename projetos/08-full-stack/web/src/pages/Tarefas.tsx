import { useState, type FormEvent } from "react";
import type { Filtro } from "../api/tipos";
import { useAuth } from "../contexts/AuthContext";
import { useAtualizarTarefa, useCriarTarefa, useLimparFeitas, useRemoverTarefa, useTarefas } from "../hooks/useTarefas";

const FILTROS: { valor: Filtro; rotulo: string }[] = [
  { valor: "todas", rotulo: "Todas" },
  { valor: "pendentes", rotulo: "Pendentes" },
  { valor: "feitas", rotulo: "Feitas" },
];

export function Tarefas() {
  const { usuario, sair } = useAuth();
  const [filtro, setFiltro] = useState<Filtro>("todas");
  const [texto, setTexto] = useState("");

  const { data: tarefas = [], isPending, isError, error, refetch } = useTarefas(filtro);
  const todas = useTarefas("todas").data ?? [];
  const criar = useCriarTarefa();
  const atualizar = useAtualizarTarefa();
  const remover = useRemoverTarefa();
  const limpar = useLimparFeitas();

  const pendentes = todas.filter((t) => !t.feita).length;

  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!texto.trim()) return;
    criar.mutate(texto.trim(), { onSuccess: () => setTexto("") });
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_rgb(139_92_246_/_0.25),_transparent_60%)] px-4 py-10">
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
          <input
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="O que precisa ser feito?"
            aria-label="Nova tarefa"
            className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-violet-400"
          />
          <button disabled={criar.isPending} aria-label="Adicionar" className="w-12 rounded-xl bg-violet-500 text-2xl font-bold hover:bg-violet-400 disabled:opacity-60">
            +
          </button>
        </form>
        {criar.isError && <p className="mt-2 text-sm text-red-400">{criar.error.message}</p>}

        {isPending ? (
          <ul className="mt-5 space-y-2" aria-label="Carregando">
            {[1, 2, 3].map((i) => (
              <li key={i} className="h-10 animate-pulse rounded-lg bg-slate-800" />
            ))}
          </ul>
        ) : isError ? (
          <div className="mt-6 text-center text-sm text-red-300">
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
              <li key={t.id} className="group flex items-center gap-3 py-3">
                <input
                  type="checkbox"
                  checked={t.feita}
                  onChange={() => atualizar.mutate({ id: t.id, feita: !t.feita })}
                  aria-label={`Concluir ${t.texto}`}
                  className="size-5 accent-violet-500"
                />
                <span className={`flex-1 break-words ${t.feita ? "text-slate-500 line-through" : ""}`}>{t.texto}</span>
                <button onClick={() => remover.mutate(t.id)} aria-label={`Excluir ${t.texto}`} className="opacity-40 transition group-hover:opacity-100">
                  🗑️
                </button>
              </li>
            ))}
          </ul>
        )}

        <footer className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-400">
          <span>
            {pendentes} {pendentes === 1 ? "pendente" : "pendentes"}
          </span>
          <div className="flex gap-1">
            {FILTROS.map((f) => (
              <button
                key={f.valor}
                onClick={() => setFiltro(f.valor)}
                className={`rounded-lg px-2.5 py-1 ${filtro === f.valor ? "border border-violet-400 text-white" : "border border-transparent hover:text-white"}`}
              >
                {f.rotulo}
              </button>
            ))}
          </div>
          {todas.some((t) => t.feita) && (
            <button onClick={() => limpar.mutate()} className="hover:text-red-300">
              Limpar feitas
            </button>
          )}
        </footer>
      </main>
    </div>
  );
}
