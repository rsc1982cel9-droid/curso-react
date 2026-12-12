export function Carregando() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6" aria-label="Carregando">
      {Array.from({ length: 12 }, (_, i) => (
        <div key={i} className="aspect-[2/3] animate-pulse rounded-xl bg-slate-800" />
      ))}
    </div>
  );
}

export function Mensagem({ icone, texto }: { icone: string; texto: string }) {
  return (
    <div className="py-16 text-center text-slate-400">
      <div className="text-5xl">{icone}</div>
      <p className="mt-3">{texto}</p>
    </div>
  );
}
