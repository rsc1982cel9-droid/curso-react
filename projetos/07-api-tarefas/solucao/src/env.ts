import { z } from "zod";

// Valida as variáveis de ambiente na inicialização: se faltar algo, o servidor nem sobe.
const schema = z.object({
  DATABASE_URL: z.string().min(1),
  JWT_SECRET: z.string().min(16, "JWT_SECRET precisa ter pelo menos 16 caracteres"),
  PORT: z.coerce.number().default(3333),
  ORIGEM_FRONT: z.string().default("http://localhost:5173"),
});

export const env = schema.parse(process.env);
