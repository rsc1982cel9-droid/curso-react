import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useFavoritos } from "../contexts/FavoritosContext";

const avaliacaoSchema = z.object({
  nota: z.coerce.number<string>().int("Use um número inteiro").min(1, "Mínimo 1").max(10, "Máximo 10"),
  comentario: z.string().trim().min(5, "Escreva pelo menos 5 caracteres").max(280, "Máximo de 280 caracteres"),
});

type AvaliacaoForm = z.infer<typeof avaliacaoSchema>;

export function FormAvaliacao({ serieId }: { serieId: number }) {
  const { avaliacoes, avaliar } = useFavoritos();
  const atual = avaliacoes[serieId];

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<z.input<typeof avaliacaoSchema>, unknown, AvaliacaoForm>({
    resolver: zodResolver(avaliacaoSchema),
    defaultValues: { nota: atual ? String(atual.nota) : "", comentario: atual?.comentario ?? "" },
  });

  async function enviar(dados: AvaliacaoForm) {
    await new Promise((r) => setTimeout(r, 400)); // simula um envio
    avaliar(serieId, { ...dados, data: new Date().toISOString() });
  }

  const campo = "w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:border-cyan-400";

  return (
    <form onSubmit={handleSubmit(enviar)} noValidate className="mt-8 space-y-3 rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <h2 className="text-lg font-bold">Sua avaliação</h2>
      <div>
        <label htmlFor="nota" className="mb-1 block text-sm text-slate-400">
          Nota (1 a 10)
        </label>
        <input id="nota" type="number" {...register("nota")} className={`${campo} max-w-28`} />
        {errors.nota && <p className="mt-1 text-sm text-red-400">{errors.nota.message}</p>}
      </div>
      <div>
        <label htmlFor="comentario" className="mb-1 block text-sm text-slate-400">
          Comentário
        </label>
        <textarea id="comentario" rows={3} {...register("comentario")} className={campo} />
        {errors.comentario && <p className="mt-1 text-sm text-red-400">{errors.comentario.message}</p>}
      </div>
      <div className="flex items-center gap-3">
        <button disabled={isSubmitting} className="rounded-full bg-cyan-400 px-5 py-2 font-semibold text-slate-950 disabled:opacity-60">
          {isSubmitting ? "Salvando..." : atual ? "Atualizar avaliação" : "Salvar avaliação"}
        </button>
        {isSubmitSuccessful && <span className="text-sm text-emerald-400">Salvo ✓</span>}
      </div>
    </form>
  );
}
