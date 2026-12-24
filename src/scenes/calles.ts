import { CanvasTexture, Group, MeshStandardMaterial, SRGBColorSpace } from 'three';
import { crearMateriales, type Materiales } from '../engine/materiales';
import * as Z from '../engine/piezas';

let mats: Materiales | null = null;
export const materiales = () => (mats ??= crearMateriales());

const COLORES = ['#e8a33d', '#d9694a', '#4d9aa8', '#e6c65a', '#c86f8a', '#7fae7a'];

/** Casas, palmeras y flamboyanes en las cuatro manzanas. */
export function entorno(g: Group, hx: number, hz: number, semilla: number) {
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
      g.add(r() < 0.5 ? Z.palmera(x, z, 4.6 + r() * 1.6, r) : Z.arbol(x + sx, z, r, r() < 0.6));
      g.add(Z.arbusto(sx * (hx + 6.4 + r() * 3), z + 3 + r() * 2, 0.9 + r() * 0.5));
    }
  }
}

/** Cruce de una avenida con camellón (norte-sur) y una calle de doble sentido. */
export function cruce(carriles: number, semilla: number) {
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
  entorno(g, hx, hz, semilla);
  return { g, m, hx, hz, pasoZ, alto };
}

export function senalVelocidad(kmh: number, x: number, z: number): Group {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const k = c.getContext('2d')!;
  k.fillStyle = '#fff';
  k.beginPath();
  k.roundRect(4, 4, 248, 248, 34);
  k.fill();
  k.lineWidth = 6;
  k.strokeStyle = '#15171a';
  k.stroke();
  k.lineWidth = 24;
  k.strokeStyle = '#d0202a';
  k.beginPath();
  k.arc(128, 128, 94, 0, 7);
  k.stroke();
  k.fillStyle = '#15171a';
  k.textAlign = 'center';
  k.font = '800 84px Poppins, sans-serif';
  k.fillText(String(kmh), 128, 146);
  k.font = '700 30px Poppins, sans-serif';
  k.fillText('km/h', 128, 180);
  const map = new CanvasTexture(c);
  map.colorSpace = SRGBColorSpace;
  return Z.senal(new MeshStandardMaterial({ map, transparent: true, roughness: 0.6 }), x, z);
}
