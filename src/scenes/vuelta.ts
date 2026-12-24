import type { Mundo, Pista } from '../engine/escenario';
import * as Z from '../engine/piezas';
import type { P } from '../engine/trayecto';
import { cruce } from './calles';

/** D04: vuelta continua a la derecha con semáforo en rojo y un peatón cruzando. */
export function vuelta(): Mundo {
  const { g, hx, alto } = cruce(3, 12);
  const [D, C, frente] = [9.5, 6, alto + 2.6];
  const luz = Z.semaforo(hx + 1.2, -6.2, D - 1.5);
  const actores = {
    tu: Z.auto('#1f62d6'),
    amarillo: Z.auto('#f0b323'),
    blanco: Z.auto('#f1f0ec'),
    peaton: Z.persona('#e2574c', '#2f3b52'),
  };
  g.add(luz, ...Object.values(actores));

  const antes: P = [D, 18.8];
  const giro: P[] = [[D, 60], [D, 30], [D, 16], [D, 10], [10.1, 6], [12.2, 3.2], [16, 2.1], [22, 2], [60, 2]];
  const giroC: P[] = [[D, 60], [D, 30], [D, 23], antes, [8.7, 17.4], [6.6, 14.6], [C, 13], [C, 9], [7, 4.8], [10.4, 2.6], [16, 2.1], [22, 2], [60, 2]];
  const anden: P[] = [[-14, 9], [0, 9], [16, 9]];
  const oeste: P[] = [[60, -2], [0, -2], [-60, -2]];

  const blanco: Pista = { ruta: oeste, claves: [[0, 45], [3, 92], [4, 108]] };
  const atras: Pista = { ruta: [[D, 60], [D, 0]], claves: [[0, [D, 34]], [3, [D, 21.5]], [9, [D, 21.5]]] };
  const quieto: Pista = { ruta: oeste, claves: [[0, 0], [3, 45], [4, 60]] };
  /** El peatón sale del carril derecho a los 4.6 s. */
  const camina: Pista = { ruta: anden, claves: [[0, [2.2, 9]], [4.6, [12.4, 9]], [6, [15, 9]]] };

  return {
    grupo: g,
    actores,
    inicio: () => luz.luz('rojo'),
    encuadre: { x: 6.5, z0: -11, z1: 21.5 },
    avisos: [
      { texto: 'Tú', tono: 'azul', en: 'tu', de: 0, a: 0 },
      { texto: 'Rojo', tono: 'rojo', en: [D - 6, 5.4, -6], de: 0, a: 0 },
    ],
    intro: {
      dura: 2.8,
      pistas: {
        tu: { ruta: giro, direccional: 'der', claves: [[0, [D, 46]], [2.8, antes], [3.6, [D, 14]]] },
        amarillo: { ruta: [[D, 60], [D, 0]], claves: [[0, 0], [2.8, [D, 34]], [3.6, [D, 30]]] },
        blanco: quieto,
        peaton: { ruta: anden, claves: [[0, [-4.6, 9]], [2.8, [2.2, 9]], [3.6, [4, 9]]] },
      },
      camara: [[0, { x: 6, z: 27, d: 46 }], [2.8, { x: 7, z: 9.5, d: 58 }]],
      avisos: [{ texto: 'Tú', tono: 'azul', en: 'tu', de: 0.3, a: 2.8 }],
    },
    resultados: {
      bien: {
        dura: 8.6,
        flecha: { actor: 'tu', hasta: [22, 2] },
        pistas: {
          tu: { ruta: giro, direccional: 'der', claves: [[0, antes], [1.9, [D, frente]], [5, [D, frente]], [7, [12.2, 3.2]], [8.8, [26, 2]]] },
          amarillo: atras, blanco, peaton: camina,
        },
        camara: [[0, { x: 8, z: 12, d: 46 }], [5, { x: 8.5, z: 9, d: 42 }], [8.6, { x: 11, z: 6, d: 46 }]],
        avisos: [
          { texto: '1. Alto', tono: 'verde', en: 'tu', de: 1.7, a: 3 },
          { texto: '2. Cede el paso', tono: 'verde', en: 'peaton', de: 3, a: 4.9 },
          { texto: '3. Gira', tono: 'verde', en: 'tu', de: 5.1, a: 7.6 },
        ],
      },
      'sin-alto': {
        dura: 7,
        flecha: { actor: 'tu', hasta: [22, 2] },
        pistas: {
          tu: { ruta: giro, direccional: 'der', claves: [[0, antes], [4.8, [D, 12.6]], [6, [11.2, 4.2]], [7.2, [20, 2]]] },
          amarillo: { ...atras, claves: [[0, [D, 34]], [4.5, [D, 23]], [9, [D, 23]]] }, blanco, peaton: camina,
        },
        camara: [[0, { x: 8, z: 12, d: 46 }], [4.6, { x: 8.5, z: 9, d: 42 }], [7, { x: 11, z: 6, d: 44 }]],
        avisos: [{ texto: 'Nunca te detuviste', tono: 'rojo', en: 'tu', de: 3.4, a: 6.6 }],
      },
      antes: {
        dura: 5.8,
        flecha: { actor: 'tu', hasta: [22, 2] },
        pistas: {
          tu: { ruta: giro, direccional: 'der', claves: [[0, antes], [1.4, [D, frente]], [1.9, [D, frente]], [3.6, [10.1, 6]], [5.8, [24, 2]]] },
          amarillo: atras, blanco,
          peaton: { ruta: anden, claves: [[0, [2.2, 9]], [2.3, [7, 9]], [2.6, [7.1, 9]], [5.8, [7.1, 9]]] },
        },
        camara: [[0, { x: 8, z: 12, d: 46 }], [2.6, { x: 8, z: 9, d: 38 }], [5.8, { x: 10, z: 7, d: 42 }]],
        avisos: [{ texto: 'Tuvo que frenarse', tono: 'rojo', en: 'peaton', de: 2.5, a: 5.8 }],
      },
      central: {
        dura: 8,
        flecha: { actor: 'tu', hasta: [22, 2] },
        pistas: {
          tu: { ruta: giroC, direccional: 'der', claves: [[0, antes], [2.2, [C, 12.9]], [5, [C, 12.9]], [6.9, [8.4, 3.6]], [8.2, [19, 2]]] },
          amarillo: { ruta: [[D, 60], [D, 0]], claves: [[0, [D, 34]], [3, [D, frente]], [5.3, [D, frente]], [6.2, [D, 10.4]], [8, [D, 10.3]]] },
          blanco, peaton: camina,
        },
        camara: [[0, { x: 7.5, z: 12, d: 46 }], [5, { x: 8, z: 9, d: 42 }], [8, { x: 10, z: 6, d: 42 }]],
        avisos: [
          { texto: 'Tú, carril central', tono: 'azul', en: 'tu', de: 1.6, a: 4.6 },
          { texto: 'Le cierras el paso', tono: 'rojo', en: 'amarillo', de: 6, a: 8 },
        ],
      },
    },
  };
}
