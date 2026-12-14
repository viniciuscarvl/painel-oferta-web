import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Credenciais, Sessao } from '../../domain/models';
import { AuthRepository } from '../../domain/repositories';
import { API_BASE_URL } from './api-base-url';

@Injectable()
export class AuthHttpRepository extends AuthRepository {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);

  autenticar(credenciais: Credenciais): Observable<Sessao> {
    return this.http.post<Sessao>(`${this.baseUrl}/auth/login`, credenciais);
  }
}
