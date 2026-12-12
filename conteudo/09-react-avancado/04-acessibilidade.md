# Acessibilidade: apps para todo mundo

Acessibilidade (a11y) é fazer o app funcionar para quem usa **leitor de tela**, **só teclado**, **zoom** ou tem baixa visão. Além de ser o certo, é exigido por lei em muitos lugares — e melhora a experiência de todos.

## 1. HTML semântico resolve 80%

```tsx
// ❌ div clicável: não recebe foco, não funciona com Enter, leitor de tela não anuncia como botão
<div onClick={salvar}>Salvar</div>

// ✅ botão de verdade: foco, Enter/Espaço e anúncio corretos de graça
<button onClick={salvar}>Salvar</button>
```

Regra prática: **ação → `<button>`; navegação → `<a>`/`<Link>`**.

## 2. Todo campo tem um rótulo

```tsx
<label htmlFor="email">E-mail</label>
<input id="email" type="email" aria-invalid={!!erro} aria-describedby="email-erro" />
{erro && <p id="email-erro" role="alert">{erro}</p>}
```

- `aria-invalid` anuncia que o campo está com erro.
- `aria-describedby` liga o campo à mensagem, que é lida junto.

## 3. Botões só com ícone precisam de nome

```tsx
<button aria-label="Excluir tarefa Estudar React">🗑️</button>
```

## 4. Imagens

```tsx
<img src={foto} alt="Ana sorrindo em frente ao computador" />  // informativa: descreva
<img src={enfeite} alt="" />                                     // decorativa: alt vazio
```

## 5. Teclado e foco

- Teste o app **só com Tab, Shift+Tab, Enter, Espaço e Esc**. Dá para fazer tudo?
- Nunca remova o contorno de foco sem colocar outro: use `:focus-visible`.
- Ao abrir um modal, mova o foco para dentro dele; ao fechar, devolva para o botão que abriu. Esc fecha.

```css
button:focus-visible { outline: 3px solid #61dafb; outline-offset: 2px; }
```

## 6. Avisos dinâmicos

Mensagens que aparecem sozinhas ("Tarefa salva", "3 resultados") precisam ser anunciadas:

```tsx
<p role="status" aria-live="polite">{mensagem}</p>   // aviso calmo
<p role="alert">{erro}</p>                          // urgente
```

## 7. Contraste e tamanho

- Texto normal precisa de contraste de pelo menos **4,5:1** com o fundo.
- Use `rem` para fontes (respeita o zoom do usuário).
- Não use **só cor** para informar (ex.: erro em vermelho **e** com ícone/texto).

## Ferramentas

| Ferramenta | Para quê |
|---|---|
| Lighthouse (F12 → Lighthouse) | Nota de acessibilidade com lista de problemas |
| Extensão **axe DevTools** | Auditoria detalhada |
| Leitor de tela NVDA (Windows) / VoiceOver (Mac) | Teste real |
| `eslint-plugin-jsx-a11y` | Aponta problemas enquanto você escreve |

> 💡 Bônus: os testes da próxima aula buscam elementos **como um leitor de tela** (`getByRole("button", { name: "Salvar" })`). App acessível = app fácil de testar.

:::exercicio Auditoria
Rode o Lighthouse (aba Acessibilidade) no seu projeto do módulo 08. Corrija pelo menos 3 problemas apontados e rode de novo. Qual era sua nota antes e depois?
:::dica
Os problemas mais comuns: botões sem nome acessível, contraste baixo de textos cinza e campos sem `label`.
:::fim
