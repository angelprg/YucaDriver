import { Group, Shape } from 'three';
import * as E from '../engine/emblemas';
import type { Pista } from '../engine/escenario';
import { liso } from '../engine/materiales';
import { guarnicion, letrero, senalAlto, ciclista } from '../engine/moviles';
import { pinta, portezuela } from '../engine/objetos';
import * as L from '../engine/paisajes';
import * as Z from '../engine/piezas';
import type { P } from '../engine/trayecto';
import { dibujo } from '../engine/yucatan';
import { entornoGlorieta, materiales } from '../scenes/calles';
import { acera, alNorte, alSur, auto, casas, DER, HX, IZQ, marcas, piso, quieto } from './calle';
import type { Guion, Papel, Tramo } from './tipos';

/** Tapete verde de la ciclovía con su raya blanca. */
const VERDE = '#4caf78';
const estacionado = 'Está estacionado donde se permite, así que no infringe.';
const apagado = (que: string) => `Está estacionado y apagado. ${que} solo es infracción mientras se conduce.`;

// ───────── 1. cruce con semáforo ─────────

function cruce(): Tramo {
  const m = materiales();
  const [largo, HZ, ALTO, LINEA] = [100, 4, 11.2, 13.9];
  const base = piso(largo);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) base.add(Z.esquina(m, sx, sz, HX, HZ, 4, 0, 44, largo / 2));
  for (const s of [-1, 1]) {
    base.add(Z.camellon(m, 0, s > 0 ? ALTO - 0.3 : -50.8, s > 0 ? 50.8 : -ALTO + 0.3, 1.5));
    for (const x of [-4.25, 4.25]) base.add(Z.discontinua(m, [x, s * ALTO], [x, s * 50]));
    base.add(Z.paso(m, 'x', -HX, HX, s * 9), Z.paso(m, 'z', -HZ, HZ, s * (HX + 5)));
    base.add(Z.continua(m, (s * (HX + 0.75)) / 2, s * ALTO, HX - 0.75, 0.45), Z.continua(m, -s * (HX + 7.2), s * 2, 0.45, 4), Z.continua(m, s * (HX + 22), 0, 29, 0.16, m.amarillo));
  }
  casas(base, 1, HX, largo, 7, [[-26, 12]]);
  casas(base, -1, HX, largo, 9, [[-13, 13]]);
  base.add(E.palacioCanton(HX + 10, -13.3));
  const luz = Z.semaforo(HX + 2.4, -6.2, 8.5);

  const actores = {
    gris: auto('#8d979f'), rojo: auto('#cf2a2a'), verde: auto('#2f8f5b'), azul: auto('#3f78c9'), arena: auto('#d9c08a'),
    fila1: auto('#f1efe8'), fila2: auto('#e08a2e'), fila3: auto('#5b6f86'), peaton: Z.persona('#f2efe6', '#2f3f63'),
  };
  const grupo = new Group();
  grupo.add(Z.fundir(base), luz, ...Object.values(actores));

  const cruzaOeste: P[] = [[44, -2], [0, -2], [-44, -2]];
  const cruzaEste: P[] = [[-44, 2], [0, 2], [44, 2]];
  const alCruzar = 'Cruza con luz verde de su lado. No infringe.';
  // Rojo de largo a largo: la patrulla espera y ve quién respeta la luz.
  const VERDE_A = 16.4;
  const izquierda: P[] = [[IZQ, 70], [IZQ, 30], [IZQ, 5], [1.6, 0.6], [-2, -1.8], [-9, -2], [-44, -2]];
  const derecha: P[] = [[44, -2], [18, -2], [11, -2.3], [7.4, -4.4], [DER, -8.5], [DER, -14], [DER, -50]];
  const rojo: Guion = {
    id: 'rojo',
    dura: VERDE_A + 11.8,
    patrulla: alNorte(DER, [[-2, 62], [0, 50], [4, 26], [7, LINEA], [VERDE_A, LINEA], [VERDE_A + 2.8, 4], [VERDE_A + 10.8, -44], [VERDE_A + 13.8, -62]]),
    animar: (t) => luz.luz(t < VERDE_A ? 'rojo' : 'verde'),
    fijos: [
      { actor: 'azul', pista: { ruta: cruzaOeste, claves: [[-1, 0], [4.4, 44], [9, 86]] }, porque: alCruzar, tienta: '308-I' },
      { actor: 'arena', pista: { ruta: cruzaEste, claves: [[11.4, 0], [15.8, 46], [19.4, 86]] }, porque: alCruzar, tienta: '308-I' },
    ],
    ranuras: [
      {
        momento: 1,
        faltas: [{ papeles: [{ actor: 'gris', falta: '308-I', desde: 5.9, pista: alNorte(IZQ, [[1, 56], [5.8, 11], [9.8, -26], [12.1, -49]]) }] }],
        bien: [{ papeles: [{
          actor: 'gris', tienta: '308-I', porque: 'Se detuvo antes de la línea y esperó la luz verde para dar vuelta.',
          pista: { ruta: izquierda, direccional: 'izq', claves: [[1, [IZQ, 56]], [4.6, [IZQ, 24]], [6.6, [IZQ, LINEA]], [VERDE_A + 0.4, [IZQ, LINEA]], [VERDE_A + 3.6, [-2, -1.8]], [VERDE_A + 7.6, [-42, -2]]] },
        }] }],
      },
      {
        momento: 2,
        faltas: [{ papeles: [
          { actor: 'verde', falta: '241', desde: 9.8, pista: { ruta: derecha, direccional: 'der', claves: [[5.8, 0], [8.8, [15, -2]], [10, [7.4, -4.4]], [11.1, [DER, -9]], [14, [DER, -27]], [16.2, [DER, -48]]] } },
          { actor: 'peaton', pista: { ruta: [[0, -9], [40, -9]], claves: [[-10, 0.2], [8.6, 0.2], [10.4, 3.6], [11.9, 3.6], [15, 9.4], [32, 38]] } },
        ] }],
        bien: [{ papeles: [
          { actor: 'verde', tienta: '241', porque: 'Cedió el paso: esperó a que la persona terminara de cruzar.', pista: { ruta: derecha, direccional: 'der', claves: [[5.8, 0], [8.9, [14, -2]], [10.4, [8.2, -3.8]], [12.7, [8.2, -3.8]], [14.2, [DER, -10]], [16.2, [DER, -28]], [18.2, [DER, -49]]] } },
          { actor: 'peaton', pista: { ruta: [[0, -9], [40, -9]], claves: [[-10, 0.2], [8.3, 0.2], [12.9, 8.6], [32, 38]] } },
        ] }],
      },
    ],
  };
  // La luz cambia mientras alguien queda atravesado en el cruce.
  const [ROJO_B, VERDE_B] = [6.4, 15.6];
  const sigue = 'Avanza en la fila. Se detuvo fuera de la intersección, así que no infringe.';
  const verde: Guion = {
    id: 'verde',
    dura: VERDE_B + 11.8,
    patrulla: alNorte(DER, [[-2, 62], [0, 50], [4, 26], [7, LINEA], [VERDE_B, LINEA], [VERDE_B + 2.8, 4], [VERDE_B + 10.8, -44], [VERDE_B + 13.8, -62]]),
    animar: (t) => luz.luz(t < 5 ? 'verde' : t < ROJO_B ? 'ambar' : t < VERDE_B ? 'rojo' : 'verde'),
    fijos: [
      { actor: 'arena', pista: { ruta: cruzaEste, claves: [[9.9, 0], [14.2, 44], [18, 86]] }, porque: alCruzar, tienta: '219' },
    ],
    ranuras: [{
      momento: 1,
      faltas: [{ papeles: [
        { actor: 'rojo', falta: '219', desde: 4.6, pista: alNorte(IZQ, [[0.2, 61], [3.4, 24], [5.2, 6], [6.6, 0], [10.6, 0], [12, -6], [15, -30], [17.4, -49]]) },
        { actor: 'fila1', porque: sigue, tienta: '219', pista: alNorte(IZQ, [[-30, -14.4], [9.8, -14.4], [11.2, -20], [13.4, -38], [14.6, -48]]) },
        { actor: 'fila2', porque: sigue, tienta: '219', pista: alNorte(IZQ, [[-30, -20.6], [9.2, -20.6], [10.6, -27], [13, -48]]) },
        { actor: 'fila3', porque: sigue, tienta: '219', pista: alNorte(DER, [[-30, -14.8], [9.5, -14.8], [11, -21], [13.8, -48]]) },
      ] }],
      bien: [{ papeles: [{ actor: 'rojo', tienta: '219', porque: 'Pasó en verde y había espacio para salir de la intersección.', pista: alNorte(IZQ, [[-0.2, 63], [3.9, 14], [7.5, -28], [9.4, -49]]) }] }],
    }],
  };
  return { id: 'cruce', largo, cx: 2, grupo, actores, creibles: ['308-I', '241', '219', '218-II', '234-Bis'], guiones: [rojo, verde] };
}

// ───────── 2. calle comercial ─────────

function comercial(): Tramo {
  const largo = 100;
  const [bahia, X] = [{ z0: -36, z1: 36, fondo: 2.6 }, 9.15];
  const base = piso(largo);
  acera(base, 1, -50, 50, bahia);
  acera(base, -1, -50, 50);
  marcas(base, -50.8, 50.8);
  const m = materiales();
  for (let z = -36; z <= 36; z += 7.2) base.add(Z.continua(m, HX + 1.35, z, 2.5, 0.14));
  casas(base, 1, HX + 2.6, largo, 13, [[-31, -13]]);
  casas(base, -1, HX, largo, 15);
  base.add(L.catedral(HX + 13, -21, 0.74), guarnicion(HX + 2.6, -10.8, 7.2, '#f5c400'));

  const actores = {
    pasa: auto('#2f6fc4'), viene: auto('#c5472f'), amarillo: auto('#6c5aa8'),
    e1: auto('#f1efe8'), e2: auto('#7da7b8'), e3: auto('#3c4650'), e4: auto('#c9a24b'), sur: auto('#9aa3a8'),
  };
  const grupo = new Group();
  grupo.add(Z.fundir(base), ...Object.values(actores));

  const pasa = alNorte(IZQ, [[0.6, 61], [3, 37], [9.4, -47], [9.8, -53]]);
  const viene = alSur(-IZQ, [[9.4, -49], [11.4, -41], [17.4, -14], [24, 19], [27, 34]]);
  const conduce = 'Conduce atento y con el cinturón puesto. No infringe.';
  const con = (actor: string, pista: Pista, desde: number): Papel[] => [
    { actor, pista, falta: '197-I', desde, burbuja: 'telefono' }, { actor, pista, falta: '204-I', desde, burbuja: 'cinturon' },
  ];
  const lugar = (actor: string, z: number, burbuja?: Papel['burbuja']): Papel => ({
    actor, pista: quieto(X, z), apagado: true, burbuja,
    porque: burbuja === 'telefono' ? apagado('Usar el teléfono') : burbuja ? apagado('Ir sin cinturón') : estacionado,
    tienta: burbuja === 'telefono' ? '197-I' : burbuja ? '204-I' : '265-VII',
  });
  const guion = (id: string, b1: Papel['burbuja'], b2: Papel['burbuja']): Guion => ({
    id,
    dura: 19.2,
    patrulla: alNorte(DER, [[-2, 62], [0, 50], [1.6, 40.4], [16.8, -35.6], [19.2, -50], [21.2, -62]]),
    fijos: [
      lugar('e1', 25.2, b1), lugar('e2', 10.8), lugar('e3', -25.2, b2), lugar('e4', -32.4),
      { actor: 'sur', pista: alSur(-DER, [[3, -48], [15, 48]]), porque: conduce },
    ],
    ranuras: [
      { momento: 1, faltas: con('pasa', pasa, 2.4).map((p) => ({ papeles: [p] })), bien: [{ papeles: [{ actor: 'pasa', pista: pasa, porque: conduce }] }] },
      {
        momento: 1,
        faltas: [{ papeles: [{ actor: 'amarillo', pista: quieto(X, -10.8), apagado: true, falta: '265-VII', desde: 4 }] }],
        bien: [{ papeles: [{ actor: 'amarillo', pista: quieto(X, 3.6), apagado: true, porque: 'La guarnición junto a este auto no está pintada de amarillo ni de rojo.', tienta: '265-VII' }] }],
      },
      { momento: 2, faltas: con('viene', viene, 12.6).map((p) => ({ papeles: [p] })), bien: [{ papeles: [{ actor: 'viene', pista: viene, porque: conduce }] }] },
    ],
  });
  return {
    id: 'comercial', largo, cx: 2.4, grupo, actores, creibles: ['197-I', '204-I', '265-VII', '234-Bis', '232', '216'],
    guiones: [guion('a', 'telefono', undefined), guion('b', 'cinturon', 'telefono'), guion('c', undefined, 'cinturon')],
  };
}

// ───────── 3. calle con ciclovía ─────────

function ciclovia(): Tramo {
  const largo = 100;
  const [bahia, BICI, X] = [{ z0: -40, z1: 40, fondo: 4.7 }, 8.85, 11.15];
  const m = materiales();
  const base = piso(largo);
  acera(base, 1, -50, 50, bahia);
  acera(base, -1, -50, 50);
  marcas(base, -50.8, 50.8);
  base.add(pinta(1.9, 79, BICI, 0, VERDE), Z.continua(m, HX + 0.05, 0, 0.16, 80), Z.continua(m, HX + 2.12, 0, 0.16, 80));
  for (const z of [34, 18, -4, -20, -36]) base.add(biciPiso(BICI, z));
  casas(base, 1, HX + 4.7, largo, 21, [[-28, -10]]);
  casas(base, -1, HX, largo, 22);
  base.add(E.casasCamara(HX + 14, -19));

  const COLOR = '#d8a02c';
  const puerta = portezuela(COLOR);
  const deLaPuerta = auto(COLOR);
  deLaPuerta.add(puerta.o);
  const actores = {
    puerta: deLaPuerta, invade: auto('#5d3f8f'), junto: auto('#2b7f78'), e1: auto('#f1efe8'), e2: auto('#b8433a'), e3: auto('#4f5b66'),
    ciclista: ciclista('#e36a2a'), ciclista2: ciclista('#3a6fc0'),
  };
  const grupo = new Group();
  grupo.add(Z.fundir(base), ...Object.values(actores));

  const ZP = 14;
  const abre = (de: number, a: number) => (t: number) => puerta.abrir(Math.max(0, Math.min(1, (t - de) * 2.5, (a - t) * 2.5)));
  const quietoP = (z: number, actor: string): Papel => ({ actor, pista: quieto(X, z), apagado: true, porque: estacionado, tienta: '234-Bis' });
  const bici2 = alSur(-6.95, [[4.4, -29], [9, -20], [15, -8], [24, 10], [27, 16]]);
  const libre: P[] = [[-5.4, -110], [-5.4, -60], [-5.4, -34], [-4.4, -30], [-IZQ, -25], [-IZQ, -14], [-IZQ, -8], [-4, -2], [-5.4, 3], [-5.4, 60]];
  const unico: Guion = {
    id: 'unico',
    dura: 19.2,
    patrulla: alNorte(DER, [[-2, 62], [0, 50], [2, 38], [5, 21], [13, -19], [17.2, -38], [19.2, -50], [21.2, -62]]),
    fijos: [quietoP(27, 'e1'), quietoP(3, 'e2'), quietoP(-33, 'e3')],
    ranuras: [
      {
        momento: 1,
        faltas: [{
          animar: abre(1.5, 5.6),
          papeles: [
            { actor: 'puerta', pista: quieto(X, ZP), apagado: true, falta: '216', desde: 1.7 },
            { actor: 'ciclista', pista: alNorte(BICI, [[-10, 47], [0.6, 22.5], [2.2, 18], [5.8, 18], [8.4, 11], [16, -10], [21, -24]]) },
          ],
        }],
        bien: [{
          animar: abre(4.6, 7.4),
          papeles: [
            { actor: 'puerta', pista: quieto(X, ZP), apagado: true, tienta: '216', porque: 'Abrió cuando el ciclista ya había pasado, sin estorbarle, y cerró enseguida.' },
            { actor: 'ciclista', pista: alNorte(BICI, [[-10, 47], [0.6, 22.5], [3, 14], [6, 4], [16, -20], [21, -31]]) },
          ],
        }],
      },
      {
        momento: 2,
        faltas: [{ papeles: [{ actor: 'invade', falta: '234-Bis', desde: 7.8, pista: alNorte(BICI, [[3, -24.6], [6, -25.5], [18, -38], [20, -40]]) }] }],
        bien: [{ papeles: [{ actor: 'invade', pista: quieto(X, -25), apagado: true, porque: 'Está en su cajón, sin invadir la ciclovía.', tienta: '234-Bis' }] }],
      },
      {
        momento: 2,
        faltas: [{ papeles: [
          { actor: 'junto', falta: '218-II', desde: 8.2, pista: alSur(-5.4, [[4.2, -48], [8.2, -25.5], [10.6, -13], [13, 4], [16, 26]]) },
          { actor: 'ciclista2', pista: bici2 },
        ] }],
        bien: [{ papeles: [
          { actor: 'junto', tienta: '218-II', pista: { ruta: libre, claves: [[4.2, [-5.4, -48]], [7, [-5.4, -34]], [8.4, [-IZQ, -25]], [10.4, [-IZQ, -13]], [13.4, [-5.4, 4]], [17, [-5.4, 26]]] }, porque: 'Adelantó al ciclista desde el otro carril, con más de metro y medio de distancia.' },
          { actor: 'ciclista2', pista: bici2 },
        ] }],
      },
    ],
  };
  return { id: 'ciclovia', largo, cx: 3, grupo, actores, creibles: ['216', '234-Bis', '218-II', '265-VII', '232', '197-I'], guiones: [unico] };
}

function biciPiso(x: number, z: number) {
  const map = dibujo(256, 256, (c) => {
    c.strokeStyle = '#ffffff';
    c.lineWidth = 16;
    c.lineCap = c.lineJoin = 'round';
    for (const cx of [62, 194]) { c.beginPath(); c.arc(cx, 160, 46, 0, 7); c.stroke(); }
    c.beginPath();
    c.moveTo(62, 160); c.lineTo(104, 86); c.lineTo(176, 86); c.lineTo(194, 160); c.moveTo(104, 86); c.lineTo(134, 160); c.lineTo(176, 86); c.moveTo(134, 160); c.lineTo(62, 160); c.moveTo(168, 60); c.lineTo(200, 60);
    c.stroke();
  });
  const o = pinta(1.5, 1.5, x, z, null);
  const mat = (o.material as ReturnType<typeof liso>).clone();
  Object.assign(mat, { map, transparent: true });
  o.material = mat;
  o.position.y += 0.012;
  return o;
}

// ───────── 4. glorieta y calle de salida ─────────

function glorieta(): Tramo {
  const m = materiales();
  const [largo, R, ISLA] = [100, 13.5, 5.5];
  const base = piso(largo);
  const circulo = (r: number) => { const s = new Shape(); s.absarc(0, 0, r, 0, Math.PI * 2, false); return s; };
  for (const sx of [-1, 1] as const) for (const sz of [-1, 1]) base.add(Z.esquina(m, sx, sz, HX, HX, 0, R, 44, sx > 0 && sz > 0 ? 34 : 50));
  acera(base, 1, 40.5, 50, undefined, [1, 0]);
  base.add(
    Z.losa(circulo(ISLA), 0.18, liso('#ebe7dd')), Z.losa(circulo(ISLA - 0.25), 0.2, m.banqueta), Z.losa(circulo(ISLA - 1.4), 0.3, m.pasto),
    E.monumentoPatria(), Z.circuloDiscontinuo(m, 9.5, 0.22),
  );
  for (let k = 0; k < 4; k++) {
    const a = new Group();
    const fin = k % 2 ? 44 : 50;
    a.add(Z.camellon(m, 0, 21.4, fin + 0.8, 1.5), Z.paso(m, 'x', -HX, HX, 18.4), Z.discontinua(m, [4.25, 21], [4.25, fin], 0.22), Z.discontinua(m, [-4.25, 21], [-4.25, fin], 0.22), Z.continua(m, 4.25, 21, 7, 0.4));
    a.rotation.y = (k * Math.PI) / 2;
    base.add(a);
  }
  entornoGlorieta(base, HX, 49, true);
  // Calle lateral con alto, antes de la glorieta.
  base.add(Z.continua(m, HX + 1.1, 37.25, 0.45, 6), senalAlto(HX + 1.7, 33));

  const actores = {
    lateral: auto('#e07b2f'), corta: auto('#d8232a'), camellon: auto('#2e8b84'), viene: auto('#8d979f'), otro: auto('#ece8dc'),
  };
  const grupo = new Group();
  grupo.add(Z.fundir(base), ...Object.values(actores));

  const CURVA_B: P[] = [[6.6, 13.2], [8.6, 8], [10.9, 3.4], [11.4, 0], [10.6, -4.6], [8.4, -9], [6.5, -14], [DER, -20], [DER, -60], [DER, -150]];
  const patrulla: P[] = [[DER, 150], [DER, 60], [DER, 24], ...CURVA_B];
  const lateral: P[] = [[44, 37.25], [20, 37.25], [10.5, 37.1], [7.4, 35], [DER, 31], [DER, 19], [6.6, 13], [8.2, 9], [11.6, 6.9], [17, 6.1], [24, DER], [44, DER]];
  const EN_A: P[] = [[IZQ, 70], [IZQ, 40], [IZQ, 27], [2.6, 17]];
  const sale: P[] = [...EN_A, [3.7, 10.4], [5.3, 6.4], [7.6, 4.2], [11, 3.1], [16, 2.6], [24, IZQ], [44, IZQ]];
  const rodea: P[] = [...EN_A, [4, 10.4], [6.4, 5], [7.5, 0], [5.3, -5.3], [0, -7.5], [-5, -6.4], [-10.4, -4], [-17, -2.6], [-24, -IZQ], [-44, -IZQ]];
  const surOeste: P[] = [[-DER, -70], [-DER, -40], [-DER, -18], [-6.6, -13], [-8.2, -9], [-11.6, -6.9], [-17, -6.1], [-24, -DER], [-44, -DER]];
  const unico: Guion = {
    id: 'unico',
    dura: 23,
    patrulla: { ruta: patrulla, claves: [[-2, [DER, 62]], [0, [DER, 50]], [3.4, [DER, 30]], [5.8, [DER, 22.6]], [9.4, [DER, 22.6]], [12.2, [8.6, 8]], [14.6, [10.6, -4.6]], [18, [DER, -20]], [23, [DER, -50]], [25, [DER, -62]]] },
    fijos: [
      { actor: 'viene', pista: { ruta: surOeste, claves: [[11.4, [-DER, -48]], [17, [-DER, -18]], [19, [-8.2, -9]], [21, [-17, -6.1]], [24.4, [-42, -DER]]] }, porque: 'Entró por el carril derecho y sale a su derecha, como indica el art. 231.', tienta: '231-I-III' },
    ],
    ranuras: [
      {
        momento: 1,
        faltas: [{ papeles: [{ actor: 'lateral', falta: '242-I', desde: -1.4, pista: { ruta: lateral, direccional: 'der', claves: [[-6, [40, 37.25]], [-2.4, [14.5, 37.2]], [-1.4, [10.5, 37.1]], [0.4, [DER, 30]], [2.4, [DER, 17]], [4.4, [11.6, 6.9]], [6.6, [27, DER]], [8.4, [42, DER]]] } }] }],
        bien: [{ papeles: [{ actor: 'lateral', tienta: '242-I', porque: 'Hizo alto total en la línea antes de incorporarse.', pista: { ruta: lateral, direccional: 'der', claves: [[-9, [40, 37.25]], [-5.4, [16, 37.2]], [-4, [11.6, 37.2]], [-2, [11.6, 37.2]], [0.4, [DER, 30]], [2.4, [DER, 17]], [4.4, [11.6, 6.9]], [6.6, [27, DER]], [8.4, [42, DER]]] } }] }],
      },
      {
        momento: 1,
        faltas: [{ papeles: [{ actor: 'corta', falta: '231-I-III', desde: 6.2, pista: { ruta: sale, direccional: 'der', claves: [[0.8, [IZQ, 57]], [4, [IZQ, 27]], [6.2, [3.4, 11.4]], [8, [7.6, 4.2]], [9.6, [16, 2.6]], [12.4, [42, IZQ]]] } }] }],
        bien: [{ papeles: [{ actor: 'corta', tienta: '231-I-III', porque: 'Da vuelta a la izquierda desde el carril izquierdo, como indica el art. 231.', pista: { ruta: rodea, direccional: 'izq', claves: [[0.8, [IZQ, 57]], [4, [IZQ, 27]], [6.2, [3.6, 11.4]], [8.2, [7.5, 0]], [10.2, [0, -7.5]], [12.6, [-17, -2.6]], [15.4, [-42, -IZQ]]] } }] }],
      },
      {
        momento: 2,
        faltas: [{ papeles: [{ actor: 'camellon', falta: '232', desde: 12.4, apagado: true, pista: quieto(0, -34, true) }] }],
        bien: [{ papeles: [] }],
      },
    ],
  };
  return { id: 'glorieta', largo, cx: 3.4, grupo, actores, creibles: ['231-I-III', '242-I', '232', '241', '219'], guiones: [unico] };
}

// ───────── 5. avenida con radar ─────────

function radar(): Tramo {
  const [largo, ZS] = [240, -84];
  const base = piso(largo);
  acera(base, -1, -120, 120);
  acera(base, 1, ZS + 3.5, 120, undefined, [1, 0]);
  acera(base, 1, -120, ZS - 3.5, undefined, [0, 1]);
  marcas(base, -120.8, 120.8);
  casas(base, -1, HX, largo, 31);
  casas(base, 1, HX, largo, 33, [[ZS - 5, ZS + 5], [-12, 12], [66, 90]]);
  base.add(E.granMuseo(HX + 12, 0));
  for (const z of [84, 28.2, -42.3]) base.add(limite60(HX + 1.6, z));
  base.add(letrero('RADAR', HX + 1.9, 74, { fondo: '#1c4f9c', tinta: '#ffffff', w: 2.8, h: 1.3 }));

  const actores = { rapido: auto('#d8232a'), justo: auto('#3f78c9'), adelante: auto('#ece8dc') };
  const grupo = new Group();
  grupo.add(Z.fundir(base), ...Object.values(actores));
  const alEste: P[] = [[DER, 150], [DER, 0], [DER, ZS + 9], [6.6, ZS + 4.4], [9.6, ZS + 1.2], [15, ZS], [44, ZS]];
  const cambia: P[] = [[IZQ, 150], [IZQ, 0], [IZQ, -14], [3.4, -22], [5.2, -30], [DER, -38], [DER, ZS + 9], [6.6, ZS + 4.4], [9.6, ZS + 1.2], [15, ZS], [44, ZS]];
  const RAZON = 'Va a 60 km/h, justo el límite. No infringe.';
  const unico: Guion = {
    id: 'unico',
    dura: 25.4,
    radar: [5.4, 16, 60],
    patrulla: alNorte(DER, [[-2, 132], [0, 120], [1, 114], [4, 91.5], [5.4, 76], [6.4, 64.3], [15, -38.5], [16, -50.2], [19, -80], [23.4, -108], [25.4, -120], [27.4, -132]]),
    fijos: [{
      actor: 'adelante', burbuja: 60, porque: RAZON, tienta: '236-III',
      pista: { ruta: alEste, claves: [[0.2, [DER, 70]], [3, [DER, 60]], [5.4, [DER, 41]], [14, [DER, -62.2]], [15.6, [DER, ZS + 9]], [17, [9.6, ZS + 1.2]], [20.4, [42, ZS]]] },
    }],
    ranuras: [{
      momento: 1,
      faltas: [[17, 85], [16.6, 83], [17.4, 87]].map(([v, burbuja]) => ({ papeles: [{ actor: 'rapido', falta: '236-III', desde: 5.4, burbuja, pista: alNorte(IZQ, [[3.6, 112], [3.6 + 190 / v, -78], [3.6 + 226 / v, -114]]) }] })),
      bien: [{ papeles: [{
        actor: 'justo', burbuja: 60, porque: RAZON, tienta: '236-III',
        pista: { ruta: cambia, claves: [[-0.4, [IZQ, 137]], [3, [IZQ, 82]], [5.4, [IZQ, 53]], [15.4, [DER, -66]], [17.2, [DER, ZS + 9]], [18.5, [9.6, ZS + 1.2]], [22.4, [42, ZS]]] },
      }] }],
    }],
  };
  return { id: 'radar', largo, cx: 2, grupo, actores, creibles: ['236-III', '232', '197-I', '204-I', '219'], guiones: [unico] };
}

/** Señal de velocidad máxima: círculo rojo con el número. */
function limite60(x: number, z: number) {
  const g = letrero('60', x, z, { w: 2.3, h: 2.3, alto: 2.9 });
  g.traverse((o) => {
    const ms = (o as unknown as { material?: unknown }).material;
    if (!Array.isArray(ms)) return;
    ms[4].map = dibujo(512, 512, (c) => {
      c.fillStyle = '#ffffff';
      c.fillRect(0, 0, 512, 512);
      c.strokeStyle = '#c8161d';
      c.lineWidth = 52;
      c.beginPath();
      c.arc(256, 226, 180, 0, 7);
      c.stroke();
      c.fillStyle = '#17191c';
      c.textAlign = 'center';
      c.font = '800 210px Poppins, sans-serif';
      c.fillText('60', 256, 300);
      c.font = '800 84px Poppins, sans-serif';
      c.fillText('km/h', 256, 494);
    });
  });
  return g;
}

let todos: Tramo[] | null = null;
export const tramos = () => (todos ??= [cruce(), comercial(), ciclovia(), glorieta(), radar()]);
