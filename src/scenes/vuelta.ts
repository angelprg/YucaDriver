import type { Clip, Mundo } from '../engine/escenario';
import * as Z from '../engine/piezas';
import type { P } from '../engine/trayecto';
import { casasCamara, granMuseo } from '../engine/emblemas';
import { cruce, LUZ } from './calles';

/** D04: vuelta continua a la derecha con semáforo en rojo. Solo evalúa el alto previo. */
export function vuelta(): Mundo {
  const { g, hx, alto } = cruce(3, 12, (x, z) => granMuseo(x + 13.5, -z - 11.5), true);
  const [D, frente] = [9.5, alto + 2.6];
  const luz = Z.semaforo(hx + 1.2, -6.2, D - 1.5);
  const actores = { tu: Z.auto('#1f62d6'), amarillo: Z.auto('#f0b323') };
  g.add(luz, ...Object.values(actores));

  const antes: P = [D, 18.8];
  const giro: P[] = [[D, 60], [D, 30], [D, 16], [D, 10], [10.1, 6], [12.2, 3.2], [16, 2.1], [22, 2], [60, 2]];
  const hasta: P = [22, 2];
  const camara: Clip['camara'] = [[0, { x: 9, z0: LUZ, z1: 21.5 }], [2.4, { x: 10.5, z0: LUZ, z1: 18.5 }]];

  const mal = (dura: number, tu: Clip['pistas'][string]['claves'], texto: string, amarillo = 3): Clip => ({
    dura,
    flecha: { actor: 'tu', hasta },
    pistas: {
      tu: { ruta: giro, direccional: 'der', claves: tu },
      amarillo: { ruta: giro, direccional: 'der', claves: [[0, [11.2, 4.3]], [amarillo, [36, 2]], [amarillo + 2, [58, 2]]] },
    },
    camara,
    avisos: [{ texto, tono: 'rojo', en: 'tu', de: 0.9, a: dura }],
  });

  return {
    grupo: g,
    actores,
    inicio: () => luz.luz('rojo'),
    lugar: { nombre: 'Gran Museo del Mundo Maya', vista: { x: hx + 13, z: -13, d: 74, e: 33 } },
    encuadre: { x: 8, z0: LUZ, z1: 21.5 },
    avisos: [
      { texto: 'Tú', tono: 'azul', en: 'tu', de: 0, a: 0 },
      { texto: 'Rojo', tono: 'rojo', en: [D - 2.5, 5.4, -6], de: 0, a: 0 },
      { texto: 'Vuelta continua', tono: 'senal', en: [hx + 0.9, 3.6, alto], de: 0, a: 0, lado: 'der' },
    ],
    intro: {
      dura: 2.8,
      pistas: {
        tu: { ruta: giro, direccional: 'der', claves: [[0, [D, 46]], [2.8, antes], [3.6, [D, 14]]] },
        amarillo: { ruta: giro, direccional: 'der', claves: [[0, [D, frente]], [0.9, [D, frente]], [2.8, [11.2, 4.3]], [3.6, [16, 2.1]]] },
      },
      camara: [[0, { x: 7, z0: LUZ, z1: 40 }], [2.8, { x: 8, z0: LUZ, z1: 21.5 }]],
      avisos: [{ texto: 'Tú', tono: 'azul', en: 'tu', de: 0.3, a: 2.8 }],
    },
    resultados: {
      bien: {
        dura: 6.4,
        flecha: { actor: 'tu', hasta },
        pistas: {
          tu: { ruta: giro, direccional: 'der', claves: [[0, antes], [1.7, [D, frente]], [3.8, [D, frente]], [5.4, [12.2, 3.2]], [6.6, [22, 2]]] },
          amarillo: { ruta: giro, direccional: 'der', claves: [[0, [11.2, 4.3]], [3, [36, 2]], [5, [58, 2]]] },
        },
        camara,
        avisos: [
          { texto: '1. Alto', tono: 'verde', en: 'tu', de: 1.5, a: 2.6 },
          { texto: '2. Observa', tono: 'verde', en: 'tu', de: 2.6, a: 3.8 },
          { texto: '3. Gira', tono: 'verde', en: 'tu', de: 3.8, a: 6.4 },
        ],
      },
      esperar: {
        dura: 6.6,
        eventos: [[3.8, () => luz.luz('verde')]],
        flecha: { actor: 'tu', hasta },
        pistas: {
          tu: { ruta: giro, direccional: 'der', claves: [[0, antes], [1.7, [D, frente]], [4.2, [D, frente]], [5.8, [12.2, 3.2]], [6.8, [22, 2]]] },
          amarillo: { ruta: giro, direccional: 'der', claves: [[0, [11.2, 4.3]], [3, [36, 2]], [5, [58, 2]]] },
        },
        camara,
        avisos: [
          { texto: 'Esperas el verde', tono: 'verde', en: 'tu', de: 1.6, a: 3.8 },
          { texto: 'Verde: gira', tono: 'verde', en: 'tu', de: 3.9, a: 6.6 },
        ],
      },
      'sin-alto': mal(3.6, [[0, antes], [1.6, [D, 9]], [2.5, [12.2, 3.2]], [3.8, [24, 2]]], 'No te detuviste'),
      seguir: mal(4.8, [[0, antes], [2, [D, 9.5]], [3.4, [12.2, 3.2]], [5, [22, 2]]], 'Falta tu propio alto', 4.6),
    },
  };
}

/** D13: el auto de adelante va de frente, así que hay que esperar el verde detrás de él. */
export function vueltaOcupada(): Mundo {
  const { g, hx, alto } = cruce(3, 17, (x, z) => casasCamara(x + 11.5, -z - 10), true);
  const [D, C, frente] = [9.5, 6, alto + 2.6];
  const luz = Z.semaforo(hx + 1.2, -6.2, D - 1.5);
  const actores = { tu: Z.auto('#1f62d6'), amarillo: Z.auto('#f0b323') };
  g.add(luz, ...Object.values(actores));

  const antes: P = [D, 24.5];
  const detras: P = [D, 20.4];
  const fin: P[] = [[16, 2.1], [22, 2], [60, 2]];
  const giro: P[] = [[D, 60], [D, 30], [D, 16], [D, 10], [10.1, 6], [12.2, 3.2], ...fin];
  const rodea: P[] = [[D, 60], [D, 30], antes, [8.3, 20.6], [6.4, 17.2], [C, frente], [C, 10], [7, 6.4], [10, 3.7], ...fin];
  const recta: P[] = [[D, 60], [D, 20], [D, -10], [D, -60]];
  const quieto: Clip['pistas'][string] = { ruta: recta, claves: [[0, [D, frente]], [9, [D, frente]]] };
  const hasta: P = [22, 2];
  const camara: Clip['camara'] = [[0, { x: 9, z0: LUZ, z1: 27 }], [3.6, { x: 9, z0: LUZ, z1: 25 }], [6, { x: 10.5, z0: LUZ, z1: 19 }]];

  const mal = (dura: number, tu: Clip['pistas'][string]['claves'], de: number): Clip => ({
    dura,
    flecha: { actor: 'tu', hasta },
    pistas: { tu: { ruta: rodea, direccional: 'der', claves: tu }, amarillo: quieto },
    camara,
    avisos: [{ texto: 'Debías esperar el verde', tono: 'rojo', en: 'tu', de, a: dura }],
  });

  return {
    grupo: g,
    actores,
    inicio: () => luz.luz('rojo'),
    lugar: { nombre: 'Casas Cámara', vista: { x: hx + 10.5, z: -13, d: 62, e: 33 } },
    encuadre: { x: 8, z0: LUZ, z1: 27 },
    avisos: [
      { texto: 'Tú', tono: 'azul', en: 'tu', de: 0, a: 0 },
      { texto: 'Va de frente', tono: 'oscuro', en: [D - 1.1, 0, frente], de: 0, a: 0 },
      { texto: 'Rojo', tono: 'rojo', en: [D - 2.5, 5.4, -6], de: 0, a: 0 },
      { texto: 'Vuelta continua', tono: 'senal', en: [hx + 0.9, 3.6, alto], de: 0, a: 0, lado: 'der' },
    ],
    intro: {
      dura: 3,
      pistas: {
        tu: { ruta: giro, direccional: 'der', claves: [[0, [D, 52]], [3, antes], [4, [D, 21]]] },
        amarillo: { ruta: recta, claves: [[0, [D, 30]], [2, [D, frente]], [9, [D, frente]]] },
      },
      camara: [[0, { x: 7, z0: LUZ, z1: 44 }], [3, { x: 8, z0: LUZ, z1: 27 }]],
      avisos: [
        { texto: 'Tú', tono: 'azul', en: 'tu', de: 0.3, a: 3 },
        { texto: 'Va de frente', tono: 'oscuro', en: 'amarillo', de: 0.3, a: 3 },
      ],
    },
    resultados: {
      esperar: {
        dura: 7.4,
        eventos: [[3.4, () => luz.luz('verde')]],
        flecha: { actor: 'tu', hasta },
        pistas: {
          tu: { ruta: giro, direccional: 'der', claves: [[0, antes], [1.5, detras], [4.5, detras], [6.6, [12.2, 3.2]], [7.8, [24, 2]]] },
          amarillo: { ruta: recta, claves: [[0, [D, frente]], [3.8, [D, frente]], [5.6, [D, -4]], [7.8, [D, -34]]] },
        },
        camara,
        avisos: [
          { texto: 'Esperas detrás', tono: 'verde', en: 'tu', de: 1.2, a: 3.4 },
          { texto: 'Verde: gira', tono: 'verde', en: 'tu', de: 3.6, a: 7.4 },
        ],
      },
      continua: mal(5.2, [[0, antes], [2, [C, frente]], [2.6, [C, frente]], [4.3, [10, 3.7]], [5.4, [22, 2]]], 1),
      nadie: mal(6.4, [[0, antes], [2.2, [C, frente]], [3.8, [C, frente]], [5.5, [10, 3.7]], [6.6, [22, 2]]], 3.6),
      segundos: mal(7.2, [[0, antes], [0.4, [9.4, 24]], [2.4, [9.4, 24]], [4.2, [C, frente]], [4.6, [C, frente]], [6.3, [10, 3.7]], [7.4, [22, 2]]], 2.5),
    },
  };
}
