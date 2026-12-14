import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ParametrosPainel } from '../../domain/models';
import { ParametrosRepository } from '../../domain/repositories';
import { API_BASE_URL } from './api-base-url';

@Injectable()
export class ParametrosHttpRepository extends ParametrosRepository {
  private readonly http = inject(HttpClient);
  private readonly url = `${inject(API_BASE_URL)}/parametros`;

  obter(): Observable<ParametrosPainel> {
    return this.http.get<ParametrosPainel>(this.url);
  }

  salvar(parametros: ParametrosPainel): Observable<ParametrosPainel> {
    return this.http.put<ParametrosPainel>(this.url, parametros);
  }
}
