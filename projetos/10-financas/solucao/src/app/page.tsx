import { Suspense } from "react";
import { FormTransacao } from "@/components/FormTransacao";
import { GastosPorCategoria } from "@/components/GastosPorCategoria";
import { ListaTransacoes } from "@/components/ListaTransacoes";
import { Resumo } from "@/components/Resumo";
import { SeletorMes } from "@/components/SeletorMes";
import { listarTransacoes, resumir } from "@/lib/dados";
import { mesValido } from "@/lib/formato";

// Server Component: roda só no servidor. Nada daqui vai para o navegador
// além do HTML pronto (e dos Client Components que ele usa).
export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <main className="mx-auto grid max-w-5xl gap-6 px-4 py-8">
      {/* Parte estática: já vem pronta do build */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">
          <span aria-hidden>🪙</span> Finanças
        </h1>
      </header>

      {/* Parte dinâmica: depende da URL e do banco, chega por streaming */}
      <Suspense fallback={<Esqueleto />}>
        <Painel searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function Painel({ searchParams }: Pick<PageProps<"/">, "searchParams">) {
  const { mes: mesDaUrl } = await searchParams;

  const agora = new Date();
  const hoje = agora.toISOString().slice(0, 10);
  const mes = mesValido(mesDaUrl) ? mesDaUrl : hoje.slice(0, 7);

  const transacoes = await listarTransacoes(mes);
  const { entradas, saidas, saldo, gastos } = resumir(transacoes);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SeletorMes mes={mes} />
        <a href={`/api/transacoes?mes=${mes}`} className="text-sm text-suave underline-offset-4 hover:underline">
          Ver em JSON ↗
        </a>
      </div>

      <Resumo entradas={entradas} saidas={saidas} saldo={saldo} />

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_340px]">
        <div className="grid gap-6">
          <ListaTransacoes transacoes={transacoes} />
          <GastosPorCategoria gastos={gastos} />
        </div>
        <FormTransacao hoje={hoje} />
      </div>
    </>
  );
}

function Esqueleto() {
  return (
    <div aria-busy className="grid animate-pulse gap-6">
      <div className="h-9 w-64 rounded-lg bg-borda" />
      <div className="grid gap-3 sm:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-24 rounded-2xl bg-borda" />
        ))}
      </div>
      <div className="h-64 rounded-2xl bg-borda" />
    </div>
  );
}
