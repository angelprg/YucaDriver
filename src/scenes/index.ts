import type { Mundo } from '../engine/escenario';
import { glorieta } from './glorieta';
import { semaforo } from './semaforo';
import { vuelta } from './vuelta';

const ESCENAS: Record<string, () => Mundo> = { semaforo, glorieta, vuelta };
const hechas = new Map<string, Mundo>();

export function mundo(id: string): Mundo {
  let m = hechas.get(id);
  if (!m) hechas.set(id, (m = ESCENAS[id]()));
  return m;
}
