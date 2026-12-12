import { memo } from "react";
import type { Tarefa } from "../api/tipos";

type ItemTarefaProps = {
  tarefa: Tarefa;
  onAlternar: (tarefa: Tarefa) => void;
  onRemover: (id: number) => void;
};

// memo: só redesenha quando esta tarefa (ou as funções) mudarem
export const ItemTarefa = memo(function ItemTarefa({ tarefa, onAlternar, onRemover }: ItemTarefaProps) {
  return (
    <li className="group flex items-center gap-3 py-3">
      <input
        id={`tarefa-${tarefa.id}`}
        type="checkbox"
        checked={tarefa.feita}
        onChange={() => onAlternar(tarefa)}
        className="size-5 accent-violet-500"
      />
      <label htmlFor={`tarefa-${tarefa.id}`} className={`flex-1 cursor-pointer break-words ${tarefa.feita ? "text-slate-500 line-through" : ""}`}>
        {tarefa.texto}
      </label>
      <button
        onClick={() => onRemover(tarefa.id)}
        aria-label={`Excluir ${tarefa.texto}`}
        className="rounded opacity-40 transition group-hover:opacity-100 focus-visible:opacity-100"
      >
        🗑️
      </button>
    </li>
  );
});
