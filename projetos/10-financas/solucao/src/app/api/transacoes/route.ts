import type { NextRequest } from "next/server";
import { listarTransacoes, resumir } from "@/lib/dados";
import { mesValido } from "@/lib/formato";

// GET /api/transacoes?mes=2026-12
export async function GET(request: NextRequest) {
  const mes = request.nextUrl.searchParams.get("mes");

  if (!mesValido(mes)) {
    return Response.json({ erro: "Informe ?mes=AAAA-MM" }, { status: 400 });
  }

  const transacoes = await listarTransacoes(mes);
  return Response.json({ mes, ...resumir(transacoes), transacoes });
}
