import { api } from "./cliente";
import type { RespostaAuth, Usuario } from "./tipos";

export const authApi = {
  login: (dados: { email: string; senha: string }) =>
    api<RespostaAuth>("/auth/login", { method: "POST", body: JSON.stringify(dados) }),
  cadastro: (dados: { nome: string; email: string; senha: string }) =>
    api<RespostaAuth>("/auth/cadastro", { method: "POST", body: JSON.stringify(dados) }),
  eu: () => api<{ usuario: Usuario }>("/auth/eu"),
};
