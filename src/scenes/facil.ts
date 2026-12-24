import type { Mundo, Pista } from '../engine/escenario';
import * as E from '../engine/emblemas';
import * as M from '../engine/moviles';
import * as L from '../engine/paisajes';
import * as Z from '../engine/piezas';
import type { P } from '../engine/trayecto';
import { cruce, LUZ } from './calles';
import { alEste, alOeste, barrio, bien, dato, guion, mal, pista, quieto, recta, via, type ClipCorto } from './via';

export const AZUL = '#1f62d6';
type Claves = Pista['claves'];

/** F02: una persona cruza por el paso marcado. */
export function peaton(): Mundo {
  const g = via({ paso: true, alto: 2.6, centro: 'continua' });
  barrio(g, { hx: 4, semilla: 3, emblema: L.catedral(13.2, -6.5), ocupa: [-16, 1], despejado: [-6, 12] });
  const actores = { tu: Z.auto(AZUL), persona: Z.persona('#d8464f', '#1f3a5f') };
  actores.persona.scale.setScalar(1.45);
  const [r, cruza] = [recta(2), alOeste(0)];
  const ahi: P = [3.1, 0];
  const cede = pista(cruza, [[0, ahi], [4.2, [-6.5, 0]]]);
  const atras = (t: number) => pista(cruza, [[0, ahi], [t, ahi], [t + 0.6, [5.2, 0]], [20, [5.2, 0]]]);
  return guion({
    g, actores,
    encuadre: { x: 2, z0: -8, z1: 17 },
    intro: { dura: 3, pistas: { tu: pista(r, [[0, [2, 38]], [3, [2, 13]], [4, [2, 9]]]), persona: pista(cruza, [[0, [6.5, 0]], [1.4, [5.6, 0]], [3, ahi], [4, [1.6, 0]]]) } },
    resultados: {
      ceder: { dura: 7, pistas: { tu: pista(r, [[0, [2, 13]], [1.4, [2, 5.4]], [4, [2, 5.4]], [7, [2, -18]], [8, [2, -28]]]), persona: cede }, avisos: [bien('Cedes el paso', 1, 4), bien('Ahora sí, avanza', 4.3)] },
      antes: { dura: 4, pistas: { tu: pista(r, [[0, [2, 13]], [1.6, [2, 0]], [4, [2, -26]]]), persona: atras(0.4) }, avisos: [mal('No cediste el paso')] },
      reducir: { dura: 5.4, pistas: { tu: pista(r, [[0, [2, 13]], [3, [2, 1]], [5.4, [2, -12]], [6, [2, -16]]]), persona: atras(1) }, avisos: [mal('Pasaste primero', 1.4)] },
      avanzar: { dura: 6, pistas: { tu: pista(r, [[0, [2, 13]], [1.2, [2, 7]], [1.8, [2, 6]], [2.6, [2, 5]], [4, [2, 1]], [6, [2, -12]]]), persona: atras(1.8) }, avisos: [mal('Lo obligaste a detenerse', 1.8)] },
    },
  });
}

/** F03: suena el celular mientras conduces. */
export function celular(): Mundo {
  const g = via({ centro: 'continua' });
  barrio(g, { hx: 4, semilla: 5, despejado: [-14, 6] });
  g.add(L.arco(-15, 8));
  const actores = { tu: Z.auto(AZUL) };
  const tel = M.telefono();
  tel.position.set(0.4, 4.1, -1.4);
  tel.rotation.set(-0.75, 0, 0);
  tel.scale.setScalar(1.25);
  actores.tu.add(tel);
  const r = recta(2);
  const culebra: P[] = [[2, 80], [2, 22], [2, 15], [1.45, 9], [2.6, 3], [1.4, -3], [2.5, -9], [2, -18], [2, -80]];
  const uso = (texto: string, dura: number): ClipCorto => ({
    dura, pistas: { tu: pista(culebra, [[0, [2, 15]], [dura, [2.5, -9]], [dura + 1, [2, -14]]]) }, flecha: { actor: 'tu', hasta: [2.4, -11] }, avisos: [mal(texto, 0.5)],
  });
  return guion({
    g, actores,
    encuadre: { x: 1.5, z0: -10, z1: 19 },
    inicio: () => { tel.visible = true; },
    animar: (t) => { tel.rotation.z = Math.floor(t * 1.3) % 2 ? Math.sin(t * 42) * 0.09 : 0; },
    avisos: [dato('Suena tu celular', [2.9, 4.4, 13.4], 'der')],
    intro: { dura: 3, pistas: { tu: pista(r, [[0, [2, 40]], [3, [2, 15]], [4, [2, 7]]]) } },
    resultados: {
      manos: { dura: 4, eventos: [[0.7, () => { tel.visible = false; }]], pistas: { tu: pista(r, [[0, [2, 15]], [4, [2, -11]], [5, [2, -18]]]) }, avisos: [bien('Manos en el volante', 0.7)] },
      contestar: uso('Celular en la mano', 4),
      mensaje: uso('No miras la calle', 4.6),
      audio: uso('Celular en la mano', 4.3),
    },
  });
}

/** F04: cuatro ocupantes y sus cinturones. */
export function cinturones(): Mundo {
  const g = via({ centro: 'discontinua' });
  barrio(g, { hx: 4, semilla: 1, amarillo: true, despejado: [-8, 8] });
  const tu = M.autoFamiliar(AZUL);
  const actores = { tu };
  const sale: P[] = [[2.9, 20], [2.9, 0], [2.7, -4], [2, -11], [2, -80]];
  const con = (n: number[], texto: string, ok = false): ClipCorto => ({
    dura: 4.6,
    eventos: n.map((i, k) => [0.3 + k * 0.3, () => tu.cinturon(i, true)]),
    pistas: { tu: pista(sale, [[0, [2.9, 0]], [2.6, [2.9, 0]], [4.6, [2, -10]], [5.2, [2, -16]]]) },
    hacia: { x: 2.4, z0: -11, z1: 5 },
    avisos: [ok ? bien(texto, 1.5) : mal(texto, 1)],
  });
  return guion({
    g, actores, amplio: 8,
    encuadre: { x: 2.7, z0: -4.6, z1: 4.4 },
    inicio: () => [0, 1, 2, 3].forEach((i) => tu.cinturon(i, false)),
    intro: { dura: 2.4, pistas: { tu: quieto(sale, [2.9, 0]) } },
    resultados: {
      todos: con([0, 1, 2, 3], 'Los cuatro con cinturón', true),
      yo: con([0], 'Faltan 3 cinturones'),
      adelante: con([0, 1], 'Faltan 2 cinturones'),
      nadie: con([], 'Faltan 4 cinturones'),
    },
  });
}

function calleEscolar(paso: boolean) {
  const g = via({ paso, alto: paso ? 2.6 : null, centro: 'continua' });
  barrio(g, { hx: 4, semilla: 2, emblema: L.escuela(12.5, -8.5), ocupa: [-15, -2], despejado: [-6, 14] });
  g.add(M.letrero('ZONA\nESCOLAR', 5.3, 7.4, { fondo: '#f2c01d', w: 2.9, h: 1.9, alto: 3 }));
  return g;
}

/** F05: escolares cruzan frente a la escuela. */
export function escolares(): Mundo {
  const actores = { tu: Z.auto(AZUL), a: M.escolar('#d8464f'), b: M.escolar('#2f8f6b'), c: M.escolar('#e0a21c') };
  const r = recta(2);
  const fila: [string, number, number][] = [['a', -0.7, 2.9], ['b', 0.5, 4.3], ['c', -0.4, 5.8]];
  const cruzan = Object.fromEntries(fila.map(([k, z, x]) => [k, pista(alOeste(z), [[0, [x, z]], [5.2, [x - 12, z]]])]));
  const frenan = (t: number) => Object.fromEntries(fila.map(([k, z, x], i) => [k, pista(alOeste(z), [[0, [x, z]], [t, [x, z]], [t + 0.7, [5 + i * 0.9, z]], [20, [5 + i * 0.9, z]]])]));
  return guion({
    g: calleEscolar(true), actores,
    encuadre: { x: 3, z0: -7, z1: 17 },
    intro: { dura: 3, pistas: { tu: pista(r, [[0, [2, 38]], [3, [2, 13]], [4, [2, 9]]]), ...Object.fromEntries(fila.map(([k, z, x]) => [k, pista(alOeste(z), [[0, [x + 4.5, z]], [3, [x, z]], [4, [x - 1.6, z]]])])) } },
    resultados: {
      alto: { dura: 7.6, pistas: { tu: pista(r, [[0, [2, 13]], [1.4, [2, 5.4]], [5, [2, 5.4]], [7.6, [2, -14]], [8.4, [2, -22]]]), ...cruzan }, avisos: [bien('Alto total', 1, 5), bien('Ya cruzaron', 5.2)] },
      reducir: { dura: 5, pistas: { tu: pista(r, [[0, [2, 13]], [2.8, [2, 1]], [5, [2, -11]], [6, [2, -17]]]), ...frenan(0.7) }, avisos: [mal('No hiciste alto total', 1)] },
      antes: { dura: 4, pistas: { tu: pista(r, [[0, [2, 13]], [1.7, [2, 0]], [4, [2, -24]]]), ...frenan(0.2) }, avisos: [mal('Debían cruzar primero')] },
      poco: { dura: 6, pistas: { tu: pista(r, [[0, [2, 13]], [1.2, [2, 7]], [2.6, [2, 5.4]], [4, [2, 1.5]], [6, [2, -9]]]), ...frenan(1.6) }, avisos: [mal('No hiciste alto total', 1.6)] },
    },
  });
}

/** Mismo tramo recorrido a distintas velocidades. */
export function aVelocidad(ruta: P[], de: P, a: P, metros: number, vs: Record<string, [kmh: number, bien: boolean]>): Record<string, ClipCorto> {
  return Object.fromEntries(Object.entries(vs).map(([id, [kmh, ok]]) => {
    const t = metros / (kmh / 3.6);
    return [id, { dura: Math.max(2.4, t), pistas: { tu: pista(ruta, [[0, de], [t, a], [t + 0.5, [a[0], a[1] - kmh / 7.2]]]) }, avisos: [ok ? bien(`${kmh} km/h`, 0.1) : mal(`${kmh} km/h`, 0.1)] }];
  }));
}

/** F06: velocidad en zona escolar. */
export function zonaEscolar(): Mundo {
  const r = recta(2);
  return guion({
    g: calleEscolar(false), actores: { tu: Z.auto(AZUL) },
    encuadre: { x: 3, z0: -9, z1: 19 },
    intro: { dura: 3, pistas: { tu: pista(r, [[0, [2, 40]], [3, [2, 15]], [4, [2, 9]]]) } },
    resultados: aVelocidad(r, [2, 15], [2, -11], 26, { v20: [20, true], v24: [24, false], v40: [40, false], v60: [60, false] }),
  });
}

/** F07: esquina con señal de alto. */
export function senalDeAlto(): Mundo {
  const g = via({ cruce: 'cruz', alto: 7.8, centro: 'continua' });
  barrio(g, { hx: 4, cruce: true, semilla: 4, amarillo: true, emblema: L.convento(14, -13.5, 0.72), ocupa: [-24, -4], despejado: [4, 20] });
  g.add(M.senalAlto(5.5, 8.2));
  const r = recta(2);
  const c = (dura: number, ...claves: Claves) => ({ dura, pistas: { tu: pista(r, claves) } });
  return guion({
    g, actores: { tu: Z.auto(AZUL) },
    encuadre: { x: 3, z0: -8, z1: 22 },
    intro: { dura: 3, pistas: { tu: pista(r, [[0, [2, 42]], [3, [2, 18]], [4, [2, 12]]]) } },
    resultados: {
      alto: { ...c(6.6, [0, [2, 18]], [1.8, [2, 10.3]], [3.6, [2, 10.3]], [6.6, [2, -12]], [7.4, [2, -20]]), avisos: [bien('Alto total', 1.4, 3.6), bien('Libre: avanza', 3.8)] },
      reducir: { ...c(5, [0, [2, 18]], [2, [2, 9]], [5, [2, -12]], [6, [2, -20]]), avisos: [mal('No te detuviste', 1.6)] },
      nadie: { ...c(3.4, [0, [2, 18]], [3.4, [2, -14]], [4, [2, -20]]), avisos: [mal('No te detuviste')] },
      dentro: { ...c(6, [0, [2, 18]], [2.2, [2, 2.6]], [3.8, [2, 2.6]], [6, [2, -12]], [7, [2, -20]]), avisos: [{ ...mal('Alto dentro del cruce', 1.7), lado: 'izq' }] },
    },
  });
}

/** F08: punto de revisión con prueba de alcohol. */
export function alcoholimetro(): Mundo {
  const g = via({ centro: 'continua' });
  barrio(g, { hx: 4, semilla: 6, despejado: [-12, 14] });
  g.add(M.letrero('PRUEBA DE\nALCOHOL', 5.6, -1.5, { fondo: '#1c4f9c', tinta: '#ffffff', w: 3.4, h: 1.8 }), M.cono(0.1, 6), M.cono(0.1, 2), M.cono(0.1, -2), M.cono(0.1, 10));
  const actores = { tu: Z.auto(AZUL), agente: M.agente(), patrulla: M.patrulla() };
  const r = recta(1.9);
  const fijos = { agente: quieto(alOeste(3), [4.6, 3]), patrulla: quieto(recta(2.9), [2.9, -10]) };
  const esquiva: P[] = [[1.9, 80], [1.9, 4], [1.9, -1], [-1, -7], [-1, -14], [1.9, -20], [1.9, -80]];
  const no = (texto: string, irse: number, dura: number): ClipCorto => ({
    dura, pistas: { tu: pista(esquiva, [[0, [1.9, 4]], [irse, [1.9, 4]], [irse + 2.2, [-1, -10]], [irse + 3, [1.9, -20]]]) }, avisos: [mal(texto, 0.4)],
  });
  const quedarse = (texto: string): ClipCorto => ({ dura: 3.2, pistas: { tu: quieto(r, [1.9, 4]) }, avisos: [mal(texto, 0.4)] });
  return guion({
    g, actores,
    encuadre: { x: 2.4, z0: -10, z1: 12 },
    avisos: [dato('Agente', [5.2, 2.6, 3], 'der')],
    intro: { dura: 3, pistas: { tu: pista(r, [[0, [1.9, 30]], [2.8, [1.9, 4]], [20, [1.9, 4]]]), ...fijos } },
    resultados: {
      acceder: { dura: 5.6, pistas: { tu: pista(esquiva, [[0, [1.9, 4]], [3, [1.9, 4]], [5.6, [-1, -10]], [6.4, [1.9, -20]]]) }, avisos: [bien('Haces la prueba', 0.4, 3), bien('Continúas', 3.2)] },
      negarme: quedarse('Te niegas a la prueba'),
      pasajero: quedarse('Debes hacerla tú'),
      irme: no('Te vas sin la prueba', 0.3, 3),
    },
  });
}

/** F09: el color de la guarnición decide dónde estacionarse. */
export function guarniciones(): Mundo {
  const hx = 5;
  const g = via({ hx, centro: 'continua' });
  barrio(g, { hx, semilla: 9, despejado: [-16, 18], emblema: E.palacioCanton(hx + 10, -7), ocupa: [-16, 1] });
  const lugares = [['A', 12.6], ['B', 5.6], ['C', -1.4], ['D', -8.4]] as const;
  const [amarillo, rojo] = ['#f7c400', '#d3202a'];
  g.add(M.guarnicion(hx, 5.6, 6.9, amarillo), M.guarnicion(hx, -1.4, 6.9, rojo), M.guarnicion(hx, -10.1, 3.4, amarillo));
  const x = hx - 1.25;
  const m = (z: number): P[] => [[1.6, 80], [1.6, z + 12], [1.7, z + 7], [x - 0.1, z + 2], [x, z], [x, z - 8], [x, -80]];
  const ir = (z: number, texto: string, ok = false): ClipCorto => ({
    dura: 4.4, pistas: { tu: pista(m(z), [[0, [1.6, 22.5]], [3.2, [x, z]], [20, [x, z]]]) }, avisos: [ok ? bien(texto, 3) : mal(texto, 2.8)],
  });
  return guion({
    g, actores: { tu: Z.auto(AZUL) },
    encuadre: { x: 3.4, z0: -13, z1: 25 }, amplio: 6,
    carriles: lugares.map(([id, z]) => ({ id, x, z, ancho: 2.3, largo: 5.6, letra: [x, z] })),
    intro: { dura: 2.6, pistas: { tu: pista(recta(1.6), [[0, [1.6, 44]], [2.6, [1.6, 22.5]], [3.4, [1.6, 18]]]) } },
    resultados: {
      A: ir(12.6, 'Sin pintura: permitido', true),
      B: ir(5.6, 'Guarnición amarilla'),
      C: ir(-1.4, 'Guarnición roja'),
      D: ir(-8.4, 'Parte en amarillo'),
    },
  });
}

/** F10: ambulancia detrás, cerca de un cruce. */
export function ambulanciaDetras(): Mundo {
  const hx = 7.75;
  const g = via({ hx, cruce: 'cruz', camellon: true, carriles: [-4.25, 4.25] });
  barrio(g, { hx, cruce: true, semilla: 7, emblema: E.casasCamara(hx + 10, -13), ocupa: [-22, -4], despejado: [4, 30] });
  const a = M.ambulancia();
  const [r, libre] = [recta(5.6), [[5.6, 80], [5.6, 30], [2.6, 20], [2.6, 4], [2.6, -80]] as P[]];
  const orilla: P[] = [[5.6, 80], [5.6, 19], [6.5, 13], [6.5, 6], [6, -2], [5.6, -10], [5.6, -80]];
  return guion({
    g, actores: { tu: Z.auto(AZUL), ambulancia: a },
    encuadre: { x: 4.6, z0: -8, z1: 34 },
    animar: (t) => a.destello(t),
    avisos: [{ ...dato('Ambulancia', [6.9, 2, 30], 'der') }],
    intro: { dura: 3, pistas: { tu: pista(r, [[0, [5.6, 42]], [3, [5.6, 19]], [4, [5.6, 12]]]), ambulancia: pista(r, [[0, [5.6, 66]], [3, [5.6, 30]], [4, [5.6, 21]]]) } },
    resultados: {
      orillar: { dura: 7, pistas: { tu: pista(orilla, [[0, [5.6, 19]], [1.7, [6.5, 11.6]], [4.4, [6.5, 11.6]], [7, [5.6, -8]], [8, [5.6, -18]]]), ambulancia: pista(libre, [[0, [5.6, 30]], [1.6, [2.6, 20]], [4, [2.6, -20]], [5, [2.6, -40]]]) }, avisos: [bien('Fuera del cruce, a la derecha', 1.3, 4.2), bien('Ya pasó', 4.6)] },
      mantener: { dura: 5, pistas: { tu: pista(r, [[0, [5.6, 19]], [5, [5.6, -10]], [6, [5.6, -16]]]), ambulancia: pista(r, [[0, [5.6, 30]], [1, [5.6, 25.4]], [5, [5.6, -3.4]], [6, [5.6, -9.4]]]) }, avisos: [mal('No cediste el paso', 1)] },
      acelerar: { dura: 3.6, pistas: { tu: pista(r, [[0, [5.6, 19]], [3.6, [5.6, -24]], [4, [5.6, -30]]]), ambulancia: pista(r, [[0, [5.6, 30]], [3.6, [5.6, -14]], [4, [5.6, -19]]]) }, avisos: [mal('No cediste el paso')] },
      dentro: { dura: 5, pistas: { tu: pista(r, [[0, [5.6, 19]], [2, [5.6, 0]], [20, [5.6, 0]]]), ambulancia: pista(r, [[0, [5.6, 30]], [2.6, [5.6, 7]], [20, [5.6, 7]]]) }, avisos: [mal('Le estorbas en el cruce', 1.7)] },
    },
  });
}

/** F11: carril previo para la vuelta continua a la derecha, con luz verde. */
export function carrilContinua(): Mundo {
  const { g, hx, alto } = cruce(3, 23, (x, z) => L.catedral(x + 10.5, -z - 10, 0.78), true);
  const s = Z.semaforo(hx + 1.2, -6.2, 6);
  s.luz('verde');
  g.add(s);
  const fin: P[] = [[16, 2.1], [22, 2], [70, 2]];
  const rutas: Record<string, P[]> = {
    A: [[6, 80], [6, 29], [2.5, 20], [2.5, 13], [3, 9], [6, 5], [11, 2.8], ...fin],
    B: [[6, 80], [6, 29], [6, 16], [6, 10.5], [7.2, 6.6], [10.4, 3.6], ...fin],
    C: [[6, 80], [6, 29], [9.5, 20], [9.5, 13], [9.6, 9], [10.8, 5], [13, 2.8], ...fin],
  };
  const otro = recta(9.5);
  const cierra: ClipCorto = {
    dura: 5, flecha: { actor: 'tu', hasta: [20, 2] },
    pistas: { tu: pista(rutas.B, []), otro: pista(otro, [[0, [9.5, 42]], [2.6, [9.5, 16]], [3.4, [9.5, 12]], [20, [9.5, 12]]]) },
    avisos: [mal('Le cierras el paso', 2.4)],
  };
  const va = (ruta: P[], a: P): Pista => pista(ruta, [[0, [6, 29]], [3.4, a], [5, [20, 2]], [6, [30, 2]]], 'der');
  return guion({
    g, actores: { tu: Z.auto(AZUL), otro: Z.auto('#f0b323') },
    encuadre: { x: 6.4, z0: LUZ, z1: 33 }, amplio: 4,
    carriles: (['A', 'B', 'C'] as const).map((id, i) => ({ id, x: 2.5 + i * 3.5, z: 18.4, ancho: 3.1, largo: 12, letra: [2.5 + i * 3.5, 17] })),
    avisos: [{ texto: 'Verde', tono: 'verde', en: [3.6, 4.4, -6], de: 0, a: 0 }, { texto: 'Vuelta continua', tono: 'senal', en: [hx + 0.9, 3.6, alto], de: 0, a: 0, lado: 'der' }],
    intro: { dura: 2.6, pistas: { tu: pista(recta(6), [[0, [6, 52]], [2.6, [6, 29]], [3.4, [6, 24]]]), otro: quieto(otro, [9.5, 58]) } },
    resultados: {
      A: { ...cierra, pistas: { ...cierra.pistas, tu: va(rutas.A, [6, 5]) } },
      B: { ...cierra, pistas: { ...cierra.pistas, tu: va(rutas.B, [8.4, 5]) } },
      C: { dura: 5, flecha: { actor: 'tu', hasta: [20, 2] }, pistas: { tu: va(rutas.C, [10.8, 5]), otro: pista(otro, [[0, [9.5, 44]], [5, [9.5, 20]], [6, [9.5, 14]]]) }, avisos: [bien('Carril derecho', 0.8, 3.2), bien('Giras sin cruzarte', 3.4)] },
    },
  });
}

/** F12: choque con una persona lesionada. */
export function trasElChoque(): Mundo {
  const g = via({ centro: 'discontinua' });
  barrio(g, { hx: 4, semilla: 11, despejado: [-10, 10], emblema: E.palacioCanton(14.5, -6), ocupa: [-14, 1] });
  const amb = M.ambulancia();
  const actores = { tu: Z.auto(AZUL), otro: Z.auto('#f0b323'), herida: M.sentada('#8fc1b5'), ayuda: Z.persona('#f3d35b', '#3b4a63', 'pelo'), patrulla: M.patrulla(), ambulancia: amb };
  const [r, izq] = [recta(1.5), recta(-2)];
  const fijos = {
    otro: quieto([[2.8, 80], [2.8, 6], [2.5, 0], [2.2, -4.5], [1.5, -9], [1.5, -80]], [2.3, -3]),
    herida: quieto(alOeste(-1.4), [5.1, -1.4]), ayuda: quieto(alEste(0.6), [-50, 0.6]),
    patrulla: quieto(izq, [-2, 60]), ambulancia: quieto(izq, [-2, 72]),
  };
  const sale: P[] = [[1.5, 80], [1.5, 2.4], [0.2, 0], [-1.6, -5], [-1.6, -12], [1.6, -22], [1.6, -80]];
  const ir = (texto: string, espera: number): ClipCorto => ({
    dura: espera + 2.8, pistas: { tu: pista(sale, [[0, [1.5, 2.4]], [espera, [1.5, 2.4]], [espera + 2.6, [-1.6, -12]], [espera + 3.4, [1.6, -22]]]) }, avisos: [mal(texto, 0.3)],
  });
  return guion({
    g, actores,
    encuadre: { x: 3, z0: -8, z1: 9 }, amplio: 8,
    animar: (t) => amb.destello(t),
    avisos: [dato('Persona lesionada', [4.2, 0, 1.3], 'der')],
    intro: { dura: 2.4, pistas: { tu: quieto(r, [1.5, 2.4]), ...fijos }, avisos: [] },
    resultados: {
      permanecer: { dura: 6.4, hacia: { x: 1.2, z0: -9, z1: 17 }, pistas: { tu: quieto(r, [1.5, 2.4]), ayuda: pista([[0.2, 3], [0.2, 5.6], [2, 5.8], [4.4, 4], [4.8, 0.6], [4.9, -0.4]], [[0, 0], [2.8, 9], [20, 9]]), patrulla: pista(izq, [[0, [-2, 60]], [4.4, [-2, 6]], [20, [-2, 6]]]), ambulancia: pista(izq, [[0, [-2, 72]], [5, [-2, 13]], [20, [-2, 13]]]) }, avisos: [bien('Te quedas y pides ayuda', 0.3, 3.4), bien('La ayuda llegó', 4.2, 20, 'patrulla')] },
      huir: ir('Abandonas el lugar', 0.2),
      manana: ir('Abandonas el lugar', 1.2),
      datos: ir('Dejas tus datos y te vas', 1.8),
    },
  });
}
