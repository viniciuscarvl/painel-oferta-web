import { Injectable } from '@angular/core';
import { Sessao } from '../../domain/models';
import { SessaoStorage } from '../../domain/repositories';

const CHAVE = 'painel-oferta.sessao';

@Injectable()
export class LocalStorageSessao extends SessaoStorage {
  carregar(): Sessao | null {
    try {
      const texto = localStorage.getItem(CHAVE);
      return texto ? (JSON.parse(texto) as Sessao) : null;
    } catch {
      return null;
    }
  }

  salvar(sessao: Sessao): void {
    localStorage.setItem(CHAVE, JSON.stringify(sessao));
  }

  limpar(): void {
    localStorage.removeItem(CHAVE);
  }
}
