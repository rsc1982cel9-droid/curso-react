import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { tarefasApi } from "../api/tarefas";
import type { Tarefa } from "../api/tipos";
import { usePreferencias } from "../stores/preferencias";
import { contarPendentes, filtrar, ordenar } from "../utils/tarefas";

const CHAVE = ["tarefas"];

export function useTodasTarefas() {
  return useQuery({ queryKey: CHAVE, queryFn: () => tarefasApi.listar() });
}

// Lógica separada da apresentação: o componente só recebe o que vai desenhar
export function useTarefasVisiveis() {
  const filtro = usePreferencias((s) => s.filtro);
  const ordem = usePreferencias((s) => s.ordem);
  const consulta = useTodasTarefas();
  const todas = consulta.data ?? [];
  return {
    ...consulta,
    tarefas: ordenar(filtrar(todas, filtro), ordem),
    pendentes: contarPendentes(todas),
    temFeitas: todas.some((t) => t.feita),
  };
}

export function useCriarTarefa() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: tarefasApi.criar,
    onSuccess: (nova) => qc.setQueryData<Tarefa[]>(CHAVE, (atual = []) => [...atual, nova]),
  });
}

export function useAtualizarTarefa() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...dados }: { id: number; texto?: string; feita?: boolean }) => tarefasApi.atualizar(id, dados),
    onMutate: async ({ id, ...dados }) => {
      await qc.cancelQueries({ queryKey: CHAVE });
      const anterior = qc.getQueryData<Tarefa[]>(CHAVE);
      qc.setQueryData<Tarefa[]>(CHAVE, (atual = []) => atual.map((t) => (t.id === id ? { ...t, ...dados } : t)));
      return { anterior };
    },
    onError: (_erro, _vars, contexto) => qc.setQueryData(CHAVE, contexto?.anterior),
    onSettled: () => qc.invalidateQueries({ queryKey: CHAVE }),
  });
}

export function useRemoverTarefa() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: tarefasApi.remover,
    onMutate: async (id) => {
      await qc.cancelQueries({ queryKey: CHAVE });
      const anterior = qc.getQueryData<Tarefa[]>(CHAVE);
      qc.setQueryData<Tarefa[]>(CHAVE, (atual = []) => atual.filter((t) => t.id !== id));
      return { anterior };
    },
    onError: (_erro, _id, contexto) => qc.setQueryData(CHAVE, contexto?.anterior),
    onSettled: () => qc.invalidateQueries({ queryKey: CHAVE }),
  });
}

export function useLimparFeitas() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: tarefasApi.limparFeitas,
    onSuccess: () => qc.invalidateQueries({ queryKey: CHAVE }),
  });
}
