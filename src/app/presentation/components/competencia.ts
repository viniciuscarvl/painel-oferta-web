/** Competência do mês corrente no formato AAAA-MM. */
export function competenciaAtual(data = new Date()): string {
  return `${data.getFullYear()}-${String(data.getMonth() + 1).padStart(2, '0')}`;
}
