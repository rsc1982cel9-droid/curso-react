# Estado com useState e eventos

Props vêm de fora. **Estado** é a memória interna do componente — e quando ele muda, o React redesenha a tela.

```tsx
import { useState } from "react";

function Contador() {
  const [valor, setValor] = useState(0);
  //     ↑ valor atual  ↑ função para mudar   ↑ valor inicial

  return <button onClick={() => setValor(valor + 1)}>Cliquei {valor} vezes</button>;
}
```

Compare com o módulo 03: nada de `querySelector`, nada de `render()`. Você só muda o estado.

```playground-react
import { useState } from "react";

function App() {
  const [valor, setValor] = useState(0);
  const [passo, setPasso] = useState(1);

  return (
    <div style={{ padding: 16, textAlign: "center" }}>
      <h1 style={{ fontSize: 64, margin: 0, color: valor < 0 ? "crimson" : "inherit" }}>{valor}</h1>
      <button onClick={() => setValor(valor - passo)}>−</button>{" "}
      <button onClick={() => setValor(0)}>zerar</button>{" "}
      <button onClick={() => setValor(valor + passo)}>+</button>
      <p>
        Passo:{" "}
        <input type="number" value={passo} onChange={(e) => setPasso(Number(e.target.value))} style={{ width: 60 }} />
      </p>
    </div>
  );
}
```

## Regras de ouro

1. **Nunca altere o estado direto.** `valor = 5` ou `lista.push(x)` não redesenham nada. Use sempre o `set...`.
2. Hooks (`useState` e outros `use...`) só no **topo** do componente — nunca dentro de `if` ou `for`.
3. Quando o novo valor depende do anterior, use a **forma de função**:

```tsx
setValor((anterior) => anterior + 1);
```

## Eventos

Mesmos eventos do DOM, em camelCase, recebendo uma **função** (não a chamada!):

```tsx
<button onClick={salvar}>OK</button>          // ✅ passa a função
<button onClick={salvar()}>OK</button>        // ❌ executa na hora de desenhar
<button onClick={() => remover(id)}>X</button> // ✅ com argumento: arrow function
```

## Tipando o estado

Geralmente o TS infere. Quando o valor inicial não diz tudo, informe o tipo:

```tsx
const [nome, setNome] = useState("");                 // string
const [usuario, setUsuario] = useState<Usuario | null>(null);
const [tarefas, setTarefas] = useState<Tarefa[]>([]);
```

:::exercicio Curtir
Crie um botão de curtir: mostra 🤍 e o número de curtidas. Ao clicar, vira ❤️ e soma 1; clicando de novo, volta a 🤍 e subtrai 1. Use dois estados: `curtido` (boolean) e `total` (number).
:::solucao
```tsx
import { useState } from "react";

function App() {
  const [curtido, setCurtido] = useState(false);
  const [total, setTotal] = useState(41);

  function alternar() {
    setTotal(curtido ? total - 1 : total + 1);
    setCurtido(!curtido);
  }

  return (
    <button onClick={alternar} style={{ fontSize: 24 }}>
      {curtido ? "❤️" : "🤍"} {total}
    </button>
  );
}
```
:::fim
