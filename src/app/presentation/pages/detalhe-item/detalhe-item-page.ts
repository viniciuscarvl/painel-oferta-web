import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  OnInit,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmSkeletonImports } from '@spartan-ng/helm/skeleton';
import { HlmTableImports } from '@spartan-ng/helm/table';
import { CatalogoStore } from '../../../application/state/catalogo-store';
import { ConsultarDetalhamentoItemUseCase } from '../../../application/use-cases';
import { DetalhamentoItem, Indicadores } from '../../../domain/models';
import { DIAGNOSTICOS } from '../../../domain/rules';
import { ClassificacaoBadge } from '../../components/classificacao-badge';
import { DiagnosticoBadge } from '../../components/diagnostico-badge';
import { CompetenciaPipe } from '../../pipes/competencia.pipe';
import { FormatoIndicador, IndicadorPipe } from '../../pipes/indicador.pipe';

interface CartaoIndicador {
  rotulo: string;
  chave: keyof Indicadores;
  formato: FormatoIndicador;
  ajuda: string;
}

const GRUPOS: { titulo: string; cartoes: CartaoIndicador[] }[] = [
  {
    titulo: 'Oferta e uso',
    cartoes: [
      {
        rotulo: 'Oferta mensal',
        chave: 'oferta',
        formato: 'numero',
        ajuda: 'Vagas ofertadas por mês',
      },
      {
        rotulo: 'Ocupação mensal',
        chave: 'ocupacao',
        formato: 'numero',
        ajuda: 'Vagas agendadas por mês',
      },
      {
        rotulo: '% de ocupação',
        chave: 'percentualOcupacao',
        formato: 'percentual',
        ajuda: 'Ocupação ÷ oferta',
      },
      {
        rotulo: 'Vagas livres',
        chave: 'vagasLivres',
        formato: 'numero',
        ajuda: 'Oferta − ocupação',
      },
      {
        rotulo: 'Perda primária',
        chave: 'perdaPrimaria',
        formato: 'percentual',
        ajuda: 'Vagas não agendadas',
      },
      {
        rotulo: 'Perda secundária',
        chave: 'perdaSecundaria',
        formato: 'percentual',
        ajuda: 'Faltas ÷ vagas ocupadas',
      },
    ],
  },
  {
    titulo: 'Demanda e fila',
    cartoes: [
      {
        rotulo: 'Demanda mensal',
        chave: 'demandaMensal',
        formato: 'numero',
        ajuda: 'Entradas na fila por mês',
      },
      {
        rotulo: 'Fila atual',
        chave: 'filaAtual',
        formato: 'numero',
        ajuda: 'Na última competência',
      },
      {
        rotulo: 'Saídas mensais',
        chave: 'mediaSaidas',
        formato: 'numero',
        ajuda: 'Saídas da fila por mês',
      },
      {
        rotulo: 'Crescimento mensal',
        chave: 'crescimentoMensal',
        formato: 'numero',
        ajuda: 'Demanda − oferta',
      },
      {
        rotulo: 'Meses para zerar',
        chave: 'mesesParaZerarFila',
        formato: 'meses',
        ajuda: 'Fila ÷ vagas livres',
      },
      {
        rotulo: 'Prazo realista',
        chave: 'prazoRealista',
        formato: 'meses',
        ajuda: 'Fila ÷ (oferta − demanda)',
      },
    ],
  },
  {
    titulo: 'Risco',
    cartoes: [
      { rotulo: 'Cobertura', chave: 'cobertura', formato: 'decimal', ajuda: 'Oferta ÷ demanda' },
      {
        rotulo: 'Pressão da fila',
        chave: 'pressaoFila',
        formato: 'decimal',
        ajuda: 'Fila ÷ demanda',
      },
      {
        rotulo: 'Oferta × fila',
        chave: 'ofertaVsFila',
        formato: 'decimal',
        ajuda: 'Oferta ÷ fila',
      },
      {
        rotulo: 'Score de risco',
        chave: 'scoreRisco',
        formato: 'decimal',
        ajuda: 'Pressão ajustada pela cobertura',
      },
    ],
  },
];

/** UC10 — Detalhamento de um item do painel. */
@Component({
  selector: 'app-detalhe-item-page',
  imports: [
    RouterLink,
    HlmButtonImports,
    HlmCardImports,
    HlmSkeletonImports,
    HlmTableImports,
    ClassificacaoBadge,
    DiagnosticoBadge,
    CompetenciaPipe,
    IndicadorPipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './detalhe-item-page.html',
})
export class DetalheItemPage implements OnInit {
  private readonly consultar = inject(ConsultarDetalhamentoItemUseCase);
  protected readonly catalogo = inject(CatalogoStore);

  /** Parâmetros da rota, ligados por `withComponentInputBinding`. */
  readonly itemId = input.required<string>();
  readonly inicio = input<string>();
  readonly fim = input<string>();
  readonly geresId = input<string>();

  protected readonly grupos = GRUPOS;
  protected readonly detalhe = signal<DetalhamentoItem | null>(null);
  protected readonly explicacao = computed(() => {
    const detalhe = this.detalhe();
    return detalhe ? DIAGNOSTICOS[detalhe.indicadores.diagnostico].explicacao : '';
  });
  protected readonly maiorValorSerie = computed(() =>
    Math.max(1, ...(this.detalhe()?.serieMensal ?? []).flatMap((p) => [p.ofertadas, p.entradas])),
  );

  ngOnInit(): void {
    this.consultar
      .detalhar(Number(this.itemId()), {
        inicio: this.inicio(),
        fim: this.fim(),
        geresId: this.geresId() ? Number(this.geresId()) : undefined,
      })
      .subscribe((detalhe) => this.detalhe.set(detalhe));
  }

  protected valor(indicadores: Indicadores, chave: keyof Indicadores): number | null {
    return indicadores[chave] as number | null;
  }

  protected largura(valor: number): string {
    return `${Math.round((valor / this.maiorValorSerie()) * 100)}%`;
  }
}
