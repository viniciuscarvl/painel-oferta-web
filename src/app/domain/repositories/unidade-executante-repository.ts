import { DadosUnidadeExecutante, FiltroCadastro, UnidadeExecutante } from '../models';
import { CadastroRepository } from './cadastro-repository';

export interface FiltroUnidade extends FiltroCadastro {
  geresId?: number;
}

export abstract class UnidadeExecutanteRepository extends CadastroRepository<
  UnidadeExecutante,
  DadosUnidadeExecutante,
  FiltroUnidade
> {}
