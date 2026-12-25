import { Group } from 'three';
import * as E from '../engine/emblemas';
import { cono, letrero, agente } from '../engine/moviles';
import { adultoMayor, barrera, flechaVuelta } from '../engine/objetos';
import * as L from '../engine/paisajes';
import * as Z from '../engine/piezas';
import type { P } from '../engine/trayecto';
import { materiales } from '../scenes/calles';
import { alNorte, alSur, auto, casas, DER, enMarcha, HX, IZQ, piso, quieto } from './calle';
import type { Guion, Papel, Tramo } from './tipos';

const [HZ, ALTO, LINEA] = [4, 11.2, 13.9];

/** Cruce de la avenida con una calle de doble sentido, con semáforo. */
function calzada(libres: [number, number][], semilla: number, emblema: Group) {
  const m = materiales();
  const base = piso(100);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) base.add(Z.esquina(m, sx, sz, HX, HZ, 4, 0, 44, 50));
  for (const s of [-1, 1]) {
    base.add(Z.camellon(m, 0, s > 0 ? ALTO - 0.3 : -50.8, s > 0 ? 50.8 : -ALTO + 0.3, 1.5));
    for (const x of [-4.25, 4.25]) base.add(Z.discontinua(m, [x, s * ALTO], [x, s * 50]));
    base.add(Z.paso(m, 'x', -HX, HX, s * 9), Z.paso(m, 'z', -HZ, HZ, s * (HX + 5)));
    base.add(Z.continua(m, (s * (HX + 0.75)) / 2, s * ALTO, HX - 0.75, 0.45), Z.continua(m, -s * (HX + 7.2), s * 2, 0.45, 4), Z.continua(m, s * (HX + 22), 0, 29, 0.16, m.amarillo));
  }
  casas(base, 1, HX, 100, semilla, libres);
  casas(base, -1, HX, 100, semilla + 2, [[-13, 13]]);
  base.add(emblema);
  return { base, luz: Z.semaforo(HX + 2.4, -6.2, 8.5) };
}

// ───────── 1. cruce con semáforo ─────────

export function cruce(): Tramo {
  const largo = 100;
  const { base, luz } = calzada([[-26, 12]], 7, E.palacioCanton(HX + 10, -13.3));
  const actores = {
    gris: auto('#8d979f'), rojo: auto('#cf2a2a'), verde: auto('#2f8f5b'), azul: auto('#3f78c9'), arena: auto('#d9c08a'),
    fila1: auto('#f1efe8'), fila2: auto('#e08a2e'), fila3: auto('#5b6f86'), peaton: Z.persona('#f2efe6', '#2f3f63'),
    agente: agente(), mayor: adultoMayor(),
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
  // Agente con el semáforo apagado: de espaldas a la avenida indica alto.
  const porRojo = rojo.ranuras[0];
  const cede = porRojo.bien[0].papeles[0];
  const conAgente: Guion = {
    id: 'agente', dura: rojo.dura, patrulla: rojo.patrulla, fijos: [...rojo.fijos.map((f) => ({ ...f, tienta: '306-I', porque: 'El agente está de lado para su calle: puede avanzar.' })), { actor: 'agente', pista: quieto(0, 0) }],
    animar: (t) => {
      luz.luz(null);
      actores.agente.rotation.y = t < VERDE_A ? 0 : Math.PI / 2;
    },
    ranuras: [{
      momento: 1,
      faltas: [{ papeles: [{ ...porRojo.faltas[0].papeles[0], falta: '306-I' }] }],
      bien: [{ papeles: [{ ...cede, tienta: '306-I', porque: 'Se detuvo porque el agente da la espalda a la avenida: eso indica alto.', pista: alNorte(IZQ, [[1, 56], [4.6, 24], [6.6, LINEA], [VERDE_A, LINEA], [VERDE_A + 2.4, 0], [VERDE_A + 7, -52], [VERDE_A + 12, -114]]) }] }],
    }],
  };
  // Vuelta a la izquierda desde el sentido contrario.
  const girar: P[] = [[-IZQ, -70], [-IZQ, -30], [-IZQ, -13.4], [-2.3, -6], [-0.6, -0.8], [3, 1.9], [9, 2], [44, 2]];
  const gira: Guion = {
    id: 'gira', dura: 21, fijos: [], animar: () => luz.luz('verde'),
    patrulla: alNorte(DER, [[-2, 60], [0, 50], [5.4, 24], [8.6, 16.4], [10.4, 11], [13, -4], [21, -50], [23, -60]]),
    ranuras: [{
      momento: 1,
      faltas: [{ papeles: [
        { actor: 'verde', falta: '243', desde: 5.6, pista: { ruta: girar, direccional: 'izq', claves: [[-30, [-IZQ, -13.4]], [5, [-IZQ, -13.4]], [7.8, [3, 1.9]], [10, [12, 2]], [13.4, [42, 2]]] } },
        { actor: 'gris', porque: 'Va de frente y tiene la preferencia sobre quien da vuelta a la izquierda.', tienta: '243', pista: alNorte(IZQ, [[0.6, 61], [3.2, 36], [5.8, 11.6], [7, 7.4], [9, 7], [10.8, -2], [14, -38], [17.4, -80]]) },
      ] }],
      bien: [{ papeles: [
        { actor: 'verde', tienta: '243', porque: 'Espera a que pasen los que vienen de frente antes de dar vuelta.', pista: { ruta: girar, direccional: 'izq', claves: [[-30, [-IZQ, -13.4]], [60, [-IZQ, -13.4]]] } },
        { actor: 'gris', porque: 'Va de frente con luz verde. No infringe.', pista: alNorte(IZQ, [[0.6, 61], [5.8, 11.6], [10, -28], [13.4, -62]]) },
      ] }],
    }],
  };
  const intermitente: Guion = {
    id: 'intermitente', dura: 21.4, animar: (t) => luz.luz(t % 1.1 < 0.6 ? 'rojo' : null),
    patrulla: alNorte(DER, [[-2, 62], [0, 50], [4, 26], [7, LINEA], [9.6, LINEA], [12.4, 4], [20.4, -44], [21.4, -50], [23.4, -62]]),
    fijos: [{ ...rojo.fijos[0], tienta: '308-III', porque: 'Pasó cuando la vía estaba libre. No infringe.' }],
    ranuras: [{
      momento: 1,
      faltas: [{ papeles: [{ ...porRojo.faltas[0].papeles[0], falta: '308-III' }] }],
      bien: [{ papeles: [{ actor: 'gris', tienta: '308-III', porque: 'Se detuvo en la línea, verificó que no hubiera peligro y siguió.', pista: alNorte(IZQ, [[1, 56], [4.4, 24], [6.2, LINEA], [8, LINEA], [10, 4], [14, -34], [18, -82]]) }] }],
    }],
  };
  // La luz cambia a verde y una persona mayor todavía no termina de cruzar.
  const [VERDE_M, SALE] = [14, 18];
  const persona: Papel = { actor: 'mayor', pista: { ruta: [[-14, 9.2], [0, 9.2], [40, 9.2]], claves: [[-30, 2], [0, 3.5], [14, 18.8], [18.4, 23.6], [30, 28]] } };
  const lento: Guion = {
    id: 'mayor', dura: SALE + 11.8, animar: (t) => luz.luz(t < VERDE_M ? 'rojo' : 'verde'),
    patrulla: alNorte(DER, [[-2, 62], [0, 50], [4, 26], [7, LINEA], [SALE, LINEA], [SALE + 2.8, 4], [SALE + 10.8, -44], [SALE + 13.8, -62]]),
    fijos: [rojo.fijos[0]],
    ranuras: [{
      momento: 1,
      faltas: [{ papeles: [{ actor: 'gris', falta: '190', desde: 14.3, pista: alNorte(IZQ, [[1, 56], [4.6, 24], [6.6, LINEA], [14.1, LINEA], [16.4, 4], [20, -28], [21.6, -48]]) }, persona] }],
      bien: [{ papeles: [{ actor: 'gris', tienta: '190', porque: 'Esperó a que la persona mayor terminara de cruzar, aunque ya tenía luz verde.', pista: alNorte(IZQ, [[1, 56], [4.6, 24], [6.6, LINEA], [SALE, LINEA], [SALE + 2, 4], [SALE + 6, -38], [SALE + 12.4, -112]]) }, persona] }],
    }],
  };
  return { id: 'cruce', largo, cx: 2, grupo, actores, creibles: ['308-I', '241', '219', '249', '243', '197-I', '226'], guiones: [rojo, verde, conAgente, gira, intermitente, lento] };
}

// ───────── cruce con vuelta continua ─────────

export function continua(): Tramo {
  const largo = 100;
  const { base, luz } = calzada([[-26, 16]], 101, L.convento(HX + 12, -17, 0.66));
  base.add(Z.senalVueltaContinua(HX + 3, ALTO));
  const flechas = new Group();
  for (const z of [17, 27, 37]) flechas.add(flechaVuelta(IZQ, z, -1), flechaVuelta(DER, z, 0));
  // Carril izquierdo cerrado por obra, antes y después del cruce.
  const obra = new Group();
  for (let z = 12.8; z <= 22.4; z += 3.2) obra.add(cono(4.25, z), cono(4.25, -z));
  obra.add(barrera(IZQ, -31, 3), letrero('CARRIL CERRADO', HX + 2, 40, { fondo: '#f27a1a', tinta: '#17191c', w: 3.4, h: 1.5, alto: 2.6 }));
  const [aviso, cierre] = [Z.fundir(obra), barrera(IZQ, 22, 3)];
  const rotulo = letrero('DESVÍO →', IZQ, 20.4, { fondo: '#f27a1a', tinta: '#17191c', w: 3, h: 1.2, alto: 1.6 });
  const conos = new Group();
  conos.add(aviso, cierre, rotulo);

  const actores = {
    gris: auto('#2e8b84'), azul: auto('#3f78c9'), arena: auto('#d9c08a'), frente: auto('#f1efe8'), tras: auto('#c5472f'), viene: auto('#7da7b8'),
  };
  const grupo = new Group();
  grupo.add(Z.fundir(base), luz, Z.fundir(flechas), conos, ...Object.values(actores));
  const flechasVistas = grupo.children[2];
  const ver = (color: Z.ColorLuz, f: boolean, o: boolean) => {
    luz.luz(color);
    flechasVistas.visible = f;
    conos.visible = o;
  };

  const alCruzar = 'Cruza con luz verde de su lado. No infringe.';
  const cruzan = (tienta: string): Papel[] => [
    { actor: 'azul', pista: { ruta: [[44, -2], [0, -2], [-44, -2]], claves: [[-1, 0], [4.4, 44], [9, 86]] }, porque: alCruzar, tienta },
    { actor: 'arena', pista: { ruta: [[-44, 2], [0, 2], [44, 2]], claves: [[11.4, 0], [15.8, 46], [19.4, 86]] }, porque: alCruzar, tienta },
  ];
  const VERDE = 16.4;
  const izquierda: P[] = [[IZQ, 70], [IZQ, 30], [IZQ, 5], [1.6, 0.6], [-2, -1.8], [-9, -2], [-44, -2]];
  const desdeIzq: P[] = [[IZQ, 70], [IZQ, 30], [IZQ, 12], [3.1, 7], [5.6, 3.4], [10, 2.1], [16, 2], [44, 2]];
  const enRojo: Guion = {
    id: 'continua', dura: VERDE + 11.8, fijos: cruzan('251-I'),
    patrulla: alNorte(DER, [[-2, 62], [0, 50], [4, 26], [7, LINEA], [VERDE, LINEA], [VERDE + 2.8, 4], [VERDE + 10.8, -44], [VERDE + 13.8, -62]]),
    animar: (t) => ver(t < VERDE ? 'rojo' : 'verde', false, false),
    ranuras: [{
      momento: 1,
      faltas: [{ papeles: [{ actor: 'gris', falta: '251-I', desde: 6.8, pista: { ruta: desdeIzq, direccional: 'der', claves: [[1, [IZQ, 56]], [4.6, [IZQ, 24]], [6.6, [IZQ, 13]], [8.8, [5.6, 3.4]], [11.2, [14, 2]], [14, [42, 2]]] } }] }],
      bien: [{ papeles: [{
        actor: 'gris', tienta: '251-I', porque: 'Va a la izquierda y espera la luz verde en el carril izquierdo.',
        pista: { ruta: izquierda, direccional: 'izq', claves: [[1, [IZQ, 56]], [4.6, [IZQ, 24]], [6.6, [IZQ, LINEA]], [VERDE + 0.4, [IZQ, LINEA]], [VERDE + 3.6, [-2, -1.8]], [VERDE + 7.6, [-42, -2]]] },
      }] }],
    }],
  };
  const normal = alNorte(DER, [[-2, 60], [0, 50], [10, 0], [20, -50], [22, -60]]);
  const viene = enMarcha(2, 'viene', alSur(-DER, [[10, -51], [17.6, -23]]), 10.4);
  const exclusivo: Guion = {
    id: 'flecha', dura: 20, fijos: [], patrulla: normal, animar: () => ver('verde', true, false),
    ranuras: [{
      momento: 1,
      faltas: [{ papeles: [{ actor: 'gris', falta: '253', desde: 7, pista: alNorte(IZQ, [[1.6, 56], [4.4, 30], [6.8, 11], [11, -28], [15.8, -84]]) }] }],
      bien: [{ papeles: [{ actor: 'gris', tienta: '253', porque: 'Dio vuelta a la izquierda, como indica la flecha de su carril.', pista: { ruta: izquierda, direccional: 'izq', claves: [[1.6, [IZQ, 56]], [5, [IZQ, 26]], [7.4, [IZQ, 11]], [9.6, [-2, -1.8]], [13, [-42, -2]]] } }] }],
    }, viene],
  };
  const rodea: P[] = [[DER, 60], [DER, 22.6], [5.3, 19.6], [3.4, 16.4], [2.8, 12.6], [3.3, 7.4], [DER, 3.2], [10, 2.1], [16, 2], [44, 2]];
  const doblar: P[] = [[DER, 60], [DER, 22.6], [DER, 10], [6.8, 5.4], [10, 2.6], [16, 2], [44, 2]];
  const espera: Guion = {
    id: 'espera', dura: 31.4,
    patrulla: alNorte(DER, [[-2, 62], [0, 50], [2.6, 37], [4.6, 31], [17, 31], [20, 20], [29.4, -40], [31.4, -50], [33.4, -60]]),
    animar: (t) => ver(t < 15 ? 'rojo' : 'verde', false, false),
    fijos: [cruzan('308-I')[0], { actor: 'frente', tienta: '251-espera', porque: 'Va de frente y espera la luz verde en la línea. No infringe.', pista: alNorte(DER, [[-30, LINEA], [15.4, LINEA], [17.6, 4], [22, -32], [25, -62]]) }],
    ranuras: [{
      momento: 1,
      faltas: [{ papeles: [{ actor: 'tras', falta: '251-espera', desde: 7, pista: { ruta: rodea, direccional: 'der', claves: [[-30, [DER, 22.6]], [6.4, [DER, 22.6]], [8.8, [2.8, 12.6]], [11, [DER, 3.2]], [13, [14, 2]], [15.8, [42, 2]]] } }] }],
      bien: [{ papeles: [{ actor: 'tras', tienta: '251-espera', porque: 'Quiere dar vuelta, pero espera el verde detrás de quien va de frente.', pista: { ruta: doblar, direccional: 'der', claves: [[-30, [DER, 22.6]], [16, [DER, 22.6]], [18.6, [DER, 11]], [21, [10, 2.6]], [24.4, [42, 2]]] } }] }],
    }],
  };
  const desvio: Guion = {
    id: 'obra', dura: 20, fijos: [], patrulla: normal,
    animar: () => ver('verde', false, true),
    ranuras: [{
      momento: 1,
      faltas: [{
        // Tira la barrera al entrar al carril cerrado.
        animar: (t) => { cierre.rotation.x = rotulo.rotation.x = -Math.PI / 2 * Math.max(0, Math.min(1, (t - 5.05) * 5)); },
        papeles: [{ actor: 'gris', falta: '298-II', desde: 5.2, pista: { ruta: [[IZQ, 70], [IZQ, 10], [IZQ, -1], [3.4, -5], [5.2, -9.4], [DER, -13], [DER, -150]], claves: [[1, [IZQ, 59]], [4.2, [IZQ, 32]], [8, [IZQ, 2]], [9.8, [DER, -13]], [14.8, [DER, -72]]] } }],
      }],
      bien: [{
        animar: () => { cierre.rotation.x = rotulo.rotation.x = 0; },
        papeles: [{ actor: 'gris', tienta: '298-II', porque: 'Dejó el carril cerrado antes de la barrera, como indica la señal de obra.', pista: { ruta: [[IZQ, 90], [IZQ, 38], [3.4, 33], [5.2, 28.6], [DER, 25], [DER, -150]], direccional: 'der', claves: [[-0.6, [IZQ, 68]], [1.8, [IZQ, 38]], [2.9, [DER, 25]], [6, [DER, -6]], [11, [DER, -58]]] } }],
      }],
    }, viene],
  };
  return {
    id: 'continua', largo, cx: 3.6, grupo, actores, creibles: ['251-I', '251-espera', '253', '298-II', '308-I', '241', '219', '197-I', '226'],
    guiones: [enRojo, exclusivo, espera, desvio],
  };
}

// ───────── cruce de avenidas iguales, sin señales ─────────

export function sinSenales(): Tramo {
  const m = materiales();
  const largo = 100;
  const base = piso(largo);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) base.add(Z.esquina(m, sx, sz, HX, HX, 4, 0, 44, 50));
  for (let k = 0; k < 4; k++) {
    const a = new Group();
    const fin = k % 2 ? 44 : 50;
    a.add(Z.camellon(m, 0, 13, fin + (k % 2 ? 0 : 0.8), 1.5), Z.discontinua(m, [4.25, 13], [4.25, fin]), Z.discontinua(m, [-4.25, 13], [-4.25, fin]));
    a.rotation.y = (k * Math.PI) / 2;
    base.add(a);
  }
  casas(base, 1, HX, largo, 111, [[-30, 12]]);
  casas(base, -1, HX, largo, 112, [[-12, 12]]);
  base.add(E.granMuseo(HX + 14, -23));
  const actores = { baja: auto('#cf2a2a'), cruza: auto('#e6c65a'), viene: auto('#4d9aa8') };
  const grupo = new Group();
  grupo.add(Z.fundir(base), ...Object.values(actores));
  const este: P[] = [[-44, IZQ], [0, IZQ], [44, IZQ]];
  const unico: Guion = {
    id: 'unico', dura: 25.4, fijos: [],
    patrulla: alNorte(DER, [[-2, 62], [0, 50], [4, 29], [7.6, 15], [13.6, 15], [16.2, 4], [25.4, -50], [27.4, -62]]),
    ranuras: [{
      momento: 1,
      faltas: [{ papeles: [
        { actor: 'baja', falta: '242-III', desde: 7.8, pista: alSur(-IZQ, [[4.4, -26], [7.4, -9.5], [9.4, 2], [11.6, 15], [14, 31]]) },
        { actor: 'cruza', tienta: '242-III', porque: 'Tenía la preferencia: el otro auto lo veía llegar por su lado derecho.', pista: { ruta: este, claves: [[3.6, 0], [7.4, 34.4], [8.4, 37.6], [10.6, 37.8], [13.2, 56], [17, 86]] } },
      ] }],
      bien: [{ papeles: [
        { actor: 'baja', tienta: '242-III', porque: 'Le cedió el paso a quien llegaba por su derecha.', pista: alSur(-IZQ, [[4.4, -26], [7.4, -10.4], [10.8, -10], [13.4, 4], [16.2, 24], [18, 38]]) },
        { actor: 'cruza', porque: 'Tenía la preferencia: el otro auto lo veía llegar por su lado derecho.', pista: { ruta: este, claves: [[3.6, 0], [7.4, 34.4], [9.2, 46.5], [14, 86]] } },
      ] }],
    }, enMarcha(2, 'viene', alSur(-DER, [[17, -49], [24.6, -24]]), 17.4)],
  };
  return { id: 'sinSenales', largo, cx: 0.4, grupo, actores, creibles: ['242-III', '308-I', '249', '197-I', '204-I', '226', '219'], guiones: [unico] };
}
