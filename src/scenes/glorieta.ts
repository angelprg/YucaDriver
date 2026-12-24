import { Group, Shape } from 'three';
import { liso } from '../engine/materiales';
import type { Clip, Mundo, Pista } from '../engine/escenario';
import * as Z from '../engine/piezas';
import * as Y from '../engine/yucatan';
import type { P } from '../engine/trayecto';
import { ambiente, entorno, entornoYucateco, materiales } from './calles';

const [HX, R, ISLA] = [7.75, 13.5, 5.5];

const circulo = (r: number) => {
  const s = new Shape();
  s.absarc(0, 0, r, 0, Math.PI * 2, false);
  return s;
};

const [A, B] = [2.5, 6];
const ANTES: P = [A, 27];

/** Glorieta de dos carriles con el auto del jugador y otro rojo. */
function base() {
  const m = materiales();
  // Más gruesa en la prueba de estilos, para que no se rompa al pixelar.
  const linea = ambiente.yucateco ? 0.3 : 0.16;
  const g = new Group();
  g.add(Z.suelo(m));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(Z.esquina(m, sx, sz, HX, HX, 0, R));

  // Isleta central.
  g.add(Z.losa(circulo(ISLA), 0.18, liso('#ebe7dd')), Z.losa(circulo(ISLA - 0.25), 0.2, m.banqueta), Z.losa(circulo(ISLA - 1.4), 0.3, m.pasto));
  g.add(ambiente.yucateco ? Y.monumento() : Z.palmera(0, 0, 5.4, Z.semilla(3)));
  if (ambiente.yucateco) for (let i = 0; i < 12; i++) g.add(Y.buganvilia(Math.cos(i * 0.5236) * 4.55, Math.sin(i * 0.5236) * 4.55, 0.8));
  else for (let i = 0; i < 9; i++) g.add(Z.arbusto(Math.cos(i * 0.698) * 2.9, Math.sin(i * 0.698) * 2.9, 0.85));
  g.add(Z.circuloDiscontinuo(m, 9.5, linea));

  // Los cuatro accesos son iguales: se construye uno y se gira.
  for (let k = 0; k < 4; k++) {
    const a = new Group();
    a.add(
      Z.camellon(m, 0, 21.4, 78, 1.5),
      Z.paso(m, 'x', -HX, HX, 18.4),
      Z.discontinua(m, [4.25, 21], [4.25, 72], linea),
      Z.discontinua(m, [-4.25, 21], [-4.25, 72], linea),
      Z.continua(m, 4.25, 21, 7, 0.4),
    );
    a.rotation.y = (k * Math.PI) / 2;
    g.add(a);
  }
  if (ambiente.yucateco) entornoYucateco(g, HX);
  else entorno(g, HX, 14, 21);

  const actores = { tu: Z.auto('#1f62d6'), rojo: Z.auto('#d8232a') };
  g.add(...Object.values(actores));

  return { grupo: g, actores };
}

/** Lo común a las tres salidas: solo cambian las rutas y los desenlaces. */
function escena(rutaTu: P[], rojo: Pista, resultados: Record<string, Clip>): Mundo {
  return {
    ...base(),
    encuadre: { x: 5, z0: -7, z1: 36 },
    avisos: [{ texto: 'Tú', tono: 'azul', en: 'tu', de: 0, a: 0 }],
    carriles: [
      { id: 'A', x: A, z: 29, ancho: 3.3, largo: 15 },
      { id: 'B', x: B, z: 29, ancho: 3.3, largo: 15 },
    ],
    intro: {
      dura: 2.8,
      pistas: { tu: { ruta: rutaTu, claves: [[0, [A, 47]], [2.8, ANTES], [3.8, [A, 20]]] }, rojo },
      camara: [[0, { x: 1, z: 2, d: 62 }], [2.8, { x: 4.6, z: 16, d: 66 }]],
      avisos: [{ texto: 'Tú', tono: 'azul', en: 'tu', de: 0.6, a: 2.8 }],
    },
    resultados,
  };
}

const ENTRA_A: P[] = [[A, 60], [A, 40], ANTES, [2.6, 17]];
const ENTRA_B: P[] = [[A, 60], [A, 40], ANTES, [3.1, 25], [5.4, 21.2], [6, 18]];
const CURVA_B: P[] = [[6.6, 13.2], [8.6, 8], [10.9, 3.4], [11.4, 0]];
const SALE_N: P[] = [[10.6, -4.6], [8.4, -9], [6.5, -14], [B, -20], [B, -60]];
const CURVA_A: P[] = [[4, 10.4], [6.4, 5], [7.5, 0]];
const FRENTE_A: P[] = [...ENTRA_A, ...CURVA_A, [6.4, -5], [4, -10.4], [2.6, -17], [A, -24], [A, -60]];
const FRENTE_B: P[] = [...ENTRA_B, ...CURVA_B, ...SALE_N];
const ROJO_B: P[] = [[B, 80], [B, 40], [B, 19], ...CURVA_B, ...SALE_N];
const INTRO_B: Pista = { ruta: ROJO_B, claves: [[0, [B, 61]], [2.8, [B, 40]], [3.8, [B, 32]]] };

/** M01: salir a la derecha, el caso del video de referencia. */
export function glorieta(): Mundo {
  const rutaA: P[] = [...ENTRA_A, [3.7, 10.4], [5.3, 6.4], [7.6, 4.2], [11, 3.1], [16, 2.6], [24, 2.5], [60, 2.5]];
  const rutaB: P[] = [...ENTRA_B, [6.6, 13], [8.2, 9], [11.6, 6.9], [17, 6.1], [24, 6], [60, 6]];
  return escena(rutaA, INTRO_B, {
    A: {
      dura: 5.6,
      choque: 3.6,
      flecha: { actor: 'tu', hasta: [20, 2.5] },
      pistas: {
        tu: { ruta: rutaA, direccional: 'der', claves: [[0, ANTES], [2, [3.7, 10.4]], [3.6, [8.1, 3.9]], [3.75, [8.3, 3.8]]] },
        rojo: { ruta: ROJO_B, claves: [[0, [B, 40]], [2.2, [6.2, 15.5]], [3.6, [11.15, 2.4]], [3.8, [11.3, 1.6]]] },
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
        tu: { ruta: rutaB, direccional: 'der', claves: [[0, ANTES], [2.2, [6.6, 13]], [3.6, [11.6, 6.9]], [5.6, [40, 6]]] },
        rojo: { ruta: ROJO_B, claves: [[0, [B, 40]], [2.6, [B, 24]], [5.6, [11.2, 1]], [6.4, [9, -8]]] },
      },
      camara: [[0, { x: 4.6, z: 15, d: 54 }], [3.4, { x: 8, z: 9, d: 46 }], [5.6, { x: 10, z: 8, d: 46 }]],
      avisos: [{ texto: 'Tú, carril derecho', tono: 'verde', en: 'tu', de: 0.9, a: 3.8 }],
    },
  });
}

/** M13: seguir de frente. Los dos carriles son válidos. */
export function glorietaFrente(): Mundo {
  const camara: Clip['camara'] = [[0, { x: 4.6, z: 15, d: 56 }], [3, { x: 6, z: 1, d: 56 }], [6, { x: 5, z: -12, d: 56 }]];
  const hasta: P = [A, -22];
  return escena(FRENTE_A, INTRO_B, {
    A: {
      dura: 6,
      flecha: { actor: 'tu', hasta },
      pistas: {
        tu: { ruta: FRENTE_A, claves: [[0, ANTES], [2, [4, 10.4]], [3.4, [7.5, 0]], [4.8, [4, -10.4]], [6.4, [A, -26]]] },
        rojo: { ruta: ROJO_B, claves: [[0, [B, 40]], [2.4, [6.6, 13.2]], [3.9, [11.4, 0]], [5.3, [8.4, -9]], [6.6, [B, -22]]] },
      },
      camara,
      avisos: [{ texto: 'Tú, carril izquierdo', tono: 'verde', en: 'tu', de: 0.3, a: 6 }],
    },
    B: {
      dura: 6,
      flecha: { actor: 'tu', hasta: [B, -22] },
      pistas: {
        tu: { ruta: FRENTE_B, claves: [[0, ANTES], [2, [6.6, 13.2]], [3.5, [11.4, 0]], [4.9, [8.4, -9]], [6.4, [B, -26]]] },
        rojo: { ruta: ROJO_B, claves: [[0, [B, 40]], [2.6, [B, 24]], [5.6, [11.2, 1]], [6.4, [10, -6]]] },
      },
      camara,
      avisos: [{ texto: 'Tú, carril derecho', tono: 'verde', en: 'tu', de: 0.9, a: 6 }],
    },
  });
}

/** M02: vuelta a la izquierda. Solo sirve el carril izquierdo. */
export function glorietaIzquierda(): Mundo {
  const rutaA: P[] = [...ENTRA_A, ...CURVA_A, [5.3, -5.3], [0, -7.5], [-5, -6.4], [-10.4, -4], [-17, -2.6], [-24, -A], [-60, -A]];
  const rutaB: P[] = [...ENTRA_B, ...CURVA_B, [8.6, -7.6], [3, -11], [-3, -10.9], [-8, -8.6], [-13.2, -6.6], [-19, -B], [-60, -B]];
  const rojo: Pista = { ruta: FRENTE_A, claves: [[0, [A, 56]], [2.8, [A, 36]], [3.8, [A, 30]]] };
  return escena(rutaA, rojo, {
    A: {
      dura: 6.6,
      flecha: { actor: 'tu', hasta: [-20, -A] },
      pistas: {
        tu: { ruta: rutaA, direccional: 'izq', claves: [[0, ANTES], [2, [4, 10.4]], [3.4, [7.5, 0]], [4.7, [0, -7.5]], [6.8, [-20, -2.55]]] },
        rojo: { ruta: FRENTE_A, claves: [[0, [A, 36]], [3, [A, 19]], [5.2, [7.4, 1]], [6.8, [4, -10.4]]] },
      },
      camara: [[0, { x: 4.6, z: 15, d: 56 }], [3.2, { x: 4, z: 0, d: 56 }], [6.4, { x: -14, z: -2, d: 58 }]],
      avisos: [{ texto: 'Tú, carril izquierdo', tono: 'verde', en: 'tu', de: 0.3, a: 6.6 }],
    },
    B: {
      dura: 6.2,
      choque: 4.2,
      flecha: { actor: 'tu', hasta: [-18, -B] },
      pistas: {
        tu: { ruta: rutaB, direccional: 'izq', claves: [[0, ANTES], [2, [6.6, 13.2]], [3.3, [11.4, 0]], [4.2, [4.9, -10.3]], [4.35, [4.6, -10.4]]] },
        rojo: { ruta: FRENTE_A, claves: [[0, [A, 36]], [2.4, [3.3, 13]], [3.4, [7.3, 2]], [4.2, [5.7, -6.7]], [4.35, [5.6, -6.9]]] },
      },
      camara: [[0, { x: 4.6, z: 15, d: 56 }], [3, { x: 7, z: 1, d: 48 }], [4.6, { x: 5, z: -7, d: 34 }], [6.2, { x: 5, z: -7, d: 30 }]],
      avisos: [
        { texto: 'Tú, carril derecho', tono: 'azul', en: 'tu', de: 0.9, a: 3.2 },
        { texto: 'Le cierras el paso', tono: 'rojo', en: [5, 0, -2.4], de: 4.3, a: 6.2 },
      ],
    },
  });
}
