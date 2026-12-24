import type { Criterio, Etiqueta, Gravedad, Infraccion, Nivel, Situacion } from '../content/types';

/** Art. 453, fracción II: la suspensión procede al acumular 9 puntos. */
export const PUNTOS_INICIALES = 9;
export const SITUACIONES_POR_PARTIDA = 8;
export const NIVELES: Nivel[] = ['facil', 'medio', 'dificil'];

/** Art. 454, fracciones I y II. La muy grave suspende directamente. */
export const PUNTOS: Record<Gravedad, number> = { leve: 1, grave: 3, 'muy-grave': PUNTOS_INICIALES };

const ETIQUETAS: Record<Criterio, Etiqueta[]> = {
  estricto: ['C'],
  fijo: ['C', 'G'],
  completo: ['C', 'G', 'A'],
};

export const permitida = (criterio: Criterio, etiqueta: Etiqueta) => ETIQUETAS[criterio].includes(etiqueta);

export function barajar<T>(lista: readonly T[], azar: () => number = Math.random): T[] {
  const r = [...lista];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(azar() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

/** Incluye siempre las situaciones G/A que permita el criterio y completa con C al azar. */
export function elegirSituaciones(
  banco: Situacion[],
  nivel: Nivel,
  criterio: Criterio,
  azar: () => number = Math.random,
): Situacion[] {
  const aptas = banco.filter((s) => s.nivel === nivel && permitida(criterio, s.etiqueta));
  const especiales = aptas.filter((s) => s.etiqueta !== 'C');
  const claras = barajar(aptas.filter((s) => s.etiqueta === 'C'), azar);
  return barajar([...especiales, ...claras].slice(0, SITUACIONES_POR_PARTIDA), azar);
}

export const puntosPerdidos = (infracciones: Infraccion[]) =>
  infracciones.reduce((t, i) => t + PUNTOS[i.gravedad], 0);

export interface Licencia {
  puntos: number;
  cometidas: Infraccion[];
}

export const licenciaNueva = (): Licencia => ({ puntos: PUNTOS_INICIALES, cometidas: [] });

export function aplicar(licencia: Licencia, infracciones: Infraccion[]): Licencia {
  const muyGrave = infracciones.some((i) => i.gravedad === 'muy-grave');
  return {
    puntos: muyGrave ? 0 : Math.max(0, licencia.puntos - puntosPerdidos(infracciones)),
    cometidas: [...licencia.cometidas, ...infracciones],
  };
}

export const suspendida = (l: Licencia) => l.puntos === 0;

/** Duración de la suspensión según el art. 454. */
export function duracionSuspension(cometidas: Infraccion[], muyGravePrevia: boolean): string {
  const hay = (g: Gravedad) => cometidas.some((i) => i.gravedad === g);
  if (hay('muy-grave')) return muyGravePrevia ? '12 meses' : '6 meses';
  if (hay('leve') && hay('grave')) return '4 meses y 15 días';
  return hay('grave') ? '6 meses' : '3 meses';
}

export function siguienteNivel(nivel: Nivel): Nivel | null {
  return NIVELES[NIVELES.indexOf(nivel) + 1] ?? null;
}
