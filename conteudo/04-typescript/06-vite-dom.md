# Projeto profissional: Vite + TypeScript

**Vite** é a ferramenta que cria e roda projetos front-end modernos: servidor rápido, recarrega ao salvar e gera a versão final otimizada. É a mesma que usaremos com React.

## Criar o projeto

```powershell
npm create vite@latest tarefas-ts -- --template vanilla-ts
cd tarefas-ts
npm install
npm run dev
```

Abra o endereço mostrado (geralmente `http://localhost:5173`).

## O que foi criado

```txt
tarefas-ts/
├── index.html          a página (carrega /src/main.ts)
├── package.json        scripts e dependências
├── tsconfig.json       regras do TypeScript ("strict": true!)
└── src/
    ├── main.ts         ponto de entrada
    └── style.css
```

| Comando | Faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Confere os tipos (`tsc`) e gera a pasta `dist/` |
| `npm run preview` | Testa a versão de produção |

## Tipando o DOM

`querySelector` pode não achar nada, então o TS avisa:

```ts
const campo = document.querySelector("#campo");
campo.value; // ❌ 'campo' is possibly 'null'  /  Property 'value' does not exist on type 'Element'
```

Diga **qual elemento** você espera e trate o `null`:

```ts
const campo = document.querySelector<HTMLInputElement>("#campo");
if (!campo) throw new Error("Campo não encontrado");
campo.value; // ✅ string
```

Ou crie um ajudante reutilizável:

```ts src/dom.ts
export function pegar<T extends HTMLElement>(seletor: string): T {
  const el = document.querySelector<T>(seletor);
  if (!el) throw new Error(`Elemento ${seletor} não encontrado`);
  return el;
}

// uso
const lista = pegar<HTMLUListElement>("#lista");
const form = pegar<HTMLFormElement>("#form");
```

## Eventos tipados

```ts
form.addEventListener("submit", (e: SubmitEvent) => {
  e.preventDefault();
});

lista.addEventListener("click", (e) => {
  const alvo = e.target as HTMLElement;  // target pode ser qualquer coisa
  const id = Number(alvo.dataset.id);
});
```

> 💡 Tipos comuns: `HTMLInputElement`, `HTMLButtonElement`, `HTMLFormElement`, `HTMLUListElement`, `HTMLDivElement`, `HTMLImageElement`.

:::exercicio Contador em TS
Crie um projeto Vite vanilla-ts e faça um contador com botões `+` e `-`, tipando os elementos com `pegar<HTMLButtonElement>`. Rode `npm run build` para conferir que não há erros.
:::solucao
```ts src/main.ts
import { pegar } from "./dom";

let valor = 0;
const saida = pegar<HTMLSpanElement>("#valor");

const render = () => (saida.textContent = String(valor));

pegar<HTMLButtonElement>("#mais").addEventListener("click", () => { valor++; render(); });
pegar<HTMLButtonElement>("#menos").addEventListener("click", () => { valor--; render(); });

render();
```
:::fim
