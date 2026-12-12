import type { Carta } from "./tipos";

export const EMOJIS = ["⚛️", "🔷", "🟨", "🟩", "🎨", "🚀", "🧪", "🔗"];

// Embaralha uma cópia do array (algoritmo de Fisher–Yates)
export function embaralhar<T>(lista: T[]): T[] {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

export function criarBaralho(emojis: string[] = EMOJIS): Carta[] {
  return embaralhar([...emojis, ...emojis]).map((emoji, id) => ({
    id,
    emoji,
    virada: false,
    encontrada: false,
  }));
}
