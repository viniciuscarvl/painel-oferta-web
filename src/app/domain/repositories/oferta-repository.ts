import { Observable } from 'rxjs';
import {
  DadosRemanejamento,
  FiltroOferta,
  FiltroRemanejamento,
  NovaOferta,
  OfertaVagas,
  ProducaoCota,
  Remanejamento,
} from '../models';

export abstract class OfertaRepository {
  abstract listar(filtro: FiltroOferta): Observable<OfertaVagas[]>;
  abstract buscar(id: number): Observable<OfertaVagas>;
  abstract registrar(oferta: NovaOferta): Observable<OfertaVagas>;
  abstract excluir(id: number): Observable<void>;
  abstract registrarProducao(id: number, cotas: ProducaoCota[]): Observable<OfertaVagas>;
  abstract remanejar(id: number, dados: DadosRemanejamento): Observable<Remanejamento>;
  abstract listarRemanejamentos(filtro: FiltroRemanejamento): Observable<Remanejamento[]>;
}
