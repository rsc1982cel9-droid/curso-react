"use client";

import { useTransition } from "react";
import { excluirTransacao } from "@/app/actions";

export function BotaoExcluir({ id, descricao }: { id: number; descricao: string }) {
  const [pendente, iniciar] = useTransition();

  return (
    <button
      onClick={() => {
        if (confirm(`Excluir "${descricao}"?`)) iniciar(() => excluirTransacao(id));
      }}
      disabled={pendente}
      aria-label={`Excluir ${descricao}`}
      className="rounded-md px-2 py-1 text-suave transition hover:bg-rose-500/10 hover:text-rose-500 disabled:opacity-40"
    >
      {pendente ? "…" : "✕"}
    </button>
  );
}
