import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { toast } from '@spartan-ng/brain/sonner';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmLabelImports } from '@spartan-ng/helm/label';
import { HlmTableImports } from '@spartan-ng/helm/table';
import { CatalogoStore } from '../../../application/state/catalogo-store';
import {
  ConsultarPainelUseCase,
  RegistrarMovimentoFilaUseCase,
} from '../../../application/use-cases';
import { MovimentoFila } from '../../../domain/models';
import { CabecalhoPagina } from '../../components/cabecalho-pagina';
import { competenciaAtual } from '../../components/competencia';
import { EstadoVazio } from '../../components/estado-vazio';
import { CLASSE_SELECT } from '../../components/estilos';
import { CompetenciaPipe } from '../../pipes/competencia.pipe';
import { IndicadorPipe } from '../../pipes/indicador.pipe';

/** UC07 — Movimento mensal da fila de espera por item e Geres. */
@Component({
  selector: 'app-movimentos-fila-page',
  imports: [
    ReactiveFormsModule,
    HlmButtonImports,
    HlmDialogImports,
    HlmInputImports,
    HlmLabelImports,
    HlmTableImports,
    CabecalhoPagina,
    EstadoVazio,
    CompetenciaPipe,
    IndicadorPipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './movimentos-fila-page.html',
})
export class MovimentosFilaPage implements OnInit {
  private readonly painelUseCase = inject(ConsultarPainelUseCase);
  private readonly useCase = inject(RegistrarMovimentoFilaUseCase);
  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly catalogo = inject(CatalogoStore);

  protected readonly classeSelect = CLASSE_SELECT;
  /** Geres fixa do gestor regional; `null` quando o perfil pode escolher. */
  protected readonly geresFixa = this.useCase.geresDoUsuario();
  protected readonly movimentos = signal<MovimentoFila[]>([]);
  protected readonly dialogoAberto = signal(false);
  protected readonly editando = signal(false);
  protected readonly totalFila = computed(() =>
    this.movimentos().reduce((soma, m) => soma + m.filaAtual, 0),
  );

  protected readonly filtro = this.fb.group({
    competencia: competenciaAtual(),
    geresId: this.geresFixa ? String(this.geresFixa) : '',
    itemId: '',
  });

  protected readonly form = this.fb.group({
    competencia: [competenciaAtual(), Validators.required],
    itemId: [0, Validators.min(1)],
    geresId: [this.geresFixa ?? 0, Validators.min(1)],
    filaAtual: [0, [Validators.required, Validators.min(0)]],
    entradas: [0, [Validators.required, Validators.min(0)]],
    saidas: [0, [Validators.required, Validators.min(0)]],
  });

  ngOnInit(): void {
    if (this.geresFixa) {
      this.filtro.controls.geresId.disable();
    }
    this.painelUseCase.ultimaCompetencia().subscribe((competencia) => {
      if (competencia) {
        this.filtro.controls.competencia.setValue(competencia);
      }
      this.pesquisar();
    });
  }

  protected pesquisar(): void {
    const { competencia, geresId, itemId } = this.filtro.getRawValue();
    this.useCase
      .listar({
        competencia: competencia || undefined,
        geresId: geresId ? Number(geresId) : undefined,
        itemId: itemId ? Number(itemId) : undefined,
      })
      .subscribe((lista) => this.movimentos.set(lista));
  }

  protected abrirNovo(): void {
    this.editando.set(false);
    this.form.reset({
      competencia: this.filtro.controls.competencia.value || competenciaAtual(),
      itemId: 0,
      geresId: this.geresFixa ?? 0,
      filaAtual: 0,
      entradas: 0,
      saidas: 0,
    });
    this.ajustarCamposChave();
    this.dialogoAberto.set(true);
  }

  protected editar(movimento: MovimentoFila): void {
    this.editando.set(true);
    this.form.reset({ ...movimento });
    this.ajustarCamposChave();
    this.dialogoAberto.set(true);
  }

  protected salvar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const valor = this.form.getRawValue();
    this.useCase
      .registrar({
        competencia: valor.competencia,
        itemId: Number(valor.itemId),
        geresId: Number(valor.geresId),
        filaAtual: Number(valor.filaAtual),
        entradas: Number(valor.entradas),
        saidas: Number(valor.saidas),
      })
      .subscribe(() => {
        toast.success('Movimento da fila registrado.');
        this.dialogoAberto.set(false);
        this.pesquisar();
      });
  }

  /** Na edição, competência, item e Geres identificam o registro e não mudam. */
  private ajustarCamposChave(): void {
    const { competencia, itemId, geresId } = this.form.controls;
    for (const controle of [competencia, itemId]) {
      if (this.editando()) {
        controle.disable();
      } else {
        controle.enable();
      }
    }
    if (this.editando() || this.geresFixa) {
      geresId.disable();
    } else {
      geresId.enable();
    }
  }
}
