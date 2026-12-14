import { inject, Injectable } from '@angular/core';
import { UnidadeExecutante, DadosUnidadeExecutante } from '../../domain/models';
import { FiltroUnidade, UnidadeExecutanteRepository } from '../../domain/repositories';
import { CatalogoStore } from '../state/catalogo-store';
import { ManterCadastroUseCase } from './manter-cadastro.use-case';

/** UC04 — Manter unidades executantes. */
@Injectable({ providedIn: 'root' })
export class ManterUnidadeExecutanteUseCase extends ManterCadastroUseCase<
  UnidadeExecutante,
  DadosUnidadeExecutante,
  FiltroUnidade
> {
  protected readonly repositorio = inject(UnidadeExecutanteRepository);
  protected readonly catalogo = inject(CatalogoStore);
}
