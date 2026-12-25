import { describe, expect, it } from 'vitest';
import { INFRACCIONES } from '../src/content/infracciones';
import { elegirVariantes, entra, faltaDe, opcionesPara, POR_TURNO, vale } from '../src/game/patrulla';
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
  it('reparte 54 infracciones reales y distintas en los tres turnos', () => {
    expect([POR_TURNO.facil, POR_TURNO.medio, POR_TURNO.dificil].map((l) => l.length)).toEqual([16, 20, 18]);
    const todas = Object.values(POR_TURNO).flat();
    expect(new Set(todas).size).toBe(54);
    todas.forEach((f) => expect(INFRACCIONES, f).toHaveProperty([f]));
  });
  it('cada turno suma las reglas de los anteriores, pero no las de los siguientes', () => {
    expect(vale('308-I', 'dificil')).toBe(true);
    expect(vale('243', 'facil')).toBe(false);
    const g = { ranuras: [{ momento: 1, faltas: [v('308-I')], bien: [v()] }] } as Guion;
    expect([entra(g, 'facil'), entra(g, 'medio')]).toEqual([true, false]);
    expect(entra({ ranuras: [{ ...g.ranuras[0], comun: true }] } as Guion, 'facil')).toBe(false);
  });
  it('no ofrece como error una infracción que también sería defendible', () => {
    for (const f of Object.values(POR_TURNO).flat()) for (let i = 0; i < 20; i++) {
      const o = opcionesPara(f, ['241', '308-I', '251-I', '249', '226', '242-I', '197-I']);
      expect(new Set(o).size, f).toBe(4);
      if (f === '308-I') expect(o).not.toContain('251-I');
      if (f === '253') expect(o).not.toContain('249');
    }
  });
});
