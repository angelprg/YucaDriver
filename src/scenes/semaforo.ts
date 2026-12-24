import type { Mundo, Pista } from '../engine/escenario';
import * as Z from '../engine/piezas';
import type { P } from '../engine/trayecto';
import { cruce } from './calles';

/** F01: avenida con semáforo en rojo. */
export function semaforo(): Mundo {
  const { g, hx, alto } = cruce(2, 7);
  const [x, frente] = [6, alto + 2.6];
  const luz = Z.semaforo(hx + 1.2, -6.2, x - 1);
  const actores = { tu: Z.auto('#1f62d6'), blanco: Z.auto('#f1f0ec') };
  g.add(luz, ...Object.values(actores));

  const recta: P[] = [[x, 60], [x, 20], [x, -10], [x, -60]];
  const cruza: P[] = [[-55, 2], [-20, 2], [0, 2], [55, 2]];
  const lejos: Pista = { ruta: cruza, claves: [[0, 0], [9, 0]] };
  const antes = 18.8;

  return {
    grupo: g,
    actores,
    inicio: () => luz.luz('rojo'),
    encuadre: { x: 4.4, z0: -11, z1: 21.5 },
    avisos: [
      { texto: 'Tú', tono: 'azul', en: 'tu', de: 0, a: 0 },
      { texto: 'Rojo', tono: 'rojo', en: [x - 5.5, 5.4, -6], de: 0, a: 0 },
    ],
    intro: {
      dura: 2.6,
      pistas: { tu: { ruta: recta, claves: [[0, [x, 46]], [2.6, [x, antes]], [3.4, [x, 14]]] }, blanco: lejos },
      camara: [[0, { x: 4, z: 27, d: 52 }], [2.6, { x: 4.4, z: 9.5, d: 58 }]],
      avisos: [{ texto: 'Tú', tono: 'azul', en: 'tu', de: 0.3, a: 2.6 }],
    },
    resultados: {
      alto: {
        dura: 6.4,
        eventos: [[4.3, () => luz.luz('verde')]],
        pistas: {
          tu: { ruta: recta, claves: [[0, [x, antes]], [1.9, [x, frente]], [4.7, [x, frente]], [6.6, [x, -4]]] },
          blanco: { ruta: cruza, claves: [[0, 22], [3, 85], [4, 105]] },
        },
        camara: [[0, { x: 4.5, z: 11, d: 54 }], [4.4, { x: 4.5, z: 7, d: 54 }], [6.4, { x: 4.5, z: 3, d: 54 }]],
        avisos: [
          { texto: 'Antes de la línea', tono: 'verde', en: 'tu', de: 1.9, a: 4.3 },
          { texto: 'Verde: avanza', tono: 'verde', en: 'tu', de: 4.4, a: 6.4 },
        ],
      },
      despacio: {
        dura: 4.4,
        pistas: {
          tu: { ruta: recta, claves: [[0, [x, antes]], [4.4, [x, 0]]] },
          blanco: { ruta: cruza, claves: [[0, 5], [1.8, 28], [3.4, 52], [4.4, 52.6]] },
        },
        camara: [[0, { x: 4.5, z: 13, d: 52 }], [4, { x: 3, z: 3, d: 52 }]],
        avisos: [{ texto: 'Cruzas en rojo', tono: 'rojo', en: 'tu', de: 1.8, a: 4.4 }],
      },
      momento: {
        dura: 5.6,
        pistas: {
          tu: { ruta: recta, claves: [[0, [x, antes]], [1.7, [x, frente]], [2.7, [x, frente]], [5.6, [x, 0]]] },
          blanco: { ruta: cruza, claves: [[0, 0], [2.8, 26], [4.5, 51], [5.6, 52.4]] },
        },
        camara: [[0, { x: 4.5, z: 11, d: 54 }], [2.8, { x: 4.5, z: 8, d: 54 }], [5.4, { x: 3, z: 3, d: 52 }]],
        avisos: [{ texto: 'Sigue en rojo', tono: 'rojo', en: 'tu', de: 2.8, a: 5.6 }],
      },
      linea: {
        dura: 4.4,
        pistas: { tu: { ruta: recta, claves: [[0, [x, antes]], [2.1, [x, 9.4]], [4.4, [x, 9.4]]] }, blanco: lejos },
        camara: [[0, { x: 4.5, z: 13, d: 52 }], [2.4, { x: 5, z: 6, d: 48 }]],
        avisos: [{ texto: 'Pasaste la línea', tono: 'rojo', en: 'tu', de: 2, a: 4.4 }],
      },
    },
  };
}
