import type { Carta as TipoCarta } from "../tipos";
import estilos from "./Carta.module.css";

type CartaProps = {
  carta: TipoCarta;
  onClick: () => void;
};

export function Carta({ carta, onClick }: CartaProps) {
  const aberta = carta.virada || carta.encontrada;
  return (
    <button
      className={`${estilos.carta} ${aberta ? estilos.aberta : ""} ${carta.encontrada ? estilos.encontrada : ""}`}
      onClick={onClick}
      aria-label={aberta ? carta.emoji : "Carta virada para baixo"}
      disabled={carta.encontrada}
    >
      <span className={estilos.interno}>
        <span className={estilos.verso}>?</span>
        <span className={estilos.frente}>{carta.emoji}</span>
      </span>
    </button>
  );
}
