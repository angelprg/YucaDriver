import {
  BoxGeometry, CircleGeometry, ConeGeometry, Group, InstancedMesh, Matrix4, MeshStandardMaterial, PlaneGeometry, Quaternion,
  SphereGeometry, TorusGeometry, Vector3, type BufferGeometry, type Material,
} from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { caja, cilindro } from './emblemas';
import { azar, liso } from './materiales';
import { fundir, malla } from './piezas';
import { dibujo } from './yucatan';

/** Lugares de Yucatán, simplificados. Los frentes miran a +z. */

const [CAL, SOMBRA] = ['#e8dcc0', '#3b3226'];

/** Hueco con arco de medio punto, como pieza oscura sobre el muro. */
function hueco(w: number, h: number, x: number, y: number, z: number, m: Material = liso(SOMBRA, 0.95)): Group {
  const g = new Group();
  const a = cilindro(w / 2, w / 2, 0.08, m, x, y + h - w / 2, z, 20);
  a.rotation.x = Math.PI / 2;
  g.add(caja(w, h - w / 2, 0.08, m, x, y + (h - w / 2) / 2, z), a);
  return g;
}

const poner = (g: Group, x: number, z: number, escala: number, giro = 0) => {
  g.position.set(x, 0.2, z);
  g.rotation.y = giro;
  g.scale.setScalar(escala);
  return fundir(g);
};

/** Catedral: fachada lisa con gran arco central y dos torres escalonadas. */
export function catedral(x: number, z: number, escala = 0.8): Group {
  const g = new Group();
  const [c, o, p] = [liso(CAL, 0.95), liso('#cdbd98', 0.95), liso('#b39f78', 0.95)];
  g.add(caja(13, 0.4, 14, o, 0, 0.2, -0.6), caja(11, 7.4, 11, c, 0, 4, -1.5), caja(10.2, 0.3, 10.4, o, 0, 7.8, -1.6));
  // Cúpula y crujías al fondo.
  const cupula = malla(new SphereGeometry(2.1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), o, 0, 7.9, -3.6);
  g.add(cupula, cilindro(0.35, 0.4, 0.8, c, 0, 10.2, -3.6, 12));
  // Arco central rehundido con el escudo.
  const arco = malla(new TorusGeometry(1.65, 0.22, 8, 24, Math.PI), p, 0, 6.5, 4.05);
  g.add(caja(4.6, 9.6, 0.9, c, 0, 5, 3.75), arco, caja(0.3, 5.6, 0.3, p, -1.65, 3.6, 4.1), caja(0.3, 5.6, 0.3, p, 1.65, 3.6, 4.1), caja(1.5, 1.7, 0.2, p, 0, 5.7, 4.25), caja(0.9, 1, 0.12, liso('#8d7a55', 0.9), 0, 5.7, 4.38), hueco(1.5, 3.1, 0, 0.4, 4.22), caja(5, 0.3, 1.1, o, 0, 9.8, 3.75));
  for (const s of [-1, 1]) {
    g.add(caja(3.1, 9.2, 3.1, c, s * 4.1, 4.8, 3.2), caja(3.4, 0.3, 3.4, o, s * 4.1, 9.4, 3.2), hueco(1.1, 2.4, s * 4.1, 0.4, 4.78), caja(0.7, 0.9, 0.08, liso(SOMBRA), s * 4.1, 6.2, 4.78));
    // Cuerpos de campanas, cada vez menores.
    [[2.5, 1.9, 10.5], [1.9, 1.5, 12.4], [1.3, 1.1, 13.9]].forEach(([w, h, y]) => {
      g.add(caja(w, h, w, c, s * 4.1, y, 3.2), caja(w + 0.3, 0.2, w + 0.3, o, s * 4.1, y + h / 2 + 0.1, 3.2), hueco(w * 0.38, h * 0.7, s * 4.1, y - h * 0.4, 3.2 + w / 2 + 0.02));
    });
    g.add(malla(new SphereGeometry(0.55, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), o, s * 4.1, 14.65, 3.2), caja(0.08, 0.7, 0.08, p, s * 4.1, 15.4, 3.2));
  }
  return poner(g, x, z, escala);
}

/** Convento amarillo con atrio de arcos blancos y rampa. */
export function convento(x: number, z: number, escala = 0.8, giro = 0): Group {
  const g = new Group();
  const [a, b, t] = [liso('#edb021', 0.92), liso('#fffaf0', 0.9), liso('#d8c39a', 0.95)];
  g.add(caja(18, 2.2, 12, a, 0, 1.1, -1), caja(18.3, 0.2, 12.3, b, 0, 2.25, -1), caja(17, 0.06, 11, t, 0, 2.38, -1));
  // Arcada del atrio.
  for (let i = -5; i <= 5; i++) if (Math.abs(i) > 1) g.add(caja(0.42, 1.9, 0.42, b, i * 1.7 - 0.85 * Math.sign(i), 3.3, 4.7), hueco(1.15, 1.6, i * 1.7, 0.3, 5.03, liso('#b77f12', 0.95)));
  for (const s of [-1, 1]) g.add(caja(6.8, 0.75, 0.8, a, s * 5.5, 4.55, 4.7), caja(7, 0.16, 1, b, s * 5.5, 5, 4.7));
  // Iglesia: gran arco y espadaña.
  g.add(caja(6, 7.2, 8, a, 0, 5.9, -3), caja(6.3, 0.25, 8.3, b, 0, 9.5, -3), hueco(2.6, 4.6, 0, 2.4, 1.04, liso('#a86f0e', 0.95)), hueco(1.2, 2.2, 0, 2.4, 1.1), caja(5.2, 1.7, 0.7, a, 0, 10.4, 0.6), caja(3.2, 1.4, 0.7, a, 0, 11.8, 0.6), caja(5.5, 0.2, 0.9, b, 0, 11.2, 0.6), caja(3.5, 0.2, 0.9, b, 0, 12.6, 0.6));
  for (const k of [-1.6, 0, 1.6]) g.add(hueco(0.75, 1.15, k, 9.75, 0.98));
  g.add(hueco(0.8, 1.1, 0, 11.3, 0.98), caja(0.1, 0.9, 0.1, b, 0, 13.1, 0.6), caja(0.5, 0.1, 0.1, b, 0, 13.2, 0.6));
  for (const s of [-1, 1]) g.add(caja(5, 3.4, 7, a, s * 5.5, 4, -3.4), caja(5.2, 0.2, 7.2, b, s * 5.5, 5.75, -3.4), hueco(0.9, 1.6, s * 5.5, 3, 0.14));
  // Rampa con escalones.
  for (let i = 0; i < 9; i++) g.add(caja(3, 0.26, 0.55, i % 2 ? b : t, 0, 2.15 - i * 0.25, 5.3 + i * 0.42));
  return poner(g, x, z, escala, giro);
}

/** Arco colonial sobre la calle, con nicho, espadaña y tres almenas. */
export function arco(z: number, luz: number): Group {
  const g = new Group();
  const [m, b] = [liso('#d9a441', 0.95), liso('#f3e3bd', 0.95)];
  const R = luz / 2;
  const alto = 2.4 + R;
  for (const s of [-1, 1]) g.add(caja(1.8, alto, 1.7, m, s * (R + 0.9), alto / 2, 0), caja(2.1, 0.5, 2, b, s * (R + 0.9), 0.25, 0), caja(2.1, 0.2, 2, b, s * (R + 0.9), 2.4, 0));
  // Enjutas: columnas que siguen la curva del arco.
  const n = 28;
  for (let i = 0; i < n; i++) {
    const x = -R + ((i + 0.5) * luz) / n;
    const y = 2.4 + Math.sqrt(R * R - x * x);
    g.add(caja(luz / n + 0.02, alto + 1 - y, 1.7, m, x, (alto + 1 + y) / 2, 0));
  }
  const rosca = malla(new TorusGeometry(R + 0.12, 0.17, 6, 36, Math.PI), b, 0, 2.4, 0.86);
  g.add(rosca, caja(luz + 4, 0.3, 2, b, 0, alto + 1.1, 0), caja(1.8, 0.9, 1.7, m, -(R + 0.9), alto + 0.5, 0), caja(1.8, 0.9, 1.7, m, R + 0.9, alto + 0.5, 0));
  g.add(caja(2.6, 1.9, 1.2, m, 0, alto + 2.1, 0), caja(2.9, 0.2, 1.4, b, 0, alto + 3.1, 0), hueco(1, 1.4, 0, alto + 1.35, 0.62), cilindro(0.16, 0.22, 0.9, b, 0, alto + 1.85, 0.72, 10));
  for (const x of [-(R + 0.9), 0, R + 0.9]) g.add(malla(new ConeGeometry(0.5, 1.3, 4), b, x, alto + (x ? 1.9 : 3.8), 0));
  return poner(g, 0, z, 1);
}

/** Pirámide de nueve niveles con templo y escalinatas. */
export function piramide(x: number, z: number, escala = 0.7): Group {
  const g = new Group();
  const [a, b, c] = [liso('#cfc3a5', 0.97), liso('#b9ac8c', 0.97), liso('#e2d8bd', 0.97)];
  const [n, h, base] = [9, 0.92, 16];
  for (let i = 0; i < n; i++) {
    const w = base - i * 1.32;
    g.add(caja(w, h, w, i % 2 ? a : b, 0, h * (i + 0.5), 0), caja(w + 0.1, 0.12, w + 0.1, c, 0, h * (i + 1) - 0.06, 0));
  }
  const [alto, corre] = [n * h, 0.66 * n + 0.5];
  for (let k = 0; k < 4; k++) {
    const e = new Group();
    for (let i = 0; i < 26; i++) e.add(caja(2.6, alto / 26, 0.5, i % 2 ? c : a, 0, (alto * (i + 0.5)) / 26, base / 2 + 0.65 - (corre * i) / 26));
    for (const s of [-1, 1]) {
      const alfarda = caja(0.42, 0.4, Math.hypot(alto, corre), c, s * 1.5, alto / 2 + 0.2, base / 2 + 0.7 - corre / 2);
      alfarda.rotation.x = Math.atan2(alto, corre);
      e.add(alfarda);
    }
    e.rotation.y = (k * Math.PI) / 2;
    g.add(e);
  }
  g.add(caja(3.7, 2.1, 3.7, a, 0, alto + 1.05, 0), caja(4, 0.25, 4, c, 0, alto + 1.5, 0), caja(4, 0.3, 4, c, 0, alto + 2.2, 0), caja(1.1, 1.2, 0.1, liso(SOMBRA), 0, alto + 0.6, 1.86));
  return poner(g, x, z, escala, 0.35);
}

/** Entrada de hacienda henequenera: doble arco morisco, casa principal y chimenea. */
export function hacienda(x: number, z: number, escala = 0.85, giro = 0): Group {
  const g = new Group();
  const [r, b, o] = [liso('#b8432f', 0.93), liso('#fff7e8', 0.9), liso('#dba33e', 0.93)];
  // Portada.
  for (const k of [-3.2, 0, 3.2]) g.add(caja(1, 3.4, 1, r, k, 1.7, 5), caja(1.25, 0.25, 1.25, b, k, 3.4, 5), caja(1.25, 0.4, 1.25, b, k, 0.2, 5), malla(new ConeGeometry(0.4, 1.2, 4), b, k, 7.1, 5));
  for (const s of [-1.6, 1.6]) {
    const a = malla(new TorusGeometry(1.3, 0.34, 8, 28, Math.PI * 1.24), b, s, 4.1, 5);
    a.rotation.z = -Math.PI * 0.12;
    g.add(a, caja(3.3, 0.8, 0.8, r, s, 6, 5), caja(3.4, 0.2, 1, b, s, 6.45, 5));
  }
  for (const s of [-1, 1]) g.add(caja(4.4, 1.7, 0.6, o, s * 6, 0.85, 5), caja(4.5, 0.18, 0.8, b, s * 6, 1.75, 5));
  // Casa principal con corredor de arcos.
  g.add(caja(13, 0.6, 7.6, b, 0, 0.3, -3), caja(12, 4, 5, r, 0, 2.5, -4), caja(12.6, 0.25, 7.2, b, 0, 4.6, -3.2), caja(11.6, 0.1, 6.4, liso('#c98a63', 0.95), 0, 4.76, -3.2), caja(12.4, 0.8, 0.5, r, 0, 4.1, 0));
  for (let i = -3; i <= 3; i++) g.add(cilindro(0.18, 0.2, 3.1, b, i * 1.95, 2.1, 0, 12));
  for (let i = -2; i <= 2; i++) g.add(caja(0.95, 2.4, 0.06, liso('#3e5a4c', 0.9), i * 1.95 + 0, 1.9, -1.46));
  g.add(cilindro(0.5, 0.85, 9, o, 6.6, 4.5, -6, 14), cilindro(0.68, 0.6, 0.4, b, 6.6, 9, -6, 14));
  return poner(g, x, z, escala, giro);
}

/** Faro blanco de puerto sobre su edificio cuadrado. */
export function faro(x: number, z: number, escala = 0.85): Group {
  const g = new Group();
  const [b, s] = [liso('#fbfaf4', 0.85), liso('#d9d4c5', 0.9)];
  g.add(caja(6.6, 3.8, 6, b, 0, 1.9, 0), caja(7, 0.3, 6.4, s, 0, 3.9, 0), hueco(1.3, 2.4, 0, 0, 3.02, liso('#4d7f96')));
  for (const k of [-2.2, 2.2]) g.add(caja(0.9, 1.4, 0.06, liso('#4d7f96'), k, 1.9, 3.02));
  g.add(cilindro(1.15, 1.75, 9.5, b, 0, 8.7, 0, 28), cilindro(1.65, 1.35, 0.35, s, 0, 13.5, 0, 28), cilindro(0.85, 0.85, 1.5, liso('#7fb4c8', 0.2, 0.3), 0, 14.4, 0, 18), malla(new SphereGeometry(0.98, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), liso('#b8342c', 0.6), 0, 15.1, 0));
  for (const y of [6.4, 9.6]) g.add(caja(0.5, 0.9, 0.2, liso('#4d7f96'), 0, y, y < 8 ? 1.56 : 1.3));
  return poner(g, x, z, escala);
}

const plano = (w: number, d: number, m: Material, x: number, y: number, z: number) => malla(new PlaneGeometry(w, d).rotateX(-Math.PI / 2), m, x, y, z);

/** Playa y mar al oriente de la calle, con muelle de arcos. */
export function mar(x0: number): Group {
  const g = new Group();
  const [arena, agua, espuma, m] = [liso('#efe0b8', 1), liso('#3fb0b8', 0.25, 0.05), liso('#eafaf7', 0.7), liso('#d9d2bf', 0.9)];
  g.add(plano(8, 170, arena, x0 + 4, 0.3, 0), plano(100, 170, agua, x0 + 58, 0.31, 0), plano(0.7, 170, espuma, x0 + 8.2, 0.33, 0), plano(0.35, 170, espuma, x0 + 10.4, 0.33, 0));
  g.add(caja(46, 0.4, 2.6, m, x0 + 27, 1.9, -13));
  for (let i = 0; i < 11; i++) {
    g.add(caja(0.8, 1.7, 2.4, m, x0 + 6 + i * 4, 1, -13));
    const a = malla(new TorusGeometry(1.6, 0.2, 5, 14, Math.PI), m, x0 + 8 + i * 4, 0.3, -11.7);
    g.add(a);
  }
  return fundir(g);
}

/** Laguna rosa con flamencos junto a la carretera. */
export function lagunaRosa(x0: number, x1: number): Group {
  const g = new Group();
  const [cx, w] = [(x0 + x1) / 2, x1 - x0];
  g.add(plano(w, 170, liso('#f3ead9', 1), cx, 0.27, 0), plano(w - 4, 166, liso('#ef9fae', 0.22, 0.05), cx, 0.29, 0));
  const r = azar(6);
  const [rosa, pata, pico] = [liso('#ff6f61', 0.8), liso('#e88a86'), liso('#2b2422')];
  for (let i = 0; i < 26; i++) {
    const f = new Group();
    const cuerpo = malla(new SphereGeometry(0.42, 12, 8), rosa, 0, 1.35, 0);
    cuerpo.scale.set(0.75, 0.8, 1.35);
    const cuello = malla(new TorusGeometry(0.38, 0.09, 6, 12, Math.PI), rosa, 0, 1.75, -0.7);
    cuello.rotation.y = Math.PI / 2;
    f.add(cuerpo, cuello, caja(0.05, 1.1, 0.05, pata, 0.1, 0.55, 0), caja(0.05, 1.1, 0.05, pata, -0.1, 0.55, 0.1), malla(new SphereGeometry(0.14, 8, 6), rosa, 0, 1.72, -1.08), caja(0.07, 0.08, 0.24, pico, 0, 1.64, -1.24));
    f.position.set(cx + (r() - 0.5) * (w - 9), 0.1, (r() - 0.5) * 64);
    f.rotation.y = r() * 6;
    f.scale.setScalar(1.25);
    g.add(f);
  }
  return fundir(g);
}

/** Hileras de henequén a ambos lados de la carretera. */
export function henequenal(hx: number, libre: (x: number, z: number) => boolean = () => false): InstancedMesh {
  const pencas: BufferGeometry[] = [];
  for (let i = 0; i < 11; i++) {
    const p = new ConeGeometry(0.13, 1.5, 3, 1, true).translate(0, 0.75, 0);
    p.rotateX(i < 3 ? 0.35 : 0.95).rotateY((i / (i < 3 ? 3 : 8)) * Math.PI * 2);
    pencas.push(p);
  }
  const r = azar(11);
  const ms: Matrix4[] = [];
  for (const s of [-1, 1]) for (let x = hx + 5; x < hx + 34; x += 3) for (let z = -62; z < 60; z += 2.8) {
    if (libre(s * x, z)) continue;
    const e = 0.85 + r() * 0.4;
    ms.push(new Matrix4().compose(new Vector3(s * x + (r() - 0.5) * 0.4, 0.2, z), new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), r() * 6), new Vector3(e, e, e)));
  }
  const o = new InstancedMesh(mergeGeometries(pencas), liso('#7fa58a', 0.85), ms.length);
  ms.forEach((m, i) => o.setMatrixAt(i, m));
  o.castShadow = o.receiveShadow = true;
  return o;
}

/** Escuela pública con asta bandera. */
export function escuela(x: number, z: number): Group {
  const g = new Group();
  const [muro, b, v] = [liso('#f3ead6', 0.93), liso('#2f7d5b', 0.85), liso('#4d6f7a', 0.5)];
  const rotulo = new MeshStandardMaterial({ roughness: 0.9, map: dibujo(1024, 160, (c) => {
    c.fillStyle = '#2f7d5b';
    c.fillRect(0, 0, 1024, 160);
    c.fillStyle = '#ffffff';
    c.font = '800 118px Poppins, sans-serif';
    c.textAlign = 'center';
    c.fillText('ESCUELA PRIMARIA', 512, 122, 980);
  }) });
  g.add(caja(12, 3.6, 7, muro, 0, 1.8, 0), caja(12.6, 0.35, 8.6, b, 0, 3.75, 0.5), caja(11.6, 0.08, 7.6, liso('#d9cfb8', 0.95), 0, 3.95, 0.5), caja(1.5, 2.5, 0.1, b, 0, 1.25, 3.53));
  for (const k of [-4.4, -2.4, 2.4, 4.4]) g.add(caja(1.4, 1.2, 0.1, v, k, 2, 3.53));
  const placa = malla(new BoxGeometry(8, 1.25, 0.1), [b, b, b, b, rotulo, b], 0, 4.75, 4.2);
  placa.rotation.x = -0.5;
  g.add(placa, cilindro(0.06, 0.07, 7, liso('#c9cdd0', 0.4, 0.6), -5.4, 3.5, 6.2, 8));
  ['#0b6b45', '#f7f5ee', '#c4202f'].forEach((c, i) => g.add(caja(0.62, 1.1, 0.05, liso(c, 0.85), -5 + i * 0.62, 6.3, 6.2)));
  g.position.set(x, 0.2, z);
  return fundir(g);
}

/** Paso elevado que cruza la vía. */
export function pasoElevado(z: number): Group {
  const g = new Group();
  const [c, b] = [liso('#c9c5ba', 0.95), liso('#e6e2d6', 0.9)];
  g.add(caja(120, 0.9, 8, c, 0, 6.6, z), caja(120, 0.8, 0.35, b, 0, 7.4, z + 3.9), caja(120, 0.8, 0.35, b, 0, 7.4, z - 3.9), caja(120, 0.03, 7, liso('#6f6d68', 0.95), 0, 7.07, z));
  for (const x of [-17, 0, 17]) g.add(cilindro(0.55, 0.55, 6.3, c, x, 3.15, z - 2, 16), cilindro(0.55, 0.55, 6.3, c, x, 3.15, z + 2, 16));
  return fundir(g);
}

/** Une varias piezas en un solo grupo. */
export function piezasUnidas(ps: Group['children']): Group {
  const g = new Group();
  g.add(...ps);
  return fundir(g);
}

/** Charcos: [x, z, radio]. */
export function charcos(cs: [number, number, number][]): Group {
  const m = liso('#7f909b', 0.12, 0.3);
  return piezasUnidas(cs.map(([x, z, r], i) => {
    const o = malla(new CircleGeometry(r, 22).rotateX(-Math.PI / 2), m, x, 0.03, z);
    o.scale.set(1, 1, 1.5 + (i % 3) * 0.3);
    return o;
  }));
}
