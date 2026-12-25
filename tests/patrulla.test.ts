import { describe, expect, it } from 'vitest';
import { elegirVariantes, faltaDe, opcionesPara } from '../src/game/patrulla';
import type { Guion, Papel, Variante } from '../src/patrulla/tipos';

const v = (falta?: string): Variante => ({ papeles: [{ actor: 'a', falta } as Papel] });
const guion = {
  ranuras: [
    { momento: 1, faltas: [v('A'), v('B')], bien: [v()] },
    { momento: 1, faltas: [v('C')], bien: [v()] },
    { momento: 2, faltas: [v('D')], bien: [v()] },
    { momento: 3, faltas: [v('E')], bien: [v()] },
  ],
} as Guion;

describe('modo patrulla', () => {
  it('pone hasta dos infracciones por tramo y nunca dos en el mismo momento', () => {
    const vistas = new Set<string>();
    for (let i = 0; i < 500; i++) {
      const f = elegirVariantes(guion).map(faltaDe);
      expect(f.filter(Boolean).length).toBeLessThanOrEqual(2);
      expect(f[0] && f[1]).toBeFalsy();
      f.forEach((x) => x && vistas.add(x));
    }
    expect([...vistas].sort()).toEqual(['A', 'B', 'C', 'D', 'E']);
  });
  it('evita repetir las infracciones recientes si hay otra', () => {
    for (let i = 0; i < 200; i++) {
      const f = elegirVariantes(guion, ['A', 'C']).map(faltaDe);
      expect(f).not.toContain('A');
      expect(f).not.toContain('C');
    }
  });
  it('ofrece cuatro opciones distintas, con la que se comete o se parece', () => {
    for (let i = 0; i < 100; i++) {
      const o = opcionesPara('C', ['A', 'B', 'C', 'D', 'E', 'F']);
      expect(new Set(o).size).toBe(4);
      expect(o).toContain('C');
      expect(opcionesPara(undefined, ['A', 'B', 'C', 'D', 'E'])).toHaveLength(4);
    }
  });
});
