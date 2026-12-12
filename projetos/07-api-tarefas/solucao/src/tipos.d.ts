// Diz ao TypeScript o que guardamos em res.locals
declare global {
  namespace Express {
    interface Locals {
      usuarioId: number;
    }
  }
}
export {};
