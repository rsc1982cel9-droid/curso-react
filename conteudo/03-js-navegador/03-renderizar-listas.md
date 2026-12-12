# Desenhar listas a partir de dados

Esta é a aula mais importante antes do React. A ideia:

> 🎯 **Os dados mandam. A tela é só um desenho dos dados.** Mudou o array? Redesenha a lista.

```js
let tarefas = [
  { id: 1, texto: "Estudar DOM", feita: true },
  { id: 2, texto: "Fazer o projeto", feita: false },
];

function render() {
  lista.innerHTML = "";                       // limpa
  tarefas.forEach((t) => {
    const li = document.createElement("li");  // cria
    li.textContent = t.texto;                 // texto seguro
    if (t.feita) li.classList.add("feita");
    lista.append(li);                         // coloca na página
  });
}
```

Toda ação segue o mesmo ciclo: **altera o array → chama `render()`**.

> ⚠️ Nunca coloque texto digitado pelo usuário em `innerHTML` — a pessoa poderia injetar código. Use `textContent` (ou `createElement`).

## Um clique em qualquer item: delegação de eventos

Em vez de um listener por item, coloque **um** na lista e descubra quem foi clicado com `data-*`:

```js
lista.addEventListener("click", (e) => {
  const id = Number(e.target.dataset.id);   // lê data-id="2"
});
```

```playground
<style>
  body { font-family: system-ui; padding: 16px; max-width: 420px; }
  li { padding: 8px; cursor: pointer; border-bottom: 1px solid #eee; list-style: none; }
  .feita { text-decoration: line-through; color: #94a3b8; }
  input { padding: 8px; width: 70%; }
</style>

<form id="form"><input id="campo" placeholder="Nova tarefa" /><button>Adicionar</button></form>
<ul id="lista"></ul>
<p id="resumo"></p>

<script>
  let tarefas = [
    { id: 1, texto: "Estudar DOM", feita: true },
    { id: 2, texto: "Clique em mim para concluir", feita: false },
  ];
  const lista = document.querySelector("#lista");

  function render() {
    lista.innerHTML = "";
    tarefas.forEach((t) => {
      const li = document.createElement("li");
      li.textContent = t.texto;
      li.dataset.id = t.id;
      li.classList.toggle("feita", t.feita);
      lista.append(li);
    });
    const pendentes = tarefas.filter((t) => !t.feita).length;
    document.querySelector("#resumo").textContent = `${pendentes} pendente(s)`;
  }

  document.querySelector("#form").addEventListener("submit", (e) => {
    e.preventDefault();
    const campo = document.querySelector("#campo");
    if (!campo.value.trim()) return;
    tarefas = [...tarefas, { id: Date.now(), texto: campo.value.trim(), feita: false }];
    campo.value = "";
    render();
  });

  lista.addEventListener("click", (e) => {
    const id = Number(e.target.dataset.id);
    tarefas = tarefas.map((t) => (t.id === id ? { ...t, feita: !t.feita } : t));
    render();
  });

  render();
</script>
```

Repare: `map` + spread para alternar, `filter` para contar. Tudo do módulo 02 em ação.

:::exercicio Excluir com duplo clique
No playground, faça um **duplo clique** (`dblclick`) remover a tarefa do array.
:::solucao
```js
lista.addEventListener("dblclick", (e) => {
  const id = Number(e.target.dataset.id);
  tarefas = tarefas.filter((t) => t.id !== id);
  render();
});
```
:::fim
