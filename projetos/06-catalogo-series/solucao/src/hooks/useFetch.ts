import { useEffect, useState } from "react";

type Estado<T> = { dados: T | null; carregando: boolean; erro: string | null };

export function useFetch<T>(url: string | null): Estado<T> {
  const [estado, setEstado] = useState<Estado<T>>({ dados: null, carregando: !!url, erro: null });

  useEffect(() => {
    if (!url) {
      setEstado({ dados: null, carregando: false, erro: null });
      return;
    }
    const controle = new AbortController();
    setEstado((e) => ({ ...e, carregando: true, erro: null }));

    fetch(url, { signal: controle.signal })
      .then((resp) => {
        if (resp.status === 404) throw new Error("Não encontrado");
        if (!resp.ok) throw new Error(`Erro ${resp.status}`);
        return resp.json() as Promise<T>;
      })
      .then((dados) => setEstado({ dados, carregando: false, erro: null }))
      .catch((e: Error) => {
        if (!controle.signal.aborted) setEstado({ dados: null, carregando: false, erro: e.message });
      });

    return () => controle.abort();
  }, [url]);

  return estado;
}
