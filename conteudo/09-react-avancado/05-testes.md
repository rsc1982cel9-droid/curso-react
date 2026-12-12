# Testes automatizados com Vitest e Testing Library

Testes são código que confere se seu código funciona. Você roda um comando e, em segundos, sabe se quebrou algo — sem clicar em tudo de novo.

```powershell
npm install -D vitest jsdom @testing-library/react @testing-library/user-event @testing-library/jest-dom
```

```ts vite.config.ts
/// <reference types="vitest/config" />
export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: "jsdom",            // simula o navegador
    setupFiles: "./src/setupTests.ts",
  },
});
```

```ts src/setupTests.ts
import "@testing-library/jest-dom/vitest";
```

```json package.json
"scripts": { "test": "vitest" }
```

## 1. Testando funções puras (o mais fácil e valioso)

```ts src/utils/tarefas.ts
export function filtrar(lista: Tarefa[], filtro: Filtro): Tarefa[] {
  if (filtro === "pendentes") return lista.filter((t) => !t.feita);
  if (filtro === "feitas") return lista.filter((t) => t.feita);
  return lista;
}
```

```ts src/utils/tarefas.test.ts
import { describe, expect, it } from "vitest";
import { filtrar } from "./tarefas";

const lista = [
  { id: 1, texto: "A", feita: true },
  { id: 2, texto: "B", feita: false },
];

describe("filtrar", () => {
  it("retorna só as pendentes", () => {
    expect(filtrar(lista, "pendentes")).toEqual([lista[1]]);
  });

  it("retorna tudo com 'todas'", () => {
    expect(filtrar(lista, "todas")).toHaveLength(2);
  });
});
```

Padrão de todo teste: **prepara → executa → confere** (*arrange, act, assert*).

## 2. Testando componentes como um usuário

A Testing Library incentiva testar o que a pessoa **vê e faz**, não detalhes internos:

```tsx src/components/Contador.test.tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { Contador } from "./Contador";

it("soma 1 ao clicar", async () => {
  const usuario = userEvent.setup();
  render(<Contador />);

  await usuario.click(screen.getByRole("button", { name: "+1" }));

  expect(screen.getByText("Valor: 1")).toBeInTheDocument();
});
```

| Buscar por… | Use |
|---|---|
| Papel e nome acessível (preferido) | `getByRole("button", { name: "Salvar" })` |
| Rótulo de campo | `getByLabelText("E-mail")` |
| Texto | `getByText("Nada por aqui")` |
| Algo que **não** deve estar | `queryByText(...)` → `null` |
| Algo que aparece depois (assíncrono) | `await findByText(...)` |

## 3. Simulando a API com `vi.mock`

```tsx
import { vi } from "vitest";
import { authApi } from "../api/auth";

vi.mock("../api/auth", () => ({
  authApi: { login: vi.fn() },
}));

it("mostra o erro de senha errada", async () => {
  vi.mocked(authApi.login).mockRejectedValue(new Error("E-mail ou senha incorretos"));
  // render... digitar... clicar...
  expect(await screen.findByRole("alert")).toHaveTextContent("E-mail ou senha incorretos");
});
```

## O que testar?

- ✅ Regras de negócio (funções puras, reducers, stores).
- ✅ Fluxos importantes: login, criar item, validação de formulário.
- ❌ Detalhes de implementação (nome de estado, classes CSS).
- ❌ Bibliotecas de terceiros (o React Router já é testado pelos autores).

> 💡 Rode `npx vitest --coverage` para ver quais linhas seus testes cobrem. Não persiga 100% — persiga confiança.

:::exercicio Teste o reducer
Escreva testes para o `reducer` do contador com desfazer (aula 1): somar 10 depois desfazer volta a 0; desfazer com histórico vazio não muda nada.
:::solucao
```ts
import { describe, expect, it } from "vitest";
import { reducer } from "./reducer";

describe("reducer do contador", () => {
  it("desfaz a última soma", () => {
    const depoisDeSomar = reducer({ contagem: 0, historico: [] }, { tipo: "somar", valor: 10 });
    expect(depoisDeSomar.contagem).toBe(10);
    expect(reducer(depoisDeSomar, { tipo: "desfazer" }).contagem).toBe(0);
  });

  it("não muda nada sem histórico", () => {
    const estado = { contagem: 5, historico: [] };
    expect(reducer(estado, { tipo: "desfazer" })).toBe(estado);
  });
});
```
:::fim
