import estilos from "./Placar.module.css";

type PlacarProps = {
  jogadas: number;
  pares: number;
  totalPares: number;
  recorde: number | null;
  onNovoJogo: () => void;
};

export function Placar({ jogadas, pares, totalPares, recorde, onNovoJogo }: PlacarProps) {
  return (
    <div className={estilos.placar}>
      <span>Jogadas: <b>{jogadas}</b></span>
      <span>Pares: <b>{pares}/{totalPares}</b></span>
      <span>Recorde: <b>{recorde ?? "—"}</b></span>
      <button className={estilos.botao} onClick={onNovoJogo}>Novo jogo</button>
    </div>
  );
}
