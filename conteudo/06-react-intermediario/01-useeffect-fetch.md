# useEffect: buscando dados e efeitos colaterais

Um componente deve só **calcular a tela**. Tudo que "sai" dele — buscar dados, timers, mexer no `document.title`, localStorage — é um **efeito**, e vai no `useEffect`:

```tsx
useEffect(() => {
  // roda DEPOIS que a tela foi desenhada
  return () => {
    // (opcional) limpeza: roda antes do próximo efeito ou ao sair da tela
  };
}, [dependencias]);
```

| Dependências | Quando roda |
|---|---|
| `[]` | Uma vez, quando o componente aparece |
| `[busca]` | Na primeira vez e sempre que `busca` mudar |
| (sem array) | Depois de **todo** render — quase nunca é o que você quer |

## Buscando dados: o padrão completo

```playground-react
import { useEffect, useState } from "react";

type Usuario = { id: number; name: string; email: string };

function App() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    const controle = new AbortController();

    async function carregar() {
      try {
        const resp = await fetch("https://jsonplaceholder.typicode.com/users", { signal: controle.signal });
        if (!resp.ok) throw new Error(`Erro ${resp.status}`);
        setUsuarios(await resp.json());
      } catch (e) {
        if (!controle.signal.aborted) setErro((e as Error).message);
      } finally {
        if (!controle.signal.aborted) setCarregando(false);
      }
    }

    carregar();
    return () => controle.abort(); // cancela se o componente sair da tela
  }, []);

  if (carregando) return <p style={{ padding: 16 }}>Carregando...</p>;
  if (erro) return <p style={{ padding: 16 }}>Erro: {erro}</p>;

  return (
    <ul>
      {usuarios.map((u) => (
        <li key={u.id}>
          <strong>{u.name}</strong> — {u.email}
        </li>
      ))}
    </ul>
  );
}
```

> 💡 A função do `useEffect` não pode ser `async`. Crie uma função `async` dentro e chame.

## Efeito que depende de um valor

```tsx
useEffect(() => {
  document.title = `${pendentes} tarefas pendentes`;
}, [pendentes]);
```

## Quando NÃO usar useEffect

- Para **calcular** algo a partir do estado → calcule direto no corpo do componente.
- Para reagir a um **clique** → faça no próprio handler do evento.

> ⚠️ Em desenvolvimento, o `StrictMode` executa cada efeito **duas vezes** de propósito, para revelar efeitos sem limpeza. Não é bug — é por isso que o `abort()` importa.

> 💡 Nos módulos 08 e 09 vamos trocar este padrão manual pelo **TanStack Query**, que faz cache, recarrega e trata erros sozinho. Mas entender o manual primeiro é essencial.

:::exercicio Relógio
Crie um componente que mostra a hora atual e atualiza a cada segundo com `setInterval` dentro de um `useEffect`. Não esqueça a limpeza com `clearInterval`.
:::solucao
```tsx
import { useEffect, useState } from "react";

function App() {
  const [agora, setAgora] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setAgora(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return <h1>{agora.toLocaleTimeString("pt-BR")}</h1>;
}
```
:::fim
