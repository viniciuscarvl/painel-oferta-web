import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { OfertaVagas, ProducaoCota } from '../../domain/models';
import { OfertaRepository } from '../../domain/repositories';

/** UC06 — Registrar ocupação e comparecimento das cotas de uma oferta. */
@Injectable({ providedIn: 'root' })
export class RegistrarProducaoUseCase {
  private readonly ofertas = inject(OfertaRepository);

  registrar(ofertaId: number, cotas: ProducaoCota[]): Observable<OfertaVagas> {
    return this.ofertas.registrarProducao(ofertaId, cotas);
  }
}
