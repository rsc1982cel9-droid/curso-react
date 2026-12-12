# Conectando o React à sua API

Até aqui front e back viviam separados. Agora eles conversam. Rode os dois ao mesmo tempo, em **dois terminais**:

```powershell
# terminal 1 — a API do módulo 07
cd api-tarefas
npm run dev        # http://localhost:3333
```

```powershell
# terminal 2 — o front
cd tarefas-web
npm run dev        # http://localhost:5173
```

## O endereço da API em variável de ambiente

No Vite, variáveis que o front pode ler **começam com `VITE_`**:

```txt .env
VITE_API_URL=http://localhost:3333
```

```ts src/vite-env.d.ts
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string;
}
```

```ts
const BASE = import.meta.env.VITE_API_URL;
```

> ⚠️ Tudo que vai para o front é **público** — qualquer um vê no navegador. Nunca coloque segredos (como o `JWT_SECRET`) em variáveis `VITE_`.

## Um cliente HTTP em um lugar só

Em vez de espalhar `fetch` pelo app, crie uma função que já sabe o endereço, envia o token e transforma erros da API em exceções:

```ts src/api/cliente.ts
export class ErroApi extends Error {
  constructor(public status: number, message: string, public detalhes: { campo: string; mensagem: string }[] = []) {
    super(message);
  }
}

export async function api<T>(caminho: string, opcoes: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem("tarefas-token");

  const resposta = await fetch(`${import.meta.env.VITE_API_URL}${caminho}`, {
    ...opcoes,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...opcoes.headers,
    },
  });

  if (resposta.status === 204) return undefined as T;
  const corpo = await resposta.json().catch(() => ({}));

  if (!resposta.ok) throw new ErroApi(resposta.status, corpo.erro ?? `Erro ${resposta.status}`, corpo.detalhes);
  return corpo as T;
}
```

## Funções por recurso

```ts src/api/tarefas.ts
export const tarefasApi = {
  listar: () => api<Tarefa[]>("/tarefas"),
  criar: (texto: string) => api<Tarefa>("/tarefas", { method: "POST", body: JSON.stringify({ texto }) }),
  atualizar: (id: number, dados: Partial<Pick<Tarefa, "texto" | "feita">>) =>
    api<Tarefa>(`/tarefas/${id}`, { method: "PATCH", body: JSON.stringify(dados) }),
  remover: (id: number) => api<void>(`/tarefas/${id}`, { method: "DELETE" }),
};
```

Os componentes nunca sabem de URL, cabeçalho ou JSON — só chamam `tarefasApi.criar("...")`.

> 💡 Os tipos (`Tarefa`, `Usuario`) precisam bater com o que a API devolve. Em projetos maiores, front e back ficam no mesmo repositório (monorepo) e **compartilham** os tipos e os esquemas Zod.

## Alternativa: proxy do Vite

Em vez de CORS, o Vite pode repassar as chamadas para a API — o navegador acha que é tudo a mesma origem:

```ts vite.config.ts
export default defineConfig({
  plugins: [react()],
  server: { proxy: { "/api": { target: "http://localhost:3333", rewrite: (p) => p.replace(/^\/api/, "") } } },
});
```

Aí o front chama `fetch("/api/tarefas")`. Funciona só em desenvolvimento; em produção você volta a precisar de CORS (ou de um domínio só).

:::exercicio authApi
Escreva `authApi` com `login({ email, senha })`, `cadastro({ nome, email, senha })` e `eu()`, todas tipadas com `RespostaAuth = { usuario: Usuario; token: string }`.
:::solucao
```ts
export const authApi = {
  login: (dados: { email: string; senha: string }) =>
    api<RespostaAuth>("/auth/login", { method: "POST", body: JSON.stringify(dados) }),
  cadastro: (dados: { nome: string; email: string; senha: string }) =>
    api<RespostaAuth>("/auth/cadastro", { method: "POST", body: JSON.stringify(dados) }),
  eu: () => api<{ usuario: Usuario }>("/auth/eu"),
};
```
:::fim
