# React: por que, JSX e o primeiro componente

Lembra da lista de tarefas? Você tinha que **lembrar de chamar `render()`** a cada mudança e montar cada elemento com `createElement`. O React resolve isso:

> 🎯 Você descreve **como a tela deve ficar para um certo estado**. Quando o estado muda, o React atualiza a tela sozinho.

## Componente = função que retorna JSX

```tsx
function Saudacao() {
  return <h1>Olá, React!</h1>;
}
```

**JSX** parece HTML, mas é JavaScript. Diferenças importantes:

| HTML | JSX |
|---|---|
| `class="..."` | `className="..."` |
| `for="..."` | `htmlFor="..."` |
| `onclick="..."` | `onClick={funcao}` |
| `style="color: red"` | `style={{ color: "red" }}` |
| `<img>` | `<img />` (toda tag fecha) |

## Chaves `{ }` = "aqui entra JavaScript"

```playground-react
function App() {
  const nome = "Ana";
  const tecnologias = 3;
  const hora = new Date().getHours();

  return (
    <div style={{ padding: 16 }}>
      <h1>Olá, {nome}! 👋</h1>
      <p>Você já estudou {tecnologias * 2} aulas hoje.</p>
      <p>{hora < 12 ? "Bom dia ☀️" : "Boa tarde/noite 🌙"}</p>
    </div>
  );
}
```

> 💡 Um componente retorna **um** elemento raiz. Precisa de vários? Envolva em `<div>` ou no fragmento vazio `<>...</>`.

## Componentes dentro de componentes

Nome de componente **sempre começa com letra maiúscula**:

```playground-react
function Logo() {
  return <strong style={{ fontSize: 24 }}>⚛ MeuApp</strong>;
}

function Menu() {
  return (
    <nav style={{ display: "flex", gap: 12 }}>
      <a href="#">Início</a>
      <a href="#">Sobre</a>
    </nav>
  );
}

function App() {
  return (
    <header style={{ display: "flex", justifyContent: "space-between", padding: 16, background: "#0f172a", color: "white" }}>
      <Logo />
      <Menu />
    </header>
  );
}
```

## Criar um projeto React no seu PC

```powershell
npm create vite@latest meu-app -- --template react-ts
cd meu-app
npm install
npm run dev
```

O componente principal fica em `src/App.tsx`. Apague o conteúdo dele e comece do zero!

:::exercicio Cartão de perfil
No playground, crie um componente `Perfil` que mostra foto (`https://i.pravatar.cc/100`), nome e cidade, e use-o duas vezes dentro de `App`.
:::solucao
```tsx
function Perfil() {
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center", margin: 8 }}>
      <img src="https://i.pravatar.cc/100" alt="" width={60} style={{ borderRadius: "50%" }} />
      <div>
        <strong>Ana Souza</strong>
        <p style={{ margin: 0 }}>Recife</p>
      </div>
    </div>
  );
}

function App() {
  return (
    <>
      <Perfil />
      <Perfil />
    </>
  );
}
```
Os dois cartões são iguais... Na próxima aula, as **props** resolvem isso.
:::fim
