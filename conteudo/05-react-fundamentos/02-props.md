# Props: configurando componentes

**Props** são os "parâmetros" de um componente. Passa como atributo, recebe como objeto:

```tsx
type CartaoProps = {
  nome: string;
  cidade: string;
  foto?: string;          // opcional
};

function Cartao({ nome, cidade, foto = "https://i.pravatar.cc/100" }: CartaoProps) {
  return (
    <div>
      <img src={foto} alt={nome} />
      <strong>{nome}</strong> — {cidade}
    </div>
  );
}

// uso
<Cartao nome="Ana" cidade="Recife" />
<Cartao nome="Bruno" cidade="Natal" foto="/bruno.jpg" />
```

- Texto vai entre aspas: `nome="Ana"`. Qualquer outra coisa vai entre chaves: `idade={30}`, `ativo={true}`, `onClick={fn}`.
- Props são **somente leitura**: o componente nunca altera as próprias props.

```playground-react
type ProdutoProps = {
  nome: string;
  preco: number;
  promocao?: boolean;
};

function Produto({ nome, preco, promocao = false }: ProdutoProps) {
  return (
    <div style={{ border: "1px solid #ddd", borderRadius: 12, padding: 12, width: 160 }}>
      <h3 style={{ margin: 0 }}>{nome}</h3>
      <p style={{ margin: "4px 0", color: promocao ? "crimson" : "inherit" }}>
        {preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
      </p>
      {promocao && <small>🔥 Promoção</small>}
    </div>
  );
}

function App() {
  return (
    <div style={{ display: "flex", gap: 12, padding: 12 }}>
      <Produto nome="Café" preco={18.9} />
      <Produto nome="Caneca" preco={29.9} promocao />
      <Produto nome="Filtro" preco={7.5} />
    </div>
  );
}
```

## `children`: o que vai entre as tags

```tsx
import type { ReactNode } from "react";

function Caixa({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="caixa">
      <h2>{titulo}</h2>
      {children}
    </section>
  );
}

<Caixa titulo="Avisos">
  <p>Qualquer conteúdo aqui dentro vira children.</p>
</Caixa>
```

## Passando funções (o filho avisa o pai)

```tsx
function Botao({ texto, onClicar }: { texto: string; onClicar: () => void }) {
  return <button onClick={onClicar}>{texto}</button>;
}

<Botao texto="Salvar" onClicar={() => alert("Salvo!")} />
```

> 💡 Convenção: props que recebem funções começam com `on` (`onClick`, `onSalvar`, `onExcluir`).

:::exercicio Lista de perfis
Crie `Perfil` com props `nome`, `cargo` e `online` (boolean). Mostre uma bolinha verde 🟢 se online, cinza ⚪ se não. Use 3 perfis diferentes em `App`.
:::solucao
```tsx
type PerfilProps = { nome: string; cargo: string; online: boolean };

function Perfil({ nome, cargo, online }: PerfilProps) {
  return (
    <p>
      {online ? "🟢" : "⚪"} <strong>{nome}</strong> — {cargo}
    </p>
  );
}

function App() {
  return (
    <div>
      <Perfil nome="Ana" cargo="Front-end" online />
      <Perfil nome="Bruno" cargo="Back-end" online={false} />
      <Perfil nome="Carla" cargo="Design" online />
    </div>
  );
}
```
:::fim
