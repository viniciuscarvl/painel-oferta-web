import { Observable } from 'rxjs';
import { ParametrosPainel } from '../models';

export abstract class ParametrosRepository {
  abstract obter(): Observable<ParametrosPainel>;
  abstract salvar(parametros: ParametrosPainel): Observable<ParametrosPainel>;
}
