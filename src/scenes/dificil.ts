import { Object3D } from 'three';
import type { Aviso, Mundo, Pista } from '../engine/escenario';
import * as E from '../engine/emblemas';
import * as M from '../engine/moviles';
import * as L from '../engine/paisajes';
import * as Z from '../engine/piezas';
import type { P } from '../engine/trayecto';
import { cruce, LUZ, materiales } from './calles';
import { AZUL } from './facil';
import { alEste, alSur, barrio, bien, campo, dato, flechaPiso, guion, mal, pista, quieto, recta, via, type ClipCorto } from './via';

type Claves = Pista['claves'];

/** D01: 65 km/h en vía de tres carriles con mínimos distintos. */
export function periferico(): Mundo {
  const hx = 5.25;
  const g = via({ hx, campo: true, centro: null, carriles: [-1.75, 1.75] });
  campo(g, hx, L.pasoElevado(-21), (_, z) => z < -14 && z > -28);
  for (const x of [-3.5, 0, 3.5]) g.add(flechaPiso(x, 26));
  const lanes = { A: -3.5, B: 0, C: 3.5 };
  const cambia = (x: number): P[] => [[0, 80], [0, 21], [x, 9], [x, 0], [x, -80]];
  const clip = (id: 'A' | 'B' | 'C'): ClipCorto => {
    const x = lanes[id];
    const otroX = id === 'C' ? -3.5 : x;
    const ok = id === 'C';
    return {
      dura: 4.6,
      pistas: {
        tu: pista(cambia(x), [[0, [0, 21]], [4.6, [x, -3]], [5.6, [x, -8]]]),
        otro: pista(recta(otroX), ok ? [[0, [otroX, 44]], [3.4, [otroX, -22]], [4.6, [otroX, -46]]] : [[0, [otroX, 46]], [2, [otroX, 21]], [4.6, [otroX, 4]], [5.6, [otroX, -1]]]),
      },
      avisos: [ok ? bien('Carril derecho: mínimo 60', 1.2) : mal('Mínimo 70: vas muy lento', 1.6)],
    };
  };
  return guion({
    g, actores: { tu: Z.auto(AZUL), otro: Z.auto('#d8464f') },
    encuadre: { x: 1, z0: -11, z1: 25 }, amplio: 6,
    carriles: (['A', 'B', 'C'] as const).map((id) => ({ id, x: lanes[id], z: 6, ancho: 3.1, largo: 16, letra: [lanes[id], 6] })),
    avisos: [dato('65 km/h', [1.3, 0.8, 21], 'der')],
    intro: { dura: 2.6, pistas: { tu: pista(recta(0), [[0, [0, 48]], [2.6, [0, 21]], [3.4, [0, 14]]]), otro: quieto(recta(-3.5), [-3.5, 62]) } },
    resultados: { A: clip('A'), B: clip('B'), C: clip('C') },
  });
}

/** D02: transporte escolar con luces de advertencia. */
export function transporteEscolar(): Mundo {
  const g = via({ centro: 'discontinua' });
  barrio(g, { hx: 4, semilla: 13, despejado: [-12, 10], emblema: L.escuela(12.5, -9), ocupa: [-16, -2] });
  const bus = M.autobusEscolar();
  let luces = true;
  const actores = { tu: Z.auto(AZUL), bus, a: M.escolar('#d8464f'), b: M.escolar('#2f8f6b') };
  const [r, rb] = [recta(2), recta(2.2)];
  const parado = quieto(rb, [2.2, 0]);
  const baja = (z: number, x: number): Pista => pista(alEste(z), [[0, [x, z]], [3.4, [x + 4.6, z]], [20, [x + 4.6, z]]]);
  const pasar = (espera: number, texto: string, baja_: boolean): ClipCorto => {
    const ruta: P[] = [[2, 80], [2, 13], [-1.9, 6], [-2, 0], [-1.9, -7], [2, -15], [2, -80]];
    return { dura: espera + 3.8, flecha: { actor: 'tu', hasta: [2, -16] }, pistas: { tu: pista(ruta, [[0, [2, 13]], [espera, [2, 13]], [espera + 3.6, [2, -14]], [espera + 4.4, [2, -22]]]), bus: parado, ...(baja_ ? { a: baja(-3.4, 4.5), b: baja(-2.3, 5.6) } : {}) }, avisos: [mal(texto, espera + 0.9)] };
  };
  return guion({
    g, actores,
    encuadre: { x: 2.6, z0: -10, z1: 17 },
    inicio: () => { luces = true; },
    animar: (t) => bus.destello(luces ? t : null),
    avisos: [dato('Luces de advertencia', [3.6, 0.2, 6.2], 'der')],
    intro: { dura: 3, pistas: { tu: pista(r, [[0, [2, 36]], [3, [2, 13]], [4, [2, 10.6]]]), bus: parado, a: quieto(alEste(-3.4), [4.5, -3.4]), b: quieto(alEste(-2.3), [5.6, -2.3]) } },
    resultados: {
      esperar: { dura: 7, eventos: [[3.6, () => { luces = false; }]], pistas: { tu: pista(r, [[0, [2, 13]], [1.2, [2, 10]], [4.8, [2, 10]], [7, [2, -3]], [8, [2, -10]]]), bus: pista(rb, [[0, [2.2, 0]], [4, [2.2, 0]], [7, [2.2, -22]], [8, [2.2, -32]]]), a: baja(-3.4, 4.5), b: baja(-2.3, 5.6) }, avisos: [bien('Esperas detrás', 0.8, 3.6), bien('Luces apagadas: sigue', 4)] },
      despacio: pasar(0.8, 'Luces encendidas: prohibido', true),
      ninos: pasar(0.3, 'Luces encendidas: prohibido', true),
      antes: pasar(0.1, 'Luces encendidas: prohibido', false),
    },
  });
}

/** D03: distancia a la intersección al estacionarse. */
export function cercaDeEsquina(): Mundo {
  const hx = 5;
  const g = via({ hx, cruce: 'cruz', centro: 'continua' });
  barrio(g, { hx, cruce: true, semilla: 24, emblema: L.catedral(hx + 10, -13.5, 0.75), ocupa: [-23, -4], despejado: [4, 27] });
  const lugares = [['A', 16], ['B', 11], ['C', 6], ['D', 1]] as const;
  const x = hx - 1.25;
  // La distancia va del borde de la calle transversal al frente del auto.
  const z = (d: number) => 4 + d + 2.2;
  const barra = Object.fromEntries(lugares.map(([id, d]) => {
    const b = M.medida(d, 'z', id === 'A' ? '#19b356' : '#ff2f22');
    b.position.set(2.1, 0.12, 4 + d / 2);
    b.visible = false;
    g.add(b);
    return [id, b];
  }));
  const ir = (id: string, d: number): ClipCorto => {
    const zf = z(d);
    const ruta: P[] = [[1.6, 80], [1.6, zf + 9], [1.8, zf + 6], [x - 0.1, zf + 1.6], [x, zf], [x, zf - 6], [x, -80]];
    return { dura: 4.4, eventos: [[3, () => { barra[id].visible = true; }]], pistas: { tu: pista(ruta, [[0, [1.6, 32]], [3, [x, zf]], [20, [x, zf]]]) }, avisos: [id === 'A' ? bien(`${d} m: permitido`, 3) : mal(d === 1 ? 'Solo 1 m' : `Solo ${d} m`, 3)] };
  };
  return guion({
    g, actores: { tu: Z.auto(AZUL) },
    encuadre: { x: 3.4, z0: -2, z1: 35 }, amplio: 5,
    inicio: () => Object.values(barra).forEach((b) => { b.visible = false; }),
    carriles: lugares.map(([id, d]) => ({ id, x, z: z(d), ancho: 2.2, largo: 4.4, letra: [x, z(d)] })),
    intro: { dura: 2.6, pistas: { tu: pista(recta(1.6), [[0, [1.6, 52]], [2.6, [1.6, 32]], [3.4, [1.6, 27]]]) } },
    resultados: Object.fromEntries(lugares.map(([id, d]) => [id, ir(id, d)])),
  });
}

/** D05: dispositivos de advertencia. La carretera se dibuja acortada: 10 m de escena son 50 m. */
export function averia(): Mundo {
  const g = via({ campo: true, centro: 'discontinua' });
  g.add(L.lagunaRosa(6.5, 40));
  campo(g, 4, undefined, (x) => x > 0);
  g.add(flechaPiso(-2, 24), flechaPiso(2, 33));
  const donde = (m: number) => -5 + m / 5;
  const ts = new Map([150, 100, 50, 30, 10].map((m) => [m, M.triangulo(2, donde(m))]));
  g.add(...ts.values());
  const ver = (ms: number[]) => ts.forEach((t, m) => { t.visible = ms.includes(m); });
  const tu = Z.auto(AZUL);
  const aqui: P = [2, -8];
  const clip = (ms: number[], ok: boolean, texto: string): ClipCorto => {
    const cambio = ok ? 21 : 3;
    const ruta: P[] = [[2, 80], [2, cambio + 14], [2, cambio + 9], [1.2, cambio + 5], [-1.2, cambio - 1], [-2, cambio - 6], [-2, cambio - 12], [-2, -80]];
    return {
      dura: 6, eventos: [[0.3, () => ver(ms)]],
      pistas: { tu: quieto(recta(2), aqui), otro: pista(ruta, ok ? [[0, [2, 62]], [3.4, [-2, 16]], [5.6, [-2, -14]], [6.4, [-2, -24]]] : [[0, [2, 66]], [3.2, [2, 12]], [4.4, [-2, 0]], [6, [-2, -14]], [7, [-2, -24]]]) },
      avisos: [...ms.map((m): Aviso => ({ ...dato(`${m} m`, [2.9, 0.6, donde(m)], 'der'), de: 0.4, a: 20 })), ok ? bien(texto, 2.4, 20, 'otro') : mal(texto, 2.4, 20, 'otro')],
    };
  };
  return guion({
    g, actores: { tu, otro: Z.auto('#f0b323') },
    encuadre: { x: 2, z0: -13, z1: 29 }, amplio: 2,
    inicio: () => ver([]),
    animar: (t) => { if (Math.floor(t * 2.4) % 2) { tu.direccional('izq', true); } },
    avisos: [dato('Dibujo acortado', [4.4, 0.4, 22], 'der')],
    intro: { dura: 2.6, pistas: { tu: pista(recta(2), [[0, [2, 12]], [2.6, aqui], [20, aqui]]), otro: quieto(recta(2), [2, 74]) } },
    resultados: {
      tres: clip([150, 100, 50], true, 'Te ve a tiempo'),
      cerca: clip([50, 30, 10], false, 'Te ve tarde'),
      uno: clip([150], false, 'Faltan dos avisos'),
      dos: clip([100, 50], false, 'Falta el de 150 m'),
    },
  });
}

/** D06: semáforo en rojo intermitente. */
export function rojoIntermitente(): Mundo {
  const { g, hx } = cruce(2, 27, (x, z) => E.casasCamara(x + 9.6, -z - 8.6));
  const luz = Z.semaforo(hx + 1.2, -6.2, 5);
  g.add(luz);
  const r = recta(2.5);
  const c = (dura: number, claves: Claves, avisos: Aviso[]): ClipCorto => ({ dura, pistas: { tu: pista(r, claves) }, avisos });
  return guion({
    g, actores: { tu: Z.auto(AZUL) },
    encuadre: { x: 3.6, z0: LUZ, z1: 24 }, amplio: 6,
    animar: (t) => luz.luz(t % 1 < 0.55 ? 'rojo' : null),
    avisos: [{ texto: 'Rojo intermitente', tono: 'rojo', en: [3.6, 5.4, -6], de: 0, a: 0 }],
    intro: { dura: 3, pistas: { tu: pista(r, [[0, [2.5, 42]], [3, [2.5, 20]], [4, [2.5, 14]]]) } },
    resultados: {
      alto: c(6.8, [[0, [2.5, 20]], [1.6, [2.5, 13.8]], [3.6, [2.5, 13.8]], [6.8, [2.5, -12]], [7.6, [2.5, -20]]], [bien('Alto y verificas', 1.2, 3.6), bien('Seguro: avanza', 3.8, 6.3)]),
      reducir: c(5, [[0, [2.5, 20]], [2.4, [2.5, 9]], [5, [2.5, -11]], [6, [2.5, -19]]], [mal('No hiciste alto', 1.4)]),
      nadie: c(3.6, [[0, [2.5, 20]], [3.6, [2.5, -15]], [4.4, [2.5, -23]]], [mal('No hiciste alto', 0.8, 2.9)]),
      despues: c(6, [[0, [2.5, 20]], [2.2, [2.5, 7.4]], [3.6, [2.5, 7.4]], [6, [2.5, -12]], [7, [2.5, -20]]], [mal('Pasaste la línea', 1.7, 5.5)]),
    },
  });
}

/** D07: te pasaste de la salida. */
export function salidaPasada(): Mundo {
  const hx = 5.25;
  const g = via({ hx, campo: true, centro: null, carriles: [-1.75, 1.75] });
  const m = materiales();
  campo(g, hx, L.piramide(-17, -4, 0.62), (x, z) => (x < 0 && z > -14 && z < 7) || (x > 0 && z > -16 && z < 25));
  // Rampa de salida hacia la derecha.
  g.add(Z.losa(Z.poligono([[hx - 0.2, 21], [hx - 0.2, 10], [12, 3], [40, -16], [40, -9.5], [13, 9]]), 0.17, m.asfalto));
  const s = M.letrero('SALIDA', 8.6, 12.4, { fondo: '#0d7a45', tinta: '#ffffff', w: 3.2, h: 1.5, alto: 3 });
  s.position.y = 0.1;
  g.add(s);
  const r = recta(3.5);
  const atras = (dura: number, z: number, direccional?: 'izq' | 'der'): ClipCorto => ({
    dura, pistas: { tu: pista(r, [[0, [3.5, -3]], [0.5, [3.5, -3]], [dura - 0.6, [3.5, z]], [20, [3.5, z]]], direccional), otro: pista(recta(3.5), [[0, [3.5, 54]], [dura - 1.2, [3.5, z + 6.6]], [20, [3.5, z + 6.6]]]) }, avisos: [mal('Reversa prohibida', 0.8)],
  });
  return guion({
    g, actores: { tu: Z.auto(AZUL), otro: Z.auto('#f0b323') },
    encuadre: { x: 3.6, z0: -10, z1: 25 }, amplio: 5,
    avisos: [dato('Tu salida', [10.8, 3, 12.2], 'der')],
    intro: { dura: 3.4, pistas: { tu: pista(r, [[0, [3.5, 40]], [3.4, [3.5, -3]], [20, [3.5, -3]]]), otro: quieto(r, [3.5, 70]) } },
    resultados: {
      seguir: { dura: 3.6, pistas: { tu: pista(r, [[0, [3.5, -3]], [3.6, [3.5, -26]], [4.4, [3.5, -38]]]), otro: quieto(r, [3.5, 70]) }, avisos: [bien('Sigues y vuelves después')] },
      r30: atras(5.4, 15),
      r10: atras(4.2, 6),
      inter: atras(5, 13, 'der'),
    },
  });
}

/** D08: luz alta ante un auto de frente. */
export function luzAlta(): Mundo {
  const g = via({ centro: 'discontinua' });
  barrio(g, { hx: 4, semilla: 26, sinLado: 1 });
  g.add(L.mar(8), L.faro(-13.5, -8, 0.75));
  const luces = (o: Object3D) => {
    const [alta, baja] = [M.haz(19, 4.2, 0.42), M.haz(8, 2.4, 0.34)];
    o.add(alta, baja);
    return (si: boolean) => { alta.visible = si; baja.visible = !si; };
  };
  const actores = { tu: Z.auto(AZUL), otro: Z.auto('#e9e6df') };
  const [mia, suya] = [luces(actores.tu), luces(actores.otro)];
  const [r, o] = [recta(2), alSur(-2)];
  const c = (cambio: number | null, avisos: Aviso[], senas = false): ClipCorto => ({
    dura: 4.6,
    eventos: [...(cambio === null ? [] : [[cambio, () => mia(false)] as [number, () => void]]), ...(senas ? ([[1, true], [1.25, false], [1.5, true], [1.75, false]] as const).map(([t, si]) => [t, () => suya(si)] as [number, () => void]) : [])],
    pistas: { tu: pista(r, [[0, [2, 15]], [4.6, [2, -4]], [5.6, [2, -8]]]), otro: pista(o, [[0, [-2, -15]], [4.6, [-2, 10]], [5.6, [-2, 15]]]) }, avisos,
  });
  const deslumbra = (de: number, a = 20): Aviso => ({ ...mal('Deslumbrado', de, a, 'otro'), lado: 'izq' });
  return guion({
    g, actores, ambiente: 'noche',
    encuadre: { x: 0.8, z0: -19, z1: 19 }, amplio: 5,
    inicio: () => { mia(true); suya(false); },
    avisos: [{ ...dato('Luz alta', [3.3, 0.6, 11], 'der') }],
    intro: { dura: 3, pistas: { tu: pista(r, [[0, [2, 30]], [3, [2, 15]], [4, [2, 11]]]), otro: pista(o, [[0, [-2, -34]], [3, [-2, -15]], [4, [-2, -9]]]) } },
    resultados: {
      baja: c(0.5, [bien('Cambias a luz baja', 0.5)]),
      alta: c(null, [deslumbra(0.5)]),
      senas: c(2, [deslumbra(0.5, 2), mal('Cambiaste tarde', 2.1)], true),
      lado: c(2.9, [deslumbra(0.5, 2.9), mal('Cambiaste tarde', 3)]),
    },
  });
}

/** D09: medición de 0.070 al salir de una fiesta. */
export function trasLaFiesta(): Mundo {
  const g = via({ centro: 'discontinua' });
  barrio(g, { hx: 4, semilla: 28, despejado: [-9, 9], emblema: L.hacienda(13.5, -9, 0.7, -0.25), ocupa: [-18, 2] });
  const faros = M.haz(10, 2.6, 0.36);
  const actores = { tu: Z.auto(AZUL), yo: Z.persona('#1f62d6', '#26303f', 'pelo'), amigo: Z.persona('#f0b323', '#4a3a2e', 'pelo') };
  actores.yo.scale.setScalar(1.35);
  actores.amigo.scale.setScalar(1.35);
  actores.tu.add(faros);
  const sale: P[] = [[2.7, 30], [2.7, 0], [2.6, -4], [2, -10], [2, -80]];
  const [subeYo, subeAmigo, lado]: P[][] = [[[7, 3.4], [5.2, 2.6], [4, 1]], [[7.6, 0.6], [5.6, 4.4], [2.8, 4.4], [1.2, 3.4], [1.2, 0.8]], [[7, 3.4], [5.2, 2.6], [1.2, 3.6], [1.2, 0.8]]];
  // Al subir, la persona deja de verse.
  const oculta = (k: 'yo' | 'amigo') => () => { actores[k].visible = false; };
  const conduzco = (dura: number, texto: string): ClipCorto => ({
    dura, eventos: [[1.6, oculta('yo')], [1.8, () => { faros.visible = true; }]],
    pistas: { tu: pista(sale, [[0, [2.7, 0]], [1.9, [2.7, 0]], [dura, [2, -14]], [dura + 1, [2, -22]]]), yo: pista(lado, [[0, 0], [1.6, 9.5]]) }, avisos: [mal(texto, 1.8)],
  });
  return guion({
    g, actores, ambiente: 'noche', amplio: 6,
    encuadre: { x: 3.6, z0: -8, z1: 9 },
    inicio: () => { actores.yo.visible = actores.amigo.visible = true; faros.visible = false; },
    avisos: [],
    intro: { dura: 2.4, pistas: { tu: quieto(sale, [2.7, 0]), yo: pista(subeYo, [[0, 0], [20, 0]]), amigo: pista(subeAmigo, [[0, 0], [20, 0]]) }, avisos: [] },
    resultados: {
      sobrio: { dura: 5.4, eventos: [[1.4, oculta('yo')], [2.6, oculta('amigo')], [2.7, () => { faros.visible = true; }]], pistas: { tu: pista(sale, [[0, [2.7, 0]], [2.9, [2.7, 0]], [5.4, [2, -13]], [6.4, [2, -21]]]), yo: pista(subeYo, [[0, 0], [1.4, 3.8]]), amigo: pista(subeAmigo, [[0, 0], [2.6, 12]]) }, avisos: [bien('Conduce alguien sobrio', 0.4)] },
      despacio: conduzco(5.6, 'Conduces con 0.070'),
      cafe: conduzco(4.8, 'Conduces con 0.070'),
      calles: conduzco(4.6, 'Conduces con 0.070'),
    },
  });
}

/** D10: lluvia fuerte en una avenida. */
export function lluviaFuerte(): Mundo {
  const hx = 7.75;
  const g = via({ hx, camellon: true, carriles: [-4.25, 4.25] });
  barrio(g, { hx, semilla: 30, emblema: E.granMuseo(hx + 9.5, -6), ocupa: [-15, 3] });
  const agua = L.charcos([[2.4, 9, 1.3], [6.6, 1, 1.7], [5, -8, 1.2], [6.9, 13, 1], [-3, 4, 1.6], [2.2, -3, 0.9]]);
  const ll = M.lluvia(4, 4);
  g.add(agua, ll.o);
  const r = recta(6);
  const lento = pista(r, [[0, [6, -22]], [5, [6, -27]], [6, [6, -28]]]);
  const rapido = (dura: number, texto: string, direccional?: 'der'): ClipCorto => ({
    dura, pistas: { tu: pista(r, [[0, [6, 18]], [1.7, [6, -9]], [dura - 0.5, [6, -17.2]], [20, [6, -17.2]]], direccional), otro: pista(r, [[0, [6, -22]], [1, [6, -22.2]], [20, [6, -19.4]]]) },
    avisos: [mal('60 km/h', 0.1, 1.5), mal(texto, 1.6)],
  });
  return guion({
    g, actores: { tu: Z.auto(AZUL), otro: Z.auto('#e9e6df') }, ambiente: 'lluvia',
    encuadre: { x: 5.4, z0: -15, z1: 22 }, ancho: 8,
    animar: ll.animar,
    avisos: [dato('60 km/h', [7.3, 0.8, 18], 'der')],
    intro: { dura: 2.6, pistas: { tu: pista(r, [[0, [6, 50]], [2.6, [6, 18]], [3.4, [6, 8]]]), otro: quieto(r, [6, -22]) } },
    resultados: {
      reducir: { dura: 5, pistas: { tu: pista(r, [[0, [6, 18]], [1.2, [6, 9]], [5, [6, -9]], [6, [6, -13.4]]]), otro: lento }, avisos: [bien('Ajustas tu velocidad', 0.8)] },
      limite: rapido(3.4, 'Casi no logras frenar'),
      inter: rapido(3.6, 'Casi no logras frenar', 'der'),
      conozco: rapido(3.5, 'Casi no logras frenar'),
    },
  });
}

/** D11: calle que termina en "T". */
export function callesEnT(): Mundo {
  const g = via({ cruce: 'te', centro: 'continua' });
  barrio(g, { hx: 4, cruce: true, te: true, semilla: 32, emblema: L.catedral(3, -13.5, 0.8) });
  const giro: P[] = [[2, 80], [2, 20], [2, 9], [3, 5], [6.4, 2.4], [12, 2], [20, 2], [70, 2]];
  const o = alEste(2);
  const frena = (t: number): Claves => [[0, [-12, 2]], [t, [-2.4, 2]], [20, [-2.4, 2]]];
  const c = (dura: number, tu: Claves, otro: Claves, avisos: Aviso[]): ClipCorto => ({ dura, flecha: { actor: 'tu', hasta: [16, 2] }, pistas: { tu: pista(giro, tu, 'der'), otro: pista(o, otro) }, avisos });
  return guion({
    g, actores: { tu: Z.auto(AZUL), otro: Z.auto('#f0b323') },
    encuadre: { x: -0.6, z0: -10, z1: 19 }, ancho: 10,
    intro: { dura: 3, pistas: { tu: pista(giro, [[0, [2, 36]], [3, [2, 14]], [4, [2, 10]]], 'der'), otro: pista(o, [[0, [-38, 2]], [3, [-12, 2]], [4, [-5, 2]]]) } },
    resultados: {
      ceder: c(6.6, [[0, [2, 14]], [1.3, [2, 10]], [3.4, [2, 10]], [6.2, [16, 2]], [7, [24, 2]]], [[0, [-12, 2]], [3, [18, 2]], [4.4, [38, 2]]], [bien('Cedes el paso', 1, 3.4), bien('Ahora entras tú', 3.6)]),
      antes: c(3.8, [[0, [2, 14]], [1.8, [6.4, 2.4]], [3.4, [18, 2]], [4, [24, 2]]], frena(1.5), [mal('Él tenía preferencia', 0.8)]),
      derecha: c(4.4, [[0, [2, 14]], [2.2, [6.4, 2.4]], [4, [18, 2]], [4.8, [25, 2]]], frena(1.7), [mal('Él tenía preferencia', 1)]),
      avanzar: c(5.6, [[0, [2, 14]], [1.5, [2, 9]], [3, [2.8, 5.6]], [5.2, [15, 2]], [6, [22, 2]]], frena(2), [mal('Lo obligas a frenar', 1.6)]),
    },
  });
}

/** D12: escombros en tu carril y un auto de frente. */
export function obstaculo(): Mundo {
  const g = via({ centro: 'discontinua' });
  barrio(g, { hx: 4, semilla: 34 });
  g.add(L.arco(-19, 8), M.escombro(2.2, -1), M.cono(0.8, 1.4), M.cono(2.2, 1.9), M.cono(3.5, 1.4));
  const ruta: P[] = [[2, 80], [2, 20], [2, 10], [-1.8, 3.6], [-2, -1], [-1.8, -5], [2, -12], [2, -80]];
  const o = alSur(-2);
  const c = (dura: number, tu: Claves, otro: Claves, avisos: Aviso[]): ClipCorto => ({ dura, flecha: { actor: 'tu', hasta: [2, -13] }, pistas: { tu: pista(ruta, tu, 'izq'), otro: pista(o, otro) }, avisos });
  return guion({
    g, actores: { tu: Z.auto(AZUL), otro: Z.auto('#f0b323') },
    encuadre: { x: 0.8, z0: -16, z1: 18 }, amplio: 6,
    intro: { dura: 3, pistas: { tu: pista(ruta, [[0, [2, 34]], [3, [2, 14]], [4, [2, 11]]]), otro: pista(o, [[0, [-2, -36]], [3, [-2, -12]], [4, [-2, -5]]]) } },
    resultados: {
      esperar: c(7, [[0, [2, 14]], [1.2, [2, 10.4]], [3.2, [2, 10.4]], [6.6, [2, -13]], [7.4, [2, -21]]], [[0, [-2, -12]], [3, [-2, 20]], [4, [-2, 34]]], [bien('Cedes el paso', 0.9, 3.2), bien('Libre: rodea', 3.4)]),
      primero: c(4, [[0, [2, 14]], [1.7, [-2, -1]], [2.7, [1, -10]], [3.4, [2, -16]], [4.2, [2, -26]]], [[0, [-2, -12]], [1, [-2, -10.8]], [20, [-2, -10.8]]], [mal('Él tenía el paso', 0.8)]),
      vez: c(4, [[0, [2, 14]], [1.8, [-1, 5.6]], [20, [-1, 5.6]]], [[0, [-2, -12]], [2, [-2, -1.6]], [20, [-2, -1.6]]], [mal('No caben los dos', 1.6)]),
      avanzar: c(4.4, [[0, [2, 14]], [1.6, [0.6, 7.6]], [3, [-1.2, 5]], [20, [-1.2, 5]]], [[0, [-2, -12]], [2.2, [-2, -2.4]], [20, [-2, -2.4]]], [mal('Lo obligas a parar', 1.8)]),
    },
  });
}
