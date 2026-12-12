# Responsivo e variáveis CSS

Mais da metade dos acessos vem do celular. **Responsivo** = a página se adapta a qualquer tela.

## 1. A meta tag (obrigatória)

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
```

## 2. Mobile-first + media queries

Escreva o CSS para o **celular** primeiro. Depois *acrescente* regras para telas maiores:

```css
.cards { display: grid; gap: 16px; }          /* celular: 1 coluna */

@media (min-width: 768px) {                    /* tablet em diante */
  .cards { grid-template-columns: repeat(2, 1fr); }
}

@media (min-width: 1024px) {                   /* desktop */
  .cards { grid-template-columns: repeat(3, 1fr); }
}
```

## 3. Imagens fluidas

```css
img { max-width: 100%; height: auto; }
```

## 4. Variáveis CSS

Defina cores e medidas uma vez e reutilize. Trocar o tema vira mudar uma linha:

```css
:root {
  --cor-primaria: #6d28d9;
  --raio: 12px;
}
.botao {
  background: var(--cor-primaria);
  border-radius: var(--raio);
}
```

```playground
<style>
  :root { --primaria: #0891b2; --fundo: #f0f9ff; --raio: 14px; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui; background: var(--fundo); }
  .hero { padding: 32px 20px; text-align: center; }
  .hero h1 { color: var(--primaria); font-size: 1.8rem; margin: 0 0 8px; }
  .cards { display: grid; gap: 16px; padding: 0 20px 20px; }
  .card { background: white; padding: 20px; border-radius: var(--raio); border-top: 4px solid var(--primaria); }

  @media (min-width: 600px) {
    .hero h1 { font-size: 2.6rem; }
    .cards { grid-template-columns: repeat(3, 1fr); }
  }
</style>

<section class="hero">
  <h1>Landing page</h1>
  <p>Diminua a largura do resultado: os cards viram uma coluna.</p>
</section>
<section class="cards">
  <div class="card"><h3>Rápido</h3><p>Carrega em menos de 1s.</p></div>
  <div class="card"><h3>Bonito</h3><p>Visual moderno.</p></div>
  <div class="card"><h3>Responsivo</h3><p>Funciona no celular.</p></div>
</section>
```

> 💡 Troque `--primaria` para `#e11d48`: tudo muda de cor junto.

> 💡 Teste no DevTools com `Ctrl + Shift + M` (modo celular).

:::desafio Landing page de produto
Crie uma landing page de um produto inventado (um app, uma cafeteria…): menu no topo, hero com título e botão, 3 benefícios em cards, depoimentos e rodapé. Use variáveis CSS e faça funcionar no celular e no desktop.
:::fim
