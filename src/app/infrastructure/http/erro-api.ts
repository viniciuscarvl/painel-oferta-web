import { HttpErrorResponse } from '@angular/common/http';

/** Corpo de erro no formato Problem Details devolvido pela API. */
interface ProblemDetail {
  title?: string;
  detail?: string;
  status?: number;
  erros?: Record<string, string>;
}

const MENSAGENS_POR_STATUS: Record<number, string> = {
  0: 'Não foi possível falar com o servidor. Verifique se a API está no ar.',
  401: 'Sua sessão expirou. Entre novamente.',
  403: 'Você não tem permissão para esta operação.',
  404: 'Registro não encontrado.',
  409: 'O registro conflita com outro já existente.',
};

/** Converte qualquer erro HTTP numa mensagem curta para o usuário. */
export function mensagemDeErro(erro: unknown): string {
  if (!(erro instanceof HttpErrorResponse)) {
    return 'Ocorreu um erro inesperado.';
  }
  const corpo = (erro.error ?? {}) as ProblemDetail;
  const detalheCampos = corpo.erros
    ? Object.entries(corpo.erros)
        .map(([campo, mensagem]) => `${campo}: ${mensagem}`)
        .join('; ')
    : '';
  const detalhe =
    corpo.detail ?? MENSAGENS_POR_STATUS[erro.status] ?? 'Ocorreu um erro inesperado.';
  return detalheCampos ? `${detalhe} ${detalheCampos}` : detalhe;
}
