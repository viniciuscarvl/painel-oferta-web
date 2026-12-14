import { Observable } from 'rxjs';
import { Competencia, DetalhamentoItem, FiltroDetalhamento, FiltroPainel, Painel } from '../models';

export abstract class PainelRepository {
  abstract consultar(filtro: FiltroPainel): Observable<Painel>;
  abstract competencias(): Observable<Competencia[]>;
  abstract detalhar(itemId: number, filtro: FiltroDetalhamento): Observable<DetalhamentoItem>;
}
