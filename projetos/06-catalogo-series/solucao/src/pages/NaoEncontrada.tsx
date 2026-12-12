import { Link } from "react-router";
import { Mensagem } from "../components/Estado";

export function NaoEncontrada() {
  return (
    <>
      <Mensagem icone="🛸" texto="Esta página não existe." />
      <p className="text-center">
        <Link to="/" className="text-cyan-400 hover:underline">
          Voltar para o início
        </Link>
      </p>
    </>
  );
}
