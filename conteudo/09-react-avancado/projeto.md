## O desafio

O app de tarefas do módulo 08 funciona. Agora ele vai ficar **profissional**: estado global organizado, mais rápido, acessível e com **testes automáticos** que avisam quando algo quebra.

```txt
web/src/
├── stores/preferencias.ts      Zustand + persist (filtro e ordem)
├── utils/tarefas.ts            filtrar, ordenar, contarPendentes (funções puras)
├── components/
│   ├── ItemTarefa.tsx          React.memo + label acessível
│   ├── Filtros.tsx             botões com aria-pressed
│   └── ErroInesperado.tsx      tela do Error Boundary
├── pages/                      Entrar e Tarefas carregadas com lazy()
├── main.tsx                    Suspense + ErrorBoundary
└── **/*.test.ts(x)             Vitest + Testing Library
```

## Passo a passo

1. Copie a pasta `web` do projeto 08 e instale as novidades:

```powershell
npm install zustand react-error-boundary
npm install -D vitest jsdom @testing-library/react @testing-library/user-event @testing-library/jest-dom
```

2. Mova a lógica de filtro e ordem para `utils/tarefas.ts` e **teste primeiro** essas funções.
3. Crie a store de preferências com `persist` e use seletores nos componentes.
4. Extraia o `ItemTarefa` com `memo` e passe callbacks com `useCallback`.
5. Troque os imports das páginas por `lazy(() => import(...))` e envolva as rotas com `Suspense` e `ErrorBoundary`.
6. Revise a acessibilidade: navegue só com o **Tab**, use labels e `aria-pressed`.
7. Escreva os testes de componente e da tela de login com a API simulada.

## Rodando

```powershell
# terminal 1: a API (projeto 07)
cd projetos/07-api-tarefas/solucao
npm run dev
```

```powershell
# terminal 2: o front
cd projetos/09-avancado/web
npm install
Copy-Item .env.example .env
npm run dev
```

```powershell
# os testes (não precisam da API)
npm run test:run
```

> 💡 Rode `npm run build` e repare na lista de arquivos: `Entrar-xxxx.js` e `Tarefas-xxxx.js` saem separados. É o code splitting do `lazy()` em ação.

> 🎯 Para testar o Error Boundary, jogue um `throw new Error("teste")` dentro do componente `Tarefas` e veja a tela amigável no lugar da tela branca.

:::desafio Extra
Adicione um campo de busca que filtra as tarefas pelo texto, com o termo guardado na store (sem persistir). Escreva um teste para a função de busca e outro para o componente `Filtros`.
:::fim
