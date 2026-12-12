# Eventos: reagindo ao usuário

Um **evento** é algo que acontece: clique, tecla, envio de formulário. Você "escuta" e executa uma função:

```js
botao.addEventListener("click", () => {
  console.log("Clicou!");
});
```

## Eventos mais usados

| Evento | Quando |
|---|---|
| `click` | Clique |
| `input` | A cada letra digitada |
| `change` | Ao mudar um select/checkbox |
| `submit` | Envio de formulário |
| `keydown` | Tecla pressionada |

## O objeto `event`

A função recebe detalhes do que aconteceu:

```js
campo.addEventListener("input", (event) => {
  console.log(event.target.value);   // o texto digitado
});

form.addEventListener("submit", (event) => {
  event.preventDefault();            // não recarregar a página!
});
```

```playground
<style>
  body { font-family: system-ui; padding: 16px; }
  button { font-size: 1.2rem; padding: 8px 16px; border-radius: 8px; border: none; background: #22c55e; color: white; cursor: pointer; }
  .previa { font-size: 1.5rem; color: #16a34a; min-height: 2rem; }
</style>

<p>Cliques: <strong id="contador">0</strong></p>
<button id="mais">+1</button>
<button id="zerar" style="background:#64748b">Zerar</button>

<hr />

<form id="form">
  <input id="nome" placeholder="Digite seu nome" autocomplete="off" />
  <button>Saudar</button>
</form>
<p class="previa" id="previa"></p>

<script>
  let cliques = 0;
  const contador = document.querySelector("#contador");

  document.querySelector("#mais").addEventListener("click", () => {
    cliques++;
    contador.textContent = cliques;
  });
  document.querySelector("#zerar").addEventListener("click", () => {
    cliques = 0;
    contador.textContent = cliques;
  });

  const nome = document.querySelector("#nome");
  const previa = document.querySelector("#previa");
  nome.addEventListener("input", (e) => (previa.textContent = e.target.value));

  document.querySelector("#form").addEventListener("submit", (e) => {
    e.preventDefault();
    alert(`Olá, ${nome.value || "anônimo"}! 👋`);
  });
</script>
```

> 💡 Repare no padrão: **uma variável guarda o estado** (`cliques`) e, quando ela muda, atualizamos a tela. Em React, isso vai ser automático.

:::exercicio Contador de caracteres
Crie um `<textarea maxlength="140">` e um parágrafo que mostra `"23/140"` enquanto a pessoa digita. Quando passar de 120, o texto do contador deve ficar vermelho (use uma classe).
:::solucao
```html
<style> .alerta { color: red; } </style>
<textarea id="txt" maxlength="140"></textarea>
<p id="cont">0/140</p>
<script>
  const txt = document.querySelector("#txt");
  const cont = document.querySelector("#cont");
  txt.addEventListener("input", () => {
    const n = txt.value.length;
    cont.textContent = `${n}/140`;
    cont.classList.toggle("alerta", n > 120);
  });
</script>
```
:::fim
