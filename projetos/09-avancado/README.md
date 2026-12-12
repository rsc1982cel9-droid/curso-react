# Projeto 09 — Full stack avançado

Enunciado completo no site do curso (Módulo 09 → Projeto).

Evolução do front do projeto 08 com Zustand, React.memo, lazy/Suspense, Error Boundary, acessibilidade e testes (Vitest + Testing Library).

- **API**: use a do projeto 07 (`projetos/07-api-tarefas/solucao`).
- **Front**: `web/`.

```bash
# terminal 1
cd ../07-api-tarefas/solucao && npm install && cp .env.example .env && npx prisma migrate dev && npm run dev

# terminal 2
cd web && npm install && cp .env.example .env && npm run dev

# testes (não precisam da API)
cd web && npm run test:run
```
