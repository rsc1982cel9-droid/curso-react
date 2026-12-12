# Projeto 10 — Finanças (projeto final)

Enunciado completo no site do curso (Módulo 10 → Projeto).

Controle financeiro com **Next.js 16** (App Router, Server Components, Server Actions, Cache Components), **Prisma 7** com adaptador libSQL (SQLite local, Turso em produção), **Zod** e **Tailwind 4**.

```bash
cd solucao
npm install
cp .env.example .env
npx prisma migrate dev
npm run dev
```

Abra http://localhost:3000.

Deploy: Vercel (Root Directory `projetos/10-financas/solucao`) com as variáveis `DATABASE_URL` e `DATABASE_AUTH_TOKEN` do Turso.
