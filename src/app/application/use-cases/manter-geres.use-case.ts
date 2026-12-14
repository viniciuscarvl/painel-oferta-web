import { inject, Injectable } from '@angular/core';
import { Geres, DadosGeres } from '../../domain/models';
import { GeresRepository } from '../../domain/repositories';
import { CatalogoStore } from '../state/catalogo-store';
import { ManterCadastroUseCase } from './manter-cadastro.use-case';

/** UC03 — Manter Geres. */
@Injectable({ providedIn: 'root' })
export class ManterGeresUseCase extends ManterCadastroUseCase<Geres, DadosGeres> {
  protected readonly repositorio = inject(GeresRepository);
  protected readonly catalogo = inject(CatalogoStore);
}
