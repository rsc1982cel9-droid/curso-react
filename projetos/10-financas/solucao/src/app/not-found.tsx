import Link from "next/link";

export default function NaoEncontrado() {
  return (
    <main className="mx-auto grid max-w-md gap-4 px-4 py-20 text-center">
      <p className="text-5xl">🧭</p>
      <h1 className="text-xl font-bold">Página não encontrada</h1>
      <Link href="/" className="text-destaque underline-offset-4 hover:underline">Voltar para o início</Link>
    </main>
  );
}
