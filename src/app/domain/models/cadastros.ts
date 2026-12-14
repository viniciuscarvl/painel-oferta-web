export type TipoItem = 'CONSULTA' | 'EXAME';
export type NivelUnidade = 'CENTRAL' | 'REGIONAL';

export const ROTULOS_TIPO_ITEM: Record<TipoItem, string> = { CONSULTA: 'Consulta', EXAME: 'Exame' };
export const ROTULOS_NIVEL_UNIDADE: Record<NivelUnidade, string> = {
  CENTRAL: 'Central',
  REGIONAL: 'Regional',
};

export interface ItemAgendamento {
  id: number;
  codigo: string;
  nome: string;
  tipo: TipoItem;
  ativo: boolean;
}

export interface DadosItemAgendamento {
  codigo: string;
  nome: string;
  tipo: TipoItem;
}

export interface Geres {
  id: number;
  numero: number;
  nome: string;
  municipioSede: string;
  ativo: boolean;
}

export interface DadosGeres {
  numero: number;
  nome: string;
  municipioSede: string;
}

export interface UnidadeExecutante {
  id: number;
  cnes: string;
  nome: string;
  municipio: string;
  nivel: NivelUnidade;
  geresId: number;
  ativo: boolean;
}

export interface DadosUnidadeExecutante {
  cnes: string;
  nome: string;
  municipio: string;
  nivel: NivelUnidade;
  geresId: number;
}

export interface FiltroCadastro {
  busca?: string;
  ativo?: boolean;
}
