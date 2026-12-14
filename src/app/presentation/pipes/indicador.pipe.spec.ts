import { IndicadorPipe } from './indicador.pipe';

describe('IndicadorPipe', () => {
  const pipe = new IndicadorPipe();

  it('mostra infinito quando a API devolve null', () => {
    expect(pipe.transform(null, 'meses')).toBe('∞');
  });

  it('mostra travessão quando não há valor', () => {
    expect(pipe.transform(undefined)).toBe('—');
  });

  it('formata números, decimais e percentuais em pt-BR', () => {
    expect(pipe.transform(1234, 'numero')).toBe('1.234');
    expect(pipe.transform(96.1449, 'decimal')).toBe('96,14');
    expect(pipe.transform(0.875, 'percentual')).toBe('87,5%');
    expect(pipe.transform(14.25, 'meses')).toBe('14,3');
  });
});
