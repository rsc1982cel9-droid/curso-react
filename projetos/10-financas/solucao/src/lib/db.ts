import "server-only";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import { PrismaClient } from "@/generated/prisma/client";

function criarCliente() {
  const adapter = new PrismaLibSql({
    url: process.env.DATABASE_URL!,
    authToken: process.env.DATABASE_AUTH_TOKEN,
  });
  return new PrismaClient({ adapter });
}

// Em desenvolvimento o Next recarrega os arquivos a cada mudança:
// guardamos o cliente no globalThis para não abrir uma conexão nova toda vez.
const global = globalThis as unknown as { db?: PrismaClient };

export const db = global.db ?? criarCliente();

if (process.env.NODE_ENV !== "production") global.db = db;
