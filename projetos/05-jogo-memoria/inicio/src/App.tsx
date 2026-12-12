import { useState } from "react";
import estilos from "./App.module.css";
import { Placar } from "./components/Placar";
import { Tabuleiro } from "./components/Tabuleiro";
import type { Carta } from "./tipos";
import { criarBaralho } from "./utils";

// Os componentes visuais (Placar, Tabuleiro, Carta) e o CSS já estão prontos.
// Sua missão é a LÓGICA do jogo. Siga os TODOs.

export function App() {
  const [cartas, setCartas] = useState<Carta[]>(() => criarBaralho());
  const [escolhidas, setEscolhidas] = useState<number[]>([]); // ids das cartas viradas nesta jogada
  const [jogadas, setJogadas] = useState(0);

  // TODO 1: calcule (sem useState!) quantos pares já foram encontrados e se o jogo acabou
  const pares = 0;
  const totalPares = cartas.length / 2;
  const venceu = false;

  function virar(id: number) {
    // TODO 2: ignore o clique se a carta já está virada/encontrada ou se já há 2 escolhidas
    // TODO 3: vire a carta (map + spread) e adicione o id em escolhidas
    // TODO 4: se agora há 2 escolhidas:
    //   - some 1 em jogadas
    //   - se os emojis forem iguais: marque as duas como encontrada e limpe escolhidas
    //   - se forem diferentes: use setTimeout(() => { ...desvirar as duas...; limpar escolhidas }, 900)
    //     dica: dentro do setTimeout use setCartas((atuais) => ...) para pegar o estado mais recente
    void id;
    void setCartas;
    void setEscolhidas;
    void setJogadas;
    void escolhidas;
  }

  function novoJogo() {
    // TODO 5: novo baralho, zere escolhidas e jogadas
  }

  return (
    <main className={estilos.app}>
      <h1 className={estilos.titulo}>🧠 Jogo da memória</h1>
      <Placar jogadas={jogadas} pares={pares} totalPares={totalPares} recorde={null} onNovoJogo={novoJogo} />
      {venceu && (
        <div className={estilos.vitoria} role="status">
          <strong>🎉 Você venceu em {jogadas} jogadas!</strong>
        </div>
      )}
      <Tabuleiro cartas={cartas} onVirar={virar} />
    </main>
  );
}
