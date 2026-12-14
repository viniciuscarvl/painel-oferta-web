import { Classificacao } from '../models';

export interface MetadadosClassificacao {
  rotulo: string;
  descricao: string;
  /** Classes Tailwind do selo. */
  classes: string;
  /** Classe Tailwind do marcador colorido. */
  marcador: string;
}

/** Ordem de gravidade crescente usada em filtros e resumos. */
export const ORDEM_CLASSIFICACAO: Classificacao[] = ['VERDE', 'AMARELO', 'LARANJA', 'VERMELHO'];

export const CLASSIFICACOES: Record<Classificacao, MetadadosClassificacao> = {
  VERDE: {
    rotulo: 'Verde',
    descricao: 'Situação controlada',
    classes: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    marcador: 'bg-emerald-500',
  },
  AMARELO: {
    rotulo: 'Amarelo',
    descricao: 'Atenção',
    classes: 'bg-amber-100 text-amber-800 border-amber-200',
    marcador: 'bg-amber-400',
  },
  LARANJA: {
    rotulo: 'Laranja',
    descricao: 'Risco alto',
    classes: 'bg-orange-100 text-orange-800 border-orange-200',
    marcador: 'bg-orange-500',
  },
  VERMELHO: {
    rotulo: 'Vermelho',
    descricao: 'Risco crítico',
    classes: 'bg-red-100 text-red-800 border-red-200',
    marcador: 'bg-red-600',
  },
};
