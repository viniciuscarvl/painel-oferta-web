import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  OnInit,
  signal,
} from '@angular/core';
import {
  FormArray,
  FormControl,
  FormGroup,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { toast } from '@spartan-ng/brain/sonner';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmLabelImports } from '@spartan-ng/helm/label';
import { HlmSkeletonImports } from '@spartan-ng/helm/skeleton';
import { HlmTableImports } from '@spartan-ng/helm/table';
import { CatalogoStore } from '../../../application/state/catalogo-store';
import { SessaoStore } from '../../../application/state/sessao-store';
import {
  RegistrarOfertaUseCase,
  RegistrarProducaoUseCase,
  RemanejarCotaUseCase,
} from '../../../application/use-cases';
import { OfertaVagas, Remanejamento } from '../../../domain/models';
import { CLASSE_SELECT } from '../../components/estilos';
import { CompetenciaPipe } from '../../pipes/competencia.pipe';
import { IndicadorPipe } from '../../pipes/indicador.pipe';
import { DatePipe } from '@angular/common';

interface CotaProducaoForm {
  geresId: FormControl<number>;
  ocupadas: FormControl<number>;
  realizados: FormControl<number>;
  faltas: FormControl<number>;
}

/** UC06 e UC08 — Produção das cotas de uma oferta e remanejamento de vagas entre Geres. */
@Component({
  selector: 'app-oferta-detalhe-page',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    DatePipe,
    HlmButtonImports,
    HlmCardImports,
    HlmDialogImports,
    HlmInputImports,
    HlmLabelImports,
    HlmSkeletonImports,
    HlmTableImports,
    CompetenciaPipe,
    IndicadorPipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './oferta-detalhe-page.html',
})
export class OfertaDetalhePage implements OnInit {
  private readonly ofertasUseCase = inject(RegistrarOfertaUseCase);
  private readonly producaoUseCase = inject(RegistrarProducaoUseCase);
  private readonly remanejarUseCase = inject(RemanejarCotaUseCase);
  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly catalogo = inject(CatalogoStore);
  protected readonly podeEditar = inject(SessaoStore).gerenciaOfertas;

  /** Id da rota, ligado por `withComponentInputBinding`. */
  readonly id = input.required<string>();

  protected readonly classeSelect = CLASSE_SELECT;
  protected readonly oferta = signal<OfertaVagas | null>(null);
  protected readonly remanejamentos = signal<Remanejamento[]>([]);
  protected readonly dialogoRemanejamento = signal(false);

  protected readonly producao: FormArray<FormGroup<CotaProducaoForm>> = this.fb.array<
    FormGroup<CotaProducaoForm>
  >([]);

  protected readonly remanejamento = this.fb.group({
    geresOrigemId: [0, Validators.min(1)],
    geresDestinoId: [0, Validators.min(1)],
    quantidade: [1, [Validators.required, Validators.min(1)]],
    justificativa: ['', [Validators.required, Validators.maxLength(500)]],
  });

  protected readonly cotasComVagasLivres = computed(() =>
    (this.oferta()?.cotas ?? []).filter((c) => c.vagasLivres > 0),
  );

  ngOnInit(): void {
    this.carregar();
  }

  protected vagasLivresDaOrigem(): number {
    const origem = Number(this.remanejamento.controls.geresOrigemId.value);
    return this.oferta()?.cotas.find((c) => c.geresId === origem)?.vagasLivres ?? 0;
  }

  protected salvarProducao(): void {
    const oferta = this.oferta();
    if (!oferta || this.producao.invalid) {
      return;
    }
    const cotas = this.producao.getRawValue().map((c) => ({
      geresId: Number(c.geresId),
      ocupadas: Number(c.ocupadas),
      realizados: Number(c.realizados),
      faltas: Number(c.faltas),
    }));
    this.producaoUseCase.registrar(oferta.id, cotas).subscribe((atualizada) => {
      toast.success('Produção registrada.');
      this.aplicar(atualizada);
    });
  }

  protected abrirRemanejamento(): void {
    const origem = this.cotasComVagasLivres()[0]?.geresId ?? 0;
    this.remanejamento.reset({
      geresOrigemId: origem,
      geresDestinoId: 0,
      quantidade: 1,
      justificativa: '',
    });
    this.dialogoRemanejamento.set(true);
  }

  protected remanejar(): void {
    const oferta = this.oferta();
    if (!oferta || this.remanejamento.invalid) {
      this.remanejamento.markAllAsTouched();
      return;
    }
    const valor = this.remanejamento.getRawValue();
    this.remanejarUseCase
      .remanejar(oferta.id, {
        geresOrigemId: Number(valor.geresOrigemId),
        geresDestinoId: Number(valor.geresDestinoId),
        quantidade: Number(valor.quantidade),
        justificativa: valor.justificativa.trim(),
      })
      .subscribe(() => {
        toast.success('Vagas remanejadas.');
        this.dialogoRemanejamento.set(false);
        this.carregar();
      });
  }

  private carregar(): void {
    const id = Number(this.id());
    this.ofertasUseCase.buscar(id).subscribe((oferta) => this.aplicar(oferta));
    this.remanejarUseCase
      .historico({ ofertaId: id })
      .subscribe((lista) => this.remanejamentos.set(lista));
  }

  private aplicar(oferta: OfertaVagas): void {
    this.oferta.set(oferta);
    this.producao.clear();
    for (const cota of oferta.cotas) {
      const grupo = this.fb.group({
        geresId: this.fb.control(cota.geresId),
        ocupadas: this.fb.control(cota.vagasOcupadas, [
          Validators.required,
          Validators.min(0),
          Validators.max(cota.vagasOfertadas),
        ]),
        realizados: this.fb.control(cota.atendimentosRealizados, [
          Validators.required,
          Validators.min(0),
        ]),
        faltas: this.fb.control(cota.faltas, [Validators.required, Validators.min(0)]),
      });
      if (!this.podeEditar()) {
        grupo.disable();
      }
      this.producao.push(grupo);
    }
  }
}
