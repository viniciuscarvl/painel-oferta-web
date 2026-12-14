import { CompetenciaPipe } from './competencia.pipe';

describe('CompetenciaPipe', () => {
  const pipe = new CompetenciaPipe();

  it('converte ano-mês em mês abreviado e ano', () => {
    expect(pipe.transform('2026-04')).toBe('abr/2026');
    expect(pipe.transform('2026-12')).toBe('dez/2026');
  });

  it('devolve travessão para valor vazio', () => {
    expect(pipe.transform('')).toBe('—');
    expect(pipe.transform(null)).toBe('—');
  });
});
