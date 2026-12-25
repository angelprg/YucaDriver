import { Group } from 'three';
import * as E from '../engine/emblemas';
import type { Aviso, Mundo, Pista } from '../engine/escenario';
import { liso } from '../engine/materiales';
import * as M from '../engine/moviles';
import * as O from '../engine/objetos';
import * as L from '../engine/paisajes';
import * as Z from '../engine/piezas';
import type { P } from '../engine/trayecto';
import { cruce, LUZ, materiales } from './calles';
import { AZUL } from './facil';
import { alternar, saleDe, subeYConduce } from './mas-facil';
import { alOeste, alSur, barrio, bien, campo, dato, guion, mal, pista, quieto, recta, via, type ClipCorto } from './via';

type Claves = Pista['claves'];
const izq = (a: Aviso): Aviso => ({ ...a, lado: 'izq' });
const der = (a: Aviso): Aviso => ({ ...a, lado: 'der' });

/** D14: horario del permiso para aprender. */
export function permisoAprender(): Mundo {
  const g = via({ centro: 'discontinua' });
  barrio(g, { hx: 4, semilla: 101, despejado: [-8, 9], emblema: L.catedral(14, -10, 0.72), ocupa: [-19, -1] });
  // El asiento de quien conduce ya trae a una persona de amarillo: tú.
  const tu = O.autoAbierto(AZUL);
  const instructor = O.sentado(0.4, 0.05, '#e4572e');
  const [alVolante, yo] = [O.sentado(-0.4, 0.02, '#e4572e', 1.06), O.sentado(0.4, 0.05, '#f3d35b')];
  tu.add(instructor, alVolante, yo);
  const cambia = (si: boolean) => { instructor.visible = !si; alVolante.visible = yo.visible = si; };
  const hora = O.panel('18:30', '#17191c', '#ffb52e', 2, 1);
  hora.position.set(0.3, 1.8, 2.6);
  g.add(hora);
  const sale = saleDe(2.9);
  const con = (texto: string, si = false): ClipCorto => ({
    dura: 4.6, eventos: [[0.4, () => cambia(si)]],
    pistas: { tu: pista(sale, [[0, [2.9, 0]], [2, [2.9, 0]], [4.6, [2, -11]], [5.4, [2, -19]]]) },
    hacia: { x: 2.6, z0: -11, z1: 5 }, avisos: [si ? bien(texto, 0.6) : mal(texto, 0.6)],
  });
  return guion({
    g, actores: { tu }, amplio: 8,
    encuadre: { x: 2.6, z0: -4.6, z1: 4.8 },
    inicio: () => cambia(false),
    avisos: [dato('Instructor', [4.4, 1.4, 0.2], 'der')],
    intro: { dura: 2.4, pistas: { tu: quieto(sale, [2.9, 0]) } },
    resultados: {
      bien: con('Conduce tu instructor', true),
      m1: con('Fuera de tu horario'),
      m2: con('Fuera de tu horario'),
      m3: con('Fuera de tu horario'),
    },
  });
}

/** D15: entrar a un estacionamiento atravesando la ciclovía. */
export function atravesarCiclovia(): Mundo {
  const hx = 6;
  const g = via({ hx, centro: 'continua', bahia: { z0: -6, z1: 1, fondo: 16 } });
  barrio(g, { hx, semilla: 103, ocupa: [-20, 14], emblema: M.letrero('E', 9, 4.2, { fondo: '#1557b8', tinta: '#ffffff', w: 2, h: 2 }) });
  g.add(O.pinta(1.9, 170, 4.95, 0, '#2f9a63'), O.pinta(0.16, 170, 3.85, 0));
  const actores = { tu: Z.auto(AZUL), ciclista: M.ciclista('#e9762b') };
  const entra: P[] = [[1.9, 80], [1.9, 6], [2, 2.6], [3, -0.4], [5.2, -2.3], [9, -2.6], [30, -2.6]];
  const b = recta(4.95);
  const c = (dura: number, tu: Claves, bici: Claves, avisos: Aviso[]): ClipCorto => ({ dura, pistas: { tu: pista(entra, tu, 'der'), ciclista: pista(b, bici) }, avisos });
  const frena = (z: number, t = 1.8): Claves => [[0, [4.95, 13]], [t, [4.95, z]], [20, [4.95, z]]];
  return guion({
    g, actores,
    encuadre: { x: 5, z0: -10, z1: 18 },
    avisos: [dato('Ciclovía', [6.2, 0.3, 8.4], 'der')],
    intro: { dura: 3, pistas: { tu: pista(entra, [[0, [1.9, 30]], [2.8, [1.9, 8]], [20, [1.9, 8]]], 'der'), ciclista: pista(b, [[0, [4.95, 27]], [3, [4.95, 13]], [4, [4.95, 9]]]) } },
    resultados: {
      bien: c(6.4, [[0, [1.9, 8]], [1, [1.9, 6]], [3.4, [1.9, 6]], [6, [10, -2.6]], [7, [13, -2.6]]], [[0, [4.95, 13]], [3.6, [4.95, -6]], [6.4, [4.95, -21]], [7.4, [4.95, -26]]], [bien('Pasa el ciclista', 0.6, 3.4), bien('Ahora entras', 3.6)]),
      m1: c(4, [[0, [1.9, 8]], [2.6, [5.2, -2.3]], [4, [11, -2.6]], [5, [16, -2.6]]], frena(3), [mal('Avisar no te da el paso')]),
      m2: c(3.2, [[0, [1.9, 8]], [1.7, [5.2, -2.3]], [3.2, [13, -2.6]], [4, [18, -2.6]]], frena(3.4, 1.6), [mal('Le cierras el paso')]),
      m3: c(3.8, [[0, [1.9, 8]], [2.2, [4.6, -1.9]], [20, [4.6, -1.9]]], frena(2.6, 2), [izq(mal('Bloqueas la ciclovía'))]),
    },
  });
}

/** D16: isleta pintada entre los carriles y la salida. */
export function isletaPintada(): Mundo {
  const hx = 5.25;
  const g = via({ hx, campo: true, centro: null, carriles: [-1.75, 1.75] });
  const m = materiales();
  campo(g, hx, L.hacienda(-18, -10, 0.7, 0.35), (x, z) => (x > 0 && z > -40) || (x < 0 && z > -22 && z < 3));
  const h = 0.17;
  g.add(Z.losa(Z.poligono([[4.7, 88], [4.7, -11], [9.4, -7.5], [40, -31], [40, -24], [13.4, -3], [10, 3], [8.9, 9], [8.9, 88]]), h, m.asfalto));
  const pintado = new Group();
  pintado.position.y = h - 0.01;
  pintado.add(Z.discontinua(m, [5.25, 10], [5.25, 80], 0.18));
  // Isleta: contorno y rayas diagonales.
  const orilla = (z: number) => (z > 4 ? 5.35 + (10 - z) * 0.13 : z > -3 ? 6.13 + (4 - z) * 0.4 : 8.93 + (-3 - z) * 0.1);
  const raya = (a: P, b: P, w: number) => {
    const [dx, dz] = [b[0] - a[0], b[1] - a[1]];
    const r = O.pinta(w, Math.hypot(dx, dz), 0, 0);
    r.position.set((a[0] + b[0]) / 2, 0.035, (a[1] + b[1]) / 2);
    r.rotation.y = Math.atan2(dx, dz);
    return r;
  };
  pintado.add(raya([5.15, 10], [5.15, -9.5], 0.2));
  for (let z = 10; z > -6; z -= 2) pintado.add(raya([orilla(z), z], [orilla(z - 2), z - 2], 0.2));
  for (let z = 7.4; z > -6; z -= 1.7) pintado.add(raya([5.2, z - 0.5 - (orilla(z) - 5.2) * 0.4], [orilla(z), z], 0.42));
  g.add(pintado);
  const s = M.letrero('SALIDA', 12.8, 8, { fondo: '#0d7a45', tinta: '#ffffff', w: 3.2, h: 1.5, alto: 2.8 });
  g.add(s);
  const sale: P[] = [[7.1, 80], [7.1, 10], [7.6, 4], [10.4, -3], [20, -12.5], [40, -28]];
  const cruza = (z: number, dura: number, texto: string): ClipCorto => ({
    dura, flecha: { actor: 'tu', hasta: [3.5, -12] },
    pistas: { tu: pista([[7.1, 80], [7.1, z + 5], [6.8, z + 2.6], [4, z - 4], [3.5, z - 7], [3.5, -80]], [[0, [7.1, 17]], [dura, [3.5, -10]], [dura + 1, [3.5, -16]]], 'izq') }, avisos: [izq(mal(texto, 1))],
  });
  return guion({
    g, actores: { tu: Z.auto(AZUL) },
    encuadre: { x: 5.8, z0: -11, z1: 22 }, amplio: 6,
    intro: { dura: 3, pistas: { tu: pista(sale, [[0, [7.1, 46]], [3, [7.1, 17]], [4, [7.1, 9]]]) } },
    resultados: {
      bien: { dura: 4.4, pistas: { tu: pista(sale, [[0, [7.1, 17]], [4.4, [16, -8.6]], [5.4, [22, -14]]]) }, avisos: [izq(bien('Tomas la salida'))] },
      m1: cruza(3, 3.8, 'No se pisa la isleta'),
      m2: cruza(3, 4.4, 'No se pisa la isleta'),
      m3: cruza(9, 3.8, 'Tampoco la punta'),
    },
  });
}

/** D17: tres carriles y dos sentidos. */
export function tresCarriles(): Mundo {
  const hx = 5.25;
  const g = via({ hx, centro: null, carriles: [] });
  const m = materiales();
  barrio(g, { hx, semilla: 107, emblema: E.palacioCanton(hx + 10.4, -9), ocupa: [-18, -1] });
  for (const x of [-1.75, 1.75]) {
    const d = Z.discontinua(m, [x, -80], [x, 80], 0.2);
    d.traverse((o) => { if ('material' in o) o.material = m.amarillo; });
    g.add(d);
  }
  for (const z of [17, 1]) {
    const baja = O.flechaVuelta(0, 0, 0);
    baja.position.set(-3.5, 0, z);
    baja.rotation.y = Math.PI;
    g.add(baja, O.flechaVuelta(3.5, z, 0));
  }
  const actores = { tu: Z.auto(AZUL), otro: Z.auto('#f0b323') };
  const o = alSur(-3.5);
  const va = (x: number, texto: string, ok = false): ClipCorto => ({
    dura: 4.4, flecha: { actor: 'tu', hasta: [x, x < -2 ? 4 : -9] },
    pistas: {
      tu: pista([[3.5, 80], [3.5, 25], [(3.5 + x) / 2, 19.5], [x, 14], [x, 8], [x, -80]], x < -2 ? [[0, [3.5, 25]], [2.8, [x, 9]], [20, [x, 9]]] : [[0, [3.5, 25]], [4.4, [x, -8]], [5.4, [x, -15]]]),
      otro: pista(o, x < -2 ? [[0, [-3.5, -13]], [2.8, [-3.5, 2.6]], [20, [-3.5, 2.6]]] : [[0, [-3.5, -13]], [4.4, [-3.5, 18]], [5.4, [-3.5, 26]]]),
    },
    avisos: [ok ? bien(texto, 0.8) : mal(texto, 1.6)],
  });
  return guion({
    g, actores,
    encuadre: { x: 0, z0: -11, z1: 28 }, amplio: 6,
    carriles: ([['A', -3.5], ['B', 0], ['C', 3.5]] as const).map(([id, x]) => ({ id, x, z: 9, ancho: 3.2, largo: 11, letra: [x, 9] })),
    intro: { dura: 2.8, pistas: { tu: pista(recta(3.5), [[0, [3.5, 46]], [2.7, [3.5, 25]], [20, [3.5, 25]]]), otro: pista(o, [[0, [-3.5, -34]], [2.8, [-3.5, -13]], [3.6, [-3.5, -8]]]) } },
    resultados: {
      A: va(-3.5, 'Es del sentido contrario'),
      B: va(0, 'No lo necesitas'),
      C: va(3.5, 'Tu carril es el derecho', true),
    },
  });
}

/** D18: bajar una pendiente con el motor. */
export function pendiente(): Mundo {
  const g = via({ campo: true, centro: 'continua' });
  campo(g, 4, L.piramide(19, -10, 0.62), (x, z) => x > 3 && z > -24 && z < 14);
  g.add(M.letrero('PENDIENTE\nLARGA', 6.8, 5.4, { fondo: '#f2c01d', tinta: '#17191c', w: 3, h: 1.9 }));
  const tu = Z.auto(AZUL);
  const p = { bien: O.panel('2.ª', '#127a3f', '#ffffff', 1.6, 1.1), n: O.panel('NEUTRAL', '#d3202a', '#ffffff', 2.8, 1), e: O.panel('EMBRAGUE', '#d3202a', '#ffffff', 3, 1) };
  for (const o of Object.values(p)) o.position.set(0, 2.7, -0.4);
  tu.add(...Object.values(p));
  const ver = alternar({ bien: [p.bien], n: [p.n], e: [p.e] });
  const r = recta(2);
  const baja = (id: 'bien' | 'n' | 'e', claves: Claves, aviso: Aviso): ClipCorto => ({ dura: claves[claves.length - 2][0], eventos: [[0.2, () => ver(id)]], pistas: { tu: pista(r, claves) }, avisos: [aviso] });
  return guion({
    g, actores: { tu },
    encuadre: { x: 2.8, z0: -11, z1: 19 },
    inicio: () => ver(null),
    intro: { dura: 3, pistas: { tu: pista(r, [[0, [2, 42]], [3, [2, 15]], [4, [2, 7]]]) } },
    resultados: {
      bien: baja('bien', [[0, [2, 15]], [5, [2, -9]], [6, [2, -14]]], bien('El motor te frena', 0.8)),
      m1: baja('n', [[0, [2, 15]], [1.4, [2, 6]], [3, [2, -12]], [4, [2, -26]]], mal('El auto se acelera solo', 0.6)),
      m2: baja('e', [[0, [2, 15]], [1.6, [2, 6]], [3.6, [2, -10]], [4.6, [2, -20]]], mal('Desconectas el motor', 0.6)),
      m3: baja('n', [[0, [2, 15]], [1.2, [2, 6]], [2.2, [2, 1]], [3.6, [2, -12]], [4.6, [2, -24]]], mal('Los frenos se calientan', 0.6)),
    },
  });
}

/** D19: vuelta en U junto a una curva sin visibilidad. */
export function vueltaEnCurva(): Mundo {
  const g = new Group();
  const m = materiales();
  const [cx, cz] = [16, -2];
  const arco = (r: number, n = 14): P[] => Array.from({ length: n + 1 }, (_, i) => {
    const a = (i / n) * (Math.PI / 2);
    return [cx - r * Math.cos(a), cz - r * Math.sin(a)];
  });
  g.add(Z.suelo(m));
  const verde = (ps: P[], y: number, mat: Parameters<typeof Z.losa>[2]) => g.add(Z.losa(Z.poligono(ps), y, mat));
  const fuera = (k: number): P[] => [[-88, 88], [-4 - k, 88], [-4 - k, cz], ...arco(20 + k), [88, cz - 20 - k], [88, -88], [-88, -88]];
  const dentro = (k: number): P[] => [[4 + k, 88], [4 + k, cz], ...arco(12 - k), [88, cz - 12 + k], [88, 88]];
  const arena = liso('#c9b48a', 1);
  verde(fuera(0), 0.05, arena);
  verde(dentro(0), 0.05, arena);
  verde(fuera(1.5), 0.14, m.pasto);
  verde(dentro(1.5), 0.14, m.pasto);
  verde([[-0.12, 88], [-0.12, cz], ...arco(16.12), [88, cz - 16.12], [88, cz - 15.88], ...arco(15.88).reverse(), [0.12, cz], [0.12, 88]], 0.03, m.amarillo);
  const rnd = Z.semilla(12);
  for (const [x, z] of [[8.4, 4], [8.6, -1], [10.6, -5.6], [14, -7.6], [13, -1.6], [18.6, -8.6], [13, 5], [-7, 14], [-8, -4], [-3, -22]]) g.add(Z.fundir(Z.arbol(x, z, rnd, x < 0)));
  g.add(M.letrero('CURVA', 6.4, 12.4, { fondo: '#f2c01d', tinta: '#17191c', w: 2.8, h: 1.3 }));
  const actores = { tu: Z.auto(AZUL), otro: Z.auto('#f0b323') };
  const u: P[] = [[2, 80], [2, 9], [1.9, 5.4], [1.2, 3.4], [0, 2.8], [-1.2, 3.4], [-1.9, 5.4], [-2, 9], [-2, 80]];
  const viene: P[] = [[80, -20], [cx, -20], ...arco(18, 6).reverse().slice(1), [-2, 4], [-2, 80]];
  const sigue: P[] = [[2, 80], [2, 6], ...arco(14, 6), [30, -16], [80, -16]];
  const frena = (z: number, t: number): Claves => [[0, [30, -20]], [t, [-2, z]], [20, [-2, z]]];
  const c = (claves: Claves, texto: string, z: number, t: number, dir: Pista['direccional'] = 'izq', dura = 3.4): ClipCorto => ({ dura, pistas: { tu: pista(u, claves, dir), otro: pista(viene, frena(z, t)) }, avisos: [mal(texto, 1.4)] });
  return guion({
    g, actores,
    encuadre: { x: 3.4, z0: -14, z1: 19 }, amplio: 6,
    avisos: [dato('No se ve quién viene', [10.6, 3, -7], 'izq')],
    intro: { dura: 3, pistas: { tu: pista(u, [[0, [2, 40]], [2.9, [2, 13]], [20, [2, 13]]]), otro: quieto(viene, [70, -20]) } },
    resultados: {
      bien: { dura: 4.6, pistas: { tu: pista(sigue, [[0, [2, 13]], [4.6, [12, -15.4]], [5.6, [20, -16]]]), otro: quieto(viene, [70, -20]) }, avisos: [bien('Buscas un mejor lugar')] },
      m1: c([[0, [2, 13]], [1.9, [0, 2.8]], [3.4, [-2, 9]], [4.4, [-2, 15]]], 'Aparece de pronto', -0.6, 2.6),
      m2: c([[0, [2, 13]], [2.2, [0, 2.8]], [4, [-2, 9]], [5, [-2, 14]]], 'Las luces no te hacen ver', -0.6, 2.6, 'ambas', 4),
      m3: c([[0, [2, 13]], [2.2, [0.6, 3]], [20, [0.6, 3]]], 'Quedas atravesado', -2.6, 2.6),
    },
  });
}

/** D20: adelantar antes de un cruce. */
export function antesDelCruce(): Mundo {
  const g = via({ cruce: 'cruz', centro: 'discontinua' });
  barrio(g, { hx: 4, cruce: true, semilla: 109, amarillo: true, emblema: L.convento(14, -13.5, 0.72), ocupa: [-24, -4] });
  const barra = M.medida(10, 'z', '#ff2f22');
  barra.position.set(4.6, 0.5, 9);
  g.add(barra);
  const actores = { tu: Z.auto(AZUL), otro: Z.auto('#e9e6df') };
  const r = recta(2);
  const pasa: P[] = [[2, 80], [2, 18], [1.5, 15.4], [-1.4, 11], [-1.9, 8], [-1.9, 1], [-1.4, -4], [1.6, -10], [2, -13], [2, -80]];
  const c = (dura: number, texto: string): ClipCorto => ({
    dura, flecha: { actor: 'tu', hasta: [-1.9, -2] },
    pistas: { tu: pista(pasa, [[0, [2, 16.4]], [dura, [-1.9, 0]], [dura + 1, [-1.4, -4.4]]], 'izq'), otro: pista(r, [[0, [2, 9]], [dura, [2, 4]], [dura + 1, [2, 2]]]) }, avisos: [izq(mal(texto, 0.9))],
  });
  return guion({
    g, actores,
    encuadre: { x: 2.4, z0: -8, z1: 21 },
    avisos: [dato('10 m', [5.4, 0.5, 9], 'der')],
    intro: { dura: 3, pistas: { tu: pista(r, [[0, [2, 38]], [3, [2, 16.4]], [4, [2, 14]]]), otro: pista(r, [[0, [2, 24]], [3, [2, 9]], [4, [2, 6]]]) } },
    resultados: {
      bien: {
        dura: 7, hacia: { x: 1.4, z0: -34, z1: -6 },
        pistas: {
          tu: pista([[2, 80], [2, 0], [2, -5], [1.4, -7], [-1.5, -11.4], [-1.9, -14], [-1.9, -24], [-1.4, -27], [1.6, -33], [2, -36], [2, -80]], [[0, [2, 16.4]], [3.6, [2, -1.4]], [7, [1, -31.6]], [8, [2, -40]]], 'izq'),
          otro: pista(r, [[0, [2, 9]], [7, [2, -23.4]], [8, [2, -28]]]),
        }, avisos: [bien('Esperas a pasar el cruce', 0.4, 3.4), izq(bien('Ahora sí lo adelantas', 3.9))],
      },
      m1: c(3.2, 'Demasiado cerca del cruce'),
      m2: c(3.2, 'Junto al cruce no se puede'),
      m3: c(3.6, 'Junto al cruce no se puede'),
    },
  });
}

/** D21: distancia de la señal de advertencia en ciudad. */
export function senalEnCiudad(): Mundo {
  const g = via({ centro: 'discontinua' });
  barrio(g, { hx: 4, semilla: 111, emblema: E.casasCamara(13.6, -13), ocupa: [-21, -5], despejado: [-20, 24] });
  const base = -11.8;
  const lugares = [['A', 30], ['B', 20], ['C', 10], ['D', 3]] as const;
  const t = M.triangulo(0, 0);
  const caja = new Group();
  caja.add(t);
  caja.scale.setScalar(1.5);
  g.add(caja);
  const actores = { tu: Z.auto(AZUL), yo: Z.persona('#f3d35b', '#26303f', 'pelo'), otro: Z.auto('#f0b323') };
  const en = (d: number, texto: string, ok = false): ClipCorto => {
    const z = base + d;
    const gira = Math.max(base + 5.5, z - (ok ? 1 : 0));
    const ruta: P[] = [[2, 90], [2, gira + 9], [1.7, gira + 6.5], [-1.4, gira], [-1.8, gira - 3], [-1.8, -90]];
    return {
      dura: 4.8, eventos: [[0.4, () => { caja.position.set(2.9, 0.02, z); caja.visible = true; }]],
      pistas: { tu: quieto(recta(2.9), [2.9, base - 2.2]), yo: quieto(alSur(5), [5, base + 1]), otro: pista(ruta, ok ? [[0, [2, 52]], [4.8, [-1.8, base - 1]], [5.8, [-1.8, base - 9]]] : [[0, [2, 52]], [2.6, [2, gira + 9]], [4.8, [-1.8, base - 1]], [5.8, [-1.8, base - 9]]]) },
      avisos: [der(ok ? bien(texto, 0.6, 20, [4.2, 0.4, z]) : mal(texto, 0.6, 20, [4.2, 0.4, z]))],
    };
  };
  return guion({
    g, actores,
    encuadre: { x: 1.6, z0: -18, z1: 23 }, amplio: 5,
    inicio: () => { caja.visible = false; },
    avisos: [],
    carriles: lugares.map(([id, d]) => ({ id, x: 2.9, z: base + d, ancho: 1.9, largo: 2.6, letra: [2.9, base + d] })),
    intro: { dura: 2.6, pistas: { tu: quieto(recta(2.9), [2.9, base - 2.2]), yo: quieto(alSur(5), [5, base + 1]), otro: quieto(recta(2), [2, 70]) } },
    resultados: { A: en(30, 'A 30 metros', true), B: en(20, 'Faltan 10 metros'), C: en(10, 'Faltan 20 metros'), D: en(3, 'Faltan 27 metros') },
  });
}

/** D22: costados permitidos según la orientación de la calle. */
export function orientacion(): Mundo {
  const g = via({ cruce: 'cruz', centro: 'continua' });
  barrio(g, { hx: 4, cruce: true, semilla: 113, emblema: L.catedral(14, -14.6, 0.74), ocupa: [-24, -4] });
  const rosa = O.rosaDeLosVientos(0, 0);
  rosa.position.set(-6.7, 0.4, 9.2);
  rosa.scale.setScalar(1.15);
  g.add(rosa);
  const tu = Z.auto(AZUL);
  const desde: P[] = [[2, 80], [2, 18]];
  const l = 2.95;
  const ruta = (...ps: P[]): P[] => [...desde, ...ps];
  const c = (ps: P[], en: P, texto: string, ok: boolean, dura = 5.4, dir?: Pista['direccional'], antes: Claves = []): ClipCorto => ({ dura, pistas: { tu: pista(ruta(...ps), [[0, [2, 18]], ...antes, [dura - 1.2, en], [20, en]], dir) }, avisos: [ok ? bien(texto, dura - 1.4) : mal(texto, dura - 1.4)] });
  return guion({
    g, actores: { tu },
    encuadre: { x: 0.2, z0: -16, z1: 21 }, amplio: 5, ancho: 13,
    carriles: ([['A', -10.6, -l], ['B', -l, 12], ['C', l, -11.6], ['D', 10.6, l]] as const).map(([id, x, z]) => ({ id, x, z, ancho: id === 'A' || id === 'D' ? 5 : 1.9, largo: id === 'A' || id === 'D' ? 1.9 : 5, letra: [x, z] })),
    intro: { dura: 2.6, pistas: { tu: pista(recta(2), [[0, [2, 40]], [2.6, [2, 18]], [3.4, [2, 14]]]) } },
    resultados: {
      A: c([[2, 5], [1.4, 0.6], [-1.6, -1.7], [-5, -2], [-7.4, -2.5], [-10.6, -l], [-13, -l], [-60, -l]], [-10.6, -l], 'Costado norte', false, 5.4, 'izq'),
      B: c([[2, -22], [1.4, -26], [0, -27], [-1.4, -26], [-1.8, -22], [-1.9, 4], [-2.5, 7.6], [-l, 12], [-l, 15], [-l, 60]], [-l, 12], 'Costado poniente', false, 7),
      C: c([[2, -4], [2.4, -7.4], [l, -11.6], [l, -14], [l, -60]], [l, -11.6], 'Costado oriente', true, 5, 'der'),
      D: c([[2, 8], [2.6, 4.6], [4.8, 2.4], [7, 2.3], [10.6, l], [13, l], [60, l]], [10.6, l], 'Costado sur', true, 4.8, 'der'),
    },
  });
}

/** D23: carga que sobresale. */
export function tablones(): Mundo {
  const g = via({ centro: 'discontinua' });
  barrio(g, { hx: 4, semilla: 115, despejado: [-9, 10], emblema: L.hacienda(15, -10, 0.7, -0.25), ocupa: [-19, 0] });
  const tu = O.camionetaTablones();
  const actores = { tu, otro: Z.auto('#f0b323') };
  const sale = saleDe(2.9);
  const con = (texto: string, ind: boolean, n: number, ok = false): ClipCorto => ({
    dura: 5.2, eventos: [[0.4, () => tu.poner(ind, n)]],
    pistas: { tu: pista(sale, [[0, [2.9, 0]], [3, [2.9, 0]], [5.2, [2, -10]], [6, [2, -17]]]), otro: quieto(recta(2), [2, 50]) },
    hacia: { x: 2.6, z0: -10, z1: 7 }, avisos: [{ ...(ok ? bien(texto, 0.8) : mal(texto, 0.8)), en: [2.9, 0.2, 6.6] }],
  });
  return guion({
    g, actores, amplio: 8,
    encuadre: { x: 2.6, z0: -4.6, z1: 7.4 },
    inicio: () => tu.poner(false, 0),
    avisos: [dato('Salen 1 m', [4.2, 0.6, 3.4], 'der')],
    intro: { dura: 2.4, pistas: { tu: quieto(sale, [2.9, 0]), otro: quieto(recta(2), [2, 50]) } },
    resultados: {
      bien: con('Indicador y dos banderolas', true, 2, true),
      m1: con('Falta casi todo', false, 1),
      m2: con('Faltan las banderolas', true, 0),
      m3: con('Nada lo señala', false, 0),
    },
  });
}

/** D24: el desvío de obra manda sobre la luz verde. */
export function desvio(): Mundo {
  const { g, hx } = cruce(2, 117, (x, z) => E.casasCamara(x + 9.8, -z - 9.4), false, true);
  const luz = Z.semaforo(hx + 2.6, -6.2, 8.7);
  luz.luz('verde');
  g.add(luz);
  g.add(M.letrero('DESVÍO  ⮕', hx + 2.7, 12.4, { fondo: '#f28c1e', tinta: '#17191c', w: 4.2, h: 2, alto: 2.8 }));
  g.add(O.barrera(2.6, -8.8, 3), O.barrera(6, -8.8, 3), M.escombro(4.4, -11.2), M.cono(1.6, -7), M.cono(7, -7));
  const x = 5.9;
  const r = recta(x);
  const gira: P[] = [[x, 80], [x, 10], [x + 0.2, 6.6], [7.6, 3.4], [10.6, 2.1], [16, 2], [70, 2]];
  const c = (dura: number, texto: string): ClipCorto => ({ dura, pistas: { tu: pista(r, [[0, [x, 16]], [dura - 0.8, [x, -4.6]], [20, [x, -4.6]]]) }, avisos: [izq(mal(texto, 0.8, dura - 1.4))] });
  return guion({
    g, actores: { tu: Z.auto(AZUL) },
    encuadre: { x: 5.4, z0: LUZ, z1: 20 }, amplio: 8,
    avisos: [{ texto: 'Verde', tono: 'verde', en: [9.7, 4.4, -6], de: 0, a: 0, lado: 'der' }],
    intro: { dura: 3, pistas: { tu: pista(r, [[0, [x, 40]], [2.9, [x, 16]], [20, [x, 16]]]) } },
    resultados: {
      bien: { dura: 4.6, pistas: { tu: pista(gira, [[0, [x, 16]], [4.4, [18, 2]], [5.4, [26, 2]]], 'der') }, flecha: { actor: 'tu', hasta: [18, 2] }, avisos: [izq(bien('Sigues el desvío', 0.4, 2.6))] },
      m1: c(3.4, 'El desvío manda'),
      m2: c(3.4, 'El desvío manda'),
      m3: c(4.6, 'El desvío manda'),
    },
  });
}

/** D25: señal del banderero. */
export function senalBanderero(): Mundo {
  const g = via({ centro: 'discontinua' });
  barrio(g, { hx: 4, semilla: 119, despejado: [-14, 13] });
  g.add(L.arco(-22, 8), O.barrera(2.1, -5.2, 3), M.escombro(2.2, -8), M.cono(0.5, -4.4), M.cono(0.5, -7), M.cono(0.5, -9.6), M.letrero('OBRA', 5.9, 8.6, { fondo: '#f28c1e', tinta: '#17191c', w: 2.6, h: 1.3 }));
  const b = O.banderero();
  const actores = { tu: Z.auto(AZUL), banderero: b };
  const rodea: P[] = [[2, 80], [2, 9], [1.6, 6], [-1.2, 0.6], [-1.8, -3], [-1.8, -11], [-1.8, -80]];
  const s = alSur(4.7);
  const pasa = (dura: number, texto: string): ClipCorto => ({ dura, pistas: { tu: pista(rodea, [[0, [2, 14]], [dura, [-1.8, -11]], [dura + 1, [-1.8, -16]]]), banderero: quieto(s, [4.7, 0]) }, avisos: [mal(texto, 0.8)] });
  return guion({
    g, actores,
    encuadre: { x: 2, z0: -11, z1: 18 },
    inicio: () => b.siga(false),
    intro: { dura: 3, pistas: { tu: pista(rodea, [[0, [2, 38]], [3, [2, 14]], [4, [2, 9.4]]]), banderero: quieto(s, [4.7, 0]) } },
    resultados: {
      bien: { dura: 6.6, eventos: [[3.6, () => b.siga(true)]], pistas: { tu: pista(rodea, [[0, [2, 14]], [1.6, [2, 8]], [4, [2, 8]], [6.6, [-1.8, -8]], [7.6, [-1.8, -14]]]), banderero: quieto(s, [4.7, 0]) }, avisos: [bien('Haces alto', 1, 3.8), bien('Te da el paso', 4.1)] },
      m1: pasa(5, 'Su señal pide alto'),
      m2: pasa(3.6, 'No te daba el paso'),
      m3: pasa(3.8, 'Debías esperar su señal'),
    },
  });
}

/** D26: medicamento que causa sueño. */
export function medicamento(): Mundo {
  const g = via({ centro: 'discontinua' });
  barrio(g, { hx: 4, semilla: 121, emblema: O.local('FARMACIA', 15.6, -4, '#8fc7b0'), ocupa: [-14, 9] });
  const actores = { tu: Z.auto(AZUL), yo: Z.persona('#f3d35b', '#26303f', 'pelo'), otra: Z.persona('#7fc0a8', '#3b4a63', 'pelo') };
  actores.yo.scale.setScalar(1.35);
  actores.otra.scale.setScalar(1.35);
  const s = subeYConduce(actores.yo);
  const lejos = quieto(alOeste(-3.4), [6.2, -3.4]);
  const con = (texto: string, dura?: number): ClipCorto => { const c = s.clip(texto, dura); return { ...c, pistas: { ...c.pistas, otra: lejos } }; };
  return guion({
    g, actores, amplio: 6,
    encuadre: { x: 3.4, z0: -8, z1: 10 },
    inicio: () => { actores.yo.visible = actores.otra.visible = true; },
    avisos: [{ texto: 'Mareo y sueño', tono: 'rojo', en: [7.4, 0.2, 4.6], de: 0, a: 0, lado: 'der' }],
    intro: { dura: 2.4, avisos: [], pistas: { tu: quieto(s.sale, [2.7, 0]), yo: pista(s.sube, [[0, 0], [20, 0]]), otra: lejos } },
    resultados: {
      bien: {
        dura: 6, eventos: [[1.9, () => { actores.yo.visible = false; }], [2.5, () => { actores.otra.visible = false; }]],
        pistas: { tu: pista(s.sale, [[0, [2.7, 0]], [3, [2.7, 0]], [6, [2, -13]], [7, [2, -20]]]), yo: pista([[7, 3.4], [5.4, 1.6], [4.2, 0.4]], [[0, 0], [1.8, 4]]), otra: pista([[6.2, -3.4], [2.8, -3.6], [1.2, -2.6], [1.2, -0.6]], [[0, 0], [2.4, 7.6]]) },
        avisos: [bien('Maneja otra persona', 2.6)],
      },
      m1: con('La receta no te autoriza'),
      m2: con('Conduces afectado', 5.8),
      m3: con('El café no lo resuelve'),
    },
  });
}

/** D27: retirar el auto cuando lo dispone el agente. */
export function retirarAuto(): Mundo {
  const hx = 6;
  const g = via({ hx, centro: 'continua' });
  barrio(g, { hx, semilla: 123, emblema: E.palacioCanton(hx + 10.4, -9), ocupa: [-18, -1], despejado: [-12, 12] });
  const actores = { tu: Z.auto(AZUL), otro: Z.auto('#d8464f'), agente: M.agente(), f1: Z.auto('#f0b323'), f2: Z.auto('#e9e6df') };
  const r = recta(1.9);
  const orilla: P[] = [[1.9, 80], [1.9, 2], [2.4, -0.4], [4.4, -4.4], [4.85, -7], [4.85, -80]];
  const agente = quieto(alOeste(2), [7, 2]);
  const choque = [1.9, 1.4] as P;
  const fila = (z1: number, z2: number): Record<string, Pista> => ({ f1: pista(r, [[0, [1.9, 24]], [2.4, [1.9, z1]], [20, [1.9, z1]]]), f2: pista(r, [[0, [1.9, 31]], [3, [1.9, z2]], [20, [1.9, z2]]]) });
  const queda = (texto: string, dir?: 'ambas'): ClipCorto => ({ dura: 4.4, pistas: { tu: pista(r, [[0, choque], [20, choque]], dir), otro: quieto(r, [1.9, -3.1]), agente, ...fila(8, 14) }, avisos: [izq(mal(texto, 1.2))] });
  return guion({
    g, actores,
    encuadre: { x: 3, z0: -11, z1: 17 },
    avisos: [dato('Retire su auto', [8.4, 2, 2.6], 'der')],
    intro: { dura: 2.6, pistas: { tu: quieto(r, choque), otro: quieto(r, [1.9, -3.1]), agente, f1: quieto(r, [1.9, 40]), f2: quieto(r, [1.9, 47]) } },
    resultados: {
      bien: { dura: 6.4, pistas: { tu: pista(orilla, [[0, choque], [0.4, choque], [3.4, [4.85, -9.6]], [20, [4.85, -9.6]]], 'der'), otro: pista([[1.9, 80], [1.9, -3.1], [2.2, -5], [4.5, -11], [4.85, -14], [4.85, -80]], [[0, [1.9, -3.1]], [0.4, [1.9, -3.1]], [3.6, [4.85, -15.6]], [20, [4.85, -15.6]]]), agente, f1: pista(r, [[0, [1.9, 24]], [2.4, [1.9, 13]], [6.4, [1.9, -7]], [7.4, [1.9, -12]]]), f2: pista(r, [[0, [1.9, 31]], [2.6, [1.9, 20]], [6.4, [1.9, 1]], [7.4, [1.9, -4]]]) }, avisos: [der(bien('Liberas la calle', 0.6))] },
      m1: queda('Sigues estorbando'),
      m2: queda('El acuerdo no es requisito'),
      m3: queda('Las luces no bastan', 'ambas'),
    },
  });
}

/** D28: licencia suspendida. */
export function licenciaSuspendida(): Mundo {
  const g = via({ centro: 'discontinua' });
  barrio(g, { hx: 4, semilla: 125, despejado: [-9, 10], emblema: L.catedral(14.4, -12, 0.7), ocupa: [-20, -3] });
  g.add(M.letrero('PARADERO', 6.2, 7.6, { fondo: '#1557b8', tinta: '#ffffff', w: 2.8, h: 1.1 }));
  const actores = { tu: Z.auto(AZUL), yo: Z.persona('#f3d35b', '#26303f', 'pelo'), bus: O.autobus() };
  actores.yo.scale.setScalar(1.35);
  const s = subeYConduce(actores.yo);
  const b: P[] = [[1.6, 90], [1.6, 20], [1.6, 9], [1.2, 5], [-0.6, -2], [-0.8, -5], [-0.6, -9], [1.4, -17], [1.6, -90]];
  return guion({
    g, actores, amplio: 6,
    encuadre: { x: 3.2, z0: -8, z1: 13 },
    inicio: () => { actores.yo.visible = true; },
    avisos: [{ texto: 'Licencia suspendida', tono: 'rojo', en: [7.4, 0.2, 5], de: 0, a: 0, lado: 'der' }],
    intro: { dura: 2.4, avisos: [], pistas: { tu: quieto(s.sale, [2.7, 0]), yo: pista(s.sube, [[0, 0], [20, 0]]), bus: quieto(b, [1.6, 60]) } },
    resultados: {
      bien: { dura: 6.6, eventos: [[3.6, () => { actores.yo.visible = false; }]], pistas: { yo: pista([[7, 3.4], [5.4, 6], [3.6, 8.4]], [[0, 0], [1.2, 0], [3.6, 5.6]]), bus: pista(b, [[0, [1.6, 60]], [2.8, [1.6, 10.6]], [4, [1.6, 10.6]], [6.6, [-0.8, -4]], [7.6, [0, -11]]]) }, avisos: [{ ...bien('Vas en autobús', 1), en: [4.4, 0.2, 3] }] },
      m1: s.clip('Sigue suspendida'),
      m2: s.clip('Importa tu licencia'),
      m3: s.clip('Sigue suspendida'),
    },
  });
}

/** D29: seguir a una ambulancia. */
export function trasAmbulancia(): Mundo {
  const hx = 6;
  const g = via({ hx, centro: 'continua' });
  barrio(g, { hx, semilla: 127, emblema: E.granMuseo(hx + 9.6, -9), ocupa: [-19, 0] });
  const amb = M.ambulancia();
  const actores = { tu: Z.auto(AZUL), amb, a: Z.auto('#e9e6df'), b: Z.auto('#d8464f'), c: Z.auto('#f0b323') };
  const orillados = { a: quieto(recta(4.8), [4.8, 7]), b: quieto(recta(4.8), [4.8, 0.4]), c: quieto(recta(4.8), [4.8, -6.4]) };
  const r = recta(1.9);
  const sigue = (hueco: number, texto: string, dir?: 'ambas'): ClipCorto => ({
    dura: 3.4, pistas: { tu: pista(r, [[0, [1.9, 15]], [1.2, [1.9, 6 + hueco]], [3.4, [1.9, hueco - 10]], [4.4, [1.9, hueco - 17]]], dir), amb: pista(r, [[0, [1.9, 6]], [1.2, [1.9, 0]], [3.4, [1.9, -16]], [4.4, [1.9, -24]]]), ...orillados }, avisos: [izq(mal(texto, 0.8))],
  });
  return guion({
    g, actores, animar: (t) => amb.destello(t),
    encuadre: { x: 2.4, z0: -12, z1: 20 },
    intro: { dura: 2.8, pistas: { tu: pista(r, [[0, [1.9, 30]], [2.8, [1.9, 15]], [4, [1.9, 10]]]), amb: pista(r, [[0, [1.9, 22]], [2.8, [1.9, 6]], [4, [1.9, 0]]]), ...orillados } },
    resultados: {
      bien: { dura: 5, pistas: { tu: pista(r, [[0, [1.9, 15]], [5, [1.9, 4]], [6, [1.9, 1]]]), amb: pista(r, [[0, [1.9, 6]], [1.2, [1.9, 0]], [3.4, [1.9, -24]], [5, [1.9, -44]]]), ...orillados }, avisos: [izq(bien('Dejas que se aleje'))] },
      m1: sigue(0, 'Vas pegado a ella'),
      m2: sigue(3.6, 'Sigues tras ella'),
      m3: sigue(1.4, 'Las luces no lo permiten', 'ambas'),
    },
  });
}
