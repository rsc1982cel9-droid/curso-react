import type { Carta as TipoCarta } from "../tipos";
import { Carta } from "./Carta";
import estilos from "./Tabuleiro.module.css";

type TabuleiroProps = {
  cartas: TipoCarta[];
  onVirar: (id: number) => void;
};

export function Tabuleiro({ cartas, onVirar }: TabuleiroProps) {
  return (
    <div className={estilos.tabuleiro}>
      {cartas.map((carta) => (
        <Carta key={carta.id} carta={carta} onClick={() => onVirar(carta.id)} />
      ))}
    </div>
  );
}
