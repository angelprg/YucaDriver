import { Group } from 'three';
import type { Aviso, Clip, Encuadre, Mundo, Pista } from '../engine/escenario';
import { liso } from '../engine/materiales';
import { henequenal } from '../engine/paisajes';
import * as Z from '../engine/piezas';
import type { P } from '../engine/trayecto';
import * as Y from '../engine/yucatan';
import { materiales } from './calles';

/**
 * Calles para las situaciones. El jugador siempre avanza hacia -z.
 * hx y hz son la mitad del ancho de su vía y de la transversal.
 */
export interface Via {
  hx?: number;
  hz?: number;
  /** Sin cruce, cruce completo o "T" donde termina la vía del jugador. */
  cruce?: 'cruz' | 'te';
  /** Raya entre sentidos; null en vías de un solo sentido. */
  centro?: 'continua' | 'discontinua' | null;
  /** Rayas entre carriles del mismo sentido. */
  carriles?: number[];
  camellon?: boolean;
  paso?: boolean;
  /** Línea de alto a esta z. */
  alto?: number | null;
  campo?: boolean;
  unSentido?: boolean;
  /** Área pavimentada al oriente, de z0 a z1, para cajones o paradores. */
  bahia?: { z0: number; z1: number; fondo: number };
  /** Raya central de la transversal. */
  transversal?: 'doble' | 'un-sentido';
}

const rect = (x0: number, x1: number, z0: number, z1: number) => Z.poligono([[x0, z0], [x1, z0], [x1, z1], [x0, z1]]);

export function via(o: Via = {}): Group {
  const { hx = 4, hz = 4, cruce, centro = 'discontinua', carriles = [], camellon, paso, alto = null, campo, unSentido, transversal = 'doble', bahia } = o;
  const m = materiales();
  const g = new Group();
  g.add(Z.suelo(m));
  const orilla = (x0: number, x1: number, z0: number, z1: number, d: [number, number, number, number]) => {
    // d: por cada lado (oeste, este, norte, sur), 1 si da a una calle.
    const capa = (k: number) => rect(x0 + d[0] * k, x1 - d[1] * k, z0 + d[2] * k, z1 - d[3] * k);
    if (campo) g.add(Z.losa(capa(0), 0.05, liso('#c9b48a', 1)), Z.losa(capa(1.6), 0.14, m.pasto));
    else g.add(Z.losa(capa(0), 0.16, liso('#ebe7dd')), Z.losa(capa(0.28), 0.18, m.banqueta), Z.losa(capa(2.7), 0.24, m.pasto));
  };
  if (!cruce) {
    orilla(-88, -hx, -88, 88, [0, 1, 0, 0]);
    if (bahia) {
      orilla(hx, 88, -88, bahia.z0, [1, 0, 0, 1]);
      orilla(hx + bahia.fondo, 88, bahia.z0, bahia.z1, [1, 0, 0, 0]);
      orilla(hx, 88, bahia.z1, 88, [1, 0, 1, 0]);
    } else orilla(hx, 88, -88, 88, [1, 0, 0, 0]);
  } else if (campo) {
    for (const sz of [-1, 1]) for (const sx of [-1, 1]) {
      const [xa, xb] = sx < 0 ? [-88, -hx] : [hx, 88];
      const [za, zb] = sz < 0 ? [-88, -hz] : [hz, 88];
      orilla(xa, xb, za, zb, [sx > 0 ? 1 : 0, sx < 0 ? 1 : 0, sz > 0 ? 1 : 0, sz < 0 ? 1 : 0]);
    }
  } else {
    for (const sx of [-1, 1]) for (const sz of cruce === 'te' ? [1] : [-1, 1]) g.add(Z.esquina(m, sx, sz, hx, hz, 4));
    if (cruce === 'te') orilla(-88, 88, -88, -hz, [0, 0, 0, 1]);
  }
  // Marcas, interrumpidas en el cruce.
  const libre = cruce ? (paso ? hz + 7.2 : hz + 3.4) : 0;
  const tramos: [number, number][] = !cruce ? [[-80, 80]] : cruce === 'te' ? [[libre, 80]] : [[-80, -libre], [libre, 80]];
  for (const [a, b] of tramos) {
    if (camellon) g.add(Z.camellon(m, 0, a, b, 1.5));
    else if (centro === 'continua') g.add(Z.continua(m, 0, (a + b) / 2, 0.24, b - a, m.amarillo));
    else if (centro) g.add(Z.discontinua(m, [0, a], [0, b], 0.2));
    for (const x of carriles) g.add(Z.discontinua(m, [x, a], [x, b], 0.18));
    if (campo) for (const s of [-1, 1]) g.add(Z.continua(m, s * (hx - 0.35), (a + b) / 2, 0.14, b - a));
  }
  if (cruce) {
    for (const s of [-1, 1]) {
      if (transversal === 'doble') g.add(Z.continua(m, s * (hx + 34), 0, 60, 0.16, m.amarillo));
      else g.add(Z.discontinua(m, [s * (hx + 4), 0], [s * 64, 0], 0.18));
      if (paso) g.add(Z.paso(m, 'x', -hx, hx, s * (hz + 5)), Z.paso(m, 'z', -hz, hz, s * (hx + 5)));
    }
  } else if (paso) g.add(Z.paso(m, 'x', -hx, hx, 0));
  if (alto !== null) g.add(unSentido ? Z.continua(m, 0, alto, hx * 2 - 0.4, 0.45) : Z.continua(m, (hx + (camellon ? 0.75 : 0)) / 2, alto, hx - (camellon ? 0.75 : 0) - 0.2, 0.45));
  return g;
}

/** Flecha de sentido pintada en el pavimento; `giro` 0 apunta al norte. */
export function flechaPiso(x: number, z: number, giro = 0): Group {
  const g = new Group();
  g.add(Z.losa(Z.poligono([[-0.14, 1.6], [0.14, 1.6], [0.14, -0.2], [0.6, -0.2], [0, -1.7], [-0.6, -0.2], [-0.14, -0.2]]), 0.03, materiales().pintura));
  g.position.set(x, 0, z);
  g.rotation.y = giro;
  return g;
}

const COLORES = ['#e8a33d', '#d9694a', '#4d9aa8', '#e6c65a', '#c86f8a', '#7fae7a'];

export interface Barrio {
  hx: number;
  cruce?: boolean;
  te?: boolean;
  semilla: number;
  /** Construcción representativa y la franja (z) que ocupa al oriente. */
  emblema?: Group;
  ocupa?: [number, number];
  /** Franja oriental sin árboles, para que se vean señales y personas. */
  despejado?: [number, number];
  /** Lado que se deja libre, por ejemplo para el mar. */
  sinLado?: -1 | 1;
  /** Pueblo amarillo. */
  amarillo?: boolean;
}

/** Casonas, árboles y vida de banqueta a los lados de la vía. */
export function barrio(g: Group, { hx, cruce, te, semilla, emblema, ocupa, despejado, amarillo, sinLado }: Barrio) {
  const r = Z.semilla(semilla);
  let n = semilla;
  if (emblema) g.add(emblema);
  const zs = cruce ? (te ? [14.5, 28.5, 42.5] : [-42.5, -28.5, -14.5, 14.5, 28.5, 42.5]) : [-42, -28, -14, 0, 14, 28, 42];
  for (const sx of [-1, 1]) for (const z of zs) {
    if (sx === sinLado) continue;
    const tapa = sx > 0 && ocupa && z + 6.5 > ocupa[0] && z - 6.5 < ocupa[1];
    const color = amarillo ? '#eab326' : COLORES[n++ % COLORES.length];
    if (!tapa) g.add(Y.casona(sx * (hx + 9.6), z, 13, 10, color, (-sx * Math.PI) / 2));
    const zp = z + 7;
    const claro = sx > 0 && ((despejado && zp > despejado[0] && zp < despejado[1]) || (ocupa && zp > ocupa[0] && zp < ocupa[1] + 3));
    if (!claro && !(cruce && Math.abs(zp) < 11)) {
      const [x, planta] = [sx * (hx + 3.4), r()];
      g.add(planta < 0.35 ? Z.fundir(Z.palmera(x, zp, 4.4 + r(), r)) : planta < 0.8 ? Z.fundir(Z.arbol(x + sx * 0.4, zp, r, planta < 0.65)) : Y.buganvilia(x, zp, 1.3));
    }
  }
  if (te) for (const [x, c] of [[-30, 1], [30, 2]] as const) g.add(Y.casona(x, -15, 13, 10, amarillo ? '#eab326' : COLORES[c]));
  g.add(Y.confidente(-hx - 1.5, cruce ? 22 : 8, 1.2));
}

/** Campo: henequén, algunas palmas y la construcción que se indique. */
export function campo(g: Group, hx: number, emblema?: Group, libre?: (x: number, z: number) => boolean) {
  const r = Z.semilla(15);
  g.add(henequenal(hx, libre));
  if (emblema) g.add(emblema);
  for (const [x, z] of [[-hx - 4, -24], [-hx - 4.6, 12], [-hx - 4, 34], [hx + 4.4, 30]]) if (!libre?.(x, z)) g.add(Z.fundir(r() < 0.6 ? Z.arbol(x, z, r, r() < 0.4) : Z.palmera(x, z, 5, r)));
}

// ───────── guion de la escena ─────────

export const recta = (x: number): P[] => [[x, 80], [x, 40], [x, 0], [x, -40], [x, -80]];
export const alOeste = (z = -2): P[] => [[70, z], [30, z], [0, z], [-30, z], [-70, z]];
export const alEste = (z = 2): P[] => [[-70, z], [-30, z], [0, z], [30, z], [70, z]];
export const alSur = (x: number): P[] => [[x, -80], [x, -40], [x, 0], [x, 40], [x, 80]];

type Claves = Pista['claves'];
export const pista = (ruta: P[], claves: Claves, direccional?: Pista['direccional']): Pista => ({ ruta, claves, direccional });
/** Vehículo o persona que no se mueve. */
export const quieto = (ruta: P[], en: P): Pista => ({ ruta, claves: [[0, en], [20, en]] });

export const bien = (texto: string, de = 0.4, a = 20, en: Aviso['en'] = 'tu'): Aviso => ({ texto, tono: 'verde', en, de, a });
export const mal = (texto: string, de = 0.8, a = 20, en: Aviso['en'] = 'tu'): Aviso => ({ texto, tono: 'rojo', en, de, a });
export const dato = (texto: string, en: Aviso['en'], lado?: Aviso['lado']): Aviso => ({ texto, tono: 'oscuro', en, de: 0, a: 0, lado });
export const TU: Aviso = { texto: 'Tú', tono: 'azul', en: 'tu', de: 0, a: 0 };

export interface ClipCorto extends Omit<Clip, 'camara'> { hacia?: Encuadre }
interface Guion extends Omit<Mundo, 'grupo' | 'intro' | 'resultados' | 'avisos'> {
  g: Group;
  avisos?: Aviso[];
  intro: ClipCorto;
  /** Cuánto más se ve al inicio de la presentación. */
  amplio?: number;
  /** Metros extra a la vista durante las maniobras, si algo llega por los lados. */
  ancho?: number;
  resultados: Record<string, ClipCorto>;
}

/** Arma la escena con una cámara que casi no se mueve: siempre se ve lo que se preguntó. */
export function guion({ g, amplio = 10, ancho = 0, avisos = [], intro, resultados, ...m }: Guion): Mundo {
  g.add(...Object.values(m.actores));
  const e = m.encuadre;
  const lejos = { ...e, z0: e.z0 - ancho / 2, z1: e.z1 + ancho / 2 };
  const clip = ({ hacia, ...c }: ClipCorto): Clip => ({ ...c, camara: hacia ? [[0, e], [c.dura * 0.7, hacia]] : [[0, lejos], [c.dura, lejos]] });
  return {
    ...m,
    grupo: g,
    avisos: [TU, ...avisos],
    intro: { avisos: [{ ...TU, de: 0.3, a: intro.dura }], ...intro, camara: [[0, { ...e, z1: e.z1 + amplio }], [intro.dura, e]] },
    resultados: Object.fromEntries(Object.entries(resultados).map(([id, c]) => [id, clip(c)])),
  };
}
