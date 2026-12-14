import { TestBed } from '@angular/core/testing';
import { Sessao } from '../../domain/models';
import { SessaoStorage } from '../../domain/repositories';
import { SessaoStore } from './sessao-store';

class SessaoStorageEmMemoria extends SessaoStorage {
  constructor(public sessao: Sessao | null = null) {
    super();
  }
  carregar(): Sessao | null {
    return this.sessao;
  }
  salvar(sessao: Sessao): void {
    this.sessao = sessao;
  }
  limpar(): void {
    this.sessao = null;
  }
}

function sessao(perfil: Sessao['usuario']['perfil'], expiraEmMs = 60_000): Sessao {
  return {
    token: 'token',
    expiraEm: new Date(Date.now() + expiraEmMs).toISOString(),
    usuario: {
      id: 1,
      nome: 'Teste',
      email: 'teste@saude.pe.gov.br',
      perfil,
      geresId: perfil === 'GESTOR_REGIONAL' ? 3 : null,
    },
  };
}

function criarStore(storage: SessaoStorageEmMemoria): SessaoStore {
  TestBed.configureTestingModule({ providers: [{ provide: SessaoStorage, useValue: storage }] });
  return TestBed.inject(SessaoStore);
}

describe('SessaoStore', () => {
  it('restaura uma sessão válida salva', () => {
    const store = criarStore(new SessaoStorageEmMemoria(sessao('ADMINISTRADOR')));
    expect(store.autenticado()).toBe(true);
    expect(store.ehAdministrador()).toBe(true);
    expect(store.gerenciaOfertas()).toBe(true);
  });

  it('descarta uma sessão expirada', () => {
    const storage = new SessaoStorageEmMemoria(sessao('ADMINISTRADOR', -1000));
    const store = criarStore(storage);
    expect(store.autenticado()).toBe(false);
    expect(storage.sessao).toBeNull();
  });

  it('gestor regional não gerencia ofertas', () => {
    const store = criarStore(new SessaoStorageEmMemoria());
    store.iniciar(sessao('GESTOR_REGIONAL'));
    expect(store.gerenciaOfertas()).toBe(false);
    expect(store.possuiPerfil('GESTOR_REGIONAL')).toBe(true);
  });

  it('encerrar limpa a sessão', () => {
    const storage = new SessaoStorageEmMemoria(sessao('GESTOR_CENTRAL'));
    const store = criarStore(storage);
    store.encerrar();
    expect(store.autenticado()).toBe(false);
    expect(storage.sessao).toBeNull();
  });
});
