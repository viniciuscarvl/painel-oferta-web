import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmLabelImports } from '@spartan-ng/helm/label';
import { HlmSkeletonImports } from '@spartan-ng/helm/skeleton';
import { HlmTableImports } from '@spartan-ng/helm/table';
import { CatalogoStore } from '../../../application/state/catalogo-store';
import { ConsultarPainelUseCase } from '../../../application/use-cases';
import {
  Classificacao,
  Competencia,
  DiagnosticoAssistencial,
  FiltroPainel,
  LinhaPainel,
  Painel,
} from '../../../domain/models';
import { CLASSIFICACOES, DIAGNOSTICOS, ORDEM_CLASSIFICACAO } from '../../../domain/rules';
import { CabecalhoPagina } from '../../components/cabecalho-pagina';
import { ClassificacaoBadge } from '../../components/classificacao-badge';
import { DiagnosticoBadge } from '../../components/diagnostico-badge';
import { EstadoVazio } from '../../components/estado-vazio';
import { CLASSE_SELECT } from '../../components/estilos';
import { CompetenciaPipe } from '../../pipes/competencia.pipe';
import { IndicadorPipe } from '../../pipes/indicador.pipe';

/** UC09 — Painel de gestão de oferta: indicadores por item, ordenados pelo score de risco. */
@Component({
  selector: 'app-painel-page',
  imports: [
    ReactiveFormsModule,
    HlmButtonImports,
    HlmCardImports,
    HlmLabelImports,
    HlmSkeletonImports,
    HlmTableImports,
    CabecalhoPagina,
    ClassificacaoBadge,
    DiagnosticoBadge,
    EstadoVazio,
    CompetenciaPipe,
    IndicadorPipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './painel-page.html',
})
export class PainelPage implements OnInit {
  private readonly consultarPainel = inject(ConsultarPainelUseCase);
  private readonly router = inject(Router);
  protected readonly catalogo = inject(CatalogoStore);

  protected readonly classeSelect = CLASSE_SELECT;
  protected readonly classificacoes = ORDEM_CLASSIFICACAO;
  protected readonly metaClassificacao = CLASSIFICACOES;
  protected readonly diagnosticos = Object.entries(DIAGNOSTICOS) as [
    DiagnosticoAssistencial,
    (typeof DIAGNOSTICOS)[DiagnosticoAssistencial],
  ][];

  protected readonly competencias = signal<Competencia[]>([]);
  protected readonly painel = signal<Painel | null>(null);
  protected readonly carregando = signal(true);

  protected readonly filtro = inject(NonNullableFormBuilder).group({
    inicio: '',
    fim: '',
    geresId: '',
    classificacao: '' as Classificacao | '',
    diagnostico: '' as DiagnosticoAssistencial | '',
  });

  protected readonly totalItens = computed(() =>
    Object.values(this.painel()?.resumo ?? {}).reduce((soma, valor) => soma + valor, 0),
  );

  ngOnInit(): void {
    this.consultarPainel.competenciasDisponiveis().subscribe((competencias) => {
      this.competencias.set(competencias);
      const maisRecente = competencias[0] ?? '';
      this.filtro.patchValue({ inicio: maisRecente, fim: maisRecente });
      this.consultar();
    });
  }

  protected consultar(): void {
    this.carregando.set(true);
    this.consultarPainel.consultar(this.filtroAtual()).subscribe({
      next: (painel) => {
        this.painel.set(painel);
        this.filtro.patchValue({ inicio: painel.inicio, fim: painel.fim }, { emitEvent: false });
        this.carregando.set(false);
      },
      error: () => this.carregando.set(false),
    });
  }

  protected filtrarClassificacao(classificacao: Classificacao): void {
    const atual = this.filtro.controls.classificacao.value;
    this.filtro.controls.classificacao.setValue(atual === classificacao ? '' : classificacao);
    this.consultar();
  }

  protected limparFiltros(): void {
    this.filtro.patchValue({ geresId: '', classificacao: '', diagnostico: '' });
    this.consultar();
  }

  protected abrirDetalhe(linha: LinhaPainel): void {
    const { inicio, fim, geresId } = this.filtroAtual();
    void this.router.navigate(['/painel/itens', linha.itemId], {
      queryParams: { inicio, fim, geresId },
    });
  }

  private filtroAtual(): FiltroPainel {
    const valor = this.filtro.getRawValue();
    return {
      inicio: valor.inicio || undefined,
      fim: valor.fim || undefined,
      geresId: valor.geresId ? Number(valor.geresId) : undefined,
      classificacao: valor.classificacao || undefined,
      diagnostico: valor.diagnostico || undefined,
    };
  }
}
