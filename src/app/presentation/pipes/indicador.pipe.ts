import { Pipe, PipeTransform } from '@angular/core';

export type FormatoIndicador = 'numero' | 'decimal' | 'percentual' | 'meses';

const FORMATADORES: Record<FormatoIndicador, Intl.NumberFormat> = {
  numero: new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 }),
  decimal: new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
  percentual: new Intl.NumberFormat('pt-BR', { style: 'percent', maximumFractionDigits: 1 }),
  meses: new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 }),
};

/** Formata um indicador em pt-BR. `null` vem da API para infinito ou indefinido e vira "∞". */
@Pipe({ name: 'indicador' })
export class IndicadorPipe implements PipeTransform {
  transform(valor: number | null | undefined, formato: FormatoIndicador = 'decimal'): string {
    if (valor === null) {
      return '∞';
    }
    if (valor === undefined || Number.isNaN(valor)) {
      return '—';
    }
    return FORMATADORES[formato].format(valor);
  }
}
