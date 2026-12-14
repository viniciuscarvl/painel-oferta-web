import { Sessao } from '../models';

/** Guarda a sessão entre recarregamentos da página. */
export abstract class SessaoStorage {
  abstract carregar(): Sessao | null;
  abstract salvar(sessao: Sessao): void;
  abstract limpar(): void;
}
