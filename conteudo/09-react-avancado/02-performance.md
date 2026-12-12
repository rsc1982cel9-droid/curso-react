# Performance: medir antes de otimizar

> 🎯 A maioria dos apps React é rápida o suficiente sem nenhuma otimização. **Meça primeiro**, otimize depois — e só onde dói.

## Como medir

1. Instale a extensão **React Developer Tools** no navegador.
2. Aba **Profiler** → gravar → use o app → parar. Ela mostra quais componentes renderizaram e quanto tempo levaram.
3. Em **Settings → Highlight updates**, os componentes piscam ao redesenhar.

## Quando um componente redesenha?

Quando o **estado** dele muda, quando o **pai** redesenha, ou quando um **contexto** que ele usa muda. Redesenhar não é ruim — só é ruim quando é caro e desnecessário.

## As 3 ferramentas clássicas

```tsx
import { memo, useCallback, useMemo } from "react";

// memo: o componente só redesenha se as props mudarem
const ItemTarefa = memo(function ItemTarefa({ tarefa, onAlternar }: Props) {
  return <li onClick={() => onAlternar(tarefa.id)}>{tarefa.texto}</li>;
});

function Lista({ tarefas, busca }: { tarefas: Tarefa[]; busca: string }) {
  // useMemo: guarda o resultado de um cálculo caro até as dependências mudarem
  const filtradas = useMemo(
    () => tarefas.filter((t) => t.texto.toLowerCase().includes(busca.toLowerCase())),
    [tarefas, busca],
  );

  // useCallback: mantém a MESMA função entre renders (senão o memo acima não adianta)
  const alternar = useCallback((id: number) => {
    /* ... */
  }, []);

  return <ul>{filtradas.map((t) => <ItemTarefa key={t.id} tarefa={t} onAlternar={alternar} />)}</ul>;
}
```

> 💡 **React Compiler**: nas versões novas do React existe um compilador que aplica essas otimizações automaticamente. Com ele ativado (plugin `babel-plugin-react-compiler` no Vite), você quase nunca escreve `memo`/`useMemo`/`useCallback` à mão. Mesmo assim, entender o que eles fazem ajuda a ler código existente.

## Code splitting: carregar só o necessário

Por padrão, todo o app vai num único arquivo JS. Com `lazy`, cada página vira um arquivo separado, baixado só quando a pessoa visita:

```tsx
import { lazy, Suspense } from "react";

const Perfil = lazy(() => import("./pages/Perfil"));   // o arquivo precisa ter export default
const Relatorios = lazy(() => import("./pages/Relatorios"));

<Suspense fallback={<p>Carregando página...</p>}>
  <Routes>
    <Route path="/perfil" element={<Perfil />} />
    <Route path="/relatorios" element={<Relatorios />} />
  </Routes>
</Suspense>
```

Rode `npm run build` e veja: o Vite gera um `.js` para cada página.

## Listas enormes

Milhares de itens na tela? Renderize só os visíveis com **virtualização** (`@tanstack/react-virtual`).

## Outras vitórias fáceis

- Imagens: `loading="lazy"`, tamanhos adequados, formatos modernos (WebP/AVIF).
- Debounce em buscas (módulo 06).
- Estado o mais **perto** possível de onde é usado: um `useState` no topo do app redesenha tudo.

:::exercicio Encontre o problema
Por que o `memo` não funciona aqui? Como corrigir?
```tsx
function Pai() {
  const [n, setN] = useState(0);
  return <Filho config={{ cor: "azul" }} onClick={() => setN(n + 1)} />;
}
const Filho = memo(function Filho(props: { config: { cor: string }; onClick: () => void }) { /* ... */ });
```
:::solucao
A cada render do `Pai`, `{ cor: "azul" }` e `() => setN(...)` são objetos/funções **novos** — as props "mudam" sempre, então o `memo` nunca evita o render.

```tsx
const CONFIG = { cor: "azul" }; // fora do componente: sempre o mesmo objeto

function Pai() {
  const [, setN] = useState(0);
  const onClick = useCallback(() => setN((n) => n + 1), []);
  return <Filho config={CONFIG} onClick={onClick} />;
}
```
:::fim
