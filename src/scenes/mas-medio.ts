import type { Aviso, Mundo, Pista } from '../engine/escenario';
import { Group } from 'three';
import * as E from '../engine/emblemas';
import { liso } from '../engine/materiales';
import * as M from '../engine/moviles';
import * as O from '../engine/objetos';
import * as L from '../engine/paisajes';
import * as Z from '../engine/piezas';
import type { P } from '../engine/trayecto';
import * as Y from '../engine/yucatan';
import { materiales } from './calles';
import { AZUL } from './facil';
import { alEste, alOeste, alSur, barrio, bien, campo, dato, guion, mal, pista, quieto, recta, via, type ClipCorto } from './via';

type Claves = Pista['claves'];
const flecha = O.flechaVuelta;
const izq = (a: Aviso): Aviso => ({ ...a, lado: 'izq' });

/** M14: persona con discapacidad visual que pide el paso. */
export function bastonBlanco(): Mundo {
  const g = via({ centro: 'continua' });
  barrio(g, { hx: 4, semilla: 71, despejado: [-10, 12], emblema: L.catedral(14, -10, 0.74), ocupa: [-19, -1] });
  const persona = O.conBastonBlanco();
  const actores = { tu: Z.auto(AZUL), persona };
  const [r, p] = [recta(2), alOeste(0)];
  const pasa = (dura: number, claves: Claves, texto: string): ClipCorto => ({ dura, pistas: { tu: pista(r, claves), persona: quieto(p, [5.1, 0]) }, avisos: [mal(texto, 0.6)] });
  return guion({
    g, actores,
    encuadre: { x: 2, z0: -8, z1: 17 },
    inicio: () => persona.levantar(true),
    avisos: [dato('Bastón en alto', [6, 2, 0.6], 'der')],
    intro: { dura: 3, pistas: { tu: pista(r, [[0, [2, 38]], [3, [2, 13]], [4, [2, 8]]]), persona: quieto(p, [5.1, 0]) } },
    resultados: {
      bien: { dura: 7, eventos: [[1.9, () => persona.levantar(false)]], pistas: { tu: pista(r, [[0, [2, 13]], [1.8, [2, 6.4]], [20, [2, 6.4]]]), persona: pista(p, [[0, [5.1, 0]], [2, [5.1, 0]], [6.6, [-5, 0]], [7.6, [-6.6, 0]]]) }, avisos: [bien('Te detienes y le cedes', 1.2)] },
      m1: pasa(3.4, [[0, [2, 13]], [3.4, [2, -13]], [4.2, [2, -20]]], 'Tiene preferencia aquí'),
      m2: pasa(3.4, [[0, [2, 13]], [3.4, [2, -13]], [4.2, [2, -20]]], 'Su señal ya te obliga'),
      m3: pasa(5, [[0, [2, 13]], [5, [2, -8]], [6, [2, -12]]], 'Debías detenerte'),
    },
  });
}

/** M15: salir de un lugar junto a la acera. */
export function incorporarse(): Mundo {
  const g = via({ centro: 'discontinua' });
  barrio(g, { hx: 4, semilla: 73, despejado: [-14, 12], emblema: E.casasCamara(13.6, -8), ocupa: [-16, 0] });
  const actores = { tu: Z.auto(AZUL), a: Z.auto('#e9e6df'), b: Z.auto('#4d9aa8'), otro: Z.auto('#f0b323') };
  const sale: P[] = [[2.95, 30], [2.95, 3], [2.8, 1], [1.9, -1.6], [1, -4.6], [1, -10], [1, -80]];
  const o = recta(0.95);
  const c = (dura: number, tu: Claves, otro: Claves, avisos: Aviso[], dir?: 'izq'): ClipCorto => ({ dura, pistas: { tu: pista(sale, tu, dir), otro: pista(o, otro) }, avisos });
  const frena: Claves = [[0, [0.95, 17]], [1.7, [0.95, 7.4]], [3.4, [0.95, 6.4]], [4.6, [0.95, 3]]];
  const fuera: Claves = [[0, [2.95, 3]], [0.3, [2.95, 3]], [2.2, [1, -5]], [3.4, [1, -15]], [4.4, [1, -24]]];
  return guion({
    g, actores,
    encuadre: { x: 1.8, z0: -10, z1: 19 }, amplio: 6,
    intro: { dura: 2.8, pistas: { tu: quieto(sale, [2.95, 3]), a: quieto(recta(2.95), [2.95, 9.6]), b: quieto(recta(2.95), [2.95, -8]), otro: pista(o, [[0, [0.95, 40]], [2.8, [0.95, 17]], [3.8, [0.95, 10]]]) } },
    resultados: {
      bien: c(5.8, [[0, [2.95, 3]], [2.7, [2.95, 3]], [5.8, [1, -9]], [6.8, [1, -15]]], [[0, [0.95, 17]], [2.6, [0.95, -5]], [4.6, [0.95, -24]], [5.6, [0.95, -34]]], [bien('Esperas a que pase', 0.3, 2.7), bien('Sales poco a poco', 2.9)], 'izq'),
      m1: c(3.4, fuera, frena, [mal('Lo obligas a frenar')], 'izq'),
      m2: c(3.4, [[0, [2.95, 3]], [0.9, [2.95, 3]], [3, [1, -6]], [4, [1, -13]]], frena, [mal('Avisar no basta')], 'izq'),
      m3: c(3.6, [[0, [2.95, 3]], [1.5, [2.2, -0.9]], [20, [2.2, -0.9]]], [[0, [0.95, 17]], [1.8, [0.95, 6]], [20, [0.95, 6]]], [mal('Le cierras el carril')], 'izq'),
    },
  });
}

/** M16: llanta sin aire. */
export function llanta(): Mundo {
  const g = via({ centro: 'discontinua' });
  barrio(g, { hx: 4, semilla: 75, despejado: [-12, 10] });
  g.add(L.arco(-15, 8));
  const tu = Z.auto(AZUL);
  const plana = E.cilindro(0.55, 0.62, 0.08, liso('#0d0e10', 1), -0.98, 0.05, 1.36, 18);
  const aro = O.anillo(-0.98, 1.36);
  tu.add(plana, aro);
  const [yo, repuesto] = [Z.persona('#f3d35b', '#26303f', 'pelo'), E.cilindro(0.4, 0.4, 0.26, liso('#17181a', 0.9), 0.9, 0.16, 1.3, 18)];
  yo.scale.setScalar(1.2);
  g.add(repuesto);
  const orilla: P[] = [[2, 80], [2, 12], [2, 8], [2.95, 3], [2.95, -1], [2.95, -8], [2, -16], [2, -80]];
  const r = recta(1.9);
  const sigue = (dura: number, ruta: P[], x: number, texto: string, dir?: 'ambas'): ClipCorto => ({ dura, pistas: { tu: pista(ruta, [[0, [1.9, 10]], [dura, [x, -8]], [dura + 1, [x, -12]]], dir) }, avisos: [mal(texto, 0.8)] });
  return guion({
    g, actores: { tu, yo },
    encuadre: { x: 2, z0: -8, z1: 16.4 },
    inicio: () => { yo.visible = repuesto.visible = false; plana.visible = aro.visible = true; },
    avisos: [{ texto: 'Sin aire', tono: 'rojo', en: [0.8, 0.3, 14.2], de: 0, a: 0, lado: 'izq' }],
    intro: { dura: 3, pistas: { tu: pista(r, [[0, [1.9, 32]], [2.9, [1.9, 10]], [20, [1.9, 10]]]), yo: quieto(alSur(1), [1, 1.6]) } },
    resultados: {
      bien: { dura: 7, eventos: [[2.6, () => { yo.visible = repuesto.visible = true; }], [4.6, () => { yo.visible = repuesto.visible = plana.visible = aro.visible = false; }]], pistas: { tu: pista(orilla, [[0, [2, 10]], [2.4, [2.95, 0]], [4.9, [2.95, 0]], [7, [2.95, -8]], [8, [2, -16]]]) }, avisos: [bien('Te orillas', 0.3, 2.6), bien('Cambias la llanta', 2.7, 4.7), bien('Ahora sí, sigues', 4.9)] },
      m1: sigue(5, r, 1.9, 'La llanta sigue sin aire'),
      m2: sigue(4.6, [[1.9, 80], [1.9, 12], [2, 8], [2.95, 3], [2.95, -8], [2.95, -80]], 2.95, 'La llanta sigue sin aire'),
      m3: sigue(4.4, r, 1.9, 'Las luces no lo resuelven', 'ambas'),
    },
  });
}

/** M17: salidas de una vía de acceso controlado. */
export function salidaControlada(): Mundo {
  const hx = 5.25;
  const g = via({ hx, campo: true, centro: null, carriles: [-1.75, 1.75] });
  campo(g, hx, L.hacienda(-18, -8, 0.7, 0.35), (x, z) => (x > 0 && z > -40 && z < 16) || (x < 0 && z > -20 && z < 4));
  g.add(Z.losa(Z.poligono([[hx - 0.2, -5], [hx - 0.2, -13], [12, -18], [40, -32], [40, -25.5], [12, -12]]), 0.17, materiales().asfalto));
  g.add(Z.losa(Z.poligono([[hx, 8.6], [hx, 4.6], [9, 2.4], [14, 1], [14, 4.6], [9, 6]]), 0.16, liso('#c2a272', 1)));
  g.add(O.local('TIENDA', 17.6, 1.5, '#e6c65a'));
  const s = M.letrero('SALIDA', 8.4, -4.4, { fondo: '#0d7a45', tinta: '#ffffff', w: 3.2, h: 1.5, alto: 2.8 });
  g.add(s);
  const r = recta(3.5);
  const corta = (medio: P[], fin: P, dura: number, texto: string): ClipCorto => ({ dura, pistas: { tu: pista([[3.5, 80], [3.5, 16], ...medio, fin], [[0, [3.5, 16]], [dura - 0.6, medio[medio.length - 1]], [20, medio[medio.length - 1]]], 'der') }, avisos: [izq(mal(texto, 1.2))] });
  return guion({
    g, actores: { tu: Z.auto(AZUL) },
    encuadre: { x: 5.6, z0: -15, z1: 20 },
    intro: { dura: 3, pistas: { tu: pista(r, [[0, [3.5, 46]], [3, [3.5, 16]], [4, [3.5, 8]]]) } },
    resultados: {
      bien: { dura: 4.8, pistas: { tu: pista([[3.5, 80], [3.5, 10], [3.5, -3], [5.4, -8], [12, -15], [40, -29]], [[0, [3.5, 16]], [2.4, [3.5, -3]], [4.8, [13.6, -15.9]], [5.8, [22, -20]]], 'der') }, avisos: [bien('Usas la salida')] },
      m1: corta([[3.8, 9.4], [6.4, 6], [10.6, 3.6]], [30, -3], 3.6, 'No es una salida'),
      m2: corta([[4, 13], [7, 9.4], [10.6, 7.4]], [30, 0], 3.4, 'Por aquí no se sale'),
      m3: corta([[4, 13], [7, 9.4], [10.6, 7.4]], [30, 0], 5.2, 'Tampoco despacio'),
    },
  });
}

/** M18: auxiliar escolar con señal de alto. */
export function auxiliar(): Mundo {
  const g = via({ centro: 'continua', paso: true, alto: 2.8 });
  barrio(g, { hx: 4, semilla: 77, emblema: L.escuela(12.5, -8.5), ocupa: [-15, -2], despejado: [-8, 14] });
  g.add(M.letrero('ZONA ESCOLAR', 5.8, 9, { fondo: '#e2f02c', tinta: '#17191c', w: 3, h: 1.4 }));
  const actores = { tu: Z.auto(AZUL), aux: O.auxiliarEscolar() };
  const [r, a] = [recta(2), alSur(4.9)];
  const pasa = (dura: number, z: number, texto: string): ClipCorto => ({ dura, pistas: { tu: pista(r, [[0, [2, 13]], [dura, [2, z]], [dura + 1, [2, z - 5]]]), aux: quieto(a, [4.9, 0.4]) }, avisos: [mal(texto, 0.6)] });
  return guion({
    g, actores,
    encuadre: { x: 2.2, z0: -8, z1: 17 },
    avisos: [dato('Auxiliar escolar', [6.2, 1.4, 1.4], 'der')],
    intro: { dura: 3, pistas: { tu: pista(r, [[0, [2, 38]], [3, [2, 13]], [4, [2, 8.6]]]), aux: quieto(a, [4.9, 0.4]) } },
    resultados: {
      bien: { dura: 6.4, pistas: { tu: pista(r, [[0, [2, 13]], [1.8, [2, 5.6]], [4, [2, 5.6]], [6.4, [2, -7]], [7.2, [2, -13]]]), aux: pista([[4.9, -80], [4.9, 0.4], [4.9, 0.8], [6, 1.6], [12, 1.6]], [[0, [4.9, 0.4]], [2.6, [4.9, 0.4]], [3.8, [6, 1.6]], [20, [6, 1.6]]]) }, avisos: [bien('Te detienes', 1, 3.8), bien('Te da el paso', 4)] },
      m1: pasa(3.4, -13, 'Debes atender su señal'),
      m2: pasa(3.4, -13, 'Debes atender su señal'),
      m3: pasa(5, -8, 'Debías detenerte'),
    },
  });
}

/** M19: del carril izquierdo al derecho. */
export function dosCarriles(): Mundo {
  const hx = 5.25;
  const g = via({ hx, centro: null, carriles: [-1.75, 1.75], unSentido: true });
  barrio(g, { hx, semilla: 79, emblema: L.convento(hx + 10, -10, 0.72), ocupa: [-20, 0], amarillo: true });
  for (const x of [-3.5, 0, 3.5]) g.add(flecha(x, 7, 0));
  const actores = { tu: Z.auto(AZUL), otro: Z.auto('#f0b323') };
  const o = recta(0);
  const pasos = (a: number, b: number): P[] => [[-3.5, 80], [-3.5, a + 3], [-3.3, a + 1], [-0.2, a - 5], [0, a - 7], [0, b + 3], [0.2, b + 1], [3.3, b - 5], [3.5, b - 7], [3.5, -80]];
  const directa: P[] = [[-3.5, 80], [-3.5, 13], [-3.2, 11], [3.2, 1], [3.5, -2], [3.5, -80]];
  const lejos: Claves = [[0, [0, 19.5]], [1.4, [0, 14.6]], [4.6, [0, 7]], [6, [0, 3]]];
  return guion({
    g, actores,
    encuadre: { x: 0.4, z0: -12, z1: 21 }, ancho: 3,
    intro: { dura: 3, pistas: { tu: pista(recta(-3.5), [[0, [-3.5, 42]], [3, [-3.5, 14]], [4, [-3.5, 8]]]), otro: pista(o, [[0, [0, 48]], [3, [0, 19.5]], [4, [0, 13]]]) } },
    resultados: {
      bien: { dura: 7, pistas: { tu: pista(pasos(8, -4), [[0, [-3.5, 14]], [1.6, [-3.5, 11]], [3.8, [0, 1]], [4.6, [0, -1]], [7, [3.5, -11]], [8, [3.5, -16]]], 'der'), otro: pista(o, [[0, [0, 19.5]], [2.2, [0, -3]], [4.4, [0, -26]], [5.4, [0, -36]]]) }, avisos: [bien('Lo dejas pasar', 0.4, 2), bien('Primero un carril', 2.2, 4.5), bien('Después el otro', 4.7)] },
      m1: { dura: 4, pistas: { tu: pista(directa, [[0, [-3.5, 14]], [3.6, [3.5, -5]], [4.6, [3.5, -11]]], 'der'), otro: pista(o, lejos) }, flecha: { actor: 'tu', hasta: [3.5, -6] }, avisos: [mal('Dos carriles de una vez')] },
      m2: { dura: 5.6, pistas: { tu: pista(pasos(13, 2), [[0, [-3.5, 14]], [2.2, [0, 4.6]], [2.9, [0, 3]], [5.6, [3.5, -10]], [6.6, [3.5, -15]]]), otro: pista(o, lejos) }, avisos: [mal('Sin direccional')] },
      m3: { dura: 4.4, pistas: { tu: pista(pasos(13, -20), [[0, [-3.5, 14]], [2, [0, 6]], [4.4, [0, -3]], [5.4, [0, -7]]], 'der'), otro: pista(o, [[0, [0, 19.5]], [1.4, [0, 13.6]], [3, [0, 11.6]], [4.4, [0, 9]], [5.4, [0, 5]]]) }, avisos: [mal('No verificaste', 0.6, 20)] },
    },
  });
}
/** M20: carriles contrarios vacíos. */
export function contrarios(): Mundo {
  const hx = 7;
  const g = via({ hx, centro: 'continua', carriles: [-3.5, 3.5] });
  barrio(g, { hx, semilla: 81, emblema: E.palacioCanton(hx + 10.4, -8), ocupa: [-17, 0] });
  for (const z of [16, -8]) for (const x of [-5.25, -1.75, 1.75, 5.25]) {
    const f = flecha(0, 0, 0);
    f.position.set(x, 0, z);
    if (x < 0) f.rotation.y = Math.PI;
    g.add(f);
  }
  const fila = { a: [1.75, 4], b: [5.25, 6], c: [1.75, -2.4], d: [5.25, -1] } as Record<string, P>;
  const colores = ['#e9e6df', '#d8464f', '#f0b323', '#4d9aa8'];
  const actores = { tu: Z.auto(AZUL), ...Object.fromEntries(Object.keys(fila).map((k, i) => [k, Z.auto(colores[i])])) };
  const lentos = Object.fromEntries(Object.entries(fila).map(([k, [x, z]]) => [k, pista(recta(x), [[0, [x, z]], [6, [x, z - 6]], [7, [x, z - 7]]])]));
  const va = (x: number, hasta: number, dura: number, texto: string): ClipCorto => ({
    dura, pistas: { tu: pista([[1.75, 80], [1.75, 12.6], [(1.75 + x) / 2, 9.6], [x, 6.4], [x, 0], [x, -80]], [[0, [1.75, 11.4]], [1.6, [x, 5]], [dura, [x, hasta]], [dura + 1, [x, hasta - 4]]]), ...lentos }, avisos: [izq(mal(texto, 0.9))],
  });
  return guion({
    g, actores,
    encuadre: { x: 1.4, z0: -11, z1: 18 }, ancho: 2,
    avisos: [dato('Sentido contrario', [-3.4, 0.2, 2])],
    intro: { dura: 3, pistas: { tu: pista(recta(1.75), [[0, [1.75, 34]], [2.9, [1.75, 11.4]], [20, [1.75, 11.4]]]), ...Object.fromEntries(Object.entries(fila).map(([k, p]) => [k, quieto(recta(p[0]), p)])) } },
    resultados: {
      bien: { dura: 5, pistas: { tu: pista(recta(1.75), [[0, [1.75, 11.4]], [5, [1.75, 6.4]], [6, [1.75, 5.4]]]), ...lentos }, avisos: [bien('Sigues en tu lado')] },
      m1: va(-1.75, -11, 3.8, 'Son del otro sentido'),
      m2: va(-1.75, -6, 3.4, 'Tampoco por un tramo'),
      m3: va(-0.35, -5, 4, 'Invades el otro lado'),
    },
  });
}

/** M21: camellón bajo. */
export function camellonBajo(): Mundo {
  const hx = 5.6;
  const g = via({ hx, centro: null });
  barrio(g, { hx, semilla: 83, emblema: E.casasCamara(hx + 9.6, -6), ocupa: [-14, 2] });
  const m = materiales();
  g.add(Z.camellon(m, 0, -7.6, 80, 1.5), Z.camellon(m, 0, -80, -16, 1.5));
  g.add(M.letrero('RETORNO', 7, -6, { fondo: '#0d7a45', tinta: '#ffffff', w: 3, h: 1.3 }));
  const u = (z: number): P[] => [[3.2, 80], [3.2, z + 5], [3, z + 2.4], [1.7, z + 0.4], [0, z], [-1.7, z + 0.4], [-3, z + 2.4], [-3.2, z + 5], [-3.2, 80]];
  const c = (dura: number, claves: Claves, texto: string): ClipCorto => ({ dura, pistas: { tu: pista(u(2), claves, 'izq') }, avisos: [mal(texto, 1.4)] });
  return guion({
    g, actores: { tu: Z.auto(AZUL) },
    encuadre: { x: 1.4, z0: -15, z1: 17 }, ancho: 2,
    avisos: [],
    intro: { dura: 3, pistas: { tu: pista(recta(3.2), [[0, [3.2, 40]], [3, [3.2, 13]], [4, [3.2, 9]]]) } },
    resultados: {
      bien: { dura: 6.4, pistas: { tu: pista(u(-12.2), [[0, [3.2, 13]], [2.4, [3.2, -6]], [4.4, [-1.7, -11.8]], [6.4, [-3.2, 2]], [7.4, [-3.2, 9]]], 'izq') }, avisos: [bien('Usas el retorno')] },
      m1: c(5.6, [[0, [3.2, 13]], [3.2, [1.7, 2.4]], [5.6, [-3.2, 7]], [6.6, [-3.2, 12]]], 'No se cruza el camellón'),
      m2: c(4.4, [[0, [3.2, 13]], [2.4, [1.7, 2.4]], [4.4, [-3.2, 8]], [5.4, [-3.2, 14]]], 'No se cruza el camellón'),
      m3: c(3.6, [[0, [3.2, 13]], [2.8, [0, 2]], [20, [0, 2]]], 'No es para autos'),
    },
  });
}

/** M22: salida de vehículos de emergencia. */
export function bomberos(): Mundo {
  const g = via({ centro: 'continua' });
  barrio(g, { hx: 4, semilla: 85, emblema: O.local('BOMBEROS', 14.4, -4, '#c8332b', 2, '#f1e3b8'), ocupa: [-14, 6], despejado: [-12, 13] });
  g.add(Z.losa(Z.poligono([[3.9, -8], [10.6, -8], [10.6, 0], [3.9, 0]]), 0.26, liso('#8b8f92', 1)));
  for (const z of [-8, -4, 0]) g.add(E.caja(6.4, 0.03, 0.18, liso('#f7c400'), 7.2, 0.28, z));
  const r = recta(2);
  const c = (dura: number, claves: Claves, avisos: Aviso[]): ClipCorto => ({ dura, pistas: { tu: pista(r, claves) }, avisos });
  return guion({
    g, actores: { tu: Z.auto(AZUL) },
    encuadre: { x: 4, z0: -11, z1: 19 },
    intro: { dura: 3, pistas: { tu: pista(r, [[0, [2, 46]], [3, [2, 14]], [4, [2, 4]]]) } },
    resultados: {
      bien: c(5.4, [[0, [2, 14]], [1.4, [2, 5]], [5.4, [2, -11]], [6.4, [2, -17]]], [bien('Bajas la velocidad')]),
      m1: c(2.8, [[0, [2, 14]], [2.8, [2, -14]], [3.8, [2, -24]]], [mal('No la reduces', 0.4)]),
      m2: c(2.8, [[0, [2, 14]], [2.8, [2, -14]], [3.8, [2, -24]]], [mal('Pueden salir de pronto', 0.4)]),
      m3: c(2.2, [[0, [2, 14]], [0.8, [2, 5]], [2.2, [2, -16]], [3, [2, -30]]], [mal('Aceleras donde debes frenar', 0.3)]),
    },
  });
}

/** M23: salida de una cochera. */
export function cochera(): Mundo {
  const g = new Group();
  const calle = via({ centro: 'discontinua' });
  barrio(calle, { hx: 4, semilla: 87, sinLado: -1 });
  calle.rotation.y = Math.PI / 2;
  g.add(calle, Z.losa(Z.poligono([[0.3, 3.9], [3.9, 3.9], [3.9, 20], [0.3, 20]]), 0.27, liso('#a7a39a', 1)));
  g.add(Y.casona(-8.4, 14.6, 13, 10, '#e58aa0', Math.PI), Y.casona(12.6, 14.6, 13, 10, '#4d9aa8', Math.PI));
  const actores = { tu: Z.auto(AZUL), persona: Z.persona('#d8464f', '#24405f') };
  actores.persona.scale.setScalar(1.3);
  const sale: P[] = [[2.1, 60], [2.1, 12], [2.1, 8], [2.7, 4.6], [5, 2.4], [9, 2], [60, 2]];
  const p = alEste(5.4);
  const c = (dura: number, tu: Claves, para: number, texto: string): ClipCorto => ({ dura, pistas: { tu: pista(sale, tu, 'der'), persona: pista(p, [[0, [-3.4, 5.4]], [para, [-0.3, 5.4]], [20, [-0.3, 5.4]]]) }, avisos: [mal(texto, 0.8)] });
  return guion({
    g, actores,
    encuadre: { x: 1.6, z0: -5, z1: 15 }, amplio: 6,
    intro: { dura: 2.8, pistas: { tu: quieto(sale, [2.1, 10.6]), persona: pista(p, [[0, [-8, 5.4]], [2.8, [-3.4, 5.4]], [4, [-1.6, 5.4]]]) } },
    resultados: {
      bien: { dura: 7.6, pistas: { tu: pista(sale, [[0, [2.1, 10.6]], [4.4, [2.1, 10.6]], [7.6, [9, 2]], [8.6, [13, 2]]], 'der'), persona: pista(p, [[0, [-3.4, 5.4]], [5, [6.2, 5.4]], [7.6, [11, 5.4]], [8.6, [13, 5.4]]]) }, avisos: [bien('Esperas a que pase', 0.4, 4.4), bien('Sales con el paso libre', 4.6)] },
      m1: c(3.2, [[0, [2.1, 10.6]], [1.6, [2.9, 4.3]], [3.2, [10, 2]], [4.2, [16, 2]]], 1.4, 'Le ganas el paso'),
      m2: c(4.2, [[0, [2.1, 10.6]], [2.4, [2.1, 7.4]], [4.2, [3.4, 3.7]], [5.2, [6, 2.3]]], 1.6, 'La haces detenerse'),
      m3: c(3.4, [[0, [2.1, 10.6]], [2, [2.1, 6]], [20, [2.1, 6]]], 1.6, 'Bloqueas la banqueta'),
    },
  });
}

/** M24: reversa desde un cajón. */
export function reversaCajon(): Mundo {
  const g = via({ centro: 'discontinua', bahia: { z0: -11, z1: 6.6, fondo: 6.4 } });
  barrio(g, { hx: 4, semilla: 89, ocupa: [-17, 12], emblema: O.local('FARMACIA', 15.6, -4, '#8fc7b0') });
  for (let i = 0; i <= 5; i++) g.add(O.pinta(5.6, 0.14, 7.1, -9.8 + i * 3.28));
  const xs = 7.3;
  const actores = { tu: Z.auto(AZUL), a: Z.auto('#e9e6df'), b: Z.auto('#d8464f'), c: Z.auto('#4d9aa8'), otro: Z.auto('#f0b323') };
  const fijo = (z: number) => quieto(alEste(z), [xs, z]);
  // Al recorrerse hacia atrás, el auto sale en reversa y queda mirando al norte.
  const ruta: P[] = [[1.8, 80], [1.8, 12], [1.8, 6], [2, 2], [3.6, -0.8], [5.6, -1.6], [xs, -1.6], [14, -1.6]];
  const o = recta(1.6);
  const c = (dura: number, tu: Claves, para: P, llega: number, texto: string): ClipCorto => ({ dura, pistas: { tu: pista(ruta, tu), otro: pista(o, [[0, [1.6, 19]], [llega, para], [20, para]]) }, avisos: [izq(mal(texto, 0.9, 20, [4.4, 0.3, -5.2]))] });
  return guion({
    g, actores,
    encuadre: { x: 4.2, z0: -10, z1: 21 },
    intro: { dura: 2.8, pistas: { tu: quieto(ruta, [xs, -1.6]), a: fijo(-8.15), b: fijo(-4.9), c: fijo(4.95), otro: pista(o, [[0, [1.6, 40]], [2.8, [1.6, 19]], [3.8, [1.6, 12]]]) } },
    resultados: {
      bien: { dura: 6.4, pistas: { tu: pista(ruta, [[0, [xs, -1.6]], [2.9, [xs, -1.6]], [6.2, [1.8, 6]], [20, [1.8, 6]]]), otro: pista(o, [[0, [1.6, 19]], [2.9, [1.6, -9]], [5.4, [1.6, -36]], [6.4, [1.6, -46]]]) }, avisos: [bien('Esperas a que pase', 0.3, 2.8), bien('Ahora sales', 3.1)] },
      m1: c(3.4, [[0, [xs, -1.6]], [2, [2.6, 0.6]], [20, [2.6, 0.6]]], [1.6, 8.4], 1.8, 'Le cierras el paso'),
      m2: c(4.2, [[0, [xs, -1.6]], [3.4, [3, -0.1]], [20, [3, -0.1]]], [1.6, 7.6], 2.2, 'Lo obligas a frenar'),
      m3: c(3.6, [[0, [xs, -1.6]], [2, [4, -1.1]], [20, [4, -1.1]]], [1.6, 6], 2.2, 'Le estorbas'),
    },
  });
}

/** M25: frenar sin motivo. */
export function frenarDeGolpe(): Mundo {
  const g = via({ centro: 'continua' });
  barrio(g, { hx: 4, semilla: 91, emblema: O.local('TIENDA', 14.6, -2, '#e9b13b'), ocupa: [-11, 6], despejado: [-13, 13] });
  const actores = { tu: Z.auto(AZUL), otro: Z.auto('#f0b323') };
  const r = recta(2);
  const orilla: P[] = [[2, 80], [2, 0], [2, -4], [2.95, -9], [2.95, -13], [2.95, -80]];
  const golpe = (texto: string, dir?: 'ambas', sigue = false): ClipCorto => ({
    dura: 3.8, pistas: {
      tu: pista(r, sigue ? [[0, [2, 9]], [0.9, [2, 1]], [1.9, [2, 0.6]], [3.8, [2, -9]], [4.8, [2, -15]]] : [[0, [2, 9]], [0.9, [2, 1]], [20, [2, 1]]], dir),
      otro: pista(r, [[0, [2, 19]], [1, [2, 9]], [1.7, [2, 5.9]], [20, [2, 5.9]]]),
    }, avisos: [mal(texto, 0.8, 20, [3.6, 0.3, 1])].map((a) => ({ ...a, lado: 'der' as const })),
  });
  return guion({
    g, actores,
    encuadre: { x: 3.6, z0: -10, z1: 21 },
    intro: { dura: 3, pistas: { tu: pista(r, [[0, [2, 36]], [3, [2, 9]], [4, [2, 0]]]), otro: pista(r, [[0, [2, 46]], [3, [2, 19]], [4, [2, 10]]]) } },
    resultados: {
      bien: { dura: 4.8, pistas: { tu: pista(orilla, [[0, [2, 9]], [4.4, [2.95, -11.4]], [20, [2.95, -11.4]]], 'der'), otro: pista([[2, 80], [2, 6], [2, 0], [0.7, -5], [0.7, -80]], [[0, [2, 19]], [4.8, [0.7, -5]], [5.8, [0.7, -9]]]) }, avisos: [bien('Bajas poco a poco')] },
      m1: golpe('Casi te chocan'),
      m2: golpe('Casi te chocan', 'ambas'),
      m3: golpe('Lo sorprendes', undefined, true),
    },
  });
}

/** M26: flechas de carril antes de un cruce. */
export function flechasDeCarril(): Mundo {
  const hx = 5.25;
  const g = via({ hx, cruce: 'cruz', centro: null, carriles: [-1.75, 1.75], unSentido: true });
  barrio(g, { hx, cruce: true, semilla: 93, emblema: E.granMuseo(hx + 10.4, -13.6), ocupa: [-24, -4] });
  for (const z of [11, 19.5]) g.add(flecha(-3.5, z, -1), flecha(0, z, 0), flecha(3.5, z, 1));
  const llega = (x: number, texto: string, ok = false): ClipCorto => ({
    dura: 5, flecha: { actor: 'tu', hasta: [x, -14] },
    pistas: { tu: pista([[0, 80], [0, 28], [x / 2, 23.5], [x, 19], [x, 10], [x, 0], [x, -80]], [[0, [0, 27]], [2.4, [x, 14]], [5, [x, -11]], [6, [x, -20]]]) },
    avisos: [ok ? bien(texto, 1.4) : mal(texto, 1.8)],
  });
  return guion({
    g, actores: { tu: Z.auto(AZUL) },
    encuadre: { x: 0, z0: -7, z1: 30 }, ancho: 2,
    carriles: ([['A', -3.5], ['B', 0], ['C', 3.5]] as const).map(([id, x]) => ({ id, x, z: 15, ancho: 3.2, largo: 14, letra: [x, 15.2] })),
    intro: { dura: 2.8, pistas: { tu: pista(recta(0), [[0, [0, 48]], [2.7, [0, 27]], [20, [0, 27]]]) } },
    resultados: {
      A: llega(-3.5, 'Solo para dar vuelta'),
      B: llega(0, 'Permite seguir de frente', true),
      C: llega(3.5, 'Solo para dar vuelta'),
    },
  });
}

/** M27: otro auto te adelanta. */
export function teAdelantan(): Mundo {
  const g = via({ campo: true, centro: 'discontinua' });
  campo(g, 4, L.piramide(19, -9, 0.62), (x, z) => x > 3 && z > -22 && z < 6);
  const actores = { tu: Z.auto(AZUL), otro: Z.auto('#f0b323') };
  const r = recta(2);
  const o = recta(-1.9);
  const vuelve: P[] = [[-1.9, 80], [-1.9, 0], [-1.9, -6], [0, -10.5], [2, -15], [2, -80]];
  const c = (dura: number, tu: Pista, otro: Claves, texto: string): ClipCorto => ({ dura, pistas: { tu, otro: pista(o, otro) }, avisos: [{ ...mal(texto), lado: 'der' }] });
  return guion({
    g, actores,
    encuadre: { x: 0.8, z0: -14, z1: 17 }, ancho: 2,
    avisos: [dato('Te adelanta', [-1.6, 0.3, 15.6])],
    intro: { dura: 3, pistas: { tu: pista(r, [[0, [2, 26]], [3, [2, 8]], [4, [2, 3]]]), otro: pista([[2, 80], [2, 36], [2, 31], [0, 26], [-1.9, 21], [-1.9, 12], [-1.9, -80]], [[0, [2, 38]], [3, [-1.9, 12.4]], [4, [-1.9, 5]]]) } },
    resultados: {
      bien: { dura: 4.6, pistas: { tu: pista(r, [[0, [2, 8]], [4.6, [2, -3]], [5.6, [2, -6]]]), otro: pista(vuelve, [[0, [-1.9, 12.4]], [4.6, [2, -16]], [5.6, [2, -24]]]) }, avisos: [{ ...bien('Lo dejas terminar'), lado: 'der' }] },
      m1: c(4, pista(r, [[0, [2, 8]], [4, [2, -12]], [5, [2, -19]]]), [[0, [-1.9, 12.4]], [4, [-1.9, -9]], [5, [-1.9, -16]]], 'No lo dejas volver'),
      m2: c(4.4, pista(r, [[0, [2, 8]], [4.4, [2, -11]], [5.4, [2, -16]]]), [[0, [-1.9, 12.4]], [4.4, [-1.9, -9]], [5.4, [-1.9, -14]]], 'Alargas la maniobra'),
      m3: c(4, pista([[2, 80], [2, 8], [2, 5], [0.7, 0], [0.7, -80]], [[0, [2, 8]], [4, [0.7, -8]], [5, [0.7, -12]]]), [[0, [-1.9, 12.4]], [1.8, [-1.9, 6]], [4, [-1.9, 1]], [5, [-1.9, -2]]], 'Le cierras el espacio'),
    },
  });
}

/** M28: lugares junto a una ciclovía. */
export function lugarCiclovia(): Mundo {
  const hx = 7.2;
  const g = via({ hx, centro: 'continua' });
  barrio(g, { hx, semilla: 95, emblema: L.hacienda(hx + 11, -9, 0.7, -0.25), ocupa: [-18, 1] });
  g.add(O.pinta(1.9, 170, 6.1, 0, '#2f9a63'), O.pinta(0.14, 170, 5.08, 0));
  const x = 3.95;
  for (const z0 of [6.4, -1.4]) {
    g.add(O.pinta(2.2, 0.16, x, z0), O.pinta(2.2, 0.16, x, z0 + 6), O.pinta(0.16, 6.16, x - 1.1, z0 + 3), O.pinta(0.16, 6.16, x + 1.1, z0 + 3));
  }
  const lugares = [['A', x, 12.4], ['B', x, 1.6], ['C', x, -6.4], ['D', 6.1, 7.2]] as const;
  const ir = (px: number, z: number, texto: string, ok = false): ClipCorto => ({
    dura: 4.4, pistas: { tu: pista([[1.6, 80], [1.6, z + 11], [1.8, z + 7.4], [px - 0.1, z + 2], [px, z], [px, z - 8], [px, -80]], [[0, [1.6, 23.6]], [3.2, [px, z]], [20, [px, z]]], 'der') }, avisos: [ok ? bien(texto, 3) : mal(texto, 2.8)],
  });
  return guion({
    g, actores: { tu: Z.auto(AZUL) },
    encuadre: { x: 3.4, z0: -12, z1: 26 }, amplio: 6,
    avisos: [dato('Ciclovía', [7.4, 0.3, -1], 'der')],
    carriles: lugares.map(([id, px, z]) => ({ id, x: px, z, ancho: 2, largo: 4.8, letra: [px, z] })),
    intro: { dura: 2.6, pistas: { tu: pista(recta(1.6), [[0, [1.6, 46]], [2.6, [1.6, 23.6]], [3.4, [1.6, 19]]]) } },
    resultados: {
      A: ir(x, 12.4, 'Fuera de las marcas'),
      B: ir(x, 1.6, 'Dentro de las marcas', true),
      C: ir(x, -6.4, 'Aquí no hay lugar marcado'),
      D: ir(6.1, 7, 'Es para ciclistas'),
    },
  });
}

/** M29: luces al seguir de frente. */
export function sinIntermitentes(): Mundo {
  const g = via({ cruce: 'cruz', centro: 'continua' });
  barrio(g, { hx: 4, cruce: true, semilla: 97, emblema: L.catedral(14, -14, 0.74), ocupa: [-24, -4] });
  const actores = { tu: Z.auto(AZUL), otro: Z.auto('#f0b323') };
  const [r, o] = [recta(2), alOeste(-2)];
  const c = (texto: string, luces: Pista['direccional'], desde = 0, ok = false): ClipCorto => {
    const p = pista(r, [[0, [2, 17]], [4.6, [2, -10]], [5.4, [2, -15]]], desde ? undefined : luces);
    return { dura: 4.6, eventos: [[0, () => { p.direccional = desde ? undefined : luces; }], ...(desde ? [[desde, () => { p.direccional = luces; }] as [number, () => void]] : [])], pistas: { tu: p, otro: quieto(o, [9.4, -2]) }, avisos: [ok ? bien(texto) : mal(texto, desde || 0.6)] };
  };
  return guion({
    g, actores,
    encuadre: { x: 3.4, z0: -8, z1: 21 },
    intro: { dura: 3, pistas: { tu: pista(r, [[0, [2, 40]], [3, [2, 17]], [4, [2, 11]]]), otro: quieto(o, [9.4, -2]) } },
    resultados: {
      bien: c('Seguir de frente no se avisa', undefined, 0, true),
      m1: c('No sirven para avisar eso', 'ambas'),
      m2: c('Anuncias una vuelta falsa', 'izq'),
      m3: c('No sirven para avisar eso', 'ambas', 1.1),
    },
  });
}

/** M30: ceda el paso. */
export function cedaElPaso(): Mundo {
  const g = via({ cruce: 'cruz', centro: 'continua' });
  barrio(g, { hx: 4, cruce: true, semilla: 99, amarillo: true, emblema: L.convento(14, -13.5, 0.72), ocupa: [-24, -4] });
  g.add(O.senalCeda(6, 7.6));
  const actores = { tu: Z.auto(AZUL), otro: Z.auto('#f0b323') };
  const [r, o] = [recta(2), alOeste(-2)];
  const c = (dura: number, tu: Claves, otro: Claves, avisos: Aviso[]): ClipCorto => ({ dura, pistas: { tu: pista(r, tu), otro: pista(o, otro) }, avisos });
  const frena = (t: number): Claves => [[0, [15, -2]], [t, [7, -2]], [20, [7, -2]]];
  return guion({
    g, actores,
    encuadre: { x: 5, z0: -8, z1: 21 }, ancho: 12,
    avisos: [dato('Otro auto', [14, 1.5, -0.4])],
    intro: { dura: 3, pistas: { tu: pista(r, [[0, [2, 40]], [3, [2, 17]], [4, [2, 11]]]), otro: pista(o, [[0, [38, -2]], [3, [15, -2]], [4, [9, -2]]]) } },
    resultados: {
      bien: c(6.6, [[0, [2, 17]], [1.8, [2, 9]], [3.4, [2, 9]], [6.6, [2, -14]], [7.4, [2, -22]]], [[0, [15, -2]], [3, [-12, -2]], [4.4, [-30, -2]]], [bien('Lo dejas pasar', 1, 3.4), bien('Ahora sigues tú', 3.6)]),
      m1: c(3.8, [[0, [2, 17]], [3.8, [2, -14]], [4.6, [2, -21]]], frena(1.8), [izq(mal('Debías ceder el paso'))]),
      m2: c(3.2, [[0, [2, 17]], [3.2, [2, -16]], [4, [2, -25]]], frena(1.7), [izq(mal('Debías ceder el paso'))]),
      m3: c(5.4, [[0, [2, 17]], [2.4, [2, 6]], [5.4, [2, -10]], [6.4, [2, -17]]], frena(2.2), [izq(mal('Lo obligas a frenar', 1.8))]),
    },
  });
}
