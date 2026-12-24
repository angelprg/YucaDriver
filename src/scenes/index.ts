import type { Mundo } from '../engine/escenario';
import { glorieta, glorietaFrente, glorietaIzquierda } from './glorieta';
import { semaforo } from './semaforo';
import { vuelta, vueltaOcupada } from './vuelta';

const ESCENAS: Record<string, () => Mundo> = {
  semaforo,
  glorieta,
  'glorieta-frente': glorietaFrente,
  'glorieta-izquierda': glorietaIzquierda,
  vuelta,
  'vuelta-ocupada': vueltaOcupada,
};
const hechas = new Map<string, Mundo>();

export function mundo(id: string): Mundo {
  let m = hechas.get(id);
  if (!m) hechas.set(id, (m = ESCENAS[id]()));
  return m;
}
