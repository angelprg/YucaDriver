import { Group } from 'three';
import { cilindro } from '../engine/emblemas';
import type { Pista } from '../engine/escenario';
import { liso } from '../engine/materiales';
import { ambulancia, ciclista, escolar, haz } from '../engine/moviles';
import * as O from '../engine/objetos';
import * as L from '../engine/paisajes';
import * as Z from '../engine/piezas';
import type { P } from '../engine/trayecto';
import * as E from '../engine/emblemas';
import { materiales } from '../scenes/calles';
import { paraLateral, aparcado, acera, alNorte, alSur, auto, biciPiso, casas, conMotor, DER, enMarcha, fundido, HX, IZQ, ligero, marcas, orilla, piso, quieto, VERDE } from './calle';
import type { Guion, Papel, Ranura, Tramo } from './tipos';

const ESTACIONADO = 'Está estacionado donde se permite, así que no infringe.';
const armar = (base: Group, actores: Tramo['actores'], ...sueltos: Group[]) => {
  const g = new Group();
  g.add(Z.fundir(base), ...sueltos, ...Object.values(actores));
  return g;
};
/** Calzada recta con camellón, banquetas y, si se pide, una calle que llega por el oriente. */
function avenida(largo: number, calle?: number, bahia?: { z0: number; z1: number; fondo: number }) {
  const g = piso(largo);
  const f = largo / 2;
  acera(g, -1, -f, f);
  if (calle === undefined) acera(g, 1, -f, f, bahia);
  else {
    const [sur, norte] = bahia && bahia.z0 > calle ? [bahia, undefined] : [undefined, bahia];
    acera(g, 1, calle + 3.5, f, sur, [1, 0]);
    acera(g, 1, -f, calle - 3.5, norte, [0, 1]);
  }
  return g;
}
const cajones = (g: Group, x: number, zs: number[], ancho = 2.5) => zs.forEach((z) => g.add(Z.continua(materiales(), x, z, ancho, 0.14)));
/** Vuelta a la derecha hacia una calle en z. */
const alOriente = (z: number): P[] => [[DER, 150], [DER, 0], [DER, z + 9], [6.6, z + 4.4], [9.6, z + 1.2], [15, z], [44, z]];

// ───────── escuela con paso peatonal ─────────

export function escuela(): Tramo {
  const m = materiales();
  const largo = 100;
  const base = avenida(largo);
  marcas(base, -50.8, -2.4);
  marcas(base, 2.4, 50.8);
  base.add(Z.paso(m, 'x', -HX, HX, 0), Z.continua(m, (HX + 0.75) / 2, 2.7, HX - 0.95, 0.45), Z.continua(m, -(HX + 0.75) / 2, -2.7, HX - 0.95, 0.45));
  casas(base, 1, HX, largo, 41, [[-26, 8]]);
  casas(base, -1, HX, largo, 42, [[-5, 5]]);
  base.add(L.escuela(HX + 11, -13));

  const actores = {
    pasa: auto('#b8433a'), tira: auto('#4d6fa8'), nino1: escolar('#d8232a'), nino2: escolar('#2f6fc4'),
    auxiliar: O.auxiliarEscolar(), baston: O.conBastonBlanco(), botella: O.botella(),
  };
  actores.botella.scale.setScalar(1.9);
  const PARA = 5.3;
  const patrulla = alNorte(DER, [[-2, 60], [0, 50], [4, 30], [8.4, PARA], [16.5, PARA], [18.6, -2], [28, -50], [30, -60]]);
  const sigue = alNorte(IZQ, [[2, 54], [5, 29], [8.6, 0], [14.6, -48]]);
  const espera = alNorte(IZQ, [[2, 54], [6, 20], [8.2, PARA], [14, PARA], [16, -3], [20.4, -51], [22, -70]]);
  const cruza = (x: number, z: number, sale: number, llega: number): Pista => ({ ruta: [[x, z], [0, z], [-30, z]], claves: [[-10, 0.1], [sale, 0.1], [llega, x + 11], [llega + 6, x + 20]] });
  const paso = (falta: string, porque: string, otros: Papel[]): Ranura => ({
    momento: 1,
    faltas: [{ papeles: [{ actor: 'pasa', falta, desde: 7.9, pista: sigue }, ...otros] }],
    bien: [{ papeles: [{ actor: 'pasa', tienta: falta, porque, pista: espera }, ...otros] }],
  });
  // La botella sale del auto que viene y se queda en el pavimento.
  const viene = alSur(-IZQ, [[17, -47], [19.6, -35], [27.4, -9]]);
  const tira: Ranura = {
    momento: 2,
    faltas: [{ papeles: [
      { actor: 'tira', falta: '205-VI', desde: 19.9, pista: viene },
      { actor: 'botella', pista: { ruta: [[-2.8, -34], [-4.4, -31.5], [-5.4, -28.4]], claves: [[19.7, 0], [21, 5.6], [30, 5.8]] } },
    ] }],
    bien: [{ papeles: [{ actor: 'tira', tienta: '205-VI', porque: 'Circula por su carril y no arrojó nada a la calle.', pista: viene }] }],
  };
  const guion = (id: string, r: Ranura): Guion => ({ id, dura: 28, patrulla, fijos: [], ranuras: [r, id === 'ninos' ? tira : { ...tira, comun: true }] });
  return {
    id: 'escuela', largo, cx: 2.2, grupo: armar(base, actores), actores, creibles: ['176-III', '241', '205-VI', '219', '197-I'],
    guiones: [
      guion('ninos', paso('176-III', 'Hizo alto total hasta que los escolares pasaron.', [{ actor: 'nino1', pista: cruza(10, 0.3, 6.2, 14.4) }, { actor: 'nino2', pista: cruza(11.3, -0.6, 6.2, 15) }])),
      guion('auxiliar', paso('174', 'Se detuvo como lo indicó el auxiliar escolar.', [
        { actor: 'nino1', pista: cruza(10, -0.5, 9.6, 17.4) }, { actor: 'nino2', pista: cruza(11.3, -1.2, 9.6, 17.8) },
        { actor: 'auxiliar', pista: { ruta: [[5.3, -2], [5.3, 0.9], [5.4, 1.4], [7.4, 1.9], [12, 1.9]], claves: [[-30, [5.3, 0.9]], [13.4, [5.3, 0.9]], [16, [10, 1.9]], [40, [10.4, 1.9]]] } },
      ])),
      guion('baston', paso('191', 'Se detuvo para que la persona con bastón blanco cruzara.', [{ actor: 'baston', pista: cruza(9.6, 0, 6, 17.4) }])),
    ],
  };
}

// ───────── mercado: cajones y una calle a la derecha ─────────

export function mercado(): Tramo {
  const [largo, ZS, X] = [100, -28, 9.15];
  const base = avenida(largo, ZS, { z0: -6, z1: 40, fondo: 2.6 });
  marcas(base, -50.8, 50.8);
  cajones(base, HX + 1.35, [-3.6, 3.6, 10.8, 18, 25.2, 32.4, 39.4]);
  casas(base, 1, HX + 2.6, largo, 44, [[ZS - 5, ZS + 5], [4, 22]]);
  casas(base, -1, HX, largo, 45);
  base.add(O.local('MERCADO', HX + 8.6, 13, '#d9694a', 3), O.pinta(2.3, 6.9, X, 14.4, '#1557b8'));
  const conPermiso = Z.auto('#ece8dc');
  const tarjeton = O.simboloAcceso(0, 0, 1.15);
  tarjeton.position.set(0, 1.6, 0.4);
  conPermiso.add(tarjeton);

  const actores = {
    ocupa: auto('#7b2f3f'), permiso: ligero(conPermiso), chueco: auto('#2f8f5b'), gira: auto('#e0a12f'),
    e1: auto('#5b6f86'), e2: auto('#f1efe8'), e3: auto('#3c4650'),
  };
  const lugar = (actor: string, z: number): Papel => ({ actor, pista: quieto(X, z), apagado: true, porque: ESTACIONADO, tienta: '261-I' });
  const giro: Pista = { ruta: alOriente(ZS), claves: [[-9, [DER, 45]], [7.4, [DER, -13]], [9.3, [DER, -19]], [11.6, [9.6, ZS + 1.2]], [14.4, [17, ZS]], [18, [42, ZS]]] };
  const unico: Guion = {
    id: 'unico', dura: 20,
    patrulla: alNorte(DER, [[-2, 60], [0, 50], [10, 0], [20, -50], [22, -60]]),
    fijos: [lugar('e1', 21.6), lugar('e2', 7.2), lugar('e3', 0)],
    ranuras: [
      {
        momento: 1,
        faltas: [{ papeles: [{ actor: 'ocupa', falta: '270', desde: 1, apagado: true, pista: quieto(X, 14.4) }] }],
        bien: [{ papeles: [{ actor: 'permiso', tienta: '270', apagado: true, pista: quieto(X, 14.4), porque: 'Lleva a la vista el tarjetón azul para personas con discapacidad: puede usar ese lugar.' }] }],
      },
      {
        momento: 1,
        faltas: [{ papeles: [{ actor: 'chueco', falta: '261-I', desde: 1, apagado: true, pista: { ruta: [[X - 1.2, 31], [X, 28.4], [X + 1.7, 24.6]], claves: [[-30, 2.6], [90, 2.6]] } }] }],
        bien: [{ papeles: [{ actor: 'chueco', tienta: '261-I', apagado: true, pista: quieto(X, 28.8), porque: 'Sus ruedas están paralelas y junto a la acera. No infringe.' }] }],
      },
      {
        momento: 2,
        faltas: [{ papeles: [{ actor: 'gira', falta: '249', desde: 9.4, pista: giro }] }],
        bien: [{ papeles: [{ actor: 'gira', tienta: '249', porque: 'Avisó con la luz direccional antes de dar vuelta.', pista: { ...giro, direccional: 'der' } }] }],
      },
    ],
  };
  return { id: 'mercado', noPrimero: true, largo, cx: 2.6, grupo: armar(base, actores), actores, creibles: ['270', '261-I', '249', '265-VII', '197-I', '204-I'], guiones: [unico] };
}

// ───────── vehículo de emergencia ─────────

export function emergencia(): Tramo {
  const largo = 120;
  const base = avenida(largo);
  marcas(base, -60.8, 60.8);
  casas(base, 1, HX, largo, 51, [[-34, -12]]);
  casas(base, -1, HX, largo, 53);
  base.add(L.convento(HX + 13, -23, 0.7, -Math.PI / 2));
  const amb = ambulancia();
  const actores = { ambulancia: conMotor(amb, 2.8, 0.7), delante: auto('#3f78c9') };
  const animar = (t: number) => amb.destello(t);
  const libre: Papel = { actor: 'ambulancia', pista: alNorte(IZQ, [[6.6, 43], [13.6, -28], [15.4, -47]]) };
  const orillado: P[] = [[IZQ, 150], [IZQ, 26], [3.4, 20], [5.6, 14], [6.3, 9], [6.3, 2], [DER, -10], [DER, -150]];
  const cede: Papel = {
    actor: 'delante', porque: 'Se orilló a la derecha y dejó pasar a la ambulancia.', tienta: '287',
    pista: { ruta: orillado, claves: [[0.2, [IZQ, 73]], [3, [IZQ, 46]], [6, [3.4, 20]], [8.6, [6.3, 8]], [13.6, [6.3, 8]], [16.4, [DER, -8]], [22, [DER, -60]]] },
  };
  const guion = (id: string, momento1: Ranura): Guion => ({
    id, dura: 33.4, fijos: [], ranuras: [momento1], animar,
    patrulla: alNorte(DER, [[-2, 70], [0, 60], [5, 35], [7.4, 27], [15.6, 27], [18, 17], [31.4, -50], [33.4, -60], [35.4, -70]]),
  });
  return {
    id: 'emergencia', largo, cx: 2.2, grupo: armar(base, actores), actores, creibles: ['287', '286', '232', '197-I', '226', '204-I', '215'],
    guiones: [
      guion('cede', {
        momento: 1,
        faltas: [{ papeles: [
          { actor: 'delante', falta: '287', desde: 9.6, pista: alNorte(IZQ, [[0.2, 73], [3, 46], [6.4, 18], [8.5, 8], [14, -12], [16.4, -30], [18, -46]]) },
          { actor: 'ambulancia', pista: alNorte(IZQ, [[6.6, 43], [8.2, 26], [9.6, 14], [14.2, -4], [16.6, -21], [18.6, -40]]) },
        ] }],
        bien: [{ papeles: [cede, libre] }],
      }),
      guion('sigue', {
        momento: 1,
        faltas: [{ papeles: [libre, { actor: 'delante', falta: '286', desde: 8, pista: alNorte(IZQ, [[7.6, 42], [14.5, -28], [16.4, -47]]) }] }],
        bien: [{ papeles: [{ ...cede, tienta: '286', porque: 'Le cedió el paso y no la siguió.' }, libre] }],
      }),
    ],
  };
}

// ───────── salidas a la avenida: cochera o calle ─────────

const FRENA_VA = alNorte(IZQ, [[-0.6, 67], [3.6, 27], [5.2, 17.6], [8.6, 16.6], [10.4, 6], [14.4, -34], [17.6, -76]]);
const LIBRE_VA = alNorte(IZQ, [[-0.6, 67], [5.2, 14], [12.4, -52]]);
const VA_BIEN = 'Circula por la avenida y tiene la preferencia. No infringe.';
/** Entra a la avenida desde (12.4, 12) hasta el carril izquierdo. */
const entrada: P[] = [[44, 12], [26, 12], [12.4, 12], [9, 11.6], [5, 9], [2.9, 4], [IZQ, -2], [IZQ, -150]];

export function cocheras(): Tramo {
  const m = materiales();
  const [largo, X] = [100, 9.15];
  const base = avenida(largo, undefined, { z0: -42, z1: -12, fondo: 2.6 });
  marcas(base, -50.8, 50.8);
  cajones(base, HX + 1.35, [-41, -33.4, -24, -16.6]);
  casas(base, 1, HX, largo, 61, [[3, 21], [-48, -4]]);
  casas(base, -1, HX, largo, 62);
  base.add(
    Z.losa(Z.poligono([[7.55, 9.6], [24, 9.6], [24, 14.4], [7.55, 14.4]]), 0.25, liso('#d8d2c4', 0.95)),
    O.local('COCHERA', HX + 13, -0.4, '#5fa7ab'), L.hacienda(HX + 15, -27, 0.62, -Math.PI / 2),
    Z.continua(m, 7.85, 12, 0.2, 4.6),
  );
  const actores = { sale: auto('#c5472f'), va: auto('#f1efe8'), arranca: auto('#6c5aa8'), b: auto('#7da7b8'), e1: auto('#c9a24b') };
  const reversa: P[] = [[IZQ, -30], [IZQ, -6], [2.6, 3], [4, 8.4], [8, 11.4], [12.4, 12], [20, 12]];
  const cruzaB: P[] = [[IZQ, 150], [IZQ, 10], [3, 4], [5.4, -4], [DER, -9], [DER, -150]];
  const guion: Guion = {
    id: 'unico', dura: 26.6,
    patrulla: alNorte(DER, [[-2, 62], [0, 50], [5.6, 24], [9, 17.6], [11.4, 12.4], [13.6, 7], [16.8, -2], [26.6, -50], [28.6, -60]]),
    fijos: [],
    ranuras: [
      aparcado('e1', quieto(X, -28.8), ESTACIONADO, '265-VII'),
      {
        momento: 1,
        faltas: [
          { papeles: [
            { actor: 'sale', falta: '244', desde: 4.8, pista: { ruta: entrada, claves: [[-30, [12.4, 12]], [4.2, [12.4, 12]], [6.4, [5, 9]], [7.8, [2.6, 1]], [11, [IZQ, -24]], [14.4, [IZQ, -60]]] } },
            { actor: 'va', pista: FRENA_VA, porque: VA_BIEN, tienta: '244' },
          ] },
          { papeles: [
            { actor: 'sale', falta: '246', desde: 3.4, pista: { ruta: reversa, reversa: [-40, 99], claves: [[-30, [IZQ, -6]], [2.2, [IZQ, -6]], [5, [2.6, 3]], [7.4, [8, 11.4]], [9, [13, 12]], [60, [13, 12]]] } },
            { actor: 'va', pista: FRENA_VA, porque: VA_BIEN, tienta: '246' },
          ] },
        ],
        bien: [{ papeles: [
          { actor: 'sale', tienta: '244', porque: 'Espera en la cochera a que pasen los que circulan por la avenida.', pista: { ruta: entrada, direccional: 'der', claves: [[-30, [12.4, 12]], [60, [12.4, 12]]] } },
          { actor: 'va', pista: LIBRE_VA, porque: VA_BIEN },
        ] }],
      },
      {
        momento: 2,
        faltas: [{ papeles: [
          { actor: 'arranca', falta: '196-III', desde: 13, pista: { ruta: [[X, 0], [X, -20.2], [8.4, -23.2], [6.4, -27.6], [DER, -32], [DER, -150]], direccional: 'izq', claves: [[-30, [X, -20.2]], [12.6, [X, -20.2]], [15, [6.4, -27.6]], [17.4, [DER, -38]], [21, [DER, -72]]] } },
          { actor: 'b', porque: VA_BIEN, tienta: '196-III', pista: { ruta: cruzaB, claves: [[8.8, [IZQ, 32]], [10.8, [IZQ, 14]], [12.4, [5, -2.4]], [14, [DER, -10.6]], [16, [DER, -12]], [18.6, [DER, -26]], [26, [DER, -110]]] } },
        ] }],
        bien: [{ papeles: [
          { actor: 'arranca', tienta: '196-III', porque: 'Avisa que quiere salir, pero espera a que pasen los demás.', pista: { ...quieto(X, -20.2), direccional: 'izq' } },
          { actor: 'b', porque: VA_BIEN, pista: { ruta: cruzaB, claves: [[8.8, [IZQ, 32]], [12.4, [5.4, -4]], [15, [DER, -28]], [19.4, [DER, -76]]] } },
        ] }],
      },
    ],
  };
  return { id: 'cocheras', largo, cx: 2.6, grupo: armar(base, actores), actores, creibles: ['244', '246', '196-III', '249', '265-VII', '226', '197-I'], guiones: [guion] };
}

export function lateral(): Tramo {
  const m = materiales();
  const [largo, ZS, X] = [100, 12, 9.15];
  const base = avenida(largo, ZS, { z0: -40, z1: 4.4, fondo: 2.6 });
  marcas(base, -50.8, 50.8);
  cajones(base, HX + 1.35, [-38.4, -31.2, -24, -16.8, -9.6]);
  casas(base, 1, HX + 2.6, largo, 71, [[ZS - 12, ZS + 5], [-40, -18]]);
  casas(base, -1, HX, largo, 72);
  base.add(E.casasCamara(HX + 15, -29));
  const ceda = new Group();
  ceda.add(Z.fundir((() => { const g = new Group(); g.add(paraLateral(O.senalCeda(0, 0), HX + 1.9, ZS - 4.9, 'CEDA', [HX + 3.2, ZS]), Z.continua(m, HX + 1.1, ZS, 0.45, 6)); return g; })()));
  const actores = { entra: auto('#e07b2f'), va: auto('#3f78c9'), cerca: auto('#5d3f8f'), e1: auto('#f1efe8'), e2: auto('#b8433a') };
  const guion = (id: string, falta: string, conSenal: boolean, porque: string): Guion => ({
    id, dura: 22.6,
    animar: () => { ceda.visible = conSenal; },
    patrulla: alNorte(DER, [[-2, 62], [0, 50], [5.6, 24], [9, 17.6], [11.4, 7], [22.6, -50], [24.6, -60]]),
    fijos: [],
    ranuras: [
      aparcado('e1', quieto(X, -13.2), ESTACIONADO, '265-VII'), aparcado('e2', quieto(X, -34.8), ESTACIONADO, '265-VII'),
      {
        momento: 1,
        faltas: [{ papeles: [
          { actor: 'entra', falta, desde: 4.8, pista: { ruta: entrada, claves: [[-2, [42, 12]], [2, [24, 12]], [4.4, [11.4, 12]], [6.4, [5, 9]], [7.8, [2.6, 1]], [11, [IZQ, -24]], [14.4, [IZQ, -60]]] } },
          { actor: 'va', pista: FRENA_VA, porque: VA_BIEN, tienta: falta },
        ] }],
        bien: [{ papeles: [
          { actor: 'entra', tienta: falta, porque, pista: { ruta: entrada, direccional: 'der', claves: [[-4, [42, 12]], [1.4, [20, 12]], [3.6, [12, 12]], [60, [12, 12]]] } },
          { actor: 'va', pista: LIBRE_VA, porque: VA_BIEN },
        ] }],
      },
      {
        momento: 2,
        faltas: [{ papeles: [{ actor: 'cerca', falta: '265-I', desde: 3, apagado: true, pista: quieto(X, 1.9) }] }],
        bien: [{ papeles: [{ actor: 'cerca', tienta: '265-I', apagado: true, pista: quieto(X, -20.4), porque: 'Está a más de 15 metros de la intersección. No infringe.' }] }],
      },
    ],
  });
  return {
    id: 'lateral', largo, cx: 2.6, grupo: armar(base, actores, ceda), actores, creibles: ['312-II', '247-IV', '265-I', '249', '197-I', '226', '204-I'],
    guiones: [
      guion('ceda', '312-II', true, 'Se detuvo ante la señal de ceda el paso y espera.'),
      guion('te', '247-IV', false, 'Su calle termina en la avenida, y espera a que pasen los que circulan por ella.'),
    ],
  };
}

// ───────── bulevar sin camellón ─────────

/** Auto con una llanta en el piso: va ladeado y el hule aplastado sobresale. */
function sinAire() {
  const a = Z.auto('#e0b23a');
  const luces = a.children.filter((o) => o instanceof Group && !o.visible);
  const [g, cuerpo] = [new Group() as Z.Auto, new Group()];
  cuerpo.add(...a.children.filter((o) => !luces.includes(o)));
  cuerpo.rotation.set(0.05, 0, 0.1);
  const hule = cilindro(0.62, 0.72, 0.09, liso('#0d0e10', 1), -1.02, 0.06, 1.36, 18);
  g.add(cuerpo, ...luces, hule, cilindro(0.2, 0.2, 0.05, liso('#b9bec4', 0.35, 0.8), -1.02, 0.14, 1.36, 8));
  g.frenar = a.frenar;
  g.direccional = a.direccional;
  g.rodar = () => {};
  return ligero(g);
}

export function bulevar(): Tramo {
  const m = materiales();
  const largo = 140;
  const base = avenida(largo);
  marcas(base, 56, 70.8);
  marcas(base, -70.8, -62);
  for (let z = -59; z < 55; z += 6) base.add(Z.continua(m, 0, z, 0.24, 3.4, m.amarillo));
  for (const s of [-1, 1]) base.add(Z.discontinua(m, [s * 4.25, -62], [s * 4.25, 56]));
  casas(base, 1, HX, largo, 81, [[-46, -8]]);
  casas(base, -1, HX, largo, 83);
  base.add(L.convento(HX + 13, -27, 0.72, -Math.PI / 2));

  const tablones = O.camionetaTablones();
  const tuerto = conMotor(fundido(Z.auto('#8d979f')), 2.1, 0.56, [1]);
  const alta = auto('#ece8dc');
  alta.add(haz(20, 4.4, 0.46));
  const actores = {
    contra: auto('#cf2a2a'), plana: sinAire(), cierra: auto('#2e8b84'), viene: auto('#7da7b8'),
    carga: conMotor(tablones, 2.35, 0.62), tuerto, alta,
  };
  const pasa: [number, number][] = [[6, 54.5], [16.8, -65]];
  const porIzq = alNorte(IZQ, pasa);
  const lado: Ranura = {
    momento: 1,
    faltas: [{ papeles: [{ actor: 'contra', falta: '229', desde: 6.2, pista: alNorte(-IZQ, pasa) }] }],
    bien: [{ papeles: [{ actor: 'contra', tienta: '229', porque: 'Circula a la derecha de la línea central, en su carril.', pista: porIzq }] }],
  };
  const lento = alSur(-DER, [[14, -52], [22, -25]]);
  const corta: P[] = [[IZQ, 150], [IZQ, -24], [3.2, -27], [5.4, -31], [DER, -34], [DER, -150]];
  const suave: P[] = [[IZQ, 150], [IZQ, -20], [3.2, -28], [5.2, -38], [DER, -46], [DER, -150]];
  const varios: Ranura = {
    momento: 2,
    faltas: [
      { papeles: [{ actor: 'plana', falta: '215', desde: 14.4, pista: lento }] },
      { papeles: [{ actor: 'cierra', falta: '226', desde: 17.4, pista: { ruta: corta, claves: [[13.4, [IZQ, 17.4]], [17.4, [IZQ, -25]], [18.2, [5.4, -31]], [20, [DER, -45]], [25.6, [DER, -112]]] } }] },
    ],
    bien: [
      { papeles: [{ actor: 'viene', pista: lento, porque: 'Circula por su carril y sus llantas están bien.', tienta: '215' }] },
      { papeles: [{ actor: 'cierra', tienta: '226', porque: 'Avisó con la direccional y cambió de carril poco a poco, con espacio.', pista: { ruta: suave, direccional: 'der', claves: [[13.4, [IZQ, 17.4]], [16.6, [IZQ, -20]], [19.4, [DER, -46]], [25, [DER, -108]]] } }] },
    ],
  };
  const luces: Ranura = {
    momento: 2,
    faltas: [{ papeles: [{ actor: 'tuerto', falta: '29', desde: 14.4, pista: lento }] }, { papeles: [{ actor: 'alta', falta: '274-I', desde: 15, pista: lento }] }],
    bien: [{ papeles: [{ actor: 'viene', pista: lento, porque: 'Lleva los dos faros encendidos y en luz baja.', tienta: '274-I' }] }],
  };
  const carga = (cumple: boolean) => () => tablones.poner(cumple, cumple ? 2 : 0);
  const tabla: Ranura = {
    momento: 1,
    faltas: [{ animar: carga(false), papeles: [{ actor: 'carga', falta: '281', desde: 6.4, pista: porIzq }] }],
    bien: [{ animar: carga(true), papeles: [{ actor: 'carga', tienta: '281', porque: 'Lleva el indicador de peligro y las dos banderolas rojas en la carga que sobresale.', pista: porIzq }] }],
  };
  const guion = (id: string, ranuras: Ranura[], solo?: Guion['solo']): Guion => ({
    id, dura: 28, solo, fijos: [], ranuras, patrulla: alNorte(DER, [[-2, 80], [0, 70], [14, 0], [28, -70], [30, -80]]),
  });
  return {
    id: 'bulevar', largo, cx: 1.4, grupo: armar(base, actores), actores, creibles: ['229', '215', '226', '197-I', '204-I', '29', '281'],
    guiones: [guion('dia', [lado, varios]), guion('noche', [lado, luces], 'noche'), guion('lluvia', [tabla, varios], 'lluvia')],
  };
}

// ───────── ciclovía que cruza una calle ─────────

export function cicloLateral(): Tramo {
  const m = materiales();
  const [largo, ZS, BICI, B] = [100, -20, 8.85, 9.95];
  const base = piso(largo);
  acera(base, -1, -50, 50);
  orilla(base, 1, [[B, ZS + 3.5], [B, 40], [HX, 42.4], [HX, 50]], [1, 0]);
  orilla(base, 1, [[HX, -50], [HX, -42.4], [B, -40], [B, ZS - 3.5]], [0, 1]);
  marcas(base, -50.8, 50.8);
  base.add(O.pinta(1.9, 79, BICI, 0, VERDE), Z.continua(m, HX + 0.05, 0, 0.16, 80), Z.continua(m, HX + 2.12, (ZS + 43.5) / 2, 0.16, 36.5 - ZS), Z.continua(m, HX + 2.12, (ZS - 43.5) / 2, 0.16, 36.5 + ZS));
  for (const z of [34, 18, 2, -9, -20, -34]) base.add(biciPiso(BICI, z));
  casas(base, 1, HX + 2.2, largo, 91, [[ZS - 5, ZS + 5], [-6, 16]]);
  casas(base, -1, HX, largo, 92);
  base.add(E.palacioCanton(HX + 13, 1));
  const actores = { cruza: auto('#b8433a'), ciclista: ciclista('#e36a2a'), viene: auto('#4d9aa8') };
  const giro = alOriente(ZS);
  const patrulla = alNorte(DER, [[-2, 60], [0, 50], [5, 26], [8, 14], [13.6, 2], [16, -10], [24.4, -50], [26.4, -60]]);
  const unico: Guion = {
    id: 'unico', dura: 24.4, patrulla, fijos: [],
    ranuras: [
      {
        momento: 1,
        faltas: [{ papeles: [
          { actor: 'cruza', falta: '193-Quater', desde: 8.4, pista: { ruta: giro, direccional: 'der', claves: [[-9, [DER, 45]], [6, [DER, -3]], [8, [DER, -11]], [10, [9.6, ZS + 1.2]], [13, [17, ZS]], [17, [42, ZS]]] } },
          { actor: 'ciclista', pista: alNorte(BICI, [[-9, 44], [6, -5.4], [7.8, -10.6], [8.6, -11.4], [11.6, -11.6], [13.6, -15], [24.8, -34]]) },
        ] }],
        bien: [{ papeles: [
          { actor: 'cruza', tienta: '193-Quater', porque: 'Esperó a que el ciclista pasara antes de atravesar la ciclovía.', pista: { ruta: giro, direccional: 'der', claves: [[-9, [DER, 45]], [5.6, [DER, -4]], [7.6, [DER, -10]], [10.8, [DER, -10]], [13, [9.6, ZS + 1.2]], [15, [17, ZS]], [18.4, [42, ZS]]] } },
          { actor: 'ciclista', pista: alNorte(BICI, [[-9, 44], [6, -5.4], [9.6, -17.4], [13, -23], [24.8, -35]]) },
        ] }],
      },
      enMarcha(2, 'viene', alSur(-IZQ, [[14, -48], [21.8, -22]]), 14.6),
    ],
  };
  return { id: 'cicloLateral', noPrimero: true, noTras: ['bulevar', 'continua'], largo, cx: 2.8, grupo: armar(base, actores), actores, creibles: ['193-Quater', '249', '234-Bis', '218-II', '197-I', '204-I', '226'], guiones: [unico] };
}
