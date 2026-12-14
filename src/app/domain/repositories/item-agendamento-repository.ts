import { DadosItemAgendamento, ItemAgendamento } from '../models';
import { CadastroRepository } from './cadastro-repository';

export abstract class ItemAgendamentoRepository extends CadastroRepository<
  ItemAgendamento,
  DadosItemAgendamento
> {}
