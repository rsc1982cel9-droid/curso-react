# DOM: o JavaScript mexendo na página

O navegador transforma seu HTML em uma árvore de objetos chamada **DOM**. Com JavaScript, você lê e altera essa árvore — e a página muda na hora.

## Selecionar

```js
const titulo = document.querySelector("h1");          // o primeiro h1
const botao = document.querySelector("#salvar");      // pelo id
const cards = document.querySelectorAll(".card");     // todos com a classe
```

Use os mesmos seletores do CSS.

## Alterar

```js
titulo.textContent = "Novo título";      // troca o texto
titulo.style.color = "tomato";           // estilo direto (evite, prefira classes)
titulo.classList.add("destaque");        // adiciona classe
titulo.classList.toggle("ativo");        // liga/desliga classe
botao.disabled = true;                   // atributos viram propriedades
```

> 💡 Prefira `classList` a `style`: o visual fica no CSS e o JS só liga e desliga classes.

## Onde colocar o script

No fim do `<body>` ou no `<head>` com `defer` — assim o HTML já existe quando o JS roda:

```html
<script src="app.js" defer></script>
```

```playground
<style>
  body { font-family: system-ui; padding: 16px; }
  .destaque { background: #dcfce7; color: #166534; padding: 8px; border-radius: 8px; }
</style>

<h1>Olá!</h1>
<p class="info">Este parágrafo será alterado pelo JavaScript.</p>
<ul><li>Um</li><li>Dois</li><li>Três</li></ul>

<script>
  document.querySelector("h1").textContent = "O JavaScript mudou este título";
  document.querySelector(".info").classList.add("destaque");

  const itens = document.querySelectorAll("li");
  itens.forEach((li, i) => (li.textContent = `Item ${i + 1}: ${li.textContent}`));
  console.log(`Encontrei ${itens.length} itens`);
</script>
```

:::exercicio Modo noturno automático
No playground, se a hora atual for maior ou igual a 18, adicione a classe `noite` no `body` (crie no CSS: fundo escuro e texto claro) e troque o `h1` para "Boa noite!".
:::solucao
```html
<style>
  .noite { background: #0f172a; color: #e2e8f0; }
</style>
<h1>Bom dia!</h1>
<script>
  if (new Date().getHours() >= 18) {
    document.body.classList.add("noite");
    document.querySelector("h1").textContent = "Boa noite!";
  }
</script>
```
:::fim
