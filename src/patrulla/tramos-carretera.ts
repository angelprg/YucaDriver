import { Group } from 'three';
import { caja } from '../engine/emblemas';
import { liso } from '../engine/materiales';
import { autobusEscolar, cono, cruzFerrocarril, escolar, escombro, letrero, tren as crearTren } from '../engine/moviles';
import { banderero, barrera, cubeta } from '../engine/objetos';
import * as L from '../engine/paisajes';
import * as Z from '../engine/piezas';
import type { P } from '../engine/trayecto';
import { materiales } from '../scenes/calles';
import { acera, alNorte, alSur, auto, casas, conMotor, DER, enMarcha, HX, IZQ, marcas, orilla, piso, quieto } from './calle';
import type { Guion, Papel, Tramo } from './tipos';

const poblar = (base: Group, actores: Tramo['actores'], ...sueltos: Group[]) => {
  const g = new Group();
  g.add(Z.fundir(base), ...sueltos, ...Object.values(actores));
  return g;
};

// ───────── cruce de ferrocarril ─────────

export function ferrocarril(): Tramo {
  const m = materiales();
  const largo = 100;
  const base = piso(largo);
  for (const s of [-1, 1] as const) {
    acera(base, s, 3.4, 50);
    acera(base, s, -50, -3.4);
  }
  marcas(base, -50.8, -5);
  marcas(base, 5, 50.8);
  const [balasto, durmiente, riel] = [liso('#a39a88', 1), liso('#6b5138', 0.95), liso('#5f666c', 0.35, 0.8)];
  for (const s of [-1, 1]) {
    base.add(caja(36, 0.16, 3.6, balasto, s * (HX + 18.2), 0.1, 0), caja(88, 0.12, 0.14, riel, 0, 0.24, s * 0.75));
    for (let x = HX + 1; x < 44; x += 1.3) base.add(caja(0.34, 0.08, 2.5, durmiente, s * x, 0.2, 0));
    base.add(Z.continua(m, s * 4.25, s * 6.7, HX - 0.95, 0.5));
  }
  base.add(cruzFerrocarril(HX + 1.9, 8.4));
  casas(base, 1, HX, largo, 121, [[-30, 9]]);
  casas(base, -1, HX, largo, 122, [[-8, 8]]);
  base.add(L.hacienda(HX + 14, -18, 0.74, -Math.PI / 2));
  const actores = { pasa: auto('#c5472f'), otro: auto('#ece8dc'), viene: auto('#4d9aa8'), tren: crearTren() };
  const PARA = 9.3;
  const bien = 'Hizo alto a más de cinco metros del riel más cercano.';
  const unico: Guion = {
    id: 'unico', dura: 28.4,
    patrulla: alNorte(DER, [[-2, 62], [0, 50], [5, 25], [8.2, PARA], [17, PARA], [19.2, 0], [28.4, -50], [30.4, -61]]),
    fijos: [
      { actor: 'tren', pista: { ruta: [[62, 0], [0, 0], [-92, 0]], claves: [[9.4, 0], [16.6, 126]] } },
      { actor: 'otro', porque: bien, tienta: '223', pista: alSur(-DER, [[-30, -PARA], [17.4, -PARA], [19.8, 2], [24.4, 28]]) },
    ],
    ranuras: [{
      momento: 1,
      faltas: [
        { papeles: [{ actor: 'pasa', falta: '223', desde: 7.8, pista: alNorte(IZQ, [[1, 59], [5.4, 22], [8, 5], [16.6, 5], [18.4, -4], [24.4, -70], [27.6, -106]]) }] },
        { papeles: [{ actor: 'pasa', falta: '223', desde: 6.5, pista: alNorte(IZQ, [[1, 59], [5, 22], [7.4, 2], [11.6, -40]]) }] },
      ],
      bien: [{ papeles: [{ actor: 'pasa', tienta: '223', porque: bien, pista: alNorte(IZQ, [[1, 59], [5.4, 24], [8, PARA], [16.6, PARA], [18.4, 0], [24.4, -66], [27.8, -106]]) }] }],
    }, enMarcha(2, 'viene', alSur(-IZQ, [[19.6, -55], [27, -28]]), 20)],
  };
  return { id: 'ferrocarril', largo, cx: 2, grupo: poblar(base, actores), actores, creibles: ['223', '308-I', '219', '197-I', '204-I', '226', '229'], guiones: [unico] };
}

// ───────── carretera de dos carriles ─────────

/** Bordes de una carretera que se angosta al entrar y se ensancha al salir. `eje` la desvía. */
function angosta(f: number, eje: (z: number) => number = () => 0): [P[], P[]] {
  const borde = (s: number): P[] => {
    const l: P[] = [[HX, -f], [HX, -f + 3], [4, -f + 19]];
    for (let z = -f + 21; z < f - 20; z += 2) l.push([4 + s * eje(z), z]);
    return [...l, [4, f - 19], [HX, f - 3], [HX, f]];
  };
  return [borde(1), borde(-1)];
}
/** Carril derecho hacia el norte y carril contrario hacia el sur, unidos a la avenida. */
const SUBE: P[] = [[DER, 82], [DER, 62], [5.4, 58], [2.6, 49], [2, 45], [2, -45], [2.6, -49], [5.4, -58], [DER, -62], [DER, -110]];
const BAJA: P[] = [[-IZQ, -80], [-IZQ, -60], [-2, -46], [-2, 0], [-2, 46], [-IZQ, 60], [-IZQ, 80]];

function via(f: number, eje?: (z: number) => number) {
  const g = piso(f * 2);
  const [der, izq] = angosta(f, eje);
  orilla(g, 1, der);
  orilla(g, -1, izq);
  for (const s of [-1, 1]) g.add(Z.camellon(materiales(), 0, s > 0 ? f - 7 : -f - 0.8, s > 0 ? f + 0.8 : -f + 7, 1.5));
  return g;
}

export function carretera(): Tramo {
  const m = materiales();
  const largo = 130;
  const base = via(65);
  base.add(L.hacienda(-22, -20, 0.74, Math.PI / 2));
  const [libreE, libreO] = [(z: number) => Math.abs(z) > 44, (z: number) => Math.abs(z) > 44 || (z > -34 && z < -6)];
  const r = Z.semilla(6);
  for (const [x, z] of [[8.4, 30], [9, 4], [8.6, -30], [-8.6, 22], [-9, 38], [12, 52], [13, -52], [-13, -54], [-13, 52]]) base.add(r() < 0.5 ? Z.arbol(x, z, r, true) : Z.palmera(x, z, 5, r));
  const [llena, cortada, piedras] = [new Group(), new Group(), new Group()];
  llena.add(Z.continua(m, 0, 0, 0.24, 114, m.amarillo));
  for (let z = -54; z < 56; z += 6) cortada.add(Z.continua(m, 0, z, 0.22, 3.2, m.amarillo));
  piedras.add(escombro(2, -7), escombro(2.5, -9), cono(1.2, -3.6), cono(3, -3.4));
  const pinturas = [Z.fundir(llena), Z.fundir(cortada), Z.fundir(piedras)];
  const ver = (a: boolean, c: boolean) => {
    pinturas[0].visible = a;
    pinturas[1].visible = !a;
    pinturas[2].visible = c;
  };

  const bus = autobusEscolar();
  const actores = { rebasa: auto('#cf2a2a'), viene: auto('#4d9aa8'), rodea: auto('#5d3f8f'), bus: conMotor(bus, 4, 0.83), nino: escolar('#2f6fc4') };
  const vuelve: P[] = [[2.3, 60], [2, 46], [1.2, 41], [-1.4, 34], [-2, 29], [-2, 8], [-1.2, 3], [1.4, -4], [2, -9], [2, -46], [2.4, -52], [IZQ, -62], [IZQ, -100]];
  const raya: Guion = {
    id: 'raya', dura: 26, fijos: [], animar: () => ver(true, false),
    patrulla: { ruta: SUBE, claves: [[-2, [DER, 75]], [0, [DER, 65]], [13, [2, 0]], [26, [DER, -65]], [28, [DER, -75]]] },
    ranuras: [{
      momento: 1,
      faltas: [{ papeles: [{ actor: 'rebasa', falta: '324-I', desde: 7.8, pista: { ruta: vuelve, direccional: 'izq', claves: [[5.4, [2.3, 53]], [7.2, [1.2, 41]], [8.2, [-1.4, 34]], [10.6, [-2, 8]], [11.8, [1.4, -4]], [16.4, [2, -46]], [20.8, [IZQ, -96]]] } }] }],
      bien: [{ papeles: [{ actor: 'rebasa', tienta: '324-I', porque: 'Se queda detrás y no cruza la raya continua.', pista: { ruta: SUBE, claves: [[5.2, [2.3, 53]], [8.6, [2, 30.4]], [18, [2, -16.6]], [23.4, [2, -39]]] } }] }],
    }, enMarcha(2, 'viene', { ruta: BAJA, claves: [[12.4, [-2.3, -51]], [20.4, [-2, -23]]] }, 12.8)],
  };
  const pasaBus: P[] = [[2.2, 60], [2, 30], [1.2, 25], [-1.4, 19], [-2, 14], [-2, -7], [-1.2, -12], [1.4, -19], [2, -24], [2, -46], [IZQ, -62], [IZQ, -100]];
  const escolares: Guion = {
    id: 'bus', dura: 36, patrulla: { ruta: SUBE, claves: [[-2, [DER, 75]], [0, [DER, 65]], [8, [2, 24]], [11, [2, 11.6]], [20.6, [2, 11.6]], [23.4, [2, 0]], [34, [5.4, -58]], [36, [DER, -65]], [38, [DER, -75]]] },
    animar: (t) => {
      ver(false, false);
      bus.destello(t < 18.6 ? t : null);
    },
    fijos: [
      { actor: 'bus', pista: { ruta: SUBE, claves: [[-30, [2, 0]], [19, [2, 0]], [21.4, [2, -10]], [27, [2.6, -49]], [31, [DER, -94]]] } },
      { actor: 'nino', pista: { ruta: [[3.9, -3], [8, -3], [14, -3]], claves: [[-30, 0], [11, 0], [15.4, 6], [26, 9]] } },
    ],
    ranuras: [{
      momento: 1,
      faltas: [{ papeles: [{ actor: 'rebasa', falta: '257-XIII', desde: 12.2, pista: { ruta: pasaBus, direccional: 'izq', claves: [[8.4, [2, 38]], [10.8, [1.2, 25]], [12.4, [-2, 14]], [15.4, [-2, -7]], [17, [1.4, -19]], [19, [2, -38]]] } }] }],
      bien: [{ papeles: [{ actor: 'rebasa', tienta: '257-XIII', porque: 'Espera detrás mientras el transporte escolar tiene encendidas las luces.', pista: { ruta: SUBE, claves: [[8.4, [2, 38]], [11.6, [2, 19.8]], [21, [2, 19.8]], [24, [2, 10]]] } }] }],
    }],
  };
  // La patrulla y el auto rodean los escombros por la izquierda.
  const rodea: P[] = [[2, 60], [2, 7], [1.2, 3], [-1.4, -1], [-2, -5], [-2, -10], [-1.2, -14], [1.4, -19], [2, -23], [2, -46], [IZQ, -62], [IZQ, -100]];
  const rodeaP: P[] = [[DER, 82], [DER, 62], [5.4, 58], [2.6, 49], [2, 45], [2, 12], [1.2, 5], [-1.4, 0], [-2, -4], [-2, -10], [-1.2, -14], [1.4, -19], [2, -23], [2, -45], [2.6, -49], [5.4, -58], [DER, -62], [DER, -82]];
  const viene = (claves: [number, P][]): Papel => ({ actor: 'viene', pista: { ruta: BAJA, claves }, porque: 'Su carril está libre y tiene la preferencia. No infringe.', tienta: '227' });
  const obstaculo: Guion = {
    id: 'obstaculo', dura: 36, fijos: [], animar: () => ver(false, true),
    patrulla: { ruta: rodeaP, claves: [[-2, [DER, 75]], [0, [DER, 65]], [8, [2, 25]], [10.6, [2, 15.8]], [21.8, [2, 15.8]], [25, [-2, -6]], [27.4, [2, -23]], [34, [5.4, -58]], [36, [DER, -65]], [38, [DER, -75]]] },
    ranuras: [{
      momento: 1,
      faltas: [{ papeles: [
        { actor: 'rodea', falta: '227', desde: 11.2, pista: { ruta: rodea, direccional: 'izq', claves: [[-30, [2, 7]], [10.8, [2, 7]], [13, [-2, -7]], [14.8, [2, -23]], [17.4, [2, -46]]] } },
        viene([[9.4, [-2, -36]], [12, [-2, -26.5]], [13.2, [-2, -24.4]], [15, [-2, -24]], [17, [-2, -11]], [21, [-2, 16]], [23, [-2, 31]]]),
      ] }],
      bien: [{ papeles: [
        { actor: 'rodea', tienta: '227', porque: 'Esperó a que pasara quien venía de frente antes de rodear el obstáculo.', pista: { ruta: rodea, direccional: 'izq', claves: [[-30, [2, 7]], [16.2, [2, 7]], [18.4, [-2, -7]], [20.2, [2, -23]], [23.6, [2, -46]], [26, [IZQ, -74]]] } },
        viene([[9.4, [-2, -36]], [17, [-2, 16]], [19, [-2, 31]]]),
      ] }],
    }],
  };
  const campo = new Group();
  campo.add(L.henequenal(4.6, (x, z) => (x > 0 ? libreE(z) : libreO(z))));
  return {
    id: 'carretera', largo, cx: 1, grupo: poblar(base, actores, ...pinturas, campo), actores, creibles: ['324-I', '257-XIII', '227', '197-I', '204-I', '215', '249', '226'],
    guiones: [raya, escolares, obstaculo],
  };
}

// ───────── curva sin visibilidad ─────────

export function curva(): Tramo {
  const m = materiales();
  const [largo, A] = [130, 12];
  const eje = (z: number) => (z < 8 && z > -44 ? A * Math.sin((Math.PI * (8 - z)) / 52) ** 2 : 0);
  const base = via(65, eje);
  const linea: P[] = [];
  for (let z = -56; z <= 56; z += 2) linea.push([eje(z), z]);
  base.add(Z.losa(Z.poligono([...linea.map(([x, z]): P => [x - 0.12, z]), ...linea.reverse().map(([x, z]): P => [x + 0.12, z])]), 0.03, m.amarillo));
  const r = Z.semilla(17);
  // Los árboles del lado interior ocultan a quien viene por la curva.
  for (const [x, z] of [[7.6, 13], [9.4, 7], [12, 3], [15, -1.4], [18.4, -6], [8.6, 21], [11.6, 12], [-8, 18], [-7.6, 2], [-3.6, -13], [0.6, -22], [-3.4, -31], [-8, -44], [9, -52], [21, -30]]) base.add(Z.arbol(x, z, r, r() < 0.5));
  base.add(letrero('CURVA', 6.2, 27, { fondo: '#f2c01d', tinta: '#17191c', w: 2.8, h: 1.3 }), L.piramide(-19, -22, 0.55));
  const lado = (s: number): P[] => {
    const l: P[] = [];
    for (let z = 12; z >= -46; z -= 4) l.push([eje(z) + s * 2, z]);
    return l;
  };
  const sube: P[] = [[DER, 82], [DER, 62], [5.4, 58], [2.6, 49], [2, 45], [2, 24], ...lado(1), [2.6, -49], [5.4, -58], [DER, -62], [DER, -82]];
  const baja: P[] = [[-IZQ, -80], [-IZQ, -60], ...lado(-1).reverse(), [-2, 24], [-2, 46], [-IZQ, 60], [-IZQ, 80]];
  const enU: P[] = [[2, 60], [2, 16], [1.9, 13], [1.2, 10.8], [0, 10], [-1.2, 10.8], [-1.9, 13], [-2, 17], [-2, 46], [-IZQ, 60], [-IZQ, 80]];
  const actores = { vuelta: auto('#d8232a'), viene: auto('#ece8dc'), otro: auto('#7da7b8') };
  const unico: Guion = {
    id: 'unico', dura: 27, fijos: [],
    patrulla: { ruta: sube, claves: [[-2, [DER, 75]], [0, [DER, 65]], [8, [2, 28]], [12, [2, 15]], [25, [5.4, -58]], [27, [DER, -65]], [29, [DER, -75]]] },
    ranuras: [{
      momento: 1,
      faltas: [{ papeles: [
        { actor: 'vuelta', falta: '252', desde: 5.2, pista: { ruta: enU, direccional: 'izq', claves: [[-30, [2, 16]], [4.6, [2, 16]], [7, [0, 10]], [8.8, [-2, 17]], [11, [-2, 31]], [13, [-2, 46]]] } },
        { actor: 'viene', porque: 'Venía por su carril y frenó porque el otro auto apareció después de la curva.', tienta: '252', pista: { ruta: baja, claves: [[3.6, [eje(-20) - 2, -20]], [6.2, [eje(-1) - 2, -1]], [7.4, [-2, 2.8]], [8.8, [-2, 3.4]], [12, [-2, 20]], [15.4, [-2, 44]]] } },
      ] }],
      bien: [{ papeles: [{ actor: 'vuelta', tienta: '252', porque: 'Tomó la curva por su carril, sin dar vuelta en U.', pista: { ruta: sube, claves: [[-30, [2, 16]], [4.6, [2, 16]], [8, [eje(0) + 2, 0]], [14, [eje(-40) + 2, -40]], [17, [DER, -66]]] } }] }],
    }, enMarcha(2, 'otro', { ruta: baja, claves: [[14.6, [-2.3, -53]], [22, [eje(-26) - 2, -26]]] }, 15.4)],
  };
  return { id: 'curva', largo, cx: 3, grupo: poblar(base, actores), actores, creibles: ['252', '197-I', '204-I', '215', '249', '227', '221'], guiones: [unico] };
}

// ───────── vía rápida con salida ─────────

export function viaRapida(): Tramo {
  const m = materiales();
  const largo = 140;
  const base = piso(largo);
  acera(base, -1, -70, 70);
  orilla(base, 1, [[25, -20.5], [15.4, -10.4], [11.6, -1], [11.4, 16], [HX, 28], [HX, 70]], [0, 0]);
  orilla(base, 1, [[HX, -70], [HX, -16], [9, -13.6], [13, -18.4], [23, -27.4]], [0, 0]);
  marcas(base, -70.8, 70.8);
  // Isleta pintada entre la vía y la salida.
  const der = (z: number) => (z > 2 ? HX : z > -14 ? HX + ((2 - z) / 16) * 2.6 : 10.4);
  const raya = (a: P, b: P, w: number) => {
    const o = Z.raya(w, Math.hypot(b[0] - a[0], b[1] - a[1]), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.atan2(b[0] - a[0], b[1] - a[1]));
    return o;
  };
  const rayas = [raya([HX - 0.1, 14], [HX - 0.1, -15], 0.2), raya([HX, 14], [der(-14), -14], 0.2)];
  for (let z = 6; z > -13; z -= 1.9) rayas.push(raya([HX, z - 1], [der(z - 1) - 0.05, z], 0.42));
  base.add(Z.unir(rayas, m.pintura), Z.discontinua(m, [HX, 15], [HX, 27], 0.18));
  base.add(letrero('SALIDA ↗', HX + 5, -20, { fondo: '#0d7a45', tinta: '#ffffff', w: 3.4, h: 1.5, alto: 2.8 }), letrero('SALIDA', HX + 2.2, 40, { fondo: '#0d7a45', tinta: '#ffffff', w: 3, h: 1.4, alto: 2.8 }));
  casas(base, -1, HX, largo, 131);
  const r = Z.semilla(19);
  for (const [x, z] of [[12, 36], [16, 48], [12, 60], [17, 24], [20, 8], [12, -52], [17, -60], [21, -50]]) base.add(r() < 0.5 ? Z.arbol(x, z, r, true) : Z.palmera(x, z, 5, r));
  const actores = { sale: auto('#cf2a2a'), campo: auto('#e0a12f'), atras: auto('#5d3f8f'), viene: auto('#4d9aa8') };
  const rampa: P[] = [[IZQ, 150], [IZQ, 44], [4, 38], [DER, 31], [9.2, 22], [9.6, 14], [10.2, 2], [13.2, -8.6], [19, -17.6], [26, -23.6], [44, -34]];
  const cruza: P[] = [[IZQ, 150], [IZQ, 22], [3.4, 14], [6.4, 5], [9.4, -4], [13.8, -11.4], [20, -18.6], [27, -24.4], [44, -34]];
  const campo: P[] = [[IZQ, 150], [IZQ, -14], [3.4, -20], [6.4, -27], [10, -33], [16, -38], [26, -41], [44, -42]];
  const seVa = 'Tomó el carril de salida y dejó la vía por el lugar señalado.';
  const doble: P[] = [[DER, -44], [DER, -34], [DER, -20], [DER, -8], [5.98, -20], [5.98, -34], [5.98, -160]];
  const unico: Guion = {
    id: 'unico', dura: 33.6, fijos: [],
    patrulla: alNorte(DER, [[-2, 80], [0, 70], [10.6, 16], [12.4, 11], [17.8, 11], [20, 1], [31.6, -60], [33.6, -70], [35.6, -80]]),
    ranuras: [
      {
        momento: 1,
        faltas: [
          { papeles: [{ actor: 'sale', falta: '222', desde: 10.6, pista: { ruta: cruza, direccional: 'der', claves: [[4, [IZQ, 65]], [8.6, [IZQ, 22]], [10.8, [6.4, 5]], [13.6, [13.8, -11.4]], [16, [20, -18.6]], [19.4, [42, -33]]] } }] },
        ],
        bien: [{ papeles: [{ actor: 'sale', tienta: '222', porque: seVa, pista: { ruta: rampa, direccional: 'der', claves: [[1.2, [IZQ, 79]], [4.6, [IZQ, 44]], [6, [DER, 31]], [8.2, [9.6, 14]], [11, [13.2, -8.6]], [14.6, [42, -33]]] } }] }],
      },
      {
        momento: 1,
        faltas: [{ papeles: [{ actor: 'atras', falta: '221', desde: 11.6, pista: { ruta: doble, reversa: [-40, 17.3], claves: [[-30, 10], [11.2, 10], [16.4, 35], [17.3, 35.6], [19.2, 43], [23, 78], [27, 126]] } }] }],
        bien: [{ papeles: [] }],
      },
      {
        momento: 1,
        faltas: [{ papeles: [{ actor: 'campo', falta: '220', desde: 21.2, pista: { ruta: campo, claves: [[15.4, [IZQ, 25]], [18, [IZQ, 4]], [20.4, [IZQ, -15]], [22.2, [6.4, -27]], [25.2, [13, -36]], [27.6, [20, -39.6]], [31.6, [42, -42]]] } }] }],
        bien: [{ papeles: [{ actor: 'campo', tienta: '220', porque: 'Sigue por la vía, dentro de su carril. No infringe.', pista: alNorte(IZQ, [[15.4, 25], [20.4, -20], [27.4, -100]]) }] }],
      },
      enMarcha(2, 'viene', alSur(-IZQ, [[20.4, -53], [28, -27]]), 20.8),
    ],
  };
  return { id: 'viaRapida', largo, cx: 3, grupo: poblar(base, actores), actores, creibles: ['222', '220', '221', '197-I', '204-I', '249', '215'], guiones: [unico] };
}

// ───────── obra con banderero ─────────

export function obra(): Tramo {
  const largo = 100;
  const base = piso(largo);
  acera(base, 1, -50, 50);
  acera(base, -1, -50, 50);
  marcas(base, -50.8, 50.8);
  casas(base, 1, HX, largo, 141);
  casas(base, -1, HX, largo, 142);
  for (let z = -10; z >= -34; z -= 4) base.add(cono(4.35, z));
  base.add(barrera(2.5, -9.4, 3), barrera(2.5, -35, 3), escombro(2.4, -16), escombro(2.7, -23), escombro(2.3, -29), cubeta(1.5, -19.5), letrero('OBRA', HX + 2, 30, { fondo: '#f27a1a', tinta: '#17191c', w: 2.8, h: 1.4, alto: 2.6 }));
  const actores = { pasa: auto('#c5472f'), banderero: banderero(), viene: auto('#4d9aa8') };
  const PARA = 10;
  const cuela: P[] = [[IZQ, 150], [IZQ, 6], [2.6, 1], [3.6, -3], [5.4, -8], [DER, -12], [DER, -150]];
  const unico: Guion = {
    id: 'unico', dura: 29.4,
    fijos: [{ actor: 'banderero', pista: quieto(4.25, 3.4) }],
    animar: (t) => {
      const siga = t > 15.6;
      actores.banderero.siga(siga);
      if (siga) actores.banderero.rotation.y = Math.PI / 2;
    },
    patrulla: alNorte(DER, [[-2, 62], [0, 50], [5, 25], [8, PARA], [17.4, PARA], [20, 0], [29.4, -50], [31.4, -61]]),
    ranuras: [{
      momento: 1,
      faltas: [{ papeles: [{ actor: 'pasa', falta: '322-I', desde: 6.8, pista: { ruta: cuela, claves: [[1, [IZQ, 59]], [5, [IZQ, 22]], [6.8, [IZQ, 8]], [8.4, [3.6, -3]], [9.8, [DER, -12]], [13, [DER, -42]]] } }] }],
      bien: [{ papeles: [{ actor: 'pasa', tienta: '322-I', porque: 'Se detuvo mientras el banderero extendía la bandera, y siguió cuando la bajó.', pista: { ruta: cuela, claves: [[1, [IZQ, 59]], [5, [IZQ, 23]], [7.4, [IZQ, PARA]], [15.8, [IZQ, PARA]], [18.2, [5.4, -8]], [24, [DER, -62]], [25.6, [DER, -80]]] } }] }],
    }, enMarcha(2, 'viene', alSur(-IZQ, [[19, -44], [27, -20]]), 19.4)],
  };
  return { id: 'obra', largo, cx: 2, grupo: poblar(base, actores), actores, creibles: ['322-I', '226', '197-I', '204-I', '249', '215', '232'], guiones: [unico] };
}
