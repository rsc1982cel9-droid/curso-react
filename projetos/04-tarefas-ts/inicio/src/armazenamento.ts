// TODO 9: torne esta função genérica: carregar<T>(chave: string, padrao: T): T
// Ela deve ler do localStorage, fazer JSON.parse e devolver o padrão se não houver nada.
export function carregar(chave: string, padrao: unknown): unknown {
  void chave;
  return padrao;
}

// TODO 10: salvar<T>(chave: string, valor: T): void com JSON.stringify
export function salvar(chave: string, valor: unknown): void {
  void chave;
  void valor;
}
