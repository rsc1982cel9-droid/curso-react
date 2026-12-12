# Context: dados para a árvore inteira

Quando muitos componentes, em níveis diferentes, precisam do mesmo dado (usuário logado, tema, favoritos), passar props de pai em pai cansa. Isso se chama *prop drilling*. O **Context** resolve:

```txt
App ──props──▶ Layout ──props──▶ Menu ──props──▶ BotaoTema   😩
App ═══════ Context ═══════════════════════════▶ BotaoTema   😎
```

## Os 3 passos

```tsx contexts/TemaContext.tsx
import { createContext, useContext, useState, type ReactNode } from "react";

type Tema = "claro" | "escuro";
type TemaContexto = { tema: Tema; alternar: () => void };

// 1. criar
const TemaContext = createContext<TemaContexto | null>(null);

// 2. prover (envolve a parte do app que pode usar)
export function TemaProvider({ children }: { children: ReactNode }) {
  const [tema, setTema] = useState<Tema>("escuro");
  const alternar = () => setTema((t) => (t === "escuro" ? "claro" : "escuro"));
  return <TemaContext.Provider value={{ tema, alternar }}>{children}</TemaContext.Provider>;
}

// 3. consumir (um hook próprio com uma checagem amigável)
export function useTema() {
  const ctx = useContext(TemaContext);
  if (!ctx) throw new Error("useTema precisa estar dentro de <TemaProvider>");
  return ctx;
}
```

```tsx main.tsx
<TemaProvider>
  <App />
</TemaProvider>
```

```tsx BotaoTema.tsx
export function BotaoTema() {
  const { tema, alternar } = useTema();
  return <button onClick={alternar}>{tema === "escuro" ? "🌙" : "☀️"}</button>;
}
```

## Na prática

```playground-react
import { createContext, useContext, useState, type ReactNode } from "react";

type Favoritos = { ids: number[]; alternar: (id: number) => void };
const FavoritosContext = createContext<Favoritos | null>(null);

function FavoritosProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<number[]>([]);
  const alternar = (id: number) => setIds((atual) => (atual.includes(id) ? atual.filter((x) => x !== id) : [...atual, id]));
  return <FavoritosContext.Provider value={{ ids, alternar }}>{children}</FavoritosContext.Provider>;
}

function useFavoritos() {
  const ctx = useContext(FavoritosContext);
  if (!ctx) throw new Error("Fora do provider");
  return ctx;
}

function Contador() {
  const { ids } = useFavoritos();
  return <header style={{ padding: 8, background: "#0f172a", color: "white" }}>⭐ {ids.length} favoritos</header>;
}

function Item({ id, nome }: { id: number; nome: string }) {
  const { ids, alternar } = useFavoritos();
  return (
    <li>
      {nome} <button onClick={() => alternar(id)}>{ids.includes(id) ? "⭐" : "☆"}</button>
    </li>
  );
}

function App() {
  return (
    <FavoritosProvider>
      <Contador />
      <ul>
        <Item id={1} nome="Dark" />
        <Item id={2} nome="Sintonia" />
        <Item id={3} nome="Arcane" />
      </ul>
    </FavoritosProvider>
  );
}
```

`Contador` e `Item` não recebem nenhuma prop de favoritos — e mesmo assim ficam sincronizados.

> ⚠️ Não coloque tudo em Context. Todo componente que consome um contexto redesenha quando ele muda. Use para dados realmente **globais**. Para estado global grande, no módulo 09 você vai conhecer o **Zustand**.

:::exercicio Usuário logado
Crie um `AuthContext` com `usuario: string | null`, `entrar(nome)` e `sair()`. Mostre "Entrar" quando deslogado e "Olá, Ana — Sair" quando logado, em um componente `Topo` sem props.
:::solucao
```tsx
type Auth = { usuario: string | null; entrar: (nome: string) => void; sair: () => void };
const AuthContext = createContext<Auth | null>(null);

function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<string | null>(null);
  return (
    <AuthContext.Provider value={{ usuario, entrar: setUsuario, sair: () => setUsuario(null) }}>
      {children}
    </AuthContext.Provider>
  );
}

function Topo() {
  const auth = useContext(AuthContext)!;
  return auth.usuario ? (
    <p>Olá, {auth.usuario} — <button onClick={auth.sair}>Sair</button></p>
  ) : (
    <button onClick={() => auth.entrar("Ana")}>Entrar</button>
  );
}
```
:::fim
