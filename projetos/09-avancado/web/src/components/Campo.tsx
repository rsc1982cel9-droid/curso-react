import type { InputHTMLAttributes } from "react";

type CampoProps = InputHTMLAttributes<HTMLInputElement> & { rotulo: string; erro?: string };

export function Campo({ rotulo, erro, id, ...resto }: CampoProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm text-slate-400">
        {rotulo}
      </label>
      <input
        id={id}
        {...resto}
        aria-invalid={!!erro}
        className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-violet-400 aria-[invalid=true]:border-red-400"
      />
      {erro && <p className="mt-1 text-sm text-red-400">{erro}</p>}
    </div>
  );
}
