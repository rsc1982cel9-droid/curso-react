export type Usuario = { id: number; nome: string; email: string };
export type RespostaAuth = { usuario: Usuario; token: string };

export type Tarefa = {
  id: number;
  texto: string;
  feita: boolean;
  criadaEm: string;
  usuarioId: number;
};

export type Filtro = "todas" | "pendentes" | "feitas";
