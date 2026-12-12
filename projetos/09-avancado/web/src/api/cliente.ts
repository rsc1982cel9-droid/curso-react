// Cliente HTTP: um único lugar que sabe o endereço da API, envia o token e trata erros.
const BASE = import.meta.env.VITE_API_URL ?? "http://localhost:3333";
const CHAVE_TOKEN = "tarefas-token";

export const token = {
  ler: () => localStorage.getItem(CHAVE_TOKEN),
  salvar: (t: string) => localStorage.setItem(CHAVE_TOKEN, t),
  apagar: () => localStorage.removeItem(CHAVE_TOKEN),
};

export class ErroApi extends Error {
  constructor(
    public status: number,
    message: string,
    public detalhes: { campo: string; mensagem: string }[] = [],
  ) {
    super(message);
  }
}

// avisado quando a API responde 401 (token expirado) — o AuthContext usa para deslogar
let aoNaoAutorizado: () => void = () => {};
export const definirAoNaoAutorizado = (fn: () => void) => {
  aoNaoAutorizado = fn;
};

export async function api<T>(caminho: string, opcoes: RequestInit = {}): Promise<T> {
  const t = token.ler();
  let resposta: Response;
  try {
    resposta = await fetch(`${BASE}${caminho}`, {
      ...opcoes,
      headers: {
        "Content-Type": "application/json",
        ...(t && { Authorization: `Bearer ${t}` }),
        ...opcoes.headers,
      },
    });
  } catch {
    throw new ErroApi(0, "Não foi possível falar com o servidor. A API está rodando?");
  }

  if (resposta.status === 204) return undefined as T;
  const corpo = await resposta.json().catch(() => ({}));

  if (!resposta.ok) {
    if (resposta.status === 401 && t) aoNaoAutorizado();
    throw new ErroApi(resposta.status, corpo.erro ?? `Erro ${resposta.status}`, corpo.detalhes);
  }
  return corpo as T;
}
