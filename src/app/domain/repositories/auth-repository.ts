import { Observable } from 'rxjs';
import { Credenciais, Sessao } from '../models';

export abstract class AuthRepository {
  abstract autenticar(credenciais: Credenciais): Observable<Sessao>;
}
