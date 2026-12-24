import {
  BoxGeometry, CapsuleGeometry, CircleGeometry, ConeGeometry, CylinderGeometry, Group, IcosahedronGeometry,
  InstancedMesh, Matrix4, Mesh, MeshStandardMaterial, Quaternion, RepeatWrapping, RingGeometry, SphereGeometry, Vector3, type Material,
} from 'three';
import { azar, liso } from './materiales';
import { fundir, malla } from './piezas';
import { dibujo } from './yucatan';

/**
 * Lugares emblemáticos de Mérida, simplificados. La forma sigue descripciones publicadas;
 * los colores y las proporciones son aproximados.
 */

export const caja = (w: number, h: number, d: number, m: Material, x: number, y: number, z: number) => malla(new BoxGeometry(w, h, d), m, x, y, z);
export const cilindro = (r0: number, r1: number, h: number, m: Material, x: number, y: number, z: number, n = 20) =>
  malla(new CylinderGeometry(r0, r1, h, n), m, x, y, z);

// ───────── Monumento a la Patria ─────────

const [CLARA, PIEDRA, HONDA] = ['#ecdcb6', '#d9c497', '#a98f60'];

/** Friso con hileras de figuras talladas entre bandas de grecas. */
const relieve = (repite: number) => {
  const r = azar(31);
  const map = dibujo(1024, 384, (c) => {
    c.fillStyle = PIEDRA;
    c.fillRect(0, 0, 1024, 384);
    for (const y of [0, 356]) for (let x = 0; x < 1024; x += 32) {
      c.fillStyle = HONDA;
      c.fillRect(x, y, 22, 28);
      c.fillStyle = CLARA;
      c.fillRect(x + 6, y + 8, 10, 12);
    }
    for (let x = 6; x < 1024; x += 64) {
      const [alto, tono] = [230 + r() * 50, r() < 0.5 ? CLARA : '#e2d0a6'];
      c.fillStyle = HONDA;
      c.fillRect(x, 340 - alto, 56, alto);
      // Figura de pie con tocado y brazo levantado.
      c.fillStyle = tono;
      c.fillRect(x + 14, 340 - alto * 0.62, 28, alto * 0.36);
      c.fillRect(x + 14, 340 - alto * 0.28, 11, alto * 0.28);
      c.fillRect(x + 31, 340 - alto * 0.28, 11, alto * 0.28);
      c.fillRect(x + (r() < 0.5 ? 4 : 42), 340 - alto * (0.6 + r() * 0.2), 9, alto * 0.3);
      c.beginPath();
      c.arc(x + 28, 340 - alto * 0.7, 13, 0, 7);
      c.fill();
      c.fillRect(x + 12, 340 - alto * 0.92, 32, alto * 0.12);
    }
  });
  map.wrapS = RepeatWrapping;
  map.repeat.x = repite;
  return new MeshStandardMaterial({ map, roughness: 0.95, side: 2 });
};

/** Tramo de muro curvo. El ángulo 0 mira al sur (+z), por donde llega Paseo de Montejo. */
function curvo(r0: number, r1: number, y: number, h: number, a0: number, a1: number, cara: Material, canto: Material): Group {
  const g = new Group();
  const [n, giro] = [Math.max(3, Math.round((a1 - a0) * 14)), a1 - a0];
  for (const r of [r0, r1]) g.add(malla(new CylinderGeometry(r, r, h, n, 1, true, a0, giro), cara, 0, y + h / 2, 0));
  const tapa = new RingGeometry(r0 - 0.06, r1 + 0.06, n, 1, a0 - Math.PI / 2, giro);
  tapa.rotateX(-Math.PI / 2);
  g.add(malla(tapa, canto, 0, y + h + 0.01, 0));
  for (const a of [a0, a1]) {
    const o = caja(0.12, h, r1 - r0 + 0.1, canto, (Math.sin(a) * (r0 + r1)) / 2, y + h / 2, (Math.cos(a) * (r0 + r1)) / 2);
    o.rotation.y = a;
    g.add(o);
  }
  return g;
}

/** Figura de la Patria: mujer con tocado que sostiene el asta de la bandera. */
function patria(): Group {
  const g = new Group();
  const [c, p, h] = [liso(CLARA, 0.92), liso(PIEDRA, 0.95), liso(HONDA, 0.95)];
  // Falda y piernas dobladas.
  g.add(caja(1.5, 0.5, 1.15, c, 0, 0.25, 0.1), caja(1.3, 0.34, 0.9, p, 0, 0.64, 0));
  const torso = cilindro(0.52, 0.4, 1.05, c, 0, 1.28, -0.05);
  torso.scale.z = 0.7;
  g.add(torso, caja(0.62, 0.3, 0.14, h, 0, 1.5, 0.36), cilindro(0.17, 0.2, 0.25, c, 0, 1.88, 0));
  for (const s of [-1, 1]) {
    const brazo = malla(new CapsuleGeometry(0.13, 0.6, 4, 10), c, s * 0.42, 1.45, 0.32);
    brazo.rotation.set(-0.95, 0, s * 0.5);
    g.add(brazo, cilindro(0.12, 0.12, 0.1, liso('#4f8f7c', 0.6), s * 0.36, 2.0, 0.08, 10));
    // Figura mitad ave y mitad pez a cada lado de la cabeza.
    const ave = malla(new SphereGeometry(0.34, 12, 8), p, s * 1.12, 2.15, -0.1);
    ave.scale.set(1.3, 0.75, 0.6);
    const cola = malla(new ConeGeometry(0.26, 0.6, 4), p, s * 1.62, 2.4, -0.1);
    cola.rotation.z = s * -0.9;
    g.add(ave, cola);
  }
  const cara = malla(new SphereGeometry(0.33, 16, 12), c, 0, 2.18, 0.05);
  cara.scale.y = 1.15;
  g.add(cara);
  for (const s of [-1, 1]) g.add(caja(0.1, 0.06, 0.05, liso('#6d5733', 0.95), s * 0.12, 2.22, 0.37));
  // Tocado escalonado con plumas en abanico.
  g.add(caja(0.78, 0.18, 0.5, h, 0, 2.52, -0.08), caja(1.05, 0.24, 0.4, c, 0, 2.72, -0.14));
  for (let i = -4; i <= 4; i++) {
    const pluma = caja(0.2, 0.95 - Math.abs(i) * 0.06, 0.16, i % 2 ? c : p, i * 0.19, 3.25 - Math.abs(i) * 0.1, -0.1);
    pluma.rotation.z = -i * 0.17;
    g.add(pluma);
  }
  return g;
}

function bandera(): Group {
  const g = new Group();
  g.add(cilindro(0.045, 0.055, 4.6, liso('#c9cdd0', 0.4, 0.6), 0, 2.3, 0, 8), malla(new SphereGeometry(0.1, 10, 8), liso('#d9a92e', 0.4, 0.5), 0, 4.65, 0));
  ['#0b6b45', '#f7f5ee', '#c4202f'].forEach((c, i) => g.add(caja(0.66, 1.1, 0.05, liso(c, 0.85), 0.38 + i * 0.66, 3.95, 0)));
  g.add(malla(new SphereGeometry(0.17, 12, 8), liso('#7d5a2c', 0.8), 1.04, 3.95, 0.02));
  return g;
}

export function monumentoPatria(): Group {
  const g = new Group();
  const [c, p, h] = [liso(CLARA, 0.95), liso(PIEDRA, 0.95), liso(HONDA, 0.95)];
  g.add(cilindro(4.75, 4.85, 0.3, c, 0, 0.33, 0, 56), cilindro(4.45, 4.45, 0.12, p, 0, 0.52, 0, 56));
  // Hemiciclo: más alto al centro, baja hacia los extremos.
  const [alta, media, baja] = [relieve(2), relieve(1), relieve(1)];
  g.add(curvo(2.85, 3.6, 0.55, 2.7, -0.62, 0.62, alta, c));
  for (const s of [-1, 1]) {
    const tramo = (a: number, b: number, alto: number, m: Material) => g.add(curvo(2.85, 3.6, 0.55, alto, Math.min(s * a, s * b), Math.max(s * a, s * b), m, c));
    tramo(0.62, 1.12, 2.05, media);
    tramo(1.12, 1.62, 1.4, baja);
    // Rampa que baja pegada al muro, y columna con guerrero.
    for (let i = 0; i < 7; i++) g.add(curvo(3.6, 4.3, 0.55, 1.45 - i * 0.2, Math.min(s, 0) * (0.3 + (i + 1) * 0.16) + Math.max(s, 0) * (0.3 + i * 0.16), Math.min(s, 0) * (0.3 + i * 0.16) + Math.max(s, 0) * (0.3 + (i + 1) * 0.16), p, c));
    g.add(cilindro(0.26, 0.32, 2.1, p, s * 3.5, 1.6, -0.75, 12), cilindro(0.38, 0.38, 0.16, c, s * 3.5, 2.7, -0.75, 12), caja(0.3, 0.6, 0.26, c, s * 3.5, 3.05, -0.75));
    // Jaguar y chac mool.
    const jaguar = new Group();
    jaguar.add(caja(0.36, 0.36, 0.85, h, 0, 0.32, 0), caja(0.32, 0.34, 0.34, h, 0, 0.6, 0.5), caja(0.34, 0.2, 0.2, h, 0, 0.1, 0.32), caja(0.34, 0.2, 0.2, h, 0, 0.1, -0.32));
    jaguar.position.set(s * 1.35, 0.58, 4.1);
    g.add(jaguar);
  }
  // Escalera central y pedestal.
  for (let i = 0; i < 5; i++) g.add(caja(1.7, 0.2, 0.3, i % 2 ? p : c, 0, 0.55 + i * 0.19, 4.72 - i * 0.24));
  g.add(caja(2.2, 1.5, 0.9, p, 0, 1.3, 3.5), caja(2.5, 0.18, 1.35, c, 0, 2.1, 3.45));
  // Choza maya con la llama votiva.
  g.add(caja(0.72, 0.62, 0.3, liso('#4a3520', 0.95), 0, 1.5, 3.92));
  const techo = malla(new ConeGeometry(0.72, 0.5, 4), liso('#c39a4c', 0.98), 0, 2.02, 3.98);
  techo.rotation.y = Math.PI / 4;
  const llama = malla(new ConeGeometry(0.13, 0.42, 8), new MeshStandardMaterial({ color: '#ff9b2e', emissive: '#ff7a12', emissiveIntensity: 1.6 }), 0, 1.5, 4.12);
  g.add(techo, llama);
  const figura = patria();
  figura.position.set(0, 2.18, 3.3);
  figura.scale.setScalar(1.25);
  const asta = bandera();
  asta.position.set(1.02, 2.2, 3.85);
  g.add(figura, asta);

  // Lado norte: espejo de agua con pretil de 31 columnas.
  const azul = liso('#3d9db3', 0.18, 0.1);
  g.add(malla(new CircleGeometry(2.85, 48).rotateX(-Math.PI / 2), azul, 0, 0.66, 0), malla(new CircleGeometry(3.75, 32, 0, Math.PI).rotateX(-Math.PI / 2), azul, 0, 0.65, 0));
  g.add(curvo(3.75, 4.05, 0.55, 0.32, Math.PI / 2 + 0.1, 1.5 * Math.PI - 0.1, p, c));
  for (let i = 0; i < 31; i++) {
    const a = Math.PI / 2 + 0.14 + (i / 30) * (Math.PI - 0.28);
    g.add(cilindro(0.09, 0.11, 0.5, c, Math.sin(a) * 3.9, 1.1, Math.cos(a) * 3.9, 8));
  }
  // Águila sobre el nopal, y la ceiba detrás.
  g.add(cilindro(0.75, 0.9, 0.35, p, 0, 0.8, -1.9, 10));
  const nopal = liso('#7d9a5a', 0.95);
  for (const [x, y, giro] of [[0, 1.4, 0], [-0.42, 1.75, 0.6], [0.42, 1.75, -0.6]]) {
    const penca = malla(new SphereGeometry(0.36, 12, 8), nopal, x, y, -1.9);
    penca.scale.set(0.85, 1.25, 0.4);
    penca.rotation.z = giro;
    g.add(penca);
  }
  const aguila = malla(new SphereGeometry(0.34, 12, 8), h, 0, 2.3, -1.9);
  aguila.scale.set(0.8, 1.2, 0.8);
  g.add(aguila, malla(new SphereGeometry(0.19, 10, 8), c, 0, 2.75, -1.98));
  for (const s of [-1, 1]) {
    const ala = caja(0.95, 0.5, 0.12, h, s * 0.62, 2.5, -1.85);
    ala.rotation.z = s * 0.45;
    g.add(ala);
  }
  g.add(cilindro(0.2, 0.34, 2.3, p, 0, 1.75, 1.7, 10));
  for (const [x, y, z, s] of [[0, 3.15, 1.6, 0.75], [-0.75, 2.95, 1.6, 0.55], [0.75, 2.95, 1.6, 0.55], [0, 2.95, 1.05, 0.5]]) {
    const copa = malla(new IcosahedronGeometry(s, 1), c, x, y, z);
    copa.scale.y = 0.6;
    g.add(copa);
  }
  return fundir(g);
}

// ───────── Paseo de Montejo ─────────

interface Muro { color: string; vanos: number; rustico?: boolean }
const [CORNISA, VIDRIO] = ['#fffaf0', '#39505a'];

/** Muro de dos pisos afrancesado, con vanos altos, balcones y frontones. */
const murosFranceses = ({ color, vanos, rustico }: Muro) =>
  new MeshStandardMaterial({
    roughness: 0.93,
    map: dibujo(vanos * 128, 512, (c) => {
      const W = vanos * 128;
      c.fillStyle = color;
      c.fillRect(0, 0, W, 512);
      if (rustico) {
        c.fillStyle = '#00000018';
        for (let y = 268; y < 512; y += 24) c.fillRect(0, y, W, 4);
      }
      c.fillStyle = CORNISA;
      for (const [y, h] of [[0, 26], [238, 24], [486, 26]]) c.fillRect(0, y, W, h);
      for (let i = 0; i < vanos; i++) {
        const x = i * 128 + 64;
        for (const [y, alto] of [[78, 150], [310, 176]]) {
          c.fillStyle = CORNISA;
          c.fillRect(x - 37, y - 10, 74, alto + 10);
          c.beginPath();
          if (y < 200) (c.moveTo(x - 46, y - 8), c.lineTo(x, y - 34), c.lineTo(x + 46, y - 8));
          else c.arc(x, y, 37, Math.PI, 0);
          c.fill();
          c.fillStyle = VIDRIO;
          c.fillRect(x - 25, y + 4, 50, alto - 4);
          if (y > 200) (c.beginPath(), c.arc(x, y + 6, 25, Math.PI, 0), c.fill());
          c.fillStyle = CORNISA;
          c.fillRect(x - 2, y, 4, alto);
          c.fillRect(x - 25, y + 46, 50, 4);
        }
        // Balcón con balaustres.
        c.fillStyle = CORNISA;
        c.fillRect(x - 44, 190, 88, 7);
        c.fillRect(x - 44, 226, 88, 12);
        for (let k = 0; k < 8; k++) c.fillRect(x - 42 + k * 11, 196, 6, 32);
      }
      for (const x of [0, W - 16]) c.fillRect(x, 0, 16, 512);
    }),
  });

function balaustrada(g: Group, w: number, d: number, y: number, m: Material) {
  for (const s of [-1, 1]) {
    g.add(caja(w, 0.12, 0.16, m, 0, y + 0.6, (s * d) / 2), caja(0.16, 0.12, d, m, (s * w) / 2, y + 0.6, 0));
    for (let i = 0; i <= w / 0.6; i++) g.add(caja(0.14, 0.55, 0.14, m, -w / 2 + i * 0.6, y + 0.28, (s * d) / 2));
    for (let i = 0; i <= d / 0.6; i++) g.add(caja(0.14, 0.55, 0.14, m, (s * w) / 2, y + 0.28, -d / 2 + i * 0.6));
    for (const t of [-1, 1]) g.add(caja(0.5, 0.9, 0.5, m, (s * w) / 2, y + 0.45, (t * d) / 2), cilindro(0.26, 0.12, 0.45, m, (s * w) / 2, y + 1.1, (t * d) / 2, 10));
  }
}

/** Palacio Cantón: esquina de Paseo de Montejo y calle 43. El frente mira a +z. */
export function palacioCanton(x: number, z: number): Group {
  const g = new Group();
  const [w, d, h] = [13, 11, 6.6];
  const [muro, cor, techo] = [{ color: '#f0dcc0', rustico: true }, liso(CORNISA, 0.9), liso('#cdbfa6', 0.95)];
  const [frente, lado, cuerpo] = [murosFranceses({ ...muro, vanos: 5 }), murosFranceses({ ...muro, vanos: 4 }), murosFranceses({ ...muro, vanos: 1 })];
  g.add(caja(w + 0.8, 0.7, d + 0.8, liso('#d8ccb4', 0.95), 0, 0.35, 0));
  g.add(malla(new BoxGeometry(w, h, d), [lado, lado, techo, techo, frente, frente], 0, 0.7 + h / 2, 0));
  g.add(caja(w + 0.7, 0.3, d + 0.7, cor, 0, 0.75 + h, 0), caja(w - 0.6, 0.1, d - 0.6, techo, 0, 0.95 + h, 0), caja(w + 0.25, 0.2, d + 0.25, cor, 0, 0.7 + h * 0.52, 0));
  balaustrada(g, w, d, h + 0.9, cor);
  // Pabellón central en las dos fachadas a la calle: columnas y frontón partido con volutas.
  const pabellon = (al: number) => {
    const p = new Group();
    p.add(malla(new BoxGeometry(4, h + 0.3, 1), [lado, lado, techo, techo, cuerpo, cuerpo].map((m, i) => (i < 4 ? liso('#f0dcc0', 0.93) : m)), 0, 0.85 + h / 2, al));
    for (const s of [-1.75, -1.25, 1.25, 1.75]) p.add(cilindro(0.17, 0.2, 2.6, cor, s, 5.4, al + 0.75, 12), caja(0.46, 0.18, 0.46, cor, s, 6.75, al + 0.75), caja(0.46, 0.18, 0.46, cor, s, 4.1, al + 0.75));
    p.add(caja(4.6, 0.34, 1.8, cor, 0, 7.05, al + 0.2), caja(4.4, 0.2, 1.5, cor, 0, 3.95, al + 0.6));
    for (const s of [-1, 1]) {
      const ala = caja(2.1, 0.3, 1.2, cor, s * 1.3, 7.95, al);
      ala.rotation.z = -s * 0.42;
      const voluta = cilindro(0.3, 0.3, 1.2, cor, s * 0.5, 8.4, al, 14);
      voluta.rotation.x = Math.PI / 2;
      p.add(ala, voluta);
    }
    p.add(caja(3.4, 0.9, 0.8, liso('#f0dcc0', 0.93), 0, 7.5, al - 0.1), cilindro(0.5, 0.5, 0.3, cor, 0, 8.3, al + 0.2, 16));
    for (let i = 0; i < 4; i++) p.add(caja(3.2 + i * 0.5, 0.2, 0.4, cor, 0, 0.7 - i * 0.18, al + 0.7 + i * 0.38));
    return p;
  };
  const oeste = pabellon(w / 2);
  oeste.rotation.y = -Math.PI / 2;
  g.add(pabellon(d / 2), oeste);
  g.scale.setScalar(0.78);
  g.position.set(x, 0.2, z);
  return fundir(g);
}

/** Casas Cámara o Casas Gemelas: dos residencias iguales con techo de mansarda. */
export function casasCamara(x: number, z: number): Group {
  const g = new Group();
  const [w, d, h] = [6.6, 9, 6];
  const [frente, lado] = [murosFranceses({ color: '#ede3cf', vanos: 3 }), murosFranceses({ color: '#ede3cf', vanos: 4 })];
  const [cor, pizarra, techo] = [liso(CORNISA, 0.9), liso('#5d6873', 0.75), liso('#7b858e', 0.9)];
  for (const s of [-1, 1]) {
    const c = new Group();
    c.add(caja(w + 0.5, 0.6, d + 0.5, liso('#d5cbb8', 0.95), 0, 0.3, 0));
    c.add(malla(new BoxGeometry(w, h, d), [lado, lado, techo, techo, frente, frente], 0, 0.6 + h / 2, 0), caja(w + 0.6, 0.28, d + 0.6, cor, 0, 0.7 + h, 0));
    // Mansarda: tronco de pirámide.
    const m = new CylinderGeometry(0.76, 1, 1.9, 4, 1).rotateY(Math.PI / 4).scale(w * 0.72, 1, d * 0.72);
    c.add(malla(m.toNonIndexed(), pizarra, 0, 1.75 + h, 0));
    c.children.at(-1)!.traverse((o) => o instanceof Mesh && o.geometry.computeVertexNormals());
    c.add(caja(w * 0.8, 0.2, d * 0.8, cor, 0, 2.75 + h, 0), caja(w * 0.74, 0.1, d * 0.74, techo, 0, 2.87 + h, 0));
    for (const [px, pz, giro] of [[-1.9, d / 2, 0], [0, d / 2, 0], [1.9, d / 2, 0], ...[-2.6, 0, 2.6].map((k) => [-w / 2, k, -Math.PI / 2])]) {
      const b = new Group();
      b.add(caja(1, 1.3, 0.9, cor, 0, 0.65, -0.35), caja(0.56, 0.8, 0.1, liso(VIDRIO, 0.3), 0, 0.62, 0.12), cilindro(0.5, 0.5, 0.95, cor, 0, 1.25, -0.33, 16));
      b.children[2].rotation.x = Math.PI / 2;
      b.position.set(px, h + 0.9, pz);
      b.rotation.y = giro;
      c.add(b);
    }
    // Pórtico y escalinata.
    for (const k of [-0.9, 0.9]) c.add(cilindro(0.15, 0.18, 2.7, cor, k, 1.95, d / 2 + 0.9, 12));
    c.add(caja(2.5, 0.25, 1.4, cor, 0, 3.4, d / 2 + 0.6));
    for (let i = 0; i < 3; i++) c.add(caja(2.3 + i * 0.4, 0.2, 0.4, cor, 0, 0.5 - i * 0.18, d / 2 + 1.1 + i * 0.36));
    c.position.x = s * 4.3;
    g.add(c);
  }
  g.scale.setScalar(0.8);
  g.position.set(x, 0.2, z);
  return fundir(g);
}

// ───────── Gran Museo del Mundo Maya ─────────

/** La copa de la ceiba: anillo elíptico de ramas metálicas sobre una base de mármol. */
export function granMuseo(x: number, z: number): Group {
  const g = new Group();
  const [marmol, vidrio, blanco] = [liso('#ece7da', 0.7), liso('#4b6a72', 0.25, 0.2), liso('#f6f3ea', 0.85)];
  g.add(caja(19, 0.6, 13, marmol, 0, 0.3, 0), caja(16.5, 2.4, 9.5, vidrio, 0, 1.8, -0.6), caja(17.6, 0.4, 10.6, blanco, 0, 3.1, -0.6), caja(6, 1.9, 10.4, marmol, -5.2, 1.55, -0.5));
  for (let i = 0; i < 4; i++) g.add(caja(6 + i * 0.7, 0.2, 0.5, marmol, 2.5, 0.5 - i * 0.14, 6.5 + i * 0.45));
  const [rx, rz] = [7.6, 5];
  const nucleo = malla(new CylinderGeometry(1, 0.94, 3.5, 48).scale(rx - 0.55, 1, rz - 0.55), liso('#3c6b4a', 0.8), 0, 5.2, -0.6);
  const hueco = malla(new CylinderGeometry(1, 1, 0.1, 40).scale(3.3, 1, 1.9), liso('#223d2c', 0.9), 0, 7.0, -0.6);
  g.add(nucleo, hueco);
  // Ramas entrecruzadas.
  const r = azar(4);
  for (const [k, color] of ['#7fae5c', '#5c9450', '#a5c878'].entries()) {
    const n = 64;
    const ramas = new InstancedMesh(new BoxGeometry(0.2, 4.6, 0.16), liso(color, 0.55, 0.25), n);
    for (let i = 0; i < n; i++) {
      const a = ((i + k / 3) / n) * Math.PI * 2;
      const giro = new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), Math.atan2(Math.sin(a) / rx, Math.cos(a) / rz));
      giro.multiply(new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), (k - 1) * 0.42 + (r() - 0.5) * 0.24));
      ramas.setMatrixAt(i, new Matrix4().compose(new Vector3(Math.sin(a) * rx, 5.3 + r() * 0.5, Math.cos(a) * rz - 0.6), giro, new Vector3(1, 0.85 + r() * 0.3, 1)));
    }
    g.add(ramas);
  }
  for (const s of [-1, 1]) for (const k of [2.6, 5.4]) {
    const tronco = cilindro(0.16, 0.24, 3.4, liso('#5c9450', 0.55, 0.25), s * k, 1.9, 4.5, 10);
    tronco.rotation.z = -s * 0.2;
    g.add(tronco);
  }
  g.scale.setScalar(0.72);
  g.position.set(x, 0.2, z);
  return fundir(g);
}
