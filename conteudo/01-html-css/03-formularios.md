# Formulários

Formulários são como o usuário conversa com seu site: login, busca, contato. Em React você vai usá-los o tempo todo.

```html
<form>
  <label for="nome">Nome</label>
  <input id="nome" name="nome" type="text" required />

  <button type="submit">Enviar</button>
</form>
```

- `label for` + `input id` com o **mesmo valor** = clicar no texto foca o campo.
- `name` é o nome do dado enviado.
- `required` impede enviar vazio.

## Tipos de input

| `type` | Mostra |
|---|---|
| `text`, `email`, `password` | Campos de texto (email valida o formato) |
| `number`, `date`, `range` | Número, calendário, controle deslizante |
| `checkbox`, `radio` | Caixa de marcar, opção única |

Outros campos: `<textarea>` (texto longo) e `<select>` (lista de opções).

```playground
<form>
  <p>
    <label for="email">E-mail</label><br />
    <input id="email" name="email" type="email" placeholder="voce@email.com" required />
  </p>
  <p>
    <label for="nivel">Seu nível</label><br />
    <select id="nivel" name="nivel">
      <option>Iniciante</option>
      <option>Intermediário</option>
      <option>Avançado</option>
    </select>
  </p>
  <p>
    <label for="msg">Mensagem</label><br />
    <textarea id="msg" name="msg" rows="3"></textarea>
  </p>
  <p>
    <input id="news" type="checkbox" name="news" />
    <label for="news">Quero receber novidades</label>
  </p>
  <button type="submit">Enviar</button>
</form>
```

Tente enviar com o e-mail vazio ou inválido: o navegador valida sozinho.

:::exercicio Tela de cadastro
Crie um formulário de cadastro com: nome (obrigatório), e-mail, senha (mínimo 6 caracteres), data de nascimento e um botão "Criar conta".
:::dica
Use o atributo `minlength="6"` no campo de senha.
:::solucao
```html
<form>
  <label for="nome">Nome</label>
  <input id="nome" name="nome" type="text" required />

  <label for="email">E-mail</label>
  <input id="email" name="email" type="email" required />

  <label for="senha">Senha</label>
  <input id="senha" name="senha" type="password" minlength="6" required />

  <label for="nasc">Nascimento</label>
  <input id="nasc" name="nasc" type="date" />

  <button type="submit">Criar conta</button>
</form>
```
:::fim
