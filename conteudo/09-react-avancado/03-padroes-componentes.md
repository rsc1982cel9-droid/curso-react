# Padrões de componentes

Componentes bons são **pequenos, previsíveis e fáceis de combinar**. Estes padrões aparecem em todo projeto profissional e nas bibliotecas de componentes (shadcn/ui, Radix, MUI).

## 1. Composição com `children` (em vez de mil props)

```tsx
// ❌ cada novo caso vira uma prop
<Card titulo="..." subtitulo="..." icone="..." botaoTexto="..." onBotao={...} />

// ✅ o Card só cuida da moldura; o conteúdo é livre
<Card>
  <Card.Titulo>Plano Pro</Card.Titulo>
  <p>Tudo ilimitado.</p>
  <Botao>Assinar</Botao>
</Card>
```

## 2. Componentes compostos (*compound components*)

Peças que trabalham juntas compartilhando um estado interno via Context:

```playground-react
import { createContext, useContext, useState, type ReactNode } from "react";

const AbasContext = createContext<{ ativa: string; setAtiva: (v: string) => void } | null>(null);

function Abas({ inicial, children }: { inicial: string; children: ReactNode }) {
  const [ativa, setAtiva] = useState(inicial);
  return <AbasContext.Provider value={{ ativa, setAtiva }}>{children}</AbasContext.Provider>;
}

function Lista({ children }: { children: ReactNode }) {
  return <div role="tablist" style={{ display: "flex", gap: 4, borderBottom: "1px solid #ddd" }}>{children}</div>;
}

function Aba({ valor, children }: { valor: string; children: ReactNode }) {
  const ctx = useContext(AbasContext)!;
  const ativa = ctx.ativa === valor;
  return (
    <button role="tab" aria-selected={ativa} onClick={() => ctx.setAtiva(valor)}
      style={{ padding: "8px 14px", border: 0, background: "none", borderBottom: ativa ? "3px solid #61dafb" : "3px solid transparent", fontWeight: ativa ? 700 : 400 }}>
      {children}
    </button>
  );
}

function Painel({ valor, children }: { valor: string; children: ReactNode }) {
  const ctx = useContext(AbasContext)!;
  return ctx.ativa === valor ? <div role="tabpanel" style={{ padding: 12 }}>{children}</div> : null;
}

Abas.Lista = Lista;
Abas.Aba = Aba;
Abas.Painel = Painel;

function App() {
  return (
    <Abas inicial="resumo">
      <Abas.Lista>
        <Abas.Aba valor="resumo">Resumo</Abas.Aba>
        <Abas.Aba valor="elenco">Elenco</Abas.Aba>
        <Abas.Aba valor="episodios">Episódios</Abas.Aba>
      </Abas.Lista>
      <Abas.Painel valor="resumo">Uma série sobre viagens no tempo.</Abas.Painel>
      <Abas.Painel valor="elenco">Louis, Lisa, Oliver...</Abas.Painel>
      <Abas.Painel valor="episodios">26 episódios em 3 temporadas.</Abas.Painel>
    </Abas>
  );
}
```

Quem usa monta o layout como quiser; as abas cuidam do estado.

## 3. Separar lógica de apresentação com hooks

```tsx
// a lógica (testável, reutilizável)
function useTarefasFiltradas() {
  const filtro = usePreferencias((s) => s.filtro);
  const { data = [], ...resto } = useTarefas();
  return { tarefas: filtrar(data, filtro), ...resto };
}

// a apresentação (só desenha)
function ListaTarefas() {
  const { tarefas, isPending } = useTarefasFiltradas();
  if (isPending) return <Esqueleto />;
  return <ul>{tarefas.map((t) => <ItemTarefa key={t.id} tarefa={t} />)}</ul>;
}
```

## 4. Repassar props nativas

Componentes de formulário devem aceitar tudo que o elemento nativo aceita:

```tsx
import type { ComponentProps } from "react";

type BotaoProps = ComponentProps<"button"> & { variante?: "primario" | "perigo" };

export function Botao({ variante = "primario", className = "", ...resto }: BotaoProps) {
  return <button className={`botao botao-${variante} ${className}`} {...resto} />;
}

<Botao type="submit" disabled={salvando} onClick={...} aria-label="Salvar">Salvar</Botao>
```

## 5. Error Boundary: um erro não derruba o app inteiro

Se um componente lançar erro ao renderizar, o React desmonta tudo (tela branca). Um *error boundary* captura o erro e mostra uma alternativa. Use a biblioteca `react-error-boundary`:

```tsx
import { ErrorBoundary } from "react-error-boundary";

<ErrorBoundary fallbackRender={({ error, resetErrorBoundary }) => (
  <div role="alert">
    <p>Algo deu errado: {error.message}</p>
    <button onClick={resetErrorBoundary}>Tentar de novo</button>
  </div>
)}>
  <Painel />
</ErrorBoundary>
```

:::exercicio Accordion
Usando o mesmo padrão das abas, crie um `Accordion` com `Accordion.Item`, `Accordion.Titulo` e `Accordion.Conteudo`, onde só um item fica aberto por vez.
:::dica
O Context do Accordion guarda `aberto: string | null`. Cada `Item` cria outro pequeno Context com o próprio `valor`, para que `Titulo` e `Conteudo` saibam a qual item pertencem.
:::fim
