import { Observable } from 'rxjs';
import { FiltroCadastro } from '../models';

/** Operações comuns aos cadastros básicos (UC02 a UC04). */
export abstract class CadastroRepository<T, D, F extends FiltroCadastro = FiltroCadastro> {
  abstract listar(filtro?: F): Observable<T[]>;
  abstract incluir(dados: D): Observable<T>;
  abstract alterar(id: number, dados: D): Observable<T>;
  abstract ativar(id: number): Observable<T>;
  abstract inativar(id: number): Observable<T>;
}
