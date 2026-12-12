# Login no front-end e rotas protegidas

O fluxo completo:

```txt
1. Usuário envia e-mail/senha  →  API devolve { usuario, token }
2. Front guarda o token (localStorage) e o usuário (Context)
3. Toda requisição leva "Authorization: Bearer token"   (já feito no cliente api)
4. Ao abrir o app de novo: tem token? pergunta GET /auth/eu quem é
5. API respondeu 401? token expirou → desloga
6. Sair: apaga token, usuário e o cache do TanStack Query
```

## AuthContext

```tsx src/contexts/AuthContext.tsx
export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [carregando, setCarregando] = useState(() => !!token.ler());
  const queryClient = useQueryClient();

  function entrar({ usuario, token: t }: RespostaAuth) {
    token.salvar(t);
    setUsuario(usuario);
  }

  function sair() {
    token.apagar();
    setUsuario(null);
    queryClient.clear(); // o próximo usuário não vê dados do anterior
  }

  // passo 4: ao abrir o app, valida o token salvo
  useEffect(() => {
    if (!token.ler()) return;
    authApi.eu()
      .then(({ usuario }) => setUsuario(usuario))
      .catch(() => token.apagar())
      .finally(() => setCarregando(false));
  }, []);

  return <AuthContext.Provider value={{ usuario, carregando, entrar, sair }}>{children}</AuthContext.Provider>;
}
```

> 💡 O estado `carregando` evita um "pisca" para a tela de login enquanto o app confere o token salvo.

## Rota protegida

Um componente de layout que só deixa passar quem está logado:

```tsx src/components/RotaProtegida.tsx
import { Navigate, Outlet, useLocation } from "react-router";

export function RotaProtegida() {
  const { usuario, carregando } = useAuth();
  const local = useLocation();

  if (carregando) return <p>Carregando...</p>;
  if (!usuario) return <Navigate to="/login" replace state={{ de: local.pathname }} />;
  return <Outlet />;
}
```

```tsx main.tsx
<Routes>
  <Route path="/login" element={<Entrar modo="login" />} />
  <Route path="/cadastro" element={<Entrar modo="cadastro" />} />
  <Route element={<RotaProtegida />}>
    <Route index element={<Tarefas />} />
    {/* outras páginas privadas aqui */}
  </Route>
</Routes>
```

O `state={{ de: ... }}` guarda para onde o usuário queria ir; depois do login, mande-o de volta:

```tsx
const destino = (useLocation().state as { de?: string } | null)?.de ?? "/";
navigate(destino, { replace: true });
```

## O formulário de login com useMutation

```tsx
const { register, handleSubmit, setError, formState: { errors } } = useForm<Login>({ resolver: zodResolver(loginSchema) });

const login = useMutation({
  mutationFn: authApi.login,
  onSuccess: (resposta) => {
    entrar(resposta);
    navigate(destino, { replace: true });
  },
  onError: (erro) => {
    // erros de validação da API vão para baixo do campo certo
    if (erro instanceof ErroApi) erro.detalhes.forEach((d) => setError(d.campo as keyof Login, { message: d.mensagem }));
  },
});

<form onSubmit={handleSubmit((dados) => login.mutate(dados))}>...</form>
```

## localStorage x cookie

| | localStorage + header | Cookie `httpOnly` |
|---|---|---|
| Simplicidade | ✅ Muito simples | Exige configurar cookies e CORS com credenciais |
| Segurança contra XSS | ⚠️ Um script malicioso consegue ler o token | ✅ JavaScript não consegue ler |

Para aprender, o localStorage é ótimo. Em produção com dados sensíveis, prefira cookies `httpOnly` (frameworks como Next.js facilitam isso — módulo 10).

:::exercicio Mostrar o usuário
Crie um componente `Topo` que mostra "Olá, {nome}" e um botão "Sair" usando `useAuth()`. Coloque-o na página de tarefas.
:::solucao
```tsx
export function Topo() {
  const { usuario, sair } = useAuth();
  return (
    <header className="flex justify-between">
      <p>Olá, {usuario?.nome}!</p>
      <button onClick={sair}>Sair</button>
    </header>
  );
}
```
:::fim
