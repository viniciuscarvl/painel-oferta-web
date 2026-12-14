import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { FiltroOferta, NovaOferta, OfertaVagas } from '../../domain/models';
import { OfertaRepository } from '../../domain/repositories';

/** UC05 — Registrar oferta de vagas (com cotas por Geres). */
@Injectable({ providedIn: 'root' })
export class RegistrarOfertaUseCase {
  private readonly ofertas = inject(OfertaRepository);

  listar(filtro: FiltroOferta): Observable<OfertaVagas[]> {
    return this.ofertas.listar(filtro);
  }

  buscar(id: number): Observable<OfertaVagas> {
    return this.ofertas.buscar(id);
  }

  registrar(oferta: NovaOferta): Observable<OfertaVagas> {
    return this.ofertas.registrar(oferta);
  }

  excluir(id: number): Observable<void> {
    return this.ofertas.excluir(id);
  }
}
