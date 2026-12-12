# Flexbox: alinhar em linha ou coluna

Flexbox organiza itens **em uma direção** (linha ou coluna). Você liga no **pai**:

```css
.container {
  display: flex;
  justify-content: space-between; /* eixo principal (horizontal) */
  align-items: center;            /* eixo cruzado (vertical) */
  gap: 16px;                      /* espaço entre itens */
}
```

| Propriedade (no pai) | Valores úteis |
|---|---|
| `flex-direction` | `row` (padrão), `column` |
| `justify-content` | `flex-start`, `center`, `space-between`, `space-around` |
| `align-items` | `stretch`, `center`, `flex-start`, `flex-end` |
| `flex-wrap` | `wrap` = quebra linha quando não cabe |
| `gap` | espaço entre os itens |

No **filho**: `flex: 1` = "ocupe o espaço que sobrar".

## Um menu de verdade

```playground
<style>
  body { margin: 0; font-family: system-ui; }
  .topo {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 24px;
    background: #111827;
    color: white;
  }
  .topo nav { display: flex; gap: 20px; }
  .topo a { color: #93c5fd; text-decoration: none; }

  .tags { display: flex; flex-wrap: wrap; gap: 8px; padding: 24px; }
  .tag { background: #e0e7ff; padding: 6px 14px; border-radius: 999px; }

  .centro {
    display: flex; justify-content: center; align-items: center;
    height: 120px; background: #fef3c7;
  }
</style>

<header class="topo">
  <strong>Logo</strong>
  <nav><a href="#">Início</a><a href="#">Projetos</a><a href="#">Contato</a></nav>
</header>

<div class="tags">
  <span class="tag">HTML</span><span class="tag">CSS</span><span class="tag">JavaScript</span>
  <span class="tag">TypeScript</span><span class="tag">React</span><span class="tag">Node.js</span>
</div>

<div class="centro">Centralizado nos dois eixos 🎯</div>
```

> 💡 Troque `justify-content` do `.topo` para `center` ou `space-around` e veja a diferença.

:::exercicio Cards lado a lado
Crie 3 `div.card` dentro de um `div.linha`. Eles devem ficar lado a lado, com 16px de espaço, e cada um ocupar a mesma largura.
:::dica
No pai: `display: flex; gap: 16px;`. Em cada card: `flex: 1;`.
:::solucao
```html
<style>
  .linha { display: flex; gap: 16px; }
  .card { flex: 1; padding: 16px; background: #e0f2fe; border-radius: 12px; }
</style>
<div class="linha">
  <div class="card">Um</div>
  <div class="card">Dois</div>
  <div class="card">Três</div>
</div>
```
:::fim
