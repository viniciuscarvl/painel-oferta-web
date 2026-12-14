import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { toast } from '@spartan-ng/brain/sonner';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmLabelImports } from '@spartan-ng/helm/label';
import { HlmTableImports } from '@spartan-ng/helm/table';
import { CatalogoStore } from '../../../application/state/catalogo-store';
import { SessaoStore } from '../../../application/state/sessao-store';
import { ConsultarPainelUseCase, RegistrarOfertaUseCase } from '../../../application/use-cases';
import { OfertaVagas } from '../../../domain/models';
import { CabecalhoPagina } from '../../components/cabecalho-pagina';
import { EstadoVazio } from '../../components/estado-vazio';
import { CLASSE_SELECT } from '../../components/estilos';
import { competenciaAtual } from '../../components/competencia';
import { CompetenciaPipe } from '../../pipes/competencia.pipe';
import { IndicadorPipe } from '../../pipes/indicador.pipe';

/** UC05 — Ofertas de vagas: lista por competência e registro de nova oferta com cotas por Geres. */
@Component({
  selector: 'app-ofertas-page',
  imports: [
    ReactiveFormsModule,
    RouterLink,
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
  templateUrl: './ofertas-page.html',
})
export class OfertasPage implements OnInit {
  private readonly painelUseCase = inject(ConsultarPainelUseCase);
  private readonly ofertasUseCase = inject(RegistrarOfertaUseCase);
  private readonly router = inject(Router);
  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly catalogo = inject(CatalogoStore);
  protected readonly podeEditar = inject(SessaoStore).gerenciaOfertas;

  protected readonly classeSelect = CLASSE_SELECT;
  protected readonly ofertas = signal<OfertaVagas[]>([]);
  protected readonly dialogoAberto = signal(false);
  protected readonly totais = computed(() =>
    this.ofertas().reduce(
      (soma, o) => ({
        ofertado: soma.ofertado + o.totalOfertado,
        ocupado: soma.ocupado + o.totalOcupado,
      }),
      { ofertado: 0, ocupado: 0 },
    ),
  );

  protected readonly filtro = this.fb.group({ competencia: '', itemId: '', unidadeId: '' });

  protected readonly form = this.fb.group({
    competencia: [competenciaAtual(), Validators.required],
    itemId: [0, Validators.min(1)],
    unidadeId: [0, Validators.min(1)],
    cotas: this.fb.array([this.novaCota()]),
  });

  protected readonly totalNovaOferta = signal(0);

  ngOnInit(): void {
    this.form.controls.cotas.valueChanges.subscribe((cotas) =>
      this.totalNovaOferta.set(cotas.reduce((soma, c) => soma + (Number(c.vagas) || 0), 0)),
    );
    this.painelUseCase.ultimaCompetencia().subscribe((competencia) => {
      if (competencia) {
        this.filtro.controls.competencia.setValue(competencia);
      }
      this.pesquisar();
    });
  }

  protected pesquisar(): void {
    const { competencia, itemId, unidadeId } = this.filtro.getRawValue();
    this.ofertasUseCase
      .listar({
        competencia: competencia || undefined,
        itemId: itemId ? Number(itemId) : undefined,
        unidadeId: unidadeId ? Number(unidadeId) : undefined,
      })
      .subscribe((ofertas) => this.ofertas.set(ofertas));
  }

  protected percentual(oferta: OfertaVagas): number {
    return oferta.totalOfertado ? oferta.totalOcupado / oferta.totalOfertado : 0;
  }

  protected abrirNova(): void {
    this.form.reset({
      competencia: this.filtro.controls.competencia.value || competenciaAtual(),
      itemId: 0,
      unidadeId: 0,
    });
    this.form.controls.cotas.clear();
    this.adicionarCota();
    this.dialogoAberto.set(true);
  }

  protected adicionarCota(): void {
    this.form.controls.cotas.push(this.novaCota());
  }

  protected removerCota(indice: number): void {
    if (this.form.controls.cotas.length > 1) {
      this.form.controls.cotas.removeAt(indice);
    }
  }

  protected registrar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const valor = this.form.getRawValue();
    this.ofertasUseCase
      .registrar({
        competencia: valor.competencia,
        itemId: Number(valor.itemId),
        unidadeId: Number(valor.unidadeId),
        cotas: valor.cotas.map((c) => ({ geresId: Number(c.geresId), vagas: Number(c.vagas) })),
      })
      .subscribe((oferta) => {
        toast.success('Oferta registrada.');
        this.dialogoAberto.set(false);
        void this.router.navigate(['/ofertas', oferta.id]);
      });
  }

  protected excluir(oferta: OfertaVagas): void {
    if (!confirm('Excluir esta oferta e todas as suas cotas?')) {
      return;
    }
    this.ofertasUseCase.excluir(oferta.id).subscribe(() => {
      toast.success('Oferta excluída.');
      this.pesquisar();
    });
  }

  private novaCota() {
    return this.fb.group({
      geresId: [0, Validators.min(1)],
      vagas: [1, [Validators.required, Validators.min(1)]],
    });
  }
}
