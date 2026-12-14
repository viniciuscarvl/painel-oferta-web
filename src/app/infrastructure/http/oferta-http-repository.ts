import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  DadosRemanejamento,
  FiltroOferta,
  FiltroRemanejamento,
  NovaOferta,
  OfertaVagas,
  ProducaoCota,
  Remanejamento,
} from '../../domain/models';
import { OfertaRepository } from '../../domain/repositories';
import { API_BASE_URL } from './api-base-url';
import { paramsDe } from './parametros-http';

@Injectable()
export class OfertaHttpRepository extends OfertaRepository {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);

  listar(filtro: FiltroOferta): Observable<OfertaVagas[]> {
    return this.http.get<OfertaVagas[]>(`${this.baseUrl}/ofertas`, { params: paramsDe(filtro) });
  }

  buscar(id: number): Observable<OfertaVagas> {
    return this.http.get<OfertaVagas>(`${this.baseUrl}/ofertas/${id}`);
  }

  registrar(oferta: NovaOferta): Observable<OfertaVagas> {
    return this.http.post<OfertaVagas>(`${this.baseUrl}/ofertas`, oferta);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/ofertas/${id}`);
  }

  registrarProducao(id: number, cotas: ProducaoCota[]): Observable<OfertaVagas> {
    return this.http.put<OfertaVagas>(`${this.baseUrl}/ofertas/${id}/producao`, { cotas });
  }

  remanejar(id: number, dados: DadosRemanejamento): Observable<Remanejamento> {
    return this.http.post<Remanejamento>(`${this.baseUrl}/ofertas/${id}/remanejamentos`, dados);
  }

  listarRemanejamentos(filtro: FiltroRemanejamento): Observable<Remanejamento[]> {
    return this.http.get<Remanejamento[]>(`${this.baseUrl}/remanejamentos`, {
      params: paramsDe(filtro),
    });
  }
}
