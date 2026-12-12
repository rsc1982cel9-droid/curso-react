import type { FallbackProps } from "react-error-boundary";

export function ErroInesperado({ error, resetErrorBoundary }: FallbackProps) {
  return (
    <div role="alert" className="grid min-h-screen place-items-center p-6 text-center">
      <div>
        <p className="text-5xl">💥</p>
        <h1 className="mt-3 text-xl font-bold">Algo deu errado</h1>
        <p className="mt-1 text-slate-400">{error instanceof Error ? error.message : "Erro desconhecido"}</p>
        <button onClick={resetErrorBoundary} className="mt-4 rounded-lg bg-violet-500 px-4 py-2 font-semibold">
          Tentar de novo
        </button>
      </div>
    </div>
  );
}
