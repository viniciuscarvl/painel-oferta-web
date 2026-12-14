import { Observable } from 'rxjs';
import { DadosMovimentoFila, FiltroMovimentoFila, MovimentoFila } from '../models';

export abstract class MovimentoFilaRepository {
  abstract listar(filtro: FiltroMovimentoFila): Observable<MovimentoFila[]>;
  abstract registrar(dados: DadosMovimentoFila): Observable<MovimentoFila>;
}
