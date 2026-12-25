import type { Criterio, Nivel } from '../content/types';

export interface Guardado {
  abiertos: Nivel[];
  criterio: Criterio;
  sonido: boolean;
  muyGravePrevia: boolean;
  recordPatrulla: number;
}

const CLAVE = 'yucadriver:v1';
const INICIAL: Guardado = { abiertos: ['facil'], criterio: 'estricto', sonido: true, muyGravePrevia: false, recordPatrulla: 0 };

export function cargar(): Guardado {
  try {
    return { ...INICIAL, ...JSON.parse(localStorage.getItem(CLAVE) ?? '{}') };
  } catch {
    return { ...INICIAL };
  }
}

export function guardar(g: Guardado): void {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(g));
  } catch {
    /* Sin almacenamiento disponible: el juego sigue, solo no recuerda el avance. */
  }
}
