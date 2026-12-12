## O desafio

Criar um **jogo da memória** em React + TypeScript: 16 cartas viradas para baixo, o jogador vira duas por vez e tenta achar os pares. Vai exercitar estado, listas, eventos, props e lógica.

## Como funciona

```txt
  Jogadas: 7    Pares: 3/8    ⏱ 00:42      [Novo jogo]

  ┌────┐ ┌────┐ ┌────┐ ┌────┐
  │ ⚛️ │ │ ?? │ │ ?? │ │ 🔷 │
  └────┘ └────┘ └────┘ └────┘
  ┌────┐ ┌────┐ ┌────┐ ┌────┐
  │ ?? │ │ ⚛️ │ │ ?? │ │ ?? │    ...
  └────┘ └────┘ └────┘ └────┘
```

1. Clica numa carta → ela vira.
2. Clica em outra → se forem iguais, ficam viradas (par encontrado).
3. Se forem diferentes, esperam ~1 segundo e desviram.
4. Achou os 8 pares → mensagem de vitória com o número de jogadas.

## Modelando o estado

```ts
type Carta = {
  id: number;
  emoji: string;
  virada: boolean;
  encontrada: boolean;
};

const [cartas, setCartas] = useState<Carta[]>(criarBaralho);
const [escolhidas, setEscolhidas] = useState<number[]>([]); // ids das cartas viradas na jogada
const [jogadas, setJogadas] = useState(0);
```

## Componentes sugeridos

- `App` — estado e regras do jogo.
- `Placar` — jogadas, pares e botão "Novo jogo".
- `Tabuleiro` — grid com as cartas.
- `Carta` — uma carta, com animação de virar (CSS `transform: rotateY(180deg)`).

## Como começar

```powershell
npm create vite@latest jogo-memoria -- --template react-ts
cd jogo-memoria
npm install
npm run dev
```

Ou use o código inicial em `projetos/05-jogo-memoria/inicio` (CSS e componentes visuais prontos, lógica com TODOs).

> 💡 Para "esperar 1 segundo e desvirar", use `setTimeout` dentro do clique. Bloqueie novos cliques enquanto 2 cartas estiverem viradas.

:::desafio Extra
Adicione um cronômetro, níveis de dificuldade (4×4 ou 6×6) e salve o recorde (menos jogadas) no `localStorage`.
:::fim
