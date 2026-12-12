import { useState } from "react";
import estilos from "./App.module.css";
import { Placar } from "./components/Placar";
import { Tabuleiro } from "./components/Tabuleiro";
import type { Carta } from "./tipos";
import { criarBaralho } from "./utils";

const CHAVE_RECORDE = "memoria-recorde";

export function App() {
  const [cartas, setCartas] = useState<Carta[]>(() => criarBaralho());
  const [escolhidas, setEscolhidas] = useState<number[]>([]);
  const [jogadas, setJogadas] = useState(0);
  const [recorde, setRecorde] = useState<number | null>(() => {
    const salvo = localStorage.getItem(CHAVE_RECORDE);
    return salvo ? Number(salvo) : null;
  });

  // valores calculados a partir do estado
  const pares = cartas.filter((c) => c.encontrada).length / 2;
  const totalPares = cartas.length / 2;
  const venceu = pares === totalPares;
  const bloqueado = escolhidas.length === 2;

  function virar(id: number) {
    const carta = cartas.find((c) => c.id === id);
    if (!carta || carta.virada || carta.encontrada || bloqueado) return;

    const viradas = cartas.map((c) => (c.id === id ? { ...c, virada: true } : c));
    const novasEscolhidas = [...escolhidas, id];
    setCartas(viradas);
    setEscolhidas(novasEscolhidas);

    if (novasEscolhidas.length < 2) return;

    // segunda carta: confere o par
    const totalJogadas = jogadas + 1;
    setJogadas(totalJogadas);
    const [a, b] = novasEscolhidas.map((i) => viradas.find((c) => c.id === i)!);

    if (a.emoji === b.emoji) {
      const comPar = viradas.map((c) => (c.emoji === a.emoji ? { ...c, encontrada: true } : c));
      setCartas(comPar);
      setEscolhidas([]);
      if (comPar.every((c) => c.encontrada) && (recorde === null || totalJogadas < recorde)) {
        setRecorde(totalJogadas);
        localStorage.setItem(CHAVE_RECORDE, String(totalJogadas));
      }
    } else {
      setTimeout(() => {
        setCartas((atuais) => atuais.map((c) => (novasEscolhidas.includes(c.id) ? { ...c, virada: false } : c)));
        setEscolhidas([]);
      }, 900);
    }
  }

  function novoJogo() {
    setCartas(criarBaralho());
    setEscolhidas([]);
    setJogadas(0);
  }

  return (
    <main className={estilos.app}>
      <h1 className={estilos.titulo}>🧠 Jogo da memória</h1>
      <Placar jogadas={jogadas} pares={pares} totalPares={totalPares} recorde={recorde} onNovoJogo={novoJogo} />
      {venceu && (
        <div className={estilos.vitoria} role="status">
          <strong>🎉 Você venceu em {jogadas} jogadas!</strong>
          {recorde === jogadas && <p>Novo recorde! 🏆</p>}
        </div>
      )}
      <Tabuleiro cartas={cartas} onVirar={virar} />
    </main>
  );
}
