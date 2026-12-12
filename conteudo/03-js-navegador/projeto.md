## O desafio

Construir uma **lista de tarefas completa** com JavaScript puro. Você vai reconstruir este mesmo app em TypeScript (módulo 04) e em React (módulo 05) — e vai sentir na pele por que o React existe.

## Como deve ficar

```txt
┌─────────────────────────────────────────┐
│  ✅ Minhas tarefas                       │
│  [ O que precisa ser feito?    ] [ + ]  │
│                                         │
│  ☑ ~~Estudar DOM~~                  🗑  │
│  ☐ Fazer o projeto do módulo 03     🗑  │
│  ☐ Revisar async/await              🗑  │
│                                         │
│  2 pendentes   [Todas] Pendentes Feitas │
│                         Limpar feitas   │
└─────────────────────────────────────────┘
```

## A arquitetura (siga à risca!)

```js
// 1. ESTADO: a única fonte da verdade
let tarefas = carregar();   // do localStorage
let filtro = "todas";

// 2. AÇÕES: alteram o estado e chamam atualizar()
function adicionar(texto) { ... }
function alternar(id) { ... }
function remover(id) { ... }

// 3. ATUALIZAR: salva e redesenha
function atualizar() {
  salvar();
  render();
}

// 4. RENDER: desenha a tela a partir do estado (nunca o contrário)
function render() { ... }
```

## Como começar

1. Copie `projetos/03-lista-tarefas/inicio` (HTML e CSS prontos, `app.js` com TODOs).
2. Abra com o Live Server e complete o `app.js` na ordem dos TODOs.

> 💡 Use **delegação de eventos**: um único `addEventListener("click")` na `<ul>` que descobre a ação pelo `data-acao` e a tarefa pelo `data-id`.

:::desafio Extra: app de séries
Transforme o exemplo da aula de `fetch` em um app completo: busca, cards com nota (`show.rating.average`), e um botão ⭐ para **favoritar** séries, salvando os favoritos no localStorage. Solução em `projetos/03-busca-series`.
:::fim
