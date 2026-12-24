import { liso } from '../engine/materiales';
import type { Aviso, Mundo, Pista } from '../engine/escenario';
import * as E from '../engine/emblemas';
import * as M from '../engine/moviles';
import * as L from '../engine/paisajes';
import * as Z from '../engine/piezas';
import type { P } from '../engine/trayecto';
import { cruce, LUZ, materiales } from './calles';
import { AZUL, aVelocidad } from './facil';
import { alEste, alOeste, alSur, barrio, bien, campo, dato, flechaPiso, guion, mal, pista, quieto, recta, via, type ClipCorto } from './via';

type Claves = Pista['claves'];
const izq = (a: Aviso): Aviso => ({ ...a, lado: 'izq' });

/** M03: dos calles iguales sin señales; el otro auto llega por la derecha. */
export function sinSenales(): Mundo {
  const g = via({ cruce: 'cruz', centro: null });
  barrio(g, { hx: 4, cruce: true, semilla: 8 });
  g.add(L.arco(-13, 8));
  const [r, o] = [recta(2), alOeste(-2)];
  const c = (dura: number, tu: Claves, otro: Claves, avisos: Aviso[]): ClipCorto => ({ dura, pistas: { tu: pista(r, tu), otro: pista(o, otro) }, avisos });
  const frena = (t: number): Claves => [[0, [15, -2]], [t, [7, -2]], [20, [7, -2]]];
  return guion({
    g, actores: { tu: Z.auto(AZUL), otro: Z.auto('#f0b323') },
    encuadre: { x: 5, z0: -8, z1: 21 }, ancho: 12,
    avisos: [dato('Otro auto', [14, 1.5, -0.4])],
    intro: { dura: 3, pistas: { tu: pista(r, [[0, [2, 40]], [3, [2, 17]], [4, [2, 11]]]), otro: pista(o, [[0, [38, -2]], [3, [15, -2]], [4, [9, -2]]]) } },
    resultados: {
      ceder: c(6.6, [[0, [2, 17]], [1.6, [2, 10]], [3.4, [2, 10]], [6.6, [2, -14]], [7.4, [2, -22]]], [[0, [15, -2]], [3, [-12, -2]], [4.4, [-30, -2]]], [bien('Cedes a tu derecha', 1, 3.4), bien('Ahora pasas tú', 3.6)]),
      primero: c(3.6, [[0, [2, 17]], [3.6, [2, -14]], [4.4, [2, -22]]], frena(1.8), [mal('Él tenía preferencia')]),
      despacio: c(5.4, [[0, [2, 17]], [2.4, [2, 7]], [5.4, [2, -10]], [6.4, [2, -17]]], frena(2.2), [mal('No le cediste el paso', 1.8)]),
      senas: c(5.4, [[0, [2, 17]], [1.6, [2, 10]], [2.6, [2, 9]], [5.4, [2, -12]], [6.2, [2, -18]]], frena(1.8), [mal('La seña no te da el paso', 1.6)]),
    },
  });
}

/** M04: luz verde y fila detenida del otro lado. */
export function sinEspacio(): Mundo {
  const { g, hx } = cruce(2, 31, (x, z) => E.granMuseo(x + 10.2, -z - 9.2));
  const luz = Z.semaforo(hx + 2.6, -6.2, 8.7);
  luz.luz('verde');
  g.add(luz);
  const [r, v] = [recta(2.5), recta(6)];
  const fila = { f1: [2.5, -7.2], f2: [2.5, -12.6], f3: [6, -7], f4: [6, -12.4] } as Record<string, P>;
  const colores = ['#e9e6df', '#b8432f', '#4d9aa8', '#3b3f45'];
  const actores = { tu: Z.auto(AZUL), cruza: Z.auto('#f0b323'), ...Object.fromEntries(Object.keys(fila).map((k, i) => [k, Z.auto(colores[i])])) };
  const parados = Object.fromEntries(Object.entries(fila).map(([k, p]) => [k, quieto(p[0] === 6 ? v : r, p)]));
  const o = alEste(2);
  const bloqueo = (dura: number, z: number, llega: number, texto: string): ClipCorto => ({
    dura, pistas: { tu: pista(r, [[0, [2.5, 21]], [llega, [2.5, z]], [20, [2.5, z]]]), cruza: pista(o, [[0, [-26, 2]], [llega + 1.2, [-3.4, 2]], [20, [-3.4, 2]]]) }, avisos: [mal(texto, llega - 0.6)],
  });
  return guion({
    g, actores,
    encuadre: { x: 5, z0: LUZ, z1: 25 }, amplio: 6,
    avisos: [{ texto: 'Verde', tono: 'verde', en: [9.9, 4.4, -6], de: 0, a: 0, lado: 'der' }, dato('Fila detenida', [1.1, 1, -9])],
    intro: { dura: 3, pistas: { tu: pista(r, [[0, [2.5, 44]], [3, [2.5, 21]], [4, [2.5, 15]]]), cruza: quieto(o, [-40, 2]), ...parados } },
    resultados: {
      esperar: {
        dura: 7,
        pistas: {
          tu: pista(r, [[0, [2.5, 21]], [1.5, [2.5, 13.8]], [4.6, [2.5, 13.8]], [7, [2.5, -7]], [8, [2.5, -16]]]), cruza: quieto(o, [-40, 2]),
          ...Object.fromEntries(Object.entries(fila).map(([k, p]) => [k, pista(p[0] === 6 ? v : r, [[0, p], [2.6, p], [5, [p[0], p[1] - 16]], [7, [p[0], p[1] - 40]]])])),
        },
        avisos: [bien('Esperas antes del cruce', 1, 4.2), bien('Ya hay espacio', 4.6)],
      },
      verde: bloqueo(4.6, -0.6, 2.2, 'Bloqueas el cruce'),
      dentro: bloqueo(5.4, 1.4, 3, 'Bloqueas el cruce'),
      trasera: bloqueo(5, -1.9, 2.6, 'Tu auto estorba en el cruce'),
    },
  });
}

/** M05: el agente da la espalda, aunque el semáforo esté en verde. */
export function agenteDeEspaldas(): Mundo {
  const { g, hx } = cruce(2, 12, (x, z) => E.palacioCanton(x + 10, -z - 9.3));
  const luz = Z.semaforo(hx + 1.2, -6.2, 6.6);
  luz.luz('verde');
  g.add(luz);
  const [r, o] = [recta(2.5), alOeste(-2)];
  const actores = { tu: Z.auto(AZUL), agente: M.agente(), cruza: Z.auto('#f0b323') };
  const espalda = quieto(recta(0.2), [0.2, 0.6]);
  const pasa = (dura: number, tu: Claves, texto: string, de: number): ClipCorto => ({ dura, pistas: { tu: pista(r, tu), cruza: pista(o, [[0, [30, -2]], [de + 1.2, [7.6, -2]], [20, [7.6, -2]]]) }, avisos: [mal(texto, de, dura - 0.8)] });
  return guion({
    g, actores,
    encuadre: { x: 3.6, z0: LUZ, z1: 21 }, amplio: 8,
    avisos: [{ texto: 'Verde', tono: 'verde', en: [5.2, 4.4, -6], de: 0, a: 0 }, dato('Agente de espaldas', [1.5, 1.2, 0.6], 'der')],
    intro: { dura: 3, pistas: { tu: pista(r, [[0, [2.5, 42]], [3, [2.5, 17]], [4, [2.5, 13]]]), agente: espalda, cruza: quieto(o, [40, -2]) } },
    resultados: {
      obedecer: { dura: 7, pistas: { tu: pista(r, [[0, [2.5, 17]], [1.4, [2.5, 13.8]], [4.6, [2.5, 13.8]], [7, [2.5, -8]], [8, [2.5, -18]]]), agente: pista([[0, 40], [0, 0.6], [0.01, 0.6], [-40, 0.6]], [[0, [0, 0.6]], [20, [0, 0.6]]]), cruza: pista(o, [[0, [30, -2]], [3.4, [-14, -2]], [4.4, [-30, -2]]]) }, avisos: [bien('Obedeces al agente', 1, 4.2), bien('Te da el paso', 4.5)] },
      verde: pasa(3.8, [[0, [2.5, 17]], [3.8, [2.5, -14]], [4.4, [2.5, -20]]], 'No obedeciste al agente', 0.8),
      reducir: pasa(5, [[0, [2.5, 17]], [2.6, [2.5, 7]], [5, [2.5, -9]], [6, [2.5, -16]]], 'No obedeciste al agente', 1.6),
      momento: pasa(5.6, [[0, [2.5, 17]], [1.4, [2.5, 13.8]], [2.4, [2.5, 13.8]], [5.6, [2.5, -11]], [6.4, [2.5, -18]]], 'Seguiste sin su señal', 2.6),
    },
  });
}

/** M06: camioneta lenta y raya continua. */
export function rayaContinua(): Mundo {
  const g = via({ campo: true, centro: 'continua' });
  campo(g, 4, L.hacienda(17, -7, 0.85), (x, z) => x > 6 && z > -17 && z < 1);
  const lenta = pista(recta(2), [[0, [2, 4]], [6, [2, -10]], [7, [2, -12.4]]]);
  const rebase = (x: number, t: number, texto: string): ClipCorto => {
    const ruta: P[] = [[2, 80], [2, 15], [x, 7], [x, 0], [x, -9], [2, -17], [2, -80]];
    return { dura: t + 3.4, flecha: { actor: 'tu', hasta: [2, -19] }, pistas: { tu: pista(ruta, [[0, [2, 15]], [t, [x, 6]], [t + 3, [2, -18]], [t + 4, [2, -27]]]), camioneta: lenta }, avisos: [mal(texto, t)] };
  };
  return guion({
    g, actores: { tu: Z.auto(AZUL), camioneta: M.camioneta() },
    encuadre: { x: 2, z0: -11, z1: 19 },
    avisos: [dato('Va lento', [3.2, 2, 4], 'der')],
    intro: { dura: 3, pistas: { tu: pista(recta(2), [[0, [2, 38]], [3, [2, 15]], [4, [2, 11]]]), camioneta: pista(recta(2), [[0, [2, 11]], [3, [2, 4]], [4, [2, 1.6]]]) } },
    resultados: {
      detras: { dura: 5, pistas: { tu: pista(recta(2), [[0, [2, 15]], [5, [2, 3.4]], [6, [2, 1]]]), camioneta: lenta }, avisos: [bien('Esperas detrás')] },
      nadie: rebase(-2, 1.2, 'Cruzaste la raya continua'),
      medio: rebase(-0.8, 1.4, 'Pisaste la raya continua'),
      lento: rebase(-2.2, 0.9, 'Cruzaste la raya continua'),
    },
  });
}

/** M07: distancia al adelantar a un ciclista, junto al mar. */
export function distanciaCiclista(): Mundo {
  const hx = 5;
  const g = via({ hx });
  barrio(g, { hx, semilla: 14, sinLado: 1 });
  g.add(L.mar(hx + 2.7), L.faro(-hx - 9.5, -9, 0.75));
  const tu = Z.auto(AZUL);
  const xc = 4.2;
  const borde = xc - 0.37;
  const barras = Object.fromEntries(([['d15', 1.5], ['d12', 1.2], ['d10', 1], ['d05', 0.5]] as const).map(([id, d]) => {
    const b = M.medida(d, 'x', id === 'd15' ? '#19b356' : '#ff2f22');
    b.position.set(0.94 + d / 2, 1.5, 0);
    b.visible = false;
    tu.add(b);
    return [id, { b, x: borde - d - 0.94 }];
  }));
  const c = (id: string, texto: string): ClipCorto => {
    const x = barras[id].x;
    const ruta: P[] = [[2.4, 80], [2.4, 12], [x, 6], [x, 0], [x, -9], [2.4, -18], [2.4, -80]];
    return {
      dura: 5, eventos: [[1.5, () => { barras[id].b.visible = true; }], [3.9, () => { barras[id].b.visible = false; }]],
      pistas: { tu: pista(ruta, [[0, [2.4, 12]], [1.7, [x, 3]], [3.7, [x, -4.4]], [5, [x, -11]], [6, [2.4, -18]]]), ciclista: pista(recta(xc), [[0, [xc, 3]], [5, [xc, -6]], [6, [xc, -7.8]]]) },
      avisos: [id === 'd15' ? bien(texto, 1.4) : mal(texto, 1.4)],
      hacia: { x: 2.8, z0: -9, z1: 6 },
    };
  };
  return guion({
    g, actores: { tu, ciclista: M.ciclista('#e9762b') },
    encuadre: { x: 3.4, z0: -7, z1: 16 },
    inicio: () => Object.values(barras).forEach(({ b }) => { b.visible = false; }),
    intro: { dura: 3, pistas: { tu: pista(recta(2.4), [[0, [2.4, 36]], [3, [2.4, 12]], [4, [2.4, 8]]]), ciclista: pista(recta(xc), [[0, [xc, 8.4]], [3, [xc, 3]], [4, [xc, 1.2]]]) } },
    resultados: { d15: c('d15', '1.5 m: distancia mínima'), d12: c('d12', '1.2 m: muy cerca'), d10: c('d10', '1 m: muy cerca'), d05: c('d05', '0.5 m: muy cerca') },
  });
}

/** M08: vuelta a la izquierda con autos de frente. */
export function izquierdaDobleSentido(): Mundo {
  const g = via({ cruce: 'cruz', centro: 'continua' });
  barrio(g, { hx: 4, cruce: true, semilla: 16, emblema: L.catedral(14, -14, 0.75), ocupa: [-23, -4] });
  const fin: P[] = [[-7, -2], [-14, -2], [-70, -2]];
  const giro: P[] = [[2, 80], [2, 20], [2, 6], [1.3, 1.6], [-1.6, -1.5], ...fin];
  const o = alSur(-2);
  const c = (dura: number, tu: Claves, a: Claves, b: Claves, avisos: Aviso[]): ClipCorto => ({ dura, flecha: { actor: 'tu', hasta: [-13, -2] }, pistas: { tu: pista(giro, tu, 'izq'), a: pista(o, a), b: pista(o, b) }, avisos });
  return guion({
    g, actores: { tu: Z.auto(AZUL), a: Z.auto('#f0b323'), b: Z.auto('#d8464f') },
    encuadre: { x: 0, z0: -21, z1: 17 }, amplio: 6, ancho: 4,
    intro: { dura: 3, pistas: { tu: pista(giro, [[0, [2, 34]], [3, [2, 13]], [4, [2, 9]]], 'izq'), a: pista(o, [[0, [-2, -34]], [3, [-2, -9]], [4, [-2, -3]]]), b: pista(o, [[0, [-2, -46]], [3, [-2, -19]], [4, [-2, -13]]]) } },
    resultados: {
      esperar: c(6.8, [[0, [2, 13]], [1.5, [2, 6]], [4, [2, 6]], [6.4, [-10, -2]], [7.4, [-20, -2]]], [[0, [-2, -9]], [2.4, [-2, 18]], [4, [-2, 38]]], [[0, [-2, -19]], [3.8, [-2, 18]], [5, [-2, 32]]], [bien('Cedes a los de frente', 1, 3.8), bien('Libre: gira', 4)]),
      antes: c(3.8, [[0, [2, 13]], [1.8, [-1.6, -1.5]], [3.4, [-14, -2]], [4, [-20, -2]]], [[0, [-2, -9]], [0.9, [-2, -6.2]], [20, [-2, -6.2]]], [[0, [-2, -19]], [1.8, [-2, -12]], [20, [-2, -12]]], [mal('Les cortas el paso', 0.7)]),
      entre: c(5.2, [[0, [2, 13]], [1.4, [2, 6]], [3, [-1.6, -1.5]], [4.6, [-14, -2]], [5.4, [-20, -2]]], [[0, [-2, -9]], [1.8, [-2, 14]], [4, [-2, 40]]], [[0, [-2, -19]], [2.2, [-2, -6.4]], [20, [-2, -6.4]]], [mal('Lo hiciste frenar', 2)]),
      avanzar: c(6, [[0, [2, 13]], [1.6, [2, 6]], [3, [1.3, 1.6]], [3.8, [0.8, 0.8]], [5.6, [-9, -2]], [6.4, [-16, -2]]], [[0, [-2, -9]], [1.6, [-2, -5.6]], [20, [-2, -5.6]]], [[0, [-2, -19]], [2.2, [-2, -11.4]], [20, [-2, -11.4]]], [mal('Los obligas a parar', 1.6)]),
    },
  });
}

/** M09: alto antes de la vía del tren. */
export function ferrocarril(): Mundo {
  const g = via({ campo: true, centro: 'continua' });
  campo(g, 4, L.hacienda(17, -15, 0.8), (x, z) => Math.abs(z) < 4 || (x > 6 && z < 0 && z > -25) || (Math.abs(x) < 9 && z > 0 && z < 12));
  const [balasto, durmiente, riel] = [liso('#a39a88', 1), liso('#6b5138', 0.95), liso('#5f666c', 0.35, 0.8)];
  for (const s of [-1, 1]) {
    g.add(E.caja(70, 0.16, 3.4, balasto, s * 39, 0.1, 0), E.caja(150, 0.12, 0.14, riel, 0, 0.24, s * 0.75));
    const d = new Set<number>();
    for (let x = 5; x < 40; x += 1.2) d.add(s * x);
    const grupo = L.piezasUnidas([...d].map((x) => E.caja(0.34, 0.08, 2.5, durmiente, x, 0.2, 0)));
    g.add(grupo);
  }
  g.add(M.cruzFerrocarril(5.8, 6.2));
  const [r, via_] = [recta(2), alOeste(0)];
  const tren = pista(via_, [[0, [40, 0]], [6, [-66, 0]], [7, [-70, 0]]]);
  const barras = Object.fromEntries(([['d5', 5], ['d4', 4], ['d2', 2]] as const).map(([id, d]) => {
    const b = M.medida(d, 'z', id === 'd5' ? '#19b356' : '#ff2f22');
    b.position.set(3.4, 0.25, 0.82 + d / 2);
    b.visible = false;
    g.add(b);
    return [id, b];
  }));
  const c = (id: string, d: number, texto: string): ClipCorto => {
    const z = 0.82 + d + 2.2;
    return { dura: 6.6, eventos: [[1.6, () => { barras[id].visible = true; }]], pistas: { tu: pista(r, [[0, [2, 17]], [1.8, [2, z]], [20, [2, z]]]), tren }, avisos: [id === 'd5' ? bien(texto, 1.6) : mal(texto, 1.6)] };
  };
  return guion({
    g, actores: { tu: Z.auto(AZUL), tren: M.tren() },
    encuadre: { x: 2.6, z0: -7, z1: 21 },
    inicio: () => Object.values(barras).forEach((b) => { b.visible = false; }),
    intro: { dura: 3, pistas: { tu: pista(r, [[0, [2, 42]], [3, [2, 17]], [4, [2, 11]]]), tren: quieto(via_, [69, 0]) } },
    resultados: {
      d5: c('d5', 5, 'Alto a 5 m del riel'),
      d4: c('d4', 4, 'Falta un metro'),
      d2: c('d2', 2, 'Muy cerca del riel'),
      no: { dura: 5.4, pistas: { tu: pista(r, [[0, [2, 17]], [2, [2, 7]], [5, [2, -13]], [6, [2, -20]]]), tren: quieto(via_, [69, 0]) }, avisos: [mal('No hiciste alto', 1.2)] },
    },
  });
}

/** M10: un ciclista cruza por el paso de la ciclovía. */
export function ciclovia(): Mundo {
  const hx = 6;
  const g = via({ hx, cruce: 'cruz', centro: 'continua' });
  barrio(g, { hx, cruce: true, semilla: 18, emblema: E.casasCamara(hx + 9.6, -13), ocupa: [-22, -4], despejado: [4, 20] });
  const m = materiales();
  const verde = liso('#2f9a63', 0.85);
  for (const s of [-1, 1]) g.add(Z.continua(m, 4.9, s * 41, 1.9, 66, verde), Z.continua(m, 3.75, s * 41, 0.16, 66));
  for (let z = -7; z <= 7.1; z += 1.4) g.add(Z.continua(m, 4.9, z, 1.9, 0.75, verde), Z.continua(m, 3.85, z, 0.22, 0.75), Z.continua(m, 5.95, z, 0.22, 0.75));
  const bicicleta = M.ciclista('#e9762b');
  bicicleta.scale.setScalar(1.6);
  const giro: P[] = [[2, 80], [2, 20], [2, 10], [2.8, 5.4], [6, 2.6], [11, 2], [18, 2], [70, 2]];
  const bici = alSur(4.9);
  const ahi: P = [4.9, -3];
  const frena = (t: number) => pista(bici, [[0, ahi], [t, [4.9, -1.1]], [20, [4.9, -1.1]]]);
  const c = (dura: number, tu: Claves, ciclista: Pista, avisos: Aviso[]): ClipCorto => ({ dura, flecha: { actor: 'tu', hasta: [16, 2] }, pistas: { tu: pista(giro, tu, 'der'), ciclista }, avisos });
  return guion({
    g, actores: { tu: Z.auto(AZUL), ciclista: bicicleta },
    encuadre: { x: 4.6, z0: -8, z1: 18 },
    intro: { dura: 3, pistas: { tu: pista(giro, [[0, [2, 36]], [3, [2, 14]], [4, [2, 10]]], 'der'), ciclista: pista(bici, [[0, [4.9, -13]], [3, ahi], [4, [4.9, 0.4]]]) } },
    resultados: {
      ceder: c(6.6, [[0, [2, 14]], [1.3, [2, 9]], [3.8, [2, 9]], [6.4, [14, 2]], [7.4, [24, 2]]], pista(bici, [[0, ahi], [4.4, [4.9, 15]], [6, [4.9, 21]]]), [bien('Cedes el paso', 1, 3.6), bien('Libre: gira', 3.9)]),
      antes: c(3.8, [[0, [2, 14]], [1.7, [6, 2.6]], [3.4, [16, 2]], [4, [22, 2]]], frena(0.6), [mal('Le cortas el paso', 0.7)]),
      reducir: c(5, [[0, [2, 14]], [2.6, [6, 2.6]], [4.8, [15, 2]], [5.6, [20, 2]]], frena(0.8), [mal('Él debía pasar primero', 1.2)]),
      avanzar: c(5.8, [[0, [2, 14]], [1.6, [2, 8.6]], [3.2, [3.8, 4]], [5.4, [14, 2]], [6.2, [20, 2]]], frena(1), [mal('Lo obligas a parar', 1.6)]),
    },
  });
}

/** M11: velocidad en avenida con camellón. */
export function avenida(): Mundo {
  const hx = 7.75;
  const g = via({ hx, camellon: true, carriles: [-4.25, 4.25] });
  barrio(g, { hx, semilla: 19, emblema: E.palacioCanton(hx + 9.5, -4), ocupa: [-13, 4] });
  const r = recta(6);
  return guion({
    g, actores: { tu: Z.auto(AZUL) },
    encuadre: { x: 6, z0: -13, z1: 23 },
    intro: { dura: 2.6, pistas: { tu: pista(r, [[0, [6, 50]], [2.6, [6, 19]], [3.4, [6, 9]]]) } },
    resultados: aVelocidad(r, [6, 19], [6, -23], 42, { v55: [55, true], v70: [70, false], v75: [75, false], v85: [85, false] }),
  });
}

/** M12: vuelta a la izquierda entre calles de un solo sentido. */
export function izquierdaUnSentido(): Mundo {
  const hx = 5.25;
  const g = via({ hx, cruce: 'cruz', centro: null, carriles: [-1.75, 1.75], transversal: 'un-sentido', unSentido: true });
  barrio(g, { hx, cruce: true, semilla: 21, amarillo: true, emblema: L.convento(hx + 10.5, -13.5, 0.72), ocupa: [-24, -4] });
  for (const x of [-3.5, 0, 3.5]) g.add(flechaPiso(x, 25), flechaPiso(x, -11));
  for (const x of [-11, 11]) for (const z of [-2, 2]) g.add(flechaPiso(x, z, Math.PI / 2));
  const fin: P[] = [[-8, 1.8], [-14, 1.9], [-70, 1.9]];
  const rutas: Record<string, P[]> = {
    A: [[0, 80], [0, 24], [-3.5, 17], [-3.5, 9], [-4, 5.4], ...fin],
    B: [[0, 80], [0, 24], [0, 12], [-0.4, 8], [-3, 3.6], ...fin],
    C: [[0, 80], [0, 24], [3.5, 17], [3.5, 11], [2.6, 7], [-2, 3], ...fin],
  };
  const o = recta(-3.5);
  const va = (id: string, en: P): Pista => pista(rutas[id], [[0, [0, 24]], [2.8, en], [4.4, [-14, 1.9]], [5.2, [-22, 1.9]]], 'izq');
  const cierra = (id: string, en: P): ClipCorto => ({ dura: 4.6, flecha: { actor: 'tu', hasta: [-14, 1.9] }, pistas: { tu: va(id, en), otro: pista(o, [[0, [-3.5, 34]], [2.7, [-3.5, 9.4]], [20, [-3.5, 9.4]]]) }, avisos: [mal('Le cierras el paso', 2)] });
  return guion({
    g, actores: { tu: Z.auto(AZUL), otro: Z.auto('#f0b323') },
    encuadre: { x: -0.6, z0: -7, z1: 28 }, amplio: 6,
    carriles: (['A', 'B', 'C'] as const).map((id, i) => ({ id, x: -3.5 + i * 3.5, z: 14, ancho: 3.1, largo: 11, letra: [-3.5 + i * 3.5, 13] })),
    intro: { dura: 2.6, pistas: { tu: pista(recta(0), [[0, [0, 46]], [2.6, [0, 24]], [3.4, [0, 19]]]), otro: quieto(o, [-3.5, 50]) } },
    resultados: {
      A: { dura: 4.6, flecha: { actor: 'tu', hasta: [-14, 1.9] }, pistas: { tu: va('A', [-4, 5.4]), otro: pista(o, [[0, [-3.5, 40]], [4.6, [-3.5, 18]], [5.6, [-3.5, 13]]]) }, avisos: [izq(bien('Carril izquierdo', 0.8, 2.8)), izq(bien('Giras sin cruzarte', 2.9))] },
      B: cierra('B', [-3, 3.6]),
      C: cierra('C', [-2, 3]),
    },
  });
}
