import { Group, Shape } from 'three';
import { liso } from '../engine/materiales';
import type { Mundo } from '../engine/escenario';
import * as Z from '../engine/piezas';
import type { P } from '../engine/trayecto';
import { entorno, materiales } from './calles';

const [HX, R, ISLA] = [7.75, 13.5, 5.5];

const circulo = (r: number) => {
  const s = new Shape();
  s.absarc(0, 0, r, 0, Math.PI * 2, false);
  return s;
};

/** M01: glorieta de dos carriles, el caso del video de referencia. */
export function glorieta(): Mundo {
  const m = materiales();
  const g = new Group();
  g.add(Z.suelo(m));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(Z.esquina(m, sx, sz, HX, HX, 0, R));

  // Isleta central con palmera y arbustos.
  g.add(Z.losa(circulo(ISLA), 0.18, liso('#ebe7dd')), Z.losa(circulo(ISLA - 0.25), 0.2, m.banqueta), Z.losa(circulo(ISLA - 1.4), 0.3, m.pasto));
  const r = Z.semilla(3);
  g.add(Z.palmera(0, 0, 5.4, r));
  for (let i = 0; i < 9; i++) g.add(Z.arbusto(Math.cos(i * 0.698) * 2.9, Math.sin(i * 0.698) * 2.9, 0.85));
  g.add(Z.circuloDiscontinuo(m, 9.5));

  // Los cuatro accesos son iguales: se construye uno y se gira.
  for (let k = 0; k < 4; k++) {
    const a = new Group();
    a.add(
      Z.camellon(m, 0, 21.4, 78, 1.5),
      Z.paso(m, 'x', -HX, HX, 18.4),
      Z.discontinua(m, [4.25, 21], [4.25, 72]),
      Z.discontinua(m, [-4.25, 21], [-4.25, 72]),
      Z.continua(m, 4.25, 21, 7, 0.4),
    );
    a.rotation.y = (k * Math.PI) / 2;
    g.add(a);
  }
  entorno(g, HX, 14, 21);

  const actores = { tu: Z.auto('#1f62d6'), rojo: Z.auto('#d8232a') };
  g.add(...Object.values(actores));

  const [A, B] = [2.5, 6];
  const antes: P = [A, 27];
  const rutaA: P[] = [[A, 60], [A, 40], antes, [2.6, 17], [3.7, 10.4], [5.3, 6.4], [7.6, 4.2], [11, 3.1], [16, 2.6], [24, 2.5], [60, 2.5]];
  const rutaB: P[] = [[A, 60], [A, 40], antes, [3.1, 25], [5.4, 21.2], [6, 18], [6.6, 13], [8.2, 9], [11.6, 6.9], [17, 6.1], [24, 6], [60, 6]];
  const rutaRojo: P[] = [[B, 80], [B, 40], [B, 19], [6.6, 13.2], [8.6, 8], [10.9, 3.4], [11.4, 0], [10.6, -4.6], [8.4, -9], [6.5, -14], [B, -20], [B, -60]];

  return {
    grupo: g,
    actores,
    encuadre: { x: 5, z0: -7, z1: 36 },
    avisos: [{ texto: 'Tú', tono: 'azul', en: 'tu', de: 0, a: 0 }],
    carriles: [
      { id: 'A', x: A, z: 29, ancho: 3.3, largo: 15 },
      { id: 'B', x: B, z: 29, ancho: 3.3, largo: 15 },
    ],
    intro: {
      dura: 2.8,
      pistas: {
        tu: { ruta: rutaA, claves: [[0, [A, 47]], [2.8, antes], [3.8, [A, 20]]] },
        rojo: { ruta: rutaRojo, claves: [[0, [B, 61]], [2.8, [B, 40]], [3.8, [B, 32]]] },
      },
      camara: [[0, { x: 1, z: 2, d: 62 }], [2.8, { x: 4.6, z: 16, d: 66 }]],
      avisos: [{ texto: 'Tú', tono: 'azul', en: 'tu', de: 0.6, a: 2.8 }],
    },
    resultados: {
      A: {
        dura: 5.6,
        choque: 3.6,
        flecha: { actor: 'tu', hasta: [20, 2.5] },
        pistas: {
          tu: { ruta: rutaA, direccional: 'der', claves: [[0, antes], [2, [3.7, 10.4]], [3.6, [8.1, 3.9]], [3.75, [8.3, 3.8]]] },
          rojo: { ruta: rutaRojo, claves: [[0, [B, 40]], [2.2, [6.2, 15.5]], [3.6, [11.15, 2.4]], [3.8, [11.3, 1.6]]] },
        },
        camara: [[0, { x: 4.6, z: 15, d: 54 }], [3.4, { x: 8, z: 5, d: 38 }], [5.6, { x: 9, z: 4, d: 30 }]],
        avisos: [
          { texto: 'Tú, carril izquierdo', tono: 'azul', en: 'tu', de: 0.3, a: 2.4 },
          { texto: 'Le cierras el paso', tono: 'rojo', en: [9.6, 2, 9], de: 3.7, a: 5.6 },
        ],
      },
      B: {
        dura: 5.6,
        flecha: { actor: 'tu', hasta: [22, 6] },
        pistas: {
          tu: { ruta: rutaB, direccional: 'der', claves: [[0, antes], [2.2, [6.6, 13]], [3.6, [11.6, 6.9]], [5.6, [40, 6]]] },
          rojo: { ruta: rutaRojo, claves: [[0, [B, 40]], [2.6, [B, 24]], [5.6, [11.2, 1]], [6.4, [9, -8]]] },
        },
        camara: [[0, { x: 4.6, z: 15, d: 54 }], [3.4, { x: 8, z: 9, d: 46 }], [5.6, { x: 10, z: 8, d: 46 }]],
        avisos: [{ texto: 'Tú, carril derecho', tono: 'verde', en: 'tu', de: 0.9, a: 3.8 }],
      },
    },
  };
}
