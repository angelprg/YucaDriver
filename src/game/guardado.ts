import type { Criterio, Nivel } from '../content/types';
import { META } from './patrulla';

export interface Guardado {
  abiertos: Nivel[];
  criterio: Criterio;
  sonido: boolean;
  muyGravePrevia: boolean;
  /** Turnos abiertos y mejor marca de cada uno en el modo Patrulla. */
  turnos: Nivel[];
  records: Partial<Record<Nivel, number>>;
}

const CLAVE = 'yucadriver:v1';
const INICIAL: Guardado = { abiertos: ['facil'], criterio: 'estricto', sonido: true, muyGravePrevia: false, turnos: ['facil'], records: {} };

export function cargar(): Guardado {
  try {
    const { recordPatrulla: previo, ...g } = JSON.parse(localStorage.getItem(CLAVE) ?? '{}');
    // El prototipo solo tenía un turno y guardaba una sola marca.
    return { ...INICIAL, records: previo ? { facil: previo } : {}, turnos: previo >= META ? ['facil', 'medio'] : ['facil'], ...g };
  } catch {
    return { ...INICIAL, records: {} };
  }
}

export function guardar(g: Guardado): void {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(g));
  } catch {
    /* Sin almacenamiento disponible: el juego sigue, solo no recuerda el avance. */
  }
}
