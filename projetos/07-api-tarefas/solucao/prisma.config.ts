import { defineConfig, env } from "prisma/config";

process.loadEnvFile(); // lê o arquivo .env (recurso nativo do Node)

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  datasource: { url: env("DATABASE_URL") },
});
