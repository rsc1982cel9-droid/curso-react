# Estilizando e organizando um projeto React

## 3 formas de estilizar

**1. CSS comum** — importe o arquivo no componente:

```tsx
import "./App.css";
<div className="card">...</div>
```

**2. CSS Modules** — nomes de classe que não colidem entre componentes. Arquivo termina em `.module.css`:

```css Botao.module.css
.botao { padding: 8px 16px; border-radius: 8px; }
.primario { background: #61dafb; }
```

```tsx Botao.tsx
import estilos from "./Botao.module.css";

export function Botao({ primario = false, children }: { primario?: boolean; children: React.ReactNode }) {
  return <button className={`${estilos.botao} ${primario ? estilos.primario : ""}`}>{children}</button>;
}
```

**3. Tailwind CSS** — classes utilitárias direto no JSX, muito usado no mercado:

```tsx
<button className="rounded-lg bg-cyan-400 px-4 py-2 font-bold hover:bg-cyan-300">Salvar</button>
```

Para instalar no Vite:

```powershell
npm install tailwindcss @tailwindcss/vite
```

```ts vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({ plugins: [react(), tailwindcss()] });
```

```css src/index.css
@import "tailwindcss";
```

> 💡 Neste curso usamos **CSS Modules** no jogo da memória (para você continuar praticando CSS) e Tailwind a partir do módulo 06. Saber os dois é ótimo para o mercado.

## Estrutura de pastas

```txt
src/
├── components/        peças reutilizáveis (Botao, Card, Modal)
│   └── Carta/
│       ├── Carta.tsx
│       └── Carta.module.css
├── hooks/             hooks próprios (módulo 06)
├── tipos.ts           tipos compartilhados
├── utils.ts           funções puras (embaralhar, formatar...)
├── App.tsx
└── main.tsx           ponto de entrada (não precisa mexer)
```

## Convenções

- Um componente por arquivo, nome do arquivo = nome do componente (`Carta.tsx`).
- `export function Carta` (export nomeado) ajuda o autocompletar e a renomeação.
- Lógica pura (que não usa React) vai para `utils.ts` — fica fácil testar no módulo 09.

## Classes condicionais

```tsx
<div className={`carta ${virada ? "virada" : ""} ${acertou ? "acerto" : ""}`} />
```

:::exercicio Botão com variantes
Crie um componente `Botao` com a prop `variante: "primario" | "perigo" | "neutro"` que aplica uma cor diferente para cada variante (use CSS Modules ou `style`).
:::solucao
```tsx
const cores = { primario: "#61dafb", perigo: "#f87171", neutro: "#e2e8f0" } as const;

type BotaoProps = {
  variante?: keyof typeof cores;
  children: React.ReactNode;
  onClick?: () => void;
};

export function Botao({ variante = "neutro", children, onClick }: BotaoProps) {
  return (
    <button onClick={onClick} style={{ background: cores[variante], border: 0, padding: "8px 16px", borderRadius: 8 }}>
      {children}
    </button>
  );
}
```
:::fim
