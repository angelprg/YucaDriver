import {
  BoxGeometry, CanvasTexture, ConeGeometry, CylinderGeometry, DoubleSide, Group, IcosahedronGeometry, InstancedMesh, Matrix4,
  MeshStandardMaterial, Quaternion, RepeatWrapping, RingGeometry, SRGBColorSpace, TorusGeometry, Vector3,
} from 'three';
import { azar, liso } from './materiales';
import { arbusto, malla, palmera, sombra } from './piezas';

const PIEDRA = '#d8c8a2';

function dibujo(w: number, h: number, pintar: (c: CanvasRenderingContext2D) => void) {
  const cv = document.createElement('canvas');
  [cv.width, cv.height] = [w, h];
  pintar(cv.getContext('2d')!);
  const t = new CanvasTexture(cv);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** Greca escalonada, motivo de la arquitectura Puuc. */
const GRECA = ['########....', '#......#....', '#.####.#...#', '#.#..#.#..##', '#.##.#.#.###', '#....#.#####', '######.#####', '............'];
const greca = (repite: number) => {
  const t = dibujo(384, 256, (c) => {
    c.fillStyle = PIEDRA;
    c.fillRect(0, 0, 384, 256);
    c.fillStyle = '#8f7a52';
    GRECA.forEach((f, y) => [...f].forEach((v, x) => v === '#' && c.fillRect(x * 32, y * 32, 32, 32)));
    c.fillStyle = '#efe3c4';
    GRECA.forEach((f, y) => [...f].forEach((v, x) => v === '#' && c.fillRect(x * 32, y * 32, 32, 7)));
  });
  t.wrapS = RepeatWrapping;
  t.repeat.x = repite;
  return new MeshStandardMaterial({ map: t, roughness: 0.95, side: DoubleSide });
};

/** Monumento de inspiración maya: plataforma escalonada, muro semicircular con grecas y arco falso. */
export function monumento(): Group {
  const g = new Group();
  const [claro, medio] = [liso('#e6d9b8', 0.95), liso(PIEDRA, 0.95)];
  [[4.0, 0.35], [3.5, 0.7], [3.0, 1.05]].forEach(([r, y], i) => g.add(malla(new CylinderGeometry(r, r + 0.05, 0.36, 40), i % 2 ? medio : claro, 0, y, 0)));
  const muro = greca(7);
  for (const r of [2.35, 2.75]) g.add(malla(new CylinderGeometry(r, r, 2, 40, 1, true, Math.PI / 2, Math.PI), muro, 0, 2.2, 0));
  const tapa = new RingGeometry(2.3, 2.85, 40, 1, 0, Math.PI);
  tapa.rotateX(-Math.PI / 2);
  g.add(malla(tapa, claro, 0, 3.21, 0));
  // Arco maya: hiladas que se cierran hacia el centro.
  for (const s of [-1, 1]) {
    g.add(malla(new BoxGeometry(0.85, 1.8, 0.9), medio, s * 1.15, 2.1, 0));
    [0.9, 0.68, 0.46].forEach((x, i) => g.add(malla(new BoxGeometry(1.35 - i * 0.02, 0.34, 0.9), i % 2 ? medio : claro, s * x, 3.15 + i * 0.34, 0)));
  }
  g.add(malla(new BoxGeometry(3.5, 0.22, 1.1), claro, 0, 4.12, 0), malla(new BoxGeometry(3.2, 0.95, 0.95), greca(3), 0, 4.7, 0), malla(new BoxGeometry(3.5, 0.22, 1.1), claro, 0, 5.28, 0));
  for (let i = -2; i <= 2; i++) g.add(malla(new BoxGeometry(0.42, i ? 0.5 : 0.85, 0.4), medio, i * 0.72, i ? 5.6 : 5.78, 0));
  return sombra(g);
}

export function buganvilia(x: number, z: number, s: number): Group {
  const g = arbusto(x, z, s);
  const flor = [liso('#d6247f', 0.9), liso('#ef4fa0', 0.9)];
  for (let i = 0; i < 6; i++) {
    const a = i * 1.05;
    g.add(malla(new IcosahedronGeometry(0.27, 0), flor[i % 2], Math.cos(a) * 0.45 + 0.1, 0.55 + (i % 3) * 0.12, Math.sin(a) * 0.45 + 0.15));
  }
  return sombra(g);
}

/** Fachada colonial: vanos altos con marco blanco, herrería y guardapolvo. */
const fachada = (color: string, vanos: number) =>
  new MeshStandardMaterial({
    roughness: 0.95,
    map: dibujo(vanos * 160, 320, (c) => {
      const W = vanos * 160;
      c.fillStyle = color;
      c.fillRect(0, 0, W, 320);
      c.fillStyle = '#fbf6ea';
      c.fillRect(0, 0, W, 20);
      c.fillRect(0, 34, W, 6);
      c.fillRect(0, 288, W, 32);
      for (let i = 0; i < vanos; i++) {
        const x = i * 160 + 40;
        const puerta = i === Math.floor(vanos / 2);
        const [y, h] = [78, puerta ? 242 : 176];
        c.fillStyle = '#fbf6ea';
        c.fillRect(x - 14, y - 16, 108, h + 16);
        c.fillRect(x - 22, y - 26, 124, 12);
        c.fillStyle = puerta ? '#6b3f22' : '#2f4a4c';
        c.fillRect(x, y, 80, h);
        c.fillStyle = puerta ? '#4a2a16' : '#1c1f22';
        if (puerta) c.fillRect(x + 37, y, 6, h);
        else for (let k = 0; k < 6; k++) c.fillRect(x + 4 + k * 14, y, 4, h);
        c.fillRect(x, y + 42, 80, 5);
      }
      // Pilastras en las esquinas.
      c.fillStyle = '#fbf6ea';
      c.fillRect(0, 0, 14, 320);
      c.fillRect(W - 14, 0, 14, 320);
    }),
  });

const azotea = dibujo(256, 256, (c) => {
  c.fillStyle = '#c98a63';
  c.fillRect(0, 0, 256, 256);
  c.strokeStyle = '#b37750';
  c.lineWidth = 4;
  for (let i = 0; i <= 8; i++) for (let j = 0; j <= 8; j++) c.strokeRect(i * 32 + (j % 2) * 16, j * 32, 32, 32);
});

/** Casona con patio interior y tinaco. El frente mira a +z. */
export function casona(x: number, z: number, ancho: number, fondo: number, color: string, giro = 0): Group {
  const g = new Group();
  const alto = 5;
  const [frente, lado] = [fachada(color, Math.round(ancho / 2.6)), fachada(color, Math.round(fondo / 2.8))];
  const techo = new MeshStandardMaterial({ map: azotea, roughness: 0.95 });
  const blanco = liso('#fbf6ea', 0.9);
  g.add(malla(new BoxGeometry(ancho, alto, fondo), [lado, lado, techo, techo, frente, frente], 0, alto / 2, 0));
  // Pretil y cornisa.
  for (const s of [-1, 1]) {
    g.add(malla(new BoxGeometry(ancho + 0.4, 0.7, 0.4), blanco, 0, alto + 0.2, (s * fondo) / 2), malla(new BoxGeometry(0.4, 0.7, fondo + 0.4), blanco, (s * ancho) / 2, alto + 0.2, 0));
    for (let i = 0; i <= 4; i++) g.add(malla(new BoxGeometry(0.5, 0.5, 0.5), blanco, (i / 4 - 0.5) * ancho, alto + 0.75, (s * fondo) / 2));
  }
  // Patio: marco blanco, jardín y palma.
  g.add(malla(new BoxGeometry(4.2, 0.5, 3.4), blanco, -ancho * 0.12, alto + 0.05, 0), malla(new BoxGeometry(3.6, 0.52, 2.8), liso('#4f7a30', 0.95), -ancho * 0.12, alto + 0.06, 0));
  const p = palmera(-ancho * 0.12, 0, 1.6, azar(Math.round(x * 7 + z)));
  p.position.y = alto + 0.2;
  p.scale.setScalar(0.62);
  g.add(p, malla(new CylinderGeometry(0.6, 0.65, 1.2, 14), liso('#25282a', 0.7), ancho * 0.34, alto + 0.7, -fondo * 0.25));
  g.position.set(x, 0.2, z);
  g.rotation.y = giro;
  return sombra(g);
}

/** Albarrada: muro bajo de piedra suelta entre dos puntos. */
export function albarrada(tramos: [number, number, number, number][], semilla: number): InstancedMesh {
  const r = azar(semilla);
  const piedras: Matrix4[] = [];
  for (const [x0, z0, x1, z1] of tramos) {
    const L = Math.hypot(x1 - x0, z1 - z0);
    for (const [y, corre] of [[0.35, 0], [0.75, 0.3]]) for (let s = corre; s < L; s += 0.58) {
      const e = 0.8 + r() * 0.35;
      piedras.push(new Matrix4().compose(
        new Vector3(x0 + ((x1 - x0) * s) / L + (r() - 0.5) * 0.12, y, z0 + ((z1 - z0) * s) / L + (r() - 0.5) * 0.12),
        new Quaternion().setFromAxisAngle(new Vector3(r(), 1, r()).normalize(), r() * 6),
        new Vector3(e, e * 0.75, e),
      ));
    }
  }
  const o = new InstancedMesh(new IcosahedronGeometry(0.42, 0), liso('#d9d3c3', 0.98), piedras.length);
  piedras.forEach((m, i) => o.setMatrixAt(i, m));
  o.castShadow = o.receiveShadow = true;
  return o;
}

/** Carrito de marquesitas con sombrilla de gajos. */
export function marquesitas(x: number, z: number): Group {
  const g = new Group();
  const letrero = new MeshStandardMaterial({
    map: dibujo(512, 160, (c) => {
      c.fillStyle = '#ffd62e';
      c.fillRect(0, 0, 512, 160);
      c.fillStyle = '#b0171f';
      c.font = '800 68px Poppins, sans-serif';
      c.textAlign = 'center';
      c.fillText('MARQUESITAS', 256, 105, 480);
    }),
  });
  const caja = liso('#f4f1e6', 0.6);
  g.add(malla(new BoxGeometry(1.8, 0.85, 1), [caja, caja, caja, caja, letrero, letrero], 0, 0.85, 0));
  // Letrero inclinado hacia la cámara.
  const placa = malla(new BoxGeometry(2.3, 0.72, 0.06), [caja, caja, caja, caja, letrero, letrero], 0, 1.5, 0.65);
  placa.rotation.x = -0.8;
  g.add(placa);
  for (const s of [-0.6, 0.6]) {
    const l = malla(new CylinderGeometry(0.34, 0.34, 0.1, 16), liso('#25282a'), s, 0.36, 0.5);
    l.rotation.x = Math.PI / 2;
    g.add(l);
  }
  g.add(malla(new CylinderGeometry(0.05, 0.05, 2.3, 8), liso('#8b9095'), 0, 2.3, 0));
  const colores = [liso('#d8232a', 0.8), liso('#fbf6ea', 0.8)];
  for (let i = 0; i < 10; i++) g.add(malla(new ConeGeometry(1.2, 0.5, 2, 1, false, (i / 10) * 6.283, 6.283 / 10), colores[i % 2], 0, 3.6, -0.3));
  g.position.set(x, 0.18, z);
  return sombra(g);
}

/** Confidente o silla "tú y yo" de los parques yucatecos. */
export function confidente(x: number, z: number, giro: number): Group {
  const g = new Group();
  const blanco = liso('#ffffff', 0.7);
  g.add(malla(new BoxGeometry(2.4, 0.06, 1.5), liso('#b8553a', 0.95), 0, 0.03, 0));
  for (const s of [-1, 1]) {
    g.add(malla(new CylinderGeometry(0.5, 0.5, 0.14, 20), blanco, s * 0.5, 0.5, 0), malla(new CylinderGeometry(0.2, 0.32, 0.5, 12), blanco, s * 0.5, 0.25, 0));
    const respaldo = malla(new TorusGeometry(0.52, 0.09, 8, 18, Math.PI), blanco, s * 0.5, 0.95, 0);
    respaldo.rotation.set(-s * (Math.PI / 2), 0, 0);
    g.add(respaldo);
  }
  g.position.set(x, 0.18, z);
  g.rotation.y = giro;
  g.scale.setScalar(1.25);
  return sombra(g);
}
