import { computed, inject, Injectable, signal } from '@angular/core';
import { Perfil, Sessao } from '../../domain/models';
import { SessaoStorage } from '../../domain/repositories';

/** Usuário autenticado e token, disponíveis como signals para toda a aplicação. */
@Injectable({ providedIn: 'root' })
export class SessaoStore {
  private readonly storage = inject(SessaoStorage);
  private readonly sessao = signal<Sessao | null>(this.sessaoValida(this.storage.carregar()));

  readonly usuario = computed(() => this.sessao()?.usuario ?? null);
  readonly token = computed(() => this.sessao()?.token ?? null);
  readonly autenticado = computed(() => this.sessao() !== null);
  readonly ehAdministrador = computed(() => this.possuiPerfil('ADMINISTRADOR'));
  readonly gerenciaOfertas = computed(() => this.possuiPerfil('ADMINISTRADOR', 'GESTOR_CENTRAL'));

  iniciar(sessao: Sessao): void {
    this.storage.salvar(sessao);
    this.sessao.set(sessao);
  }

  encerrar(): void {
    this.storage.limpar();
    this.sessao.set(null);
  }

  possuiPerfil(...perfis: Perfil[]): boolean {
    const perfil = this.usuario()?.perfil;
    return perfil !== undefined && perfis.includes(perfil);
  }

  private sessaoValida(sessao: Sessao | null): Sessao | null {
    if (!sessao || new Date(sessao.expiraEm).getTime() <= Date.now()) {
      this.storage.limpar();
      return null;
    }
    return sessao;
  }
}
