# Listas, keys e renderização condicional

## Listas: `map` devolvendo JSX

```tsx
const frutas = ["Maçã", "Banana", "Uva"];

<ul>
  {frutas.map((fruta) => (
    <li key={fruta}>{fruta}</li>
  ))}
</ul>
```

## A `key`

Cada item precisa de uma `key` **única e estável** — é assim que o React sabe qual item mudou, entrou ou saiu.

```tsx
{tarefas.map((t) => <Tarefa key={t.id} tarefa={t} />)}  // ✅ id do dado
{tarefas.map((t, i) => <Tarefa key={i} tarefa={t} />)}  // ⚠️ índice: dá bug ao remover/reordenar
```

## Renderização condicional

```tsx
{carregando && <p>Carregando...</p>}                  // mostra ou nada
{logado ? <Painel /> : <Login />}                     // um ou outro
{lista.length === 0 && <p>Lista vazia</p>}

// ⚠️ cuidado: {lista.length && <Lista />} mostra "0" quando vazia!
// prefira {lista.length > 0 && <Lista />}
```

Para lógicas maiores, use `if` antes do `return`:

```tsx
if (erro) return <p>Deu erro: {erro}</p>;
return <Lista />;
```

```playground-react
import { useState } from "react";

type Filme = { id: number; titulo: string; ano: number; visto: boolean };

const FILMES: Filme[] = [
  { id: 1, titulo: "Cidade de Deus", ano: 2002, visto: true },
  { id: 2, titulo: "Bacurau", ano: 2019, visto: false },
  { id: 3, titulo: "O Auto da Compadecida", ano: 2000, visto: true },
  { id: 4, titulo: "Que Horas Ela Volta?", ano: 2015, visto: false },
];

function App() {
  const [soNaoVistos, setSoNaoVistos] = useState(false);
  const lista = soNaoVistos ? FILMES.filter((f) => !f.visto) : FILMES;

  return (
    <div style={{ padding: 16 }}>
      <label>
        <input type="checkbox" checked={soNaoVistos} onChange={(e) => setSoNaoVistos(e.target.checked)} /> Só os que não vi
      </label>

      {lista.length === 0 ? (
        <p>Você já viu tudo! 🍿</p>
      ) : (
        <ul>
          {lista.map((f) => (
            <li key={f.id}>
              {f.titulo} ({f.ano}) {f.visto && "✅"}
            </li>
          ))}
        </ul>
      )}
      <p>{lista.length} filme(s)</p>
    </div>
  );
}
```

> 💡 Repare: `lista` não é estado — ela é **calculada** a partir do estado a cada render. Se dá para calcular, não crie outro estado.

:::exercicio Busca ao vivo
Adicione ao playground um `<input>` de busca que filtra os filmes pelo título enquanto você digita (ignorando maiúsculas/minúsculas).
:::dica
Crie `const [busca, setBusca] = useState("")` e filtre com `f.titulo.toLowerCase().includes(busca.toLowerCase())`.
:::solucao
```tsx
const [busca, setBusca] = useState("");

const lista = FILMES
  .filter((f) => (soNaoVistos ? !f.visto : true))
  .filter((f) => f.titulo.toLowerCase().includes(busca.toLowerCase()));

// no JSX:
<input placeholder="Buscar..." value={busca} onChange={(e) => setBusca(e.target.value)} />
```
:::fim
