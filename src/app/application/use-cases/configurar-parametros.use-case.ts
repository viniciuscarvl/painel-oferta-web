import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ParametrosPainel } from '../../domain/models';
import { ParametrosRepository } from '../../domain/repositories';

/** UC11 — Configurar parâmetros do painel. */
@Injectable({ providedIn: 'root' })
export class ConfigurarParametrosUseCase {
  private readonly parametros = inject(ParametrosRepository);

  obter(): Observable<ParametrosPainel> {
    return this.parametros.obter();
  }

  salvar(parametros: ParametrosPainel): Observable<ParametrosPainel> {
    return this.parametros.salvar(parametros);
  }
}
