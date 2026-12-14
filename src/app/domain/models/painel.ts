import { ItemAgendamento } from './cadastros';
import { Competencia } from './oferta';
import { ParametrosPainel } from './parametros';

export type Classificacao = 'VERDE' | 'AMARELO' | 'LARANJA' | 'VERMELHO';

export type DiagnosticoAssistencial =
  | 'VAZIO_ASSISTENCIAL'
  | 'RISCO_DE_VAZIO'
  | 'PARADOXO_OPERACIONAL'
  | 'INEFICIENCIA_CRITICA'
  | 'EQUILIBRIO_ASSISTENCIAL'
  | 'SOBREOFERTA_GERENCIADA'
  | 'SOBREOFERTA_COM_OCIOSIDADE';

/** Indicadores de um item no período. `null` representa infinito ou indefinido. */
export interface Indicadores {
  oferta: number;
  ocupacao: number;
  demandaMensal: number;
  filaAtual: number;
  percentualOcupacao: number;
  perdaPrimaria: number;
  perdaSecundaria: number;
  cobertura: number;
  pressaoFila: number;
  ofertaVsFila: number | null;
  scoreRisco: number;
  classificacao: Classificacao;
  vagasLivres: number;
  mesesParaZerarFila: number | null;
  diagnostico: DiagnosticoAssistencial;
  crescimentoMensal: number;
  prazoRealista: number | null;
  mediaEntradas: number;
  mediaSaidas: number;
}

export interface LinhaPainel {
  itemId: number;
  codigo: string;
  nome: string;
  indicadores: Indicadores;
}

export interface FiltroPainel {
  inicio?: Competencia;
  fim?: Competencia;
  geresId?: number;
  classificacao?: Classificacao;
  diagnostico?: DiagnosticoAssistencial;
}

export interface Painel {
  inicio: Competencia;
  fim: Competencia;
  meses: number;
  parametros: ParametrosPainel;
  resumo: Record<Classificacao, number>;
  linhas: LinhaPainel[];
}

export interface DemandaGeres {
  geresId: number;
  filaAtual: number;
  mediaEntradas: number;
  mediaSaidas: number;
}

export interface OfertaUnidade {
  unidadeId: number;
  ofertadas: number;
  ocupadas: number;
  percentualOcupacao: number;
}

export interface OfertaGeres {
  geresId: number;
  ofertadas: number;
  ocupadas: number;
  vagasLivres: number;
}

export interface PontoSerie {
  competencia: Competencia;
  ofertadas: number;
  ocupadas: number;
  entradas: number;
  saidas: number;
  filaAtual: number;
}

export interface DetalhamentoItem {
  item: ItemAgendamento;
  inicio: Competencia;
  fim: Competencia;
  indicadores: Indicadores;
  listaPorGeres: DemandaGeres[];
  ofertaPorUnidade: OfertaUnidade[];
  ofertaPorGeres: OfertaGeres[];
  serieMensal: PontoSerie[];
}

export interface FiltroDetalhamento {
  inicio?: Competencia;
  fim?: Competencia;
  geresId?: number;
}
