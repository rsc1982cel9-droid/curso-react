# HTML semântico e listas

Tags **semânticas** dizem o *papel* de cada parte. Ajudam o Google, os leitores de tela e você mesmo a entender o código.

```html
<header>   <!-- topo: logo e menu -->
  <nav>    <!-- links de navegação -->
<main>     <!-- conteúdo principal (um por página) -->
  <section> <!-- uma seção com tema próprio -->
  <article> <!-- conteúdo independente: post, card -->
<aside>    <!-- conteúdo lateral -->
<footer>   <!-- rodapé -->
```

> 💡 `<div>` e `<span>` não têm significado: são "caixas genéricas". Use quando nenhuma tag semântica servir.

## Listas

```html
<ul>  <!-- lista sem ordem (bolinhas) -->
  <li>HTML</li>
  <li>CSS</li>
</ul>

<ol>  <!-- lista numerada -->
  <li>Aprender</li>
  <li>Praticar</li>
</ol>
```

## Tudo junto

```playground
<header>
  <h1>Blog da Ana</h1>
  <nav>
    <ul>
      <li><a href="#posts">Posts</a></li>
      <li><a href="#sobre">Sobre</a></li>
    </ul>
  </nav>
</header>

<main>
  <section id="posts">
    <h2>Posts recentes</h2>
    <article>
      <h3>Comecei a estudar React!</h3>
      <p>Hoje montei meu ambiente e fiz meu primeiro commit.</p>
    </article>
  </section>

  <section id="sobre">
    <h2>Sobre</h2>
    <p>Dev em formação. Metas:</p>
    <ol>
      <li>Portfólio</li>
      <li>Primeiro app React</li>
    </ol>
  </section>
</main>

<footer>
  <p>© 2026 Ana</p>
</footer>
```

> 💡 Um link com `href="#posts"` rola até o elemento com `id="posts"`. Clique em "Sobre" no resultado.

:::exercicio Receita
Monte uma página de receita: `header` com o nome do prato, `main` com uma `section` de ingredientes (`ul`) e outra de modo de preparo (`ol`), e um `footer` com o autor.
:::solucao
```html
<header>
  <h1>Bolo de cenoura</h1>
</header>
<main>
  <section>
    <h2>Ingredientes</h2>
    <ul>
      <li>3 cenouras</li>
      <li>3 ovos</li>
      <li>2 xícaras de farinha</li>
    </ul>
  </section>
  <section>
    <h2>Modo de preparo</h2>
    <ol>
      <li>Bata cenoura e ovos no liquidificador.</li>
      <li>Misture a farinha.</li>
      <li>Asse por 40 minutos.</li>
    </ol>
  </section>
</main>
<footer>
  <p>Receita da vó Maria</p>
</footer>
```
:::fim
