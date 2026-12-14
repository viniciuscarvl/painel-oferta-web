/** Competência no formato AAAA-MM. */
export type Competencia = string;

export interface CotaGeres {
  id: number;
  geresId: number;
  vagasOfertadas: number;
  vagasOcupadas: number;
  atendimentosRealizados: number;
  faltas: number;
  vagasLivres: number;
}

export interface OfertaVagas {
  id: number;
  competencia: Competencia;
  itemId: number;
  unidadeId: number;
  totalOfertado: number;
  totalOcupado: number;
  cotas: CotaGeres[];
}

export interface NovaCota {
  geresId: number;
  vagas: number;
}

export interface NovaOferta {
  competencia: Competencia;
  itemId: number;
  unidadeId: number;
  cotas: NovaCota[];
}

export interface ProducaoCota {
  geresId: number;
  ocupadas: number;
  realizados: number;
  faltas: number;
}

export interface FiltroOferta {
  competencia?: Competencia;
  itemId?: number;
  unidadeId?: number;
}

export interface DadosRemanejamento {
  geresOrigemId: number;
  geresDestinoId: number;
  quantidade: number;
  justificativa: string;
}

export interface Remanejamento extends DadosRemanejamento {
  id: number;
  ofertaId: number;
  usuarioId: number;
  usuarioNome: string;
  dataHora: string;
}

export interface FiltroRemanejamento {
  competencia?: Competencia;
  ofertaId?: number;
}
