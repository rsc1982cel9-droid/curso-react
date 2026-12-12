import { api } from "./cliente";
import type { Filtro, Tarefa } from "./tipos";

export const tarefasApi = {
  listar: (status: Filtro = "todas") => api<Tarefa[]>(`/tarefas?status=${status}`),
  criar: (texto: string) => api<Tarefa>("/tarefas", { method: "POST", body: JSON.stringify({ texto }) }),
  atualizar: (id: number, dados: Partial<Pick<Tarefa, "texto" | "feita">>) =>
    api<Tarefa>(`/tarefas/${id}`, { method: "PATCH", body: JSON.stringify(dados) }),
  remover: (id: number) => api<void>(`/tarefas/${id}`, { method: "DELETE" }),
  limparFeitas: () => api<{ removidas: number }>("/tarefas?status=feitas", { method: "DELETE" }),
};
