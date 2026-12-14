import { inject, Injectable } from '@angular/core';
import { ItemAgendamento, DadosItemAgendamento } from '../../domain/models';
import { ItemAgendamentoRepository } from '../../domain/repositories';
import { CatalogoStore } from '../state/catalogo-store';
import { ManterCadastroUseCase } from './manter-cadastro.use-case';

/** UC02 — Manter itens de agendamento. */
@Injectable({ providedIn: 'root' })
export class ManterItemAgendamentoUseCase extends ManterCadastroUseCase<
  ItemAgendamento,
  DadosItemAgendamento
> {
  protected readonly repositorio = inject(ItemAgendamentoRepository);
  protected readonly catalogo = inject(CatalogoStore);
}
