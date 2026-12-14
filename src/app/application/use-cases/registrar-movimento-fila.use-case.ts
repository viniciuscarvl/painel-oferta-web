import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DadosMovimentoFila, FiltroMovimentoFila, MovimentoFila } from '../../domain/models';
import { MovimentoFilaRepository } from '../../domain/repositories';
import { SessaoStore } from '../state/sessao-store';

/** UC07 — Registrar movimento da fila. O gestor regional fica restrito à própria Geres. */
@Injectable({ providedIn: 'root' })
export class RegistrarMovimentoFilaUseCase {
  private readonly movimentos = inject(MovimentoFilaRepository);
  private readonly sessao = inject(SessaoStore);

  /** Geres fixa para o gestor regional; `null` para os demais perfis. */
  geresDoUsuario(): number | null {
    return this.sessao.possuiPerfil('GESTOR_REGIONAL')
      ? (this.sessao.usuario()?.geresId ?? null)
      : null;
  }

  listar(filtro: FiltroMovimentoFila): Observable<MovimentoFila[]> {
    return this.movimentos.listar(filtro);
  }

  registrar(dados: DadosMovimentoFila): Observable<MovimentoFila> {
    return this.movimentos.registrar(dados);
  }
}
