import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Competencia, FiltroPainel, Painel } from '../../domain/models';
import { PainelRepository } from '../../domain/repositories';

/** UC09 — Consultar painel de gestão de oferta. */
@Injectable({ providedIn: 'root' })
export class ConsultarPainelUseCase {
  private readonly painel = inject(PainelRepository);

  competenciasDisponiveis(): Observable<Competencia[]> {
    return this.painel.competencias();
  }

  /** Competência mais recente com dados, ou `null` quando ainda não há nenhuma. */
  ultimaCompetencia(): Observable<Competencia | null> {
    return this.competenciasDisponiveis().pipe(map((lista) => lista[0] ?? null));
  }

  consultar(filtro: FiltroPainel): Observable<Painel> {
    return this.painel.consultar(filtro);
  }
}
