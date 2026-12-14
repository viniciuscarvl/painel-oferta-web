import { DiagnosticoAssistencial } from '../models';

export interface MetadadosDiagnostico {
  rotulo: string;
  explicacao: string;
  classes: string;
}

export const DIAGNOSTICOS: Record<DiagnosticoAssistencial, MetadadosDiagnostico> = {
  VAZIO_ASSISTENCIAL: {
    rotulo: 'Vazio assistencial',
    explicacao: 'A oferta cobre bem menos que a demanda mensal.',
    classes: 'bg-red-50 text-red-700 border-red-200',
  },
  RISCO_DE_VAZIO: {
    rotulo: 'Risco de vazio',
    explicacao: 'A oferta não chega a cobrir a demanda mensal.',
    classes: 'bg-orange-50 text-orange-700 border-orange-200',
  },
  PARADOXO_OPERACIONAL: {
    rotulo: 'Paradoxo operacional',
    explicacao: 'Há oferta e boa ocupação, mas a fila continua maior que a demanda do mês.',
    classes: 'bg-violet-50 text-violet-700 border-violet-200',
  },
  INEFICIENCIA_CRITICA: {
    rotulo: 'Ineficiência crítica',
    explicacao: 'A fila é alta e as vagas ofertadas ficam ociosas.',
    classes: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  EQUILIBRIO_ASSISTENCIAL: {
    rotulo: 'Equilíbrio assistencial',
    explicacao: 'Oferta e demanda estão equilibradas.',
    classes: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  SOBREOFERTA_GERENCIADA: {
    rotulo: 'Sobreoferta gerenciada',
    explicacao: 'A oferta supera a demanda e as vagas são bem aproveitadas.',
    classes: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  SOBREOFERTA_COM_OCIOSIDADE: {
    rotulo: 'Sobreoferta com ociosidade',
    explicacao: 'A oferta supera a demanda e sobram vagas sem uso.',
    classes: 'bg-slate-100 text-slate-700 border-slate-200',
  },
};
