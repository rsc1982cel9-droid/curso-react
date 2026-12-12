// Erro com status HTTP: lance em qualquer rota e o middleware de erros responde.
export class ErroHttp extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}
