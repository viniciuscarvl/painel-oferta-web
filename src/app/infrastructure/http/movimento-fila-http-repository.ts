import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DadosMovimentoFila, FiltroMovimentoFila, MovimentoFila } from '../../domain/models';
import { MovimentoFilaRepository } from '../../domain/repositories';
import { API_BASE_URL } from './api-base-url';
import { paramsDe } from './parametros-http';

@Injectable()
export class MovimentoFilaHttpRepository extends MovimentoFilaRepository {
  private readonly http = inject(HttpClient);
  private readonly url = `${inject(API_BASE_URL)}/movimentos-fila`;

  listar(filtro: FiltroMovimentoFila): Observable<MovimentoFila[]> {
    return this.http.get<MovimentoFila[]>(this.url, { params: paramsDe(filtro) });
  }

  registrar(dados: DadosMovimentoFila): Observable<MovimentoFila> {
    return this.http.put<MovimentoFila>(this.url, dados);
  }
}
