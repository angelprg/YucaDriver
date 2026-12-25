import type { Mundo, Pista } from '../engine/escenario';
import { Group } from 'three';
import * as E from '../engine/emblemas';
import * as M from '../engine/moviles';
import * as O from '../engine/objetos';
import * as L from '../engine/paisajes';
import * as Z from '../engine/piezas';
import type { P } from '../engine/trayecto';
import { cruce, LUZ } from './calles';
import { AZUL } from './facil';
import { liso } from '../engine/materiales';
import { alEste, alOeste, alSur, barrio, bien, campo, dato, guion, mal, pista, quieto, recta, via, type ClipCorto } from './via';

type Claves = Pista['claves'];
/** Muestra solo el objeto indicado de un grupo de alternativas. */
export const alternar = <K extends string>(os: Record<K, Group[]>) => {
  const todos = Object.values<Group[]>(os).flat();
  const ver = (cual: K | null) => {
    todos.forEach((o) => { o.visible = false; });
    if (cual) os[cual].forEach((o) => { o.visible = true; });
  };
  return Object.assign(ver, { todos });
};
/** Salida desde la acera derecha. */
export const saleDe = (x: number, z = 0): P[] => [[x, z + 30], [x, z], [x - 0.1, z - 4], [2, z - 11], [2, -80]];

/** F13: niña de 3 años. */
export function conNina(): Mundo {
  const g = via({ centro: 'discontinua' });
  barrio(g, { hx: 4, semilla: 41, despejado: [-8, 9], amarillo: true });
  const tu = O.autoAbierto(AZUL);
  const nina = (x: number, z: number, y = 0) => { const n = O.sentado(x, z, '#f3a6bd', 0.72); n.position.y += y; return n; };
  const cinta = E.caja(0.1, 0.62, 0.06, liso('#ff5a1f'), 0.4, 1.2, 0.86);
  cinta.rotation.z = 0.5;
  const conCinta = new Group();
  conCinta.add(nina(0.4, 1.1), cinta);
  const ver = alternar({
    bien: [O.portaInfante(0.4, 1)],
    m1: [O.sentado(0.4, 1.1, '#7fc0a8'), nina(0.36, 0.72, 0.18)],
    m2: [conCinta],
    m3: [O.portaInfante(0.4, -0.05)],
  });
  const fuera = Z.persona('#f3a6bd', '#d8464f', 'pelo');
  fuera.scale.setScalar(0.85);
  const madre = Z.persona('#7fc0a8', '#3b4a63', 'pelo');
  tu.add(...ver.todos);
  const sale = saleDe(2.9);
  const con = (id: 'bien' | 'm1' | 'm2' | 'm3', texto: string): ClipCorto => ({
    dura: 4.8, eventos: [[0.3, () => { ver(id); fuera.visible = false; if (id === 'm1') madre.visible = false; }]],
    pistas: { tu: pista(sale, [[0, [2.9, 0]], [2.9, [2.9, 0]], [4.8, [2, -10]], [5.6, [2, -18]]]) },
    hacia: { x: 2.6, z0: -11, z1: 5 }, avisos: [id === 'bien' ? bien(texto, 0.8) : mal(texto, 0.8)],
  });
  return guion({
    g, actores: { tu, fuera, madre }, amplio: 8,
    encuadre: { x: 3.2, z0: -4.6, z1: 4.6 },
    inicio: () => { ver(null); fuera.visible = madre.visible = true; },
    avisos: [dato('3 años', [5.2, 0.2, 2.4], 'der')],
    intro: { dura: 2.4, pistas: { tu: quieto(sale, [2.9, 0]), fuera: quieto(alOeste(0.9), [4.9, 0.9]), madre: quieto(alOeste(-0.3), [5.3, -0.3]) } },
    resultados: {
      bien: con('bien', 'Silla porta-infante, atrás'),
      m1: con('m1', 'En brazos no va segura'),
      m2: con('m2', 'Falta la silla porta-infante'),
      m3: con('m3', 'La silla va atrás'),
    },
  });
}
/** F14: el agente pide la licencia. */
export function licencia(): Mundo {
  const g = via({ centro: 'continua' });
  barrio(g, { hx: 4, semilla: 43, despejado: [-12, 14], emblema: L.catedral(14, -9, 0.75), ocupa: [-18, 0] });
  const actores = { tu: Z.auto(AZUL), agente: M.agente(), patrulla: M.patrulla() };
  const tarjeta = O.panel('LICENCIA\nDE CONDUCIR', '#ffffff', '#1557b8', 2.1, 1.3);
  g.add(tarjeta);
  const r = recta(2);
  const c = (texto: string, x: number | null): ClipCorto => ({
    dura: 3.6, eventos: x === null ? [] : [[0.5, () => { tarjeta.position.set(x, 3.4, 3.4); tarjeta.visible = true; }]],
    pistas: { tu: quieto(r, [2, 4]) }, avisos: [mal(texto, 0.6)],
  });
  return guion({
    g, actores,
    encuadre: { x: 2.8, z0: -8, z1: 11 },
    inicio: () => { tarjeta.visible = false; },
    avisos: [dato('¿Su licencia?', [5.7, 2.6, 3], 'der')],
    intro: { dura: 3, pistas: { tu: pista(r, [[0, [2, 30]], [2.8, [2, 4]], [20, [2, 4]]]), agente: quieto(alOeste(3), [4.9, 3]), patrulla: quieto(recta(2.9), [2.9, -8]) } },
    resultados: {
      bien: { dura: 4.4, eventos: [[0.5, () => { tarjeta.position.set(2.4, 3, 3.4); tarjeta.visible = true; }], [1.6, () => tarjeta.position.set(4.7, 5, 3.4)]], pistas: { tu: quieto(r, [2, 4]) }, avisos: [bien('Presentas y entregas', 0.6)] },
      m1: c('No la llevas contigo', null),
      m2: c('No la entregas', 1.2),
      m3: c('Te niegas a entregarla', null),
    },
  });
}

/** F15: qué hacer con una botella de vidrio. */
export function basura(): Mundo {
  const hx = 4.8;
  const g = via({ hx, camellon: true });
  barrio(g, { hx, semilla: 45, despejado: [-10, 12] });
  g.add(O.bote(5.7, -5));
  const actores = { tu: Z.auto(AZUL), botella: O.botella() };
  actores.botella.scale.setScalar(1.7);
  const ver = (si: boolean) => () => { actores.botella.visible = si; };
  const r = recta(2.7);
  const orilla: P[] = [[2.7, 80], [2.7, 12], [2.7, 6], [3.7, -0.5], [3.7, -6], [3.7, -80]];
  const tira = (hasta: P, texto: string): ClipCorto => ({
    dura: 4.2, eventos: [[1, ver(true)]],
    pistas: { tu: pista(r, [[0, [2.7, 13]], [4.2, [2.7, -8]], [5, [2.7, -12]]]), botella: pista([[2.7, 7.6], [(2.7 + hasta[0]) / 2, 5.6], hasta], [[0, 0], [1, 0], [1.6, 20], [20, 20]]) },
    avisos: [mal(texto, 1.2)],
  });
  return guion({
    g, actores,
    encuadre: { x: 2.7, z0: -8, z1: 17 },
    inicio: ver(false),
    avisos: [dato('Botella vacía', [3.8, 1, 12], 'der')],
    intro: { dura: 3, pistas: { tu: pista(r, [[0, [2.7, 38]], [3, [2.7, 13]], [4, [2.7, 8]]]), botella: quieto([[2.7, 7], [2.7, 0]], [2.7, 7]) } },
    resultados: {
      bien: { dura: 5.2, eventos: [[2.6, ver(true)], [3.6, ver(false)]], pistas: { tu: pista(orilla, [[0, [2.7, 13]], [2.4, [3.7, -4.6]], [20, [3.7, -4.6]]]), botella: pista([[4.7, -4.8], [5.7, -5]], [[0, 0], [2.6, 0], [3.6, 2]]) }, avisos: [bien('La guardas', 0.3, 2.4), bien('Va al bote de basura', 2.6)] },
      m1: tira([0, 4.4], 'Vidrio en el camellón'),
      m2: tira([4, 3.6], 'Vidrio en la calle'),
      m3: tira([4.5, 5], 'Vidrio en la calle'),
    },
  });
}

/** F16: un ciclista pasa junto a la puerta. */
export function abrirPuerta(): Mundo {
  const g = via({ centro: 'discontinua' });
  barrio(g, { hx: 4, semilla: 47, despejado: [-9, 9], emblema: E.casasCamara(13.6, -7), ocupa: [-15, 1] });
  const tu = Z.auto(AZUL);
  const p = O.portezuela(AZUL);
  tu.add(p.o);
  const [r, bici] = [recta(2.9), recta(1)];
  const actores = { tu, ciclista: M.ciclista('#e9762b'), yo: Z.persona('#f3d35b', '#26303f', 'pelo') };
  const ruta: P[] = [[1, 80], [1, 6], [0.8, 3.6], [-0.7, 0.4], [-0.7, -3], [0.9, -8], [0.9, -80]];
  const baja: P[] = [[1.9, -0.2], [0.9, -0.1], [0.9, 2.8], [2.2, 3.2], [4.8, 3.2]];
  const c = (k: number, texto: string, choca: boolean): ClipCorto => ({
    dura: 4, eventos: [[0.3, () => p.abrir(k)]],
    pistas: { ciclista: choca ? pista(bici, [[0, [1, 7]], [1.2, [1, 2.4]], [20, [1, 2.4]]]) : pista(ruta, [[0, [1, 7]], [1.6, [-0.7, 0.4]], [3.4, [0.9, -8]], [4.4, [0.9, -13]]]) },
    avisos: [mal(texto, 0.5)],
  });
  return guion({
    g, actores,
    encuadre: { x: 1.8, z0: -6, z1: 10 }, amplio: 8,
    inicio: () => { p.abrir(0); actores.yo.visible = false; },
    intro: { dura: 2.8, pistas: { tu: quieto(r, [2.9, 0]), yo: quieto(baja, [1.9, -0.2]), ciclista: pista(bici, [[0, [1, 17]], [2.8, [1, 7]], [3.8, [1, 3.4]]]) } },
    resultados: {
      bien: { dura: 6, eventos: [[2.6, () => { p.abrir(1); actores.yo.visible = true; }], [4.1, () => p.abrir(0)]], pistas: { ciclista: pista(bici, [[0, [1, 7]], [2.4, [1, -6]], [4, [1, -16]]]), yo: pista(baja, [[0, 0], [2.7, 0], [6, 7.6]]) }, avisos: [bien('Esperas a que pase', 0.3, 2.4), bien('Libre: abres', 2.6)] },
      m1: c(1, 'Le cierras el paso', true),
      m2: c(0.5, 'Invades su camino', false),
      m3: c(1, 'La puerta estorba', false),
    },
  });
}

/** F17: carga de gasolina. */
export function gasolina(): Mundo {
  const hx = 4;
  const g = via({ hx, centro: 'continua', bahia: { z0: -9, z1: 11, fondo: 8 } });
  barrio(g, { hx, semilla: 49, ocupa: [-14, 14], emblema: O.local('GASOLINERA', 17.4, -4, '#1f8a4c') });
  const b = O.bomba(8.6, 1.2, -1.7, 1);
  const h = O.humo();
  h.o.position.set(0.55, 0, 2.2);
  const tu = Z.auto(AZUL);
  tu.add(h.o);
  g.add(b.o);
  const entra: P[] = [[2, 80], [2, 20], [2, 14], [4.6, 7], [6, 3], [6, 0], [6, -5], [6, -30]];
  const actores = { tu, persona: Z.persona('#1f8a4c', '#26303f', 'gorra') };
  const motor = (si: boolean) => () => { h.o.visible = si; };
  const manguera = () => { b.manguera.visible = true; };
  const c = (apaga: number | null, texto: string): ClipCorto => ({ dura: 4.4, eventos: [[0.6, manguera], ...(apaga ? [[apaga, motor(false)] as [number, () => void]] : [])], pistas: { tu: quieto(entra, [6, 1]) }, avisos: [mal(texto, 0.7)] });
  return guion({
    g, actores, animar: h.animar,
    encuadre: { x: 6.6, z0: -6, z1: 8 },
    inicio: () => { h.o.visible = true; b.manguera.visible = false; },
    avisos: [dato('Motor encendido', [5.4, 0.2, 4.6], 'izq')],
    intro: { dura: 3, pistas: { tu: pista(entra, [[0, [2, 20]], [2.8, [6, 1]], [20, [6, 1]]]), persona: quieto(alOeste(-1.6), [8.3, -1.6]) } },
    resultados: {
      bien: { dura: 4.4, eventos: [[0.7, motor(false)], [1.9, manguera]], pistas: { tu: quieto(entra, [6, 1]) }, avisos: [bien('Motor apagado', 0.7, 1.9), bien('Ahora sí, cargan', 2)] },
      m1: c(null, 'Motor encendido'),
      m2: c(null, 'Motor encendido'),
      m3: c(2.6, 'Lo apagaste tarde'),
    },
  });
}

/** F18: ciclovía libre junto a una fila de autos. */
export function ciclovia(): Mundo {
  const hx = 6;
  const g = via({ hx, centro: 'continua' });
  barrio(g, { hx, semilla: 51, emblema: E.palacioCanton(hx + 10.4, -7), ocupa: [-16, 1] });
  g.add(O.pinta(1.9, 170, 4.95, 0, '#2f9a63'), O.pinta(0.16, 170, 3.85, 0));
  const actores = { tu: Z.auto(AZUL), a: Z.auto('#e9e6df'), b: Z.auto('#d8464f'), c: Z.auto('#f0b323') };
  const r = recta(1.9);
  const fila = { a: 5.4, b: -0.4, c: -6.2 };
  const lenta = Object.fromEntries(Object.entries(fila).map(([k, z]) => [k, pista(r, [[0, [1.9, z]], [6, [1.9, z - 3]], [7, [1.9, z - 3.4]]])]));
  const va = (x: number, hasta: number, dura: number, texto: string): ClipCorto => ({
    dura, pistas: { tu: pista([[1.9, 80], [1.9, 11.4], [(1.9 + x) / 2, 8.8], [x, 5.6], [x, 0], [x, -80]], [[0, [1.9, 11.4]], [1.6, [x, 6.2]], [dura, [x, hasta]], [dura + 1, [x, hasta - 2]]], 'der'), ...lenta }, avisos: [mal(texto, 1)],
  });
  return guion({
    g, actores,
    encuadre: { x: 3, z0: -10, z1: 15.5 }, amplio: 6,
    avisos: [dato('Ciclovía', [6.2, 0.3, 4], 'der')],
    intro: { dura: 2.8, pistas: { tu: pista(r, [[0, [1.9, 30]], [2.7, [1.9, 11.4]], [20, [1.9, 11.4]]]), ...Object.fromEntries(Object.entries(fila).map(([k, z]) => [k, quieto(r, [1.9, z])])) } },
    resultados: {
      bien: { dura: 5, pistas: { tu: pista(r, [[0, [1.9, 11.4]], [1, [1.9, 11.4]], [5, [1.9, 9]], [7, [1.9, 8.2]]]), ...lenta }, avisos: [bien('Sigues en tu carril')] },
      m1: va(4.95, -12, 4, 'No es para autos'),
      m2: va(4.95, -1, 3.4, 'Tampoco por unos metros'),
      m3: va(4, -6, 4.4, 'Invades la ciclovía'),
    },
  });
}

/** F19: un agente indica detenerse en zona de radar. */
export function radar(): Mundo {
  const hx = 5.25;
  const g = via({ hx, campo: true, centro: null, carriles: [-1.75, 1.75] });
  campo(g, hx, L.piramide(20, -10, 0.62), (x, z) => (x > 5 && z > -22 && z < 14));
  g.add(M.letrero('RADAR', 7.4, 8, { fondo: '#1c4f9c', tinta: '#ffffff', w: 2.8, h: 1.3 }));
  const actores = { tu: Z.auto(AZUL), agente: O.agenteAlto(), patrulla: M.patrulla() };
  const r = recta(3.5);
  const c = (dura: number, claves: Claves, texto: string, de = 0.8): ClipCorto => ({ dura, pistas: { tu: pista([[3.5, 80], [3.5, 12], [2.4, 4], [2.2, -1], [3.2, -8], [3.5, -80]], claves) }, avisos: [mal(texto, de)] });
  return guion({
    g, actores,
    encuadre: { x: 4, z0: -10, z1: 18 },
    avisos: [dato('Te pide detenerte', [6.9, 1.4, 0.8], 'der')],
    intro: { dura: 3, pistas: { tu: pista(r, [[0, [3.5, 42]], [3, [3.5, 14]], [4, [3.5, 8]]]), agente: quieto(alSur(5.6), [5.6, 0]), patrulla: quieto(recta(6.4), [6.4, -7]) } },
    resultados: {
      bien: { dura: 4, pistas: { tu: pista(r, [[0, [3.5, 14]], [2.2, [3.5, 4]], [20, [3.5, 4]]]) }, avisos: [bien('Te detienes donde indica', 1.4)] },
      m1: c(3.6, [[0, [3.5, 14]], [3.6, [3.5, -16]], [4.4, [3.5, -24]]], 'No atendiste la señal'),
      m2: c(5, [[0, [3.5, 14]], [2.6, [2.2, 2]], [5, [3.2, -8]], [6, [3.5, -14]]], 'No te detuviste', 1.4),
      m3: c(3.8, [[0, [3.5, 14]], [3.8, [3.5, -15]], [4.6, [3.5, -22]]], 'Debías parar aquí'),
    },
  });
}

/** F20: aviso con la direccional. */
export function direccional(): Mundo {
  const g = via({ cruce: 'cruz', centro: 'continua' });
  barrio(g, { hx: 4, cruce: true, semilla: 53, emblema: L.convento(14, -13.5, 0.72), ocupa: [-24, -4], amarillo: true });
  const giro: P[] = [[2, 80], [2, 20], [2, 10], [3, 5], [6.4, 2.4], [12, 2], [20, 2], [70, 2]];
  const r = recta(2);
  const actores = { tu: Z.auto(AZUL), otro: Z.auto('#f0b323') };
  const c = (cuando: number | null, texto: string, ok = false): ClipCorto => {
    const p = pista(giro, [[0, [2, 17]], [2.2, [2, 9]], [3.8, [6.4, 2.4]], [5.4, [15, 2]], [6.2, [21, 2]]]);
    return {
      dura: 5.4, flecha: { actor: 'tu', hasta: [16, 2] },
      eventos: [[0, () => { p.direccional = undefined; }], ...(cuando === null ? [] : [[cuando, () => { p.direccional = 'der'; }] as [number, () => void]])],
      pistas: { tu: p, otro: ok ? pista(r, [[0, [2, 27]], [3.6, [2, 15]], [5.4, [2, 8]], [6, [2, 5]]]) : pista(r, [[0, [2, 27]], [2.6, [2, 13.8]], [3.4, [2, 13.2]], [5.4, [2, 9]], [6.4, [2, 5]]]) },
      avisos: ok ? [bien(texto, 0.2, 2.6), bien('Él frena con calma', 2.8, 20, 'otro')] : [mal(texto, 0.5, 2.8), mal('Lo sorprendes', 2.8, 20, 'otro')],
    };
  };
  return guion({
    g, actores,
    encuadre: { x: 3.4, z0: -7, z1: 30 }, amplio: 4,
    intro: { dura: 3, pistas: { tu: pista(giro, [[0, [2, 40]], [3, [2, 17]], [4, [2, 13]]]), otro: pista(r, [[0, [2, 52]], [3, [2, 27]], [4, [2, 21]]]) } },
    resultados: {
      bien: c(0.1, 'Avisas con tiempo', true),
      m1: c(2.5, 'Avisas al girar'),
      m2: c(null, 'Solo frenas'),
      m3: c(null, 'No avisas'),
    },
  });
}

/** F21: posición correcta al estacionarse. */
export function comoEstacionarse(): Mundo {
  const hx = 5;
  const g = via({ hx, centro: 'discontinua' });
  barrio(g, { hx, semilla: 55, emblema: L.hacienda(hx + 11, -9, 0.7, -0.25), ocupa: [-18, 1] });
  const barra = M.medida(0.5, 'x', '#ff2f22');
  barra.position.set(hx - 0.25, 0.4, 2.4);
  g.add(barra);
  const actores = { tu: Z.auto(AZUL), a: Z.auto('#e9e6df'), b: Z.auto('#4d9aa8') };
  const x = hx - 1.05;
  const c = (ruta: P[], en: P, texto: string, ok = false, medir = false): ClipCorto => ({
    dura: 4.6, eventos: medir ? [[3, () => { barra.visible = true; }]] : [],
    pistas: { tu: pista(ruta, [[0, [1.8, 15]], [3.1, en], [20, en]]) }, avisos: [ok ? bien(texto, 3) : mal(texto, 2.8)],
  });
  const alLado = (k: number): P[] => [[1.8, 80], [1.8, 11], [2.2, 7], [k - 0.1, 2.6], [k, 0], [k, -6], [k, -80]];
  return guion({
    g, actores,
    encuadre: { x: 0.6, z0: -9, z1: 19 },
    inicio: () => { barra.visible = false; },
    intro: { dura: 2.8, pistas: { tu: pista(recta(1.8), [[0, [1.8, 38]], [2.8, [1.8, 15]], [3.6, [1.8, 11]]]), a: quieto(recta(x), [x, -7.4]), b: quieto(alSur(-x), [-x, -7.4]) } },
    resultados: {
      bien: c(alLado(x), [x, 0], 'Bien orientado y pegado', true),
      m1: c([[1.8, 80], [1.8, 12], [1, 8], [-x + 0.1, 2.6], [-x, 0], [-x, -6], [-x, -80]], [-x, 0], 'En sentido opuesto'),
      m2: c(alLado(hx - 1.44), [hx - 1.44, 0], 'A medio metro', false, true),
      m3: c([[1.8, 80], [1.8, 11], [1.8, 6], [2.4, 3], [3.4, 1.4], [6, -0.8], [30, -20]], [3.1, 1.8], 'Debe quedar paralelo'),
    },
  });
}

/** F22: cajón para personas con discapacidad. */
export function cajonExclusivo(): Mundo {
  const g = via({ centro: 'continua', bahia: { z0: -9.8, z1: 6.6, fondo: 6.4 } });
  barrio(g, { hx: 4, semilla: 57, ocupa: [-16, 12], emblema: O.local('MERCADO', 15.6, -4, '#e58aa0') });
  const xs = 7.3;
  g.add(O.pinta(5.2, 3, xs - 0.2, -1.6, '#1557b8'), O.simboloAcceso(xs - 0.1, -1.6));
  for (let i = 0; i <= 5; i++) g.add(O.pinta(5.6, 0.14, xs - 0.2, -9.8 + i * 3.28));
  const actores = { tu: Z.auto(AZUL), a: Z.auto('#e9e6df'), b: Z.auto('#d8464f'), c: Z.auto('#f0b323'), d: Z.auto('#4d9aa8') };
  const fijo = (z: number) => quieto(alEste(z), [xs, z]);
  const entra: P[] = [[1.8, 80], [1.8, 10], [1.9, 3], [3.4, -0.6], [5.4, -1.6], [xs, -1.6], [14, -1.6]];
  const usa = (texto: string, inter = false): ClipCorto => ({ dura: 4.8, pistas: { tu: pista(entra, [[0, [1.8, 13]], [3.2, [xs - 0.2, -1.6]], [20, [xs - 0.2, -1.6]]], inter ? 'ambas' : 'der') }, avisos: [{ ...mal(texto, 2.6), lado: 'izq' }] });
  return guion({
    g, actores,
    encuadre: { x: 4.4, z0: -11, z1: 17 },
    intro: { dura: 2.8, pistas: { tu: pista(recta(1.8), [[0, [1.8, 36]], [2.8, [1.8, 13]], [3.6, [1.8, 9]]]), a: fijo(-8.15), b: fijo(-4.9), c: fijo(1.7), d: fijo(4.95) } },
    resultados: {
      bien: { dura: 4, pistas: { tu: pista(recta(1.8), [[0, [1.8, 13]], [4, [1.8, -12]], [5, [1.8, -20]]]) }, avisos: [bien('Buscas otro lugar')] },
      m1: usa('Sin placa ni tarjetón'),
      m2: usa('Las luces no lo permiten', true),
      m3: usa('Sin placa ni tarjetón'),
    },
  });
}

/** F23: cajas dentro del auto. */
export function cajas(): Mundo {
  const g = via({ centro: 'discontinua' });
  barrio(g, { hx: 4, semilla: 59, despejado: [-8, 9], emblema: L.catedral(14, -10, 0.72), ocupa: [-19, -1] });
  const tu = O.autoAbierto(AZUL);
  const p = O.paquete;
  const ver = alternar({
    bien: [p(-0.4, 0.96, 0.85, 0.5), p(0.4, 0.96, 0.85, 0.5, 1), p(0, 0.96, 0.85, 0.36), p(0.4, 0.96, -0.05, 0.42)],
    m1: [-0.5, 0, 0.5].flatMap((x, i) => [0, 1, 2].map((y) => p(x, 0.96 + y * 0.52, 1.15, 0.52, i + y))),
    m2: [0, 1, 2].map((y) => p(0.45, 0.96 + y * 0.56, -0.1, 0.56, y)),
    m3: [p(-0.42, 1, -0.8, 0.62), p(0.2, 1, -0.8, 0.5, 1)],
  });
  tu.add(...ver.todos);
  const suelto = L.piezasUnidas([p(4.9, 0.18, 1.4, 0.65), p(5.6, 0.18, 1.1, 0.7, 1), p(5.1, 0.18, 0.5, 0.6), p(5.2, 0.83, 1.2, 0.55, 1), p(5.7, 0.18, 0.2, 0.55)]);
  g.add(suelto);
  const sale = saleDe(2.9);
  const con = (id: 'bien' | 'm1' | 'm2' | 'm3', texto: string): ClipCorto => ({
    dura: 4.8, eventos: [[0.3, () => { ver(id); suelto.visible = false; }]],
    pistas: { tu: pista(sale, [[0, [2.9, 0]], [2.9, [2.9, 0]], [4.8, [2, -10]], [5.6, [2, -18]]]) },
    hacia: { x: 2.6, z0: -11, z1: 5 }, avisos: [id === 'bien' ? bien(texto, 0.8) : mal(texto, 0.8)],
  });
  return guion({
    g, actores: { tu }, amplio: 8,
    encuadre: { x: 3.4, z0: -4.6, z1: 4.6 },
    inicio: () => { ver(null); suelto.visible = true; },
    intro: { dura: 2.4, pistas: { tu: quieto(sale, [2.9, 0]) } },
    resultados: {
      bien: con('bien', 'Ves en todas direcciones'),
      m1: con('m1', 'No ves hacia atrás'),
      m2: con('m2', 'No ves a la derecha'),
      m3: con('m3', 'No ves al frente'),
    },
  });
}

/** F24: un faro apagado de noche. */
export function faroApagado(): Mundo {
  const g = via({ centro: 'discontinua' });
  barrio(g, { hx: 4, semilla: 61, despejado: [-14, 8] });
  g.add(L.arco(-21, 8));
  const tu = Z.auto(AZUL);
  const luz = (x: number, largo: number) => { const h = M.haz(largo, 1.5, 0.5); h.position.x = x; return h; };
  const [izq, der, alta] = [luz(-0.6, 9), luz(0.6, 9), luz(-0.6, 17)];
  tu.add(izq, der, alta);
  const otro = Z.auto('#e9e6df');
  otro.add(luz(-0.6, 9), luz(0.6, 9));
  const sale = saleDe(2.9, 2);
  const va = (dura: number, texto: string, conAlta = false, sigue = false): ClipCorto => ({
    dura, eventos: conAlta ? [[0.4, () => { alta.visible = true; izq.visible = false; }]] : [],
    pistas: {
      tu: pista(sale, [[0, [2.9, 2]], [sigue ? 1.4 : 0.5, [2.9, 2]], [dura, [2, -9]], [dura + 1, [2, -14]]]),
      ...(sigue ? { otro: pista([[0.6, 80], [0.6, 4], [0.6, -4], [1.9, -11], [1.9, -80]], [[0, [0.6, 26]], [2, [0.6, 0]], [dura, [1.9, -15.5]], [dura + 1, [1.9, -20]]]) } : {}),
    },
    avisos: [mal(texto, 0.6)],
  });
  return guion({
    g, actores: { tu, otro }, ambiente: 'noche',
    encuadre: { x: 2, z0: -12, z1: 8 },
    inicio: () => { izq.visible = true; der.visible = alta.visible = false; },
    avisos: [{ texto: 'Faro apagado', tono: 'rojo', en: [3.9, 0.7, 0], de: 0, a: 0, lado: 'der' }],
    intro: { dura: 2.4, pistas: { tu: quieto(sale, [2.9, 2]), otro: quieto(recta(0.6), [0.6, 40]) } },
    resultados: {
      bien: { dura: 5.4, eventos: [[1.8, () => { der.visible = true; }]], pistas: { tu: pista(sale, [[0, [2.9, 2]], [3, [2.9, 2]], [5.4, [2, -10]], [6.2, [2, -17]]]) }, avisos: [bien('Primero lo arreglas', 0.3, 1.8), bien('Los dos faros encienden', 1.9)] },
      m1: va(4.4, 'Falta un faro'),
      m2: va(3.8, 'Sigue faltando un faro', true),
      m3: va(4.6, 'Necesitas tus dos faros', false, true),
    },
  });
}

/** Persona que sube al auto y conduce; al subir deja de verse. */
export function subeYConduce(yo: Z.Persona, luces?: () => void) {
  const sube: P[] = [[7, 3.4], [5.2, 2.8], [2.8, 3.6], [1.2, 3], [1.2, 0.8]];
  const sale = saleDe(2.7);
  return {
    sube, sale,
    clip: (texto: string, dura = 4.8): ClipCorto => ({
      dura, eventos: [[1.8, () => { yo.visible = false; luces?.(); }]],
      pistas: { tu: pista(sale, [[0, [2.7, 0]], [2.1, [2.7, 0]], [dura, [2, -13]], [dura + 1, [2, -21]]]), yo: pista(sube, [[0, 0], [1.8, 11]]) }, avisos: [mal(texto, 1.9)],
    }),
  };
}

/** F25: por encima del límite de alcohol. */
export function pedirTaxi(): Mundo {
  const g = via({ centro: 'discontinua' });
  barrio(g, { hx: 4, semilla: 63, sinLado: 1 });
  g.add(L.mar(9.5), L.faro(-13.5, -9, 0.75));
  const faros = [M.haz(10, 2.6, 0.36), M.haz(10, 2.6, 0.36)];
  const actores = { tu: Z.auto(AZUL), yo: Z.persona('#f3d35b', '#26303f', 'pelo'), taxi: O.taxi() };
  actores.yo.scale.setScalar(1.35);
  actores.tu.add(faros[0]);
  actores.taxi.add(faros[1]);
  const s = subeYConduce(actores.yo, () => { faros[0].visible = true; });
  const t = recta(1.9);
  return guion({
    g, actores, ambiente: 'noche', amplio: 6,
    encuadre: { x: 3.4, z0: -8, z1: 10 },
    inicio: () => { actores.yo.visible = true; faros[0].visible = false; },
    avisos: [{ texto: 'Sobre el límite', tono: 'rojo', en: [7.6, 0.2, 4.6], de: 0, a: 0, lado: 'der' }],
    intro: { dura: 2.4, avisos: [], pistas: { tu: quieto(s.sale, [2.7, 0]), yo: pista(s.sube, [[0, 0], [20, 0]]), taxi: quieto(t, [1.9, 44]) } },
    resultados: {
      bien: { dura: 6, eventos: [[3.6, () => { actores.yo.visible = false; }]], pistas: { yo: pista([[7, 3.4], [5.4, 6], [3.6, 8.2]], [[0, 0], [1, 0], [3.6, 6]]), taxi: pista([[1.9, 80], [1.9, 14], [1.9, 8.4], [1.4, 6], [0.2, 2.4], [0.2, -5], [1.8, -12], [1.8, -80]], [[0, [1.9, 44]], [2.4, [1.9, 8.4]], [4, [1.9, 8.4]], [6, [0.2, -5]], [7, [1.8, -13]]]) }, avisos: [{ ...bien('Vuelves en taxi', 0.4), en: [4.2, 0.2, 4] }] },
      m1: s.clip('Conduces sobre el límite', 5.6),
      m2: s.clip('El café no baja el alcohol'),
      m3: s.clip('Conduces sobre el límite'),
    },
  });
}

/** F26: sueño en carretera. */
export function sueno(): Mundo {
  const g = via({ campo: true, centro: 'discontinua', bahia: { z0: -12, z1: 8, fondo: 7 } });
  campo(g, 4, L.piramide(22, -12, 0.62), (x, z) => x > 3 && z > -26 && z < 14);
  g.add(M.letrero('PARADOR', 12.6, 4.6, { fondo: '#1557b8', tinta: '#ffffff', w: 3.2, h: 1.3 }), O.pinta(0.14, 18, 4.2, -2), Z.fundir(Z.arbol(12.6, -5, Z.semilla(4), true)));
  const actores = { tu: Z.auto(AZUL) };
  const zzz = O.panel('Zzz', '#17324f', '#ffffff', 1.7, 1);
  zzz.position.set(0, 3, 0);
  actores.tu.add(zzz);
  const r = recta(2);
  const ese: P[] = [[2, 80], [2, 17], [1.4, 11], [-0.6, 4], [2.6, -3], [0.4, -10], [2, -17], [2, -80]];
  const sigue = (dura: number, texto: string): ClipCorto => ({ dura, flecha: { actor: 'tu', hasta: [0.4, -10] }, pistas: { tu: pista(ese, [[0, [2, 15]], [dura, [1, -11.4]], [dura + 1, [2, -17]]]) }, avisos: [mal(texto, 0.8)] });
  const para: P[] = [[2, 80], [2, 15], [2.2, 10], [5.4, 4], [7.6, -1], [7.6, -6], [7.6, -30]];
  return guion({
    g, actores,
    encuadre: { x: 3.6, z0: -11, z1: 19 },
    inicio: () => { zzz.visible = true; },
    intro: { dura: 3, pistas: { tu: pista(r, [[0, [2, 40]], [3, [2, 15]], [4, [2, 9]]]) } },
    resultados: {
      bien: { dura: 5, pistas: { tu: pista(para, [[0, [2, 15]], [3.2, [7.6, -4]], [20, [7.6, -4]]], 'der') }, avisos: [bien('Paras en un lugar seguro', 1, 3.2), bien('Descansas', 3.4)] },
      m1: sigue(4, 'El sueño sigue ahí'),
      m2: sigue(5.4, 'Sigues cabeceando'),
      m3: sigue(4.2, 'Te vence el sueño'),
    },
  });
}

/** F27: luz verde con una persona adulta mayor aún en el cruce. */
export function aunCruza(): Mundo {
  const { g, hx } = cruce(2, 65, (x, z) => E.granMuseo(x + 10.2, -z - 9.2));
  const luz = Z.semaforo(hx + 1.2, -6.2, 5.6);
  luz.luz('verde');
  g.add(luz);
  const actores = { tu: Z.auto(AZUL), persona: O.adultoMayor() };
  const [r, p] = [recta(2.5), alOeste(9)];
  const ahi: P = [3.6, 9];
  const c = (dura: number, tu: Claves, persona: Claves, texto: string, de: number): ClipCorto => ({ dura, pistas: { tu: pista(r, tu), persona: pista(p, persona) }, avisos: [mal(texto, de, dura - 0.9)] });
  return guion({
    g, actores,
    encuadre: { x: 3.4, z0: LUZ, z1: 20 }, amplio: 8,
    avisos: [{ texto: 'Verde', tono: 'verde', en: [4, 4.4, -6], de: 0, a: 0, lado: 'izq' }],
    intro: { dura: 3, pistas: { tu: quieto(r, [2.5, 13.8]), persona: pista(p, [[0, [7, 9]], [3, ahi], [4.2, [2.4, 9]]]) } },
    resultados: {
      bien: { dura: 9, pistas: { tu: pista(r, [[0, [2.5, 13.8]], [6.6, [2.5, 13.8]], [9, [2.5, -6]], [10, [2.5, -14]]]), persona: pista(p, [[0, ahi], [6.4, [-9, 9]], [8, [-11, 9]]]) }, avisos: [bien('Esperas', 0.3, 6.4), bien('Terminó de cruzar', 6.7, 8.2)] },
      m1: c(5, [[0, [2.5, 13.8]], [2, [2.5, 13.8]], [5, [2.5, -8]], [6, [2.5, -16]]], [[0, ahi], [2.6, [-0.4, 9]], [5, [-2.6, 9]]], 'Aún no termina', 2.2),
      m2: c(5.4, [[0, [2.5, 13.8]], [1.8, [2.5, 12.6]], [5.4, [2.5, 0]], [6.4, [2.5, -4]]], [[0, ahi], [2.6, [-0.2, 9]], [5.4, [-3.4, 9]]], 'Debías esperar', 1.6),
      m3: c(3.6, [[0, [2.5, 13.8]], [3.6, [2.5, -9]], [4.4, [2.5, -17]]], [[0, ahi], [0.7, [4.7, 9]], [20, [4.7, 9]]], 'No lo dejaste terminar', 0.5),
    },
  });
}

/** F28: apartar el lugar con objetos. */
export function apartarLugar(): Mundo {
  const g = via({ centro: 'discontinua' });
  barrio(g, { hx: 4, semilla: 67, despejado: [-9, 9] });
  const ver = alternar({ bien: [], m1: [O.cubeta(2.9, -1.6), O.cubeta(2.9, 0), O.cubeta(2.9, 1.6)], m2: [O.silla(2.9, -1.2, 0.2), O.silla(2.9, 1.2, -0.2)], m3: [M.cono(2.9, -1.8), M.cono(2.9, 0), M.cono(2.9, 1.8)] });
  g.add(...ver.todos);
  const actores = { tu: Z.auto(AZUL), a: Z.auto('#e9e6df'), b: Z.auto('#4d9aa8'), otro: Z.auto('#f0b323') };
  const sale = saleDe(2.9);
  const entra: P[] = [[0.8, 80], [0.8, 8], [0.8, 0], [0.8, -80]];
  const se = pista([[2.9, 30], [2.9, 0], [1.9, -1.9], [0.9, -4.6], [0.9, -11], [1.8, -18], [1.8, -80]], [[0, [2.9, 0]], [0.4, [2.9, 0]], [2.6, [0.9, -11]], [4, [1.8, -26]]]);
  const c = (id: 'm1' | 'm2' | 'm3', texto: string): ClipCorto => ({
    dura: 5, eventos: [[1.8, () => ver(id)]], pistas: { tu: se, otro: pista(entra, [[0, [0.8, 34]], [3.6, [0.8, 6.6]], [20, [0.8, 6.6]]]) }, avisos: [{ ...mal(texto, 2, 20, [1.7, 0.4, -0.6]), lado: 'izq' }],
  });
  return guion({
    g, actores, amplio: 6,
    encuadre: { x: 2.2, z0: -9, z1: 11 },
    inicio: () => ver(null),
    intro: { dura: 2.4, pistas: { tu: quieto(sale, [2.9, 0]), a: quieto(recta(2.9), [2.9, 6.6]), b: quieto(recta(2.9), [2.9, -6.8]), otro: quieto(entra, [0.8, 44]) } },
    resultados: {
      bien: { dura: 5, pistas: { tu: se, otro: pista(recta(0.7), [[0, [0.7, 34]], [5, [0.7, 4]], [6, [0.7, -4]]]) }, avisos: [bien('Queda libre para todos', 1.8, 20, 'otro')] },
      m1: c('m1', 'La calle no se aparta'),
      m2: c('m2', 'La calle no se aparta'),
      m3: c('m3', 'Conos sin permiso'),
    },
  });
}

/** F29: daños a un auto estacionado. */
export function golpeEstacionado(): Mundo {
  const g = via({ centro: 'discontinua' });
  barrio(g, { hx: 4, semilla: 69, despejado: [-9, 9], emblema: E.palacioCanton(14.5, -8), ocupa: [-16, 0] });
  const actores = { tu: Z.auto(AZUL), otro: Z.auto('#f0b323'), patrulla: M.patrulla() };
  const [nota, golpe] = [O.panel('Llámame', '#ffffff', '#17191c', 1.3, 0.9), E.caja(0.6, 0.4, 0.1, liso('#5b4a1a', 1), 2.3, 0.75, -0.72)];
  nota.position.set(2.9, 1.9, -3.4);
  g.add(nota, golpe);
  const choque: P[] = [[2, 80], [2, 12], [1.7, 7], [1.5, 1.75], [1.4, -4]];
  const irse = (espera: number, texto: string, conNota = false): ClipCorto => {
    const ruta: P[] = [[1.8, 14], [1.5, 1.75], [0.7, -1], [0, -4], [0, -9], [1.6, -16], [1.8, -80]];
    return { dura: espera + 3, eventos: conNota ? [[0.8, () => { nota.visible = true; }]] : [], pistas: { tu: pista(ruta, [[0, [1.5, 1.75]], [espera, [1.5, 1.75]], [espera + 2.8, [0, -9]], [espera + 3.8, [1.6, -16]]]) }, avisos: [mal(texto, espera + 0.4)] };
  };
  return guion({
    g, actores,
    encuadre: { x: 2.4, z0: -8, z1: 9 },
    inicio: () => { nota.visible = false; golpe.visible = true; },
    avisos: [{ ...dato('Golpe', [4, 0.6, -0.8], 'der') }],
    intro: { dura: 2.6, pistas: { tu: pista(choque, [[0, [2, 24]], [2.2, [1.5, 1.75]], [20, [1.5, 1.75]]]), otro: quieto(recta(2.9), [2.9, -3]), patrulla: quieto(alSur(-2), [-2, -50]) } },
    resultados: {
      bien: { dura: 5.4, pistas: { tu: quieto(choque, [1.5, 1.75]), patrulla: pista(alSur(-2), [[0, [-2, -50]], [4, [-2, 1]], [20, [-2, 1]]]) }, avisos: [bien('Te quedas e informas', 0.3, 3.4), bien('Toman conocimiento', 3.8, 20, 'patrulla')] },
      m1: irse(1.8, 'Dejas una nota y te vas', true),
      m2: irse(0.2, 'Te vas sin informar'),
      m3: irse(0.8, 'Te vas sin informar'),
    },
  });
}
