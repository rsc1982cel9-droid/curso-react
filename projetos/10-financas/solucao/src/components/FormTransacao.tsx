"use client";

import { useActionState, useEffect, useRef } from "react";
import { criarTransacao, type EstadoForm } from "@/app/actions";
import { CATEGORIAS } from "@/lib/formato";

const inicial: EstadoForm = { ok: false };

export function FormTransacao({ hoje }: { hoje: string }) {
  const [estado, enviar, enviando] = useActionState(criarTransacao, inicial);
  const formRef = useRef<HTMLFormElement>(null);

  // Depois de salvar, limpa o formulário
  useEffect(() => {
    if (estado.ok) formRef.current?.reset();
  }, [estado]);

  const erro = (campo: keyof NonNullable<EstadoForm["erros"]>) =>
    estado.erros?.[campo]?.[0] && (
      <p id={`erro-${campo}`} className="mt-1 text-sm text-rose-500">
        {estado.erros[campo]![0]}
      </p>
    );

  return (
    <form ref={formRef} action={enviar} className="grid gap-4 rounded-2xl border border-borda bg-cartao p-5 shadow-sm">
      <h2 className="text-lg font-semibold">Nova transação</h2>

      <fieldset className="flex gap-2">
        <legend className="sr-only">Tipo</legend>
        {(["saida", "entrada"] as const).map((tipo) => (
          <label key={tipo} className="flex-1 cursor-pointer">
            <input type="radio" name="tipo" value={tipo} defaultChecked={tipo === "saida"} className="peer sr-only" />
            <span className="block rounded-lg border border-borda py-2 text-center text-sm font-medium peer-checked:border-transparent peer-checked:bg-destaque peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-destaque">
              {tipo === "saida" ? "💸 Saída" : "💰 Entrada"}
            </span>
          </label>
        ))}
      </fieldset>
      {erro("tipo")}

      <div>
        <label htmlFor="descricao" className="text-sm font-medium">Descrição</label>
        <input id="descricao" name="descricao" placeholder="Ex.: Mercado" className="campo" aria-invalid={!!estado.erros?.descricao} aria-describedby="erro-descricao" />
        {erro("descricao")}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="valor" className="text-sm font-medium">Valor (R$)</label>
          <input id="valor" name="valor" inputMode="decimal" placeholder="0,00" className="campo" aria-invalid={!!estado.erros?.valor} aria-describedby="erro-valor" />
          {erro("valor")}
        </div>
        <div>
          <label htmlFor="data" className="text-sm font-medium">Data</label>
          <input id="data" name="data" type="date" defaultValue={hoje} className="campo" aria-invalid={!!estado.erros?.data} aria-describedby="erro-data" />
          {erro("data")}
        </div>
      </div>

      <div>
        <label htmlFor="categoria" className="text-sm font-medium">Categoria</label>
        <select id="categoria" name="categoria" defaultValue="Alimentação" className="campo">
          {CATEGORIAS.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        {erro("categoria")}
      </div>

      <button disabled={enviando} className="rounded-lg bg-destaque py-2.5 font-semibold text-white transition hover:brightness-110 disabled:opacity-60">
        {enviando ? "Salvando..." : "Adicionar"}
      </button>

      <p aria-live="polite" className="text-center text-sm text-emerald-500">
        {estado.ok && estado.mensagem}
      </p>
    </form>
  );
}
