import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  Competencia,
  DetalhamentoItem,
  FiltroDetalhamento,
  FiltroPainel,
  Painel,
} from '../../domain/models';
import { PainelRepository } from '../../domain/repositories';
import { API_BASE_URL } from './api-base-url';
import { paramsDe } from './parametros-http';

@Injectable()
export class PainelHttpRepository extends PainelRepository {
  private readonly http = inject(HttpClient);
  private readonly url = `${inject(API_BASE_URL)}/painel`;

  consultar(filtro: FiltroPainel): Observable<Painel> {
    return this.http.get<Painel>(this.url, { params: paramsDe(filtro) });
  }

  competencias(): Observable<Competencia[]> {
    return this.http.get<Competencia[]>(`${this.url}/competencias`);
  }

  detalhar(itemId: number, filtro: FiltroDetalhamento): Observable<DetalhamentoItem> {
    return this.http.get<DetalhamentoItem>(`${this.url}/itens/${itemId}`, {
      params: paramsDe(filtro),
    });
  }
}
