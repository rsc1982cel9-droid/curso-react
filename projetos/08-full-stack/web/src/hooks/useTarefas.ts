import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { tarefasApi } from "../api/tarefas";
import type { Filtro, Tarefa } from "../api/tipos";

// Todas as tarefas ficam em cache com a chave ["tarefas"]; o filtro é feito no front.
const CHAVE = ["tarefas"];

export function useTarefas(filtro: Filtro) {
  return useQuery({
    queryKey: CHAVE,
    queryFn: () => tarefasApi.listar(),
    select: (lista) => (filtro === "pendentes" ? lista.filter((t) => !t.feita) : filtro === "feitas" ? lista.filter((t) => t.feita) : lista),
  });
}

export function useCriarTarefa() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: tarefasApi.criar,
    onSuccess: (nova) => qc.setQueryData<Tarefa[]>(CHAVE, (atual = []) => [...atual, nova]),
  });
}

// Atualização OTIMISTA: muda a tela na hora e desfaz se a API falhar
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
