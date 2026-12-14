import { Pipe, PipeTransform } from '@angular/core';

const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

/** Converte "2026-04" em "abr/2026". */
@Pipe({ name: 'competencia' })
export class CompetenciaPipe implements PipeTransform {
  transform(valor: string | null | undefined): string {
    if (!valor) {
      return '—';
    }
    const [ano, mes] = valor.split('-');
    const indice = Number(mes) - 1;
    return MESES[indice] ? `${MESES[indice]}/${ano}` : valor;
  }
}
