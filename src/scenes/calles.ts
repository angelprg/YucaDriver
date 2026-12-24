import { Group } from 'three';
import { crearMateriales, type Materiales } from '../engine/materiales';
import * as Z from '../engine/piezas';
import * as Y from '../engine/yucatan';

/** Ambientación yucateca, en prueba. Se activa antes de crear las escenas. */
export const ambiente = { yucateco: false };

/** Límite lejano del encuadre para que el semáforo del cruce se vea completo. */
export const LUZ = -12.5;

let mats: Materiales | null = null;
export const materiales = () => (mats ??= crearMateriales());

const COLORES = ['#e8a33d', '#d9694a', '#4d9aa8', '#e6c65a', '#c86f8a', '#7fae7a'];

/** Casas, palmeras y flamboyanes en las cuatro manzanas. */
export function entorno(g: Group, hx: number, hz: number, semilla: number, esquinaLibre = false) {
  const r = Z.semilla(semilla);
  let n = 0;
  for (const sx of [-1, 1]) {
    for (const [i, z] of [[0, -hz - 13], [1, -hz - 27]]) {
      const ancho = 9 + r() * 2;
      g.add(Z.casa(sx * (hx + 10.5 + r()), z - i, ancho, COLORES[n++ % COLORES.length]));
    }
    g.add(Z.casa(sx * (hx + 17), hz + 21, 10, COLORES[n++ % COLORES.length], (-sx * Math.PI) / 2));
    for (const z of [-hz - 6, -hz - 20, -hz - 34, hz + 6.5, hz + 17, hz + 28]) {
      const x = sx * (hx + 4 + r() * 0.6);
      const planta = r() < 0.5 ? Z.palmera(x, z, 4.6 + r() * 1.6, r) : Z.arbol(x + sx, z, r, r() < 0.6);
      // Junto al alto, un árbol taparía el letrero.
      if (!(esquinaLibre && sx === 1 && z === hz + 6.5)) g.add(planta);
      g.add(Z.arbusto(sx * (hx + 6.4 + r() * 3), z + 3 + r() * 2, 0.9 + r() * 0.5));
    }
  }
}

/** Glorieta yucateca: casonas, albarradas, flamboyanes y vida de banqueta. */
export function entornoYucateco(g: Group, hx: number) {
  const r = Z.semilla(8);
  const [b, giro] = [hx + 3.3, Math.PI / 2];
  for (const sx of [-1, 1]) {
    const [c1, c2, c3, c4] = sx > 0 ? ['#e9b13b', '#d96a52', '#5fa7ab', '#e58aa0'] : ['#6fae8f', '#e6c65a', '#d9774a', '#7f9fd0'];
    g.add(
      Y.casona(sx * (hx + 11.5), 24.5, 13, 10, c1, -sx * giro), Y.casona(sx * (hx + 11.5), 41, 13, 10, c2, -sx * giro),
      Y.casona(sx * (hx + 12), -23, 13, 10, c3), Y.casona(sx * (hx + 12), -38, 13, 10, c4),
      Y.casona(sx * (hx + 28), 22, 12, 10, c4, Math.PI), Y.casona(sx * (hx + 28), -22, 12, 10, c1),
    );
    for (const sz of [-1, 1]) g.add(Y.albarrada([
      [sx * b, sz * 60, sx * b, sz * 27], [sx * b, sz * 22.5, sx * b, sz * 14], [sx * b, sz * 14, sx * 14, sz * b],
      [sx * 14, sz * b, sx * 24, sz * b], [sx * 28, sz * b, sx * 60, sz * b],
    ], 5 + sx + sz * 3));
    for (const [x, z, flor] of [[b + 1.9, 15.2, 1], [b + 2, 33, 1], [b + 2.2, -16, 1], [b + 1.6, -30, 0], [b + 1.6, 48, 0], [30, 13.8, 0], [30, -13.8, 1]] as const) {
      g.add(flor ? Z.arbol(sx * x, z, r, true) : Z.palmera(sx * x, z, 5 + r(), r));
    }
    for (const z of [18.5, 29, 37, -19, -27]) g.add(Y.buganvilia(sx * (b + 1), z, 1.2));
  }
  g.add(Y.marquesitas(hx + 1.7, 23.5), Y.confidente(hx + 1.5, 29.5, 0.5), Y.confidente(-hx - 1.5, 25, 1.2), Y.confidente(hx + 1.5, -22, 1));
}

/** Cruce de una avenida con camellón (norte-sur) y una calle de doble sentido. */
export function cruce(carriles: number, semilla: number, vueltaContinua = false) {
  const m = materiales();
  const g = new Group();
  const hx = 0.75 + 3.5 * carriles;
  const hz = 4;
  const pasoZ = hz + 5;
  const alto = hz + 7.2;
  g.add(Z.suelo(m));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(Z.esquina(m, sx, sz, hx, hz, 4));
  g.add(Z.camellon(m, 0, alto - 0.3, 78, 1.5), Z.camellon(m, 0, -78, -alto + 0.3, 1.5));
  for (const s of [-1, 1]) {
    for (let c = 1; c < carriles; c++) for (const l of [-1, 1]) {
      const x = l * (0.75 + 3.5 * c);
      g.add(Z.discontinua(m, [x, s * alto], [x, s * 70]));
    }
    g.add(Z.paso(m, 'x', -hx, hx, s * pasoZ));
    g.add(Z.paso(m, 'z', -hz, hz, s * (hx + 5)));
    // Líneas de alto, solo del lado por el que llegan los vehículos.
    g.add(Z.continua(m, (s * (hx + 0.75)) / 2, s * alto, hx - 0.75, 0.45));
    g.add(Z.continua(m, -s * (hx + 7.2), s * 2, 0.45, 4));
    g.add(Z.continua(m, s * (hx + 38), 0, 60, 0.16, m.amarillo));
  }
  if (vueltaContinua) g.add(Z.senalVueltaContinua(hx + 3, alto));
  entorno(g, hx, hz, semilla, vueltaContinua);
  return { g, m, hx, hz, pasoZ, alto };
}
