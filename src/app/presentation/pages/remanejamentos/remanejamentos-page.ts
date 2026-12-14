import { DatePipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmLabelImports } from '@spartan-ng/helm/label';
import { HlmTableImports } from '@spartan-ng/helm/table';
import { CatalogoStore } from '../../../application/state/catalogo-store';
import { ConsultarPainelUseCase, RemanejarCotaUseCase } from '../../../application/use-cases';
import { Remanejamento } from '../../../domain/models';
import { CabecalhoPagina } from '../../components/cabecalho-pagina';
import { competenciaAtual } from '../../components/competencia';
import { EstadoVazio } from '../../components/estado-vazio';

/** UC08 — Histórico de remanejamentos de vagas entre Geres. */
@Component({
  selector: 'app-remanejamentos-page',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    DatePipe,
    HlmButtonImports,
    HlmInputImports,
    HlmLabelImports,
    HlmTableImports,
    CabecalhoPagina,
    EstadoVazio,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './remanejamentos-page.html',
})
export class RemanejamentosPage implements OnInit {
  private readonly painelUseCase = inject(ConsultarPainelUseCase);
  private readonly useCase = inject(RemanejarCotaUseCase);
  protected readonly catalogo = inject(CatalogoStore);

  protected readonly filtro = inject(NonNullableFormBuilder).group({
    competencia: competenciaAtual(),
  });
  protected readonly remanejamentos = signal<Remanejamento[]>([]);
  protected readonly totalVagas = computed(() =>
    this.remanejamentos().reduce((soma, r) => soma + r.quantidade, 0),
  );

  ngOnInit(): void {
    this.painelUseCase.ultimaCompetencia().subscribe((competencia) => {
      if (competencia) {
        this.filtro.controls.competencia.setValue(competencia);
      }
      this.pesquisar();
    });
  }

  protected pesquisar(): void {
    const { competencia } = this.filtro.getRawValue();
    this.useCase
      .historico({ competencia: competencia || undefined })
      .subscribe((lista) => this.remanejamentos.set(lista));
  }
}
