# Hooks próprios e useRef

## Custom hooks: reaproveitar lógica com estado

Um **custom hook** é só uma função que começa com `use` e usa outros hooks. Tire a lógica repetida dos componentes:

```tsx hooks/useLocalStorage.ts
import { useEffect, useState } from "react";

export function useLocalStorage<T>(chave: string, inicial: T) {
  const [valor, setValor] = useState<T>(() => {
    const salvo = localStorage.getItem(chave);
    return salvo ? (JSON.parse(salvo) as T) : inicial;
  });

  useEffect(() => {
    localStorage.setItem(chave, JSON.stringify(valor));
  }, [chave, valor]);

  return [valor, setValor] as const;
}
```

Uso — idêntico ao `useState`, mas persistente:

```tsx
const [tarefas, setTarefas] = useLocalStorage<Tarefa[]>("tarefas", []);
```

## Um useFetch genérico

```tsx hooks/useFetch.ts
import { useEffect, useState } from "react";

export function useFetch<T>(url: string | null) {
  const [dados, setDados] = useState<T | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    if (!url) return;
    const controle = new AbortController();
    setCarregando(true);
    setErro(null);
    fetch(url, { signal: controle.signal })
      .then((r) => {
        if (!r.ok) throw new Error(`Erro ${r.status}`);
        return r.json() as Promise<T>;
      })
      .then(setDados)
      .catch((e: Error) => !controle.signal.aborted && setErro(e.message))
      .finally(() => !controle.signal.aborted && setCarregando(false));
    return () => controle.abort();
  }, [url]);

  return { dados, carregando, erro };
}
```

```tsx
const { dados, carregando, erro } = useFetch<Serie[]>(`https://api.tvmaze.com/shows?page=1`);
```

## useRef: guardar algo sem redesenhar

`useRef` cria uma "caixa" (`.current`) que sobrevive entre renders **sem causar render**. Dois usos:

**1. Acessar um elemento do DOM** (focar, rolar, medir):

```tsx
const campo = useRef<HTMLInputElement>(null);
<input ref={campo} />
<button onClick={() => campo.current?.focus()}>Focar</button>
```

**2. Guardar um valor mutável** (id de timer, valor anterior).

## Debounce: buscar só quando parar de digitar

```playground-react
import { useEffect, useRef, useState } from "react";

function useDebounce<T>(valor: T, ms = 500): T {
  const [atrasado, setAtrasado] = useState(valor);
  useEffect(() => {
    const id = setTimeout(() => setAtrasado(valor), ms);
    return () => clearTimeout(id);
  }, [valor, ms]);
  return atrasado;
}

type Resultado = { show: { id: number; name: string } };

function App() {
  const [texto, setTexto] = useState("");
  const busca = useDebounce(texto, 500);
  const [series, setSeries] = useState<Resultado[]>([]);
  const campo = useRef<HTMLInputElement>(null);

  useEffect(() => campo.current?.focus(), []);

  useEffect(() => {
    if (!busca) return setSeries([]);
    console.log("Buscando:", busca);
    fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(busca)}`)
      .then((r) => r.json())
      .then(setSeries);
  }, [busca]);

  return (
    <div style={{ padding: 16 }}>
      <input ref={campo} value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Digite uma série..." />
      <ul>{series.map((s) => <li key={s.show.id}>{s.show.name}</li>)}</ul>
    </div>
  );
}
```

Veja no console: uma busca por pausa, não uma por letra.

:::exercicio useContador
Crie o hook `useContador(inicial = 0)` que retorna `{ valor, somar, subtrair, zerar }` e use-o em dois contadores independentes no mesmo componente.
:::solucao
```tsx
import { useState } from "react";

function useContador(inicial = 0) {
  const [valor, setValor] = useState(inicial);
  return {
    valor,
    somar: () => setValor((v) => v + 1),
    subtrair: () => setValor((v) => v - 1),
    zerar: () => setValor(inicial),
  };
}

function App() {
  const a = useContador();
  const b = useContador(10);
  return (
    <>
      <p>A: {a.valor} <button onClick={a.somar}>+</button></p>
      <p>B: {b.valor} <button onClick={b.subtrair}>−</button> <button onClick={b.zerar}>zerar</button></p>
    </>
  );
}
```
:::fim
