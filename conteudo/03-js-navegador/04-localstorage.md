# localStorage: dados que sobrevivem ao F5

O `localStorage` é um "armário" do navegador, por site. Os dados continuam lá mesmo fechando a aba.

```js
localStorage.setItem("tema", "escuro");   // salvar
localStorage.getItem("tema");             // ler → "escuro" (ou null se não existir)
localStorage.removeItem("tema");          // apagar
```

## Só guarda texto → use JSON

```js
const tarefas = [{ id: 1, texto: "Estudar" }];

// salvar
localStorage.setItem("tarefas", JSON.stringify(tarefas));

// ler (com valor padrão se ainda não existir)
const salvas = JSON.parse(localStorage.getItem("tarefas")) ?? [];
```

## O padrão completo

```js
const CHAVE = "minhas-tarefas";
let tarefas = JSON.parse(localStorage.getItem(CHAVE)) ?? [];

function salvar() {
  localStorage.setItem(CHAVE, JSON.stringify(tarefas));
}

// em toda alteração: muda o array → salvar() → render()
```

> 💡 Veja os dados em **F12 → Application → Local Storage**. Este curso guarda seu progresso exatamente assim!

> ⚠️ Nunca guarde senhas ou dados sensíveis no localStorage: qualquer script da página consegue ler.

```playground
<style>
  body { font-family: system-ui; padding: 16px; }
  textarea { width: 100%; height: 120px; padding: 8px; }
</style>
<h3>📝 Bloco de notas que não perde nada</h3>
<textarea id="nota" placeholder="Escreva, recarregue a página... continua aqui!"></textarea>
<p id="status"></p>
<script>
  // (o playground roda isolado; num site normal, tudo funciona igual)
  const nota = document.querySelector("#nota");
  try {
    nota.value = localStorage.getItem("nota") ?? "";
    nota.addEventListener("input", () => {
      localStorage.setItem("nota", nota.value);
      document.querySelector("#status").textContent = "Salvo ✓ " + new Date().toLocaleTimeString();
    });
  } catch (erro) {
    document.querySelector("#status").textContent = "O playground bloqueia o localStorage. Teste em um arquivo .html no seu PC!";
  }
</script>
```

:::exercicio Tema salvo
Crie uma página com um botão "Alternar tema" que liga/desliga a classe `escuro` no `body` e **lembra a escolha** no localStorage ao recarregar.
:::solucao
```html
<style> .escuro { background: #111; color: #eee; } </style>
<button id="tema">Alternar tema</button>
<script>
  if (localStorage.getItem("tema") === "escuro") document.body.classList.add("escuro");

  document.querySelector("#tema").addEventListener("click", () => {
    const escuro = document.body.classList.toggle("escuro");
    localStorage.setItem("tema", escuro ? "escuro" : "claro");
  });
</script>
```
:::fim
