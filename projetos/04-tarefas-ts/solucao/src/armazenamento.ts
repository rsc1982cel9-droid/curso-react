export function carregar<T>(chave: string, padrao: T): T {
  try {
    const texto = localStorage.getItem(chave);
    return texto ? (JSON.parse(texto) as T) : padrao;
  } catch {
    return padrao;
  }
}

export function salvar<T>(chave: string, valor: T): void {
  localStorage.setItem(chave, JSON.stringify(valor));
}
