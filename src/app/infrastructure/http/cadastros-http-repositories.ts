import { Injectable } from '@angular/core';
import {
  DadosGeres,
  DadosItemAgendamento,
  DadosUnidadeExecutante,
  Geres,
  ItemAgendamento,
  UnidadeExecutante,
} from '../../domain/models';
import { FiltroUnidade } from '../../domain/repositories';
import { CadastroHttpRepository } from './cadastro-http-repository';

@Injectable()
export class ItemAgendamentoHttpRepository extends CadastroHttpRepository<
  ItemAgendamento,
  DadosItemAgendamento
> {
  protected readonly recurso = 'itens-agendamento';
}

@Injectable()
export class GeresHttpRepository extends CadastroHttpRepository<Geres, DadosGeres> {
  protected readonly recurso = 'geres';
}

@Injectable()
export class UnidadeExecutanteHttpRepository extends CadastroHttpRepository<
  UnidadeExecutante,
  DadosUnidadeExecutante,
  FiltroUnidade
> {
  protected readonly recurso = 'unidades-executantes';
}
