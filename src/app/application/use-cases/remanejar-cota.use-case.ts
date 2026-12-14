import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DadosRemanejamento, FiltroRemanejamento, Remanejamento } from '../../domain/models';
import { OfertaRepository } from '../../domain/repositories';

/** UC08 — Remanejar vagas livres entre cotas de Geres. */
@Injectable({ providedIn: 'root' })
export class RemanejarCotaUseCase {
  private readonly ofertas = inject(OfertaRepository);

  remanejar(ofertaId: number, dados: DadosRemanejamento): Observable<Remanejamento> {
    return this.ofertas.remanejar(ofertaId, dados);
  }

  historico(filtro: FiltroRemanejamento): Observable<Remanejamento[]> {
    return this.ofertas.listarRemanejamentos(filtro);
  }
}
