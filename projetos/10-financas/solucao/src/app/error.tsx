"use client";

import { useEffect } from "react";

export default function Erro({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto grid max-w-md gap-4 px-4 py-20 text-center">
      <p className="text-5xl">😵</p>
      <h1 className="text-xl font-bold">Algo deu errado</h1>
      <p className="text-suave">Não conseguimos carregar suas finanças. Tente de novo em instantes.</p>
      <button onClick={() => retry()} className="mx-auto rounded-lg bg-destaque px-5 py-2 font-semibold text-white">
        Tentar de novo
      </button>
    </main>
  );
}
