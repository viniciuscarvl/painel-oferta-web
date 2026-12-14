import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { Credenciais, Sessao } from '../../domain/models';
import { AuthRepository } from '../../domain/repositories';
import { CatalogoStore } from '../state/catalogo-store';
import { SessaoStore } from '../state/sessao-store';

/** UC01 — Autenticar usuário. */
@Injectable({ providedIn: 'root' })
export class AutenticarUsuarioUseCase {
  private readonly auth = inject(AuthRepository);
  private readonly sessao = inject(SessaoStore);
  private readonly catalogo = inject(CatalogoStore);

  entrar(credenciais: Credenciais): Observable<Sessao> {
    return this.auth.autenticar(credenciais).pipe(tap((sessao) => this.sessao.iniciar(sessao)));
  }

  sair(): void {
    this.sessao.encerrar();
    this.catalogo.limpar();
  }
}
