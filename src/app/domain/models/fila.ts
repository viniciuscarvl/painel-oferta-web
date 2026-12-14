import { Competencia } from './oferta';

export interface DadosMovimentoFila {
  competencia: Competencia;
  itemId: number;
  geresId: number;
  filaAtual: number;
  entradas: number;
  saidas: number;
}

export interface MovimentoFila extends DadosMovimentoFila {
  id: number;
}

export interface FiltroMovimentoFila {
  competencia?: Competencia;
  geresId?: number;
  itemId?: number;
}
