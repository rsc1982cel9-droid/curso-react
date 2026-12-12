import { existsSync } from "node:fs";
import { defineConfig, env } from "prisma/config";

// Em casa lemos o .env; na Vercel as variáveis já vêm do painel.
if (existsSync(".env")) process.loadEnvFile();

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  datasource: { url: env("DATABASE_URL") },
});
