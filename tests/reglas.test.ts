import { describe, expect, it } from 'vitest';
import type { Etiqueta, Gravedad, Infraccion, Situacion } from '../src/content/types';
import * as R from '../src/game/reglas';

const inf = (gravedad: Gravedad): Infraccion => ({ articulo: '', conducta: '', gravedad, multa: null, citas: [] });
const [L, G, M] = [inf('leve'), inf('grave'), inf('muy-grave')];

describe('licencia', () => {
  it('descuenta según el art. 454 y respeta los aciertos', () => {
    expect(R.aplicar(R.licenciaNueva(), L).puntos).toBe(8);
    expect(R.aplicar(R.licenciaNueva(), G).puntos).toBe(6);
    expect(R.aplicar(R.licenciaNueva(), null).puntos).toBe(9);
  });
  it('suspende con tres graves o una muy grave', () => {
    let l = R.licenciaNueva();
    for (let i = 0; i < 3; i++) l = R.aplicar(l, G);
    expect(R.suspendida(l)).toBe(true);
    expect(R.suspendida(R.aplicar(R.licenciaNueva(), M))).toBe(true);
  });
  it('calcula la duración', () => {
    expect(R.duracionSuspension([L], false)).toBe('3 meses');
    expect(R.duracionSuspension([G], false)).toBe('6 meses');
    expect(R.duracionSuspension([L, G], false)).toBe('4 meses y 15 días');
    expect(R.duracionSuspension([M], false)).toBe('6 meses');
    expect(R.duracionSuspension([L, M], true)).toBe('12 meses');
  });
});

describe('selección por criterio', () => {
  const etiquetas: Etiqueta[] = [...Array<Etiqueta>(9).fill('C'), 'G', 'A', 'A'];
  const banco = etiquetas.map((etiqueta, i) => ({ id: `${i}`, nivel: 'dificil', etiqueta }) as Situacion);
  const cuenta = (c: 'estricto' | 'fijo' | 'completo') =>
    R.elegirSituaciones(banco, 'dificil', c).map((s) => s.etiqueta).sort().join('');
  it('respeta el modo e incluye las especiales, hasta la mitad de la partida', () => {
    expect(cuenta('estricto')).toBe('CCCCCCCC');
    expect(cuenta('fijo')).toBe('CCCCCCCG');
    expect(cuenta('completo')).toBe('AACCCCCG');
    const muchas = banco.map((s, i) => ({ ...s, etiqueta: i < 6 ? 'G' : 'C' }) as Situacion);
    const extra = muchas.concat(banco.slice(0, 6).map((s) => ({ ...s, id: `x${s.id}` })));
    expect(R.elegirSituaciones(extra, 'dificil', 'completo').filter((s) => s.etiqueta === 'G')).toHaveLength(4);
  });
  it('encadena los niveles', () => {
    expect(R.siguienteNivel('facil')).toBe('medio');
    expect(R.siguienteNivel('dificil')).toBeNull();
  });
});
