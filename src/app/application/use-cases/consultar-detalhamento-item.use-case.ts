import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DetalhamentoItem, FiltroDetalhamento } from '../../domain/models';
import { PainelRepository } from '../../domain/repositories';

/** UC10 — Consultar detalhamento do item. */
@Injectable({ providedIn: 'root' })
export class ConsultarDetalhamentoItemUseCase {
  private readonly painel = inject(PainelRepository);

  detalhar(itemId: number, filtro: FiltroDetalhamento): Observable<DetalhamentoItem> {
    return this.painel.detalhar(itemId, filtro);
  }
}
