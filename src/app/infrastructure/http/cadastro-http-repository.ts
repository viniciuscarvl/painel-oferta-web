import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable } from 'rxjs';
import { FiltroCadastro } from '../../domain/models';
import { CadastroRepository } from '../../domain/repositories';
import { API_BASE_URL } from './api-base-url';
import { paramsDe } from './parametros-http';

/** Implementação HTTP comum aos cadastros, que seguem o mesmo contrato REST. */
export abstract class CadastroHttpRepository<
  T,
  D,
  F extends FiltroCadastro = FiltroCadastro,
> extends CadastroRepository<T, D, F> {
  protected readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);
  protected abstract readonly recurso: string;

  private get url(): string {
    return `${this.baseUrl}/${this.recurso}`;
  }

  listar(filtro?: F): Observable<T[]> {
    return this.http.get<T[]>(this.url, { params: paramsDe(filtro) });
  }

  incluir(dados: D): Observable<T> {
    return this.http.post<T>(this.url, dados);
  }

  alterar(id: number, dados: D): Observable<T> {
    return this.http.put<T>(`${this.url}/${id}`, dados);
  }

  ativar(id: number): Observable<T> {
    return this.http.patch<T>(`${this.url}/${id}/ativar`, null);
  }

  inativar(id: number): Observable<T> {
    return this.http.patch<T>(`${this.url}/${id}/inativar`, null);
  }
}
