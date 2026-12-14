import { DadosGeres, Geres } from '../models';
import { CadastroRepository } from './cadastro-repository';

export abstract class GeresRepository extends CadastroRepository<Geres, DadosGeres> {}
