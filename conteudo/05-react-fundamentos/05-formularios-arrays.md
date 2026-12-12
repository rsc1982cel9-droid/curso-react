# Formulários e estado com arrays: a lista de tarefas em React

## Input controlado

O valor do input vem do estado, e cada tecla atualiza o estado:

```tsx
const [texto, setTexto] = useState("");

<input value={texto} onChange={(e) => setTexto(e.target.value)} />
```

## Envio do formulário

```tsx
function enviar(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();
  // usar o estado "texto"
}

<form onSubmit={enviar}>...</form>
```

## Atualizando arrays e objetos (sem alterar o original!)

É exatamente o que você praticou no módulo 02:

| Ação | Código |
|---|---|
| Adicionar | `setLista([...lista, novo])` |
| Remover | `setLista(lista.filter((x) => x.id !== id))` |
| Alterar um | `setLista(lista.map((x) => (x.id === id ? { ...x, feita: !x.feita } : x)))` |
| Alterar objeto | `setForm({ ...form, email: "novo" })` |

## Tudo junto: o app dos módulos 03 e 04, agora em ~50 linhas

```playground-react
import { useState } from "react";

type Tarefa = { id: number; texto: string; feita: boolean };

function App() {
  const [tarefas, setTarefas] = useState<Tarefa[]>([
    { id: 1, texto: "Aprender useState", feita: true },
    { id: 2, texto: "Fazer o jogo da memória", feita: false },
  ]);
  const [texto, setTexto] = useState("");

  function adicionar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!texto.trim()) return;
    setTarefas([...tarefas, { id: Date.now(), texto: texto.trim(), feita: false }]);
    setTexto("");
  }

  const alternar = (id: number) =>
    setTarefas(tarefas.map((t) => (t.id === id ? { ...t, feita: !t.feita } : t)));

  const remover = (id: number) => setTarefas(tarefas.filter((t) => t.id !== id));

  const pendentes = tarefas.filter((t) => !t.feita).length;

  return (
    <div style={{ padding: 16, maxWidth: 400 }}>
      <h2>✅ Tarefas ({pendentes} pendentes)</h2>
      <form onSubmit={adicionar}>
        <input value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Nova tarefa" />
        <button>Adicionar</button>
      </form>
      <ul style={{ paddingLeft: 0, listStyle: "none" }}>
        {tarefas.map((t) => (
          <li key={t.id} style={{ display: "flex", gap: 8, padding: 4 }}>
            <input type="checkbox" checked={t.feita} onChange={() => alternar(t.id)} />
            <span style={{ flex: 1, textDecoration: t.feita ? "line-through" : "none" }}>{t.texto}</span>
            <button onClick={() => remover(t.id)}>🗑️</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

> 💡 Compare com o `app.js` do projeto 03: nenhuma linha de DOM manual. A tela é sempre um reflexo do estado.

## Separando em componentes

Quando crescer, quebre em partes. O **estado fica no pai** e desce por props; as ações sobem por funções:

```tsx
function ItemTarefa({ tarefa, onAlternar, onRemover }: {
  tarefa: Tarefa;
  onAlternar: (id: number) => void;
  onRemover: (id: number) => void;
}) {
  return (
    <li>
      <input type="checkbox" checked={tarefa.feita} onChange={() => onAlternar(tarefa.id)} />
      {tarefa.texto}
      <button onClick={() => onRemover(tarefa.id)}>🗑️</button>
    </li>
  );
}
```

:::exercicio Filtros
Adicione ao playground os filtros Todas / Pendentes / Feitas, com um estado `filtro` do tipo `"todas" | "pendentes" | "feitas"`.
:::solucao
```tsx
type Filtro = "todas" | "pendentes" | "feitas";
const [filtro, setFiltro] = useState<Filtro>("todas");

const visiveis = tarefas.filter((t) =>
  filtro === "pendentes" ? !t.feita : filtro === "feitas" ? t.feita : true
);

// no JSX (e troque tarefas.map por visiveis.map):
{(["todas", "pendentes", "feitas"] as const).map((f) => (
  <button key={f} onClick={() => setFiltro(f)} disabled={f === filtro}>{f}</button>
))}
```
:::fim
