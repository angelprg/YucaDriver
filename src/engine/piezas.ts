import {
  BoxGeometry, BufferGeometry, CanvasTexture, CapsuleGeometry, CircleGeometry, CylinderGeometry, DoubleSide, ExtrudeGeometry, Float32BufferAttribute,
  Group, IcosahedronGeometry, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, Object3D, PlaneGeometry, Shape, ShapeGeometry, SphereGeometry, SRGBColorSpace,
  Vector3, type Material,
} from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { azar, liso, type Materiales } from './materiales';
import { Trayecto, type P } from './trayecto';

export const sombra = <T extends Object3D>(o: T): T => {
  o.traverse((m) => { m.castShadow = m.receiveShadow = true; });
  return o;
};
export const malla = (g: BufferGeometry, m: Material | Material[], x = 0, y = 0, z = 0) => {
  const o = new Mesh(g, m);
  o.position.set(x, y, z);
  return o;
};

// ───────── suelo ─────────

/** Forma en planta (x, z) extruida hacia arriba; UV en metros. */
/** Une las piezas que comparten material para dibujar menos objetos. */
export function fundir(g: Group): Group {
  g.updateMatrixWorld(true);
  const base = g.matrixWorld.clone().invert();
  const grupos = new Map<Material, BufferGeometry[]>();
  const salida = new Group();
  salida.applyMatrix4(g.matrix);
  const quedan: Mesh[] = [];
  g.traverse((o) => {
    if (!(o instanceof Mesh)) return;
    if (o instanceof InstancedMesh || Array.isArray(o.material)) return void quedan.push(o);
    const geo = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()) as BufferGeometry;
    for (const k of Object.keys(geo.attributes)) if (!['position', 'normal', 'uv'].includes(k)) geo.deleteAttribute(k);
    geo.applyMatrix4(new Matrix4().multiplyMatrices(base, o.matrixWorld));
    grupos.set(o.material, [...(grupos.get(o.material) ?? []), geo]);
  });
  for (const o of quedan) {
    const m = new Matrix4().multiplyMatrices(base, o.matrixWorld);
    o.removeFromParent();
    m.decompose(o.position, o.quaternion, o.scale);
    salida.add(o);
  }
  for (const [mat, gs] of grupos) salida.add(new Mesh(mergeGeometries(gs), mat));
  return sombra(salida);
}

export function losa(forma: Shape, alto: number, mat: Material, y = 0): Mesh {
  const g = new ExtrudeGeometry(forma, { depth: alto, bevelEnabled: false, curveSegments: 20 });
  g.rotateX(Math.PI / 2);
  const o = malla(g, mat, 0, y + alto, 0);
  o.receiveShadow = true;
  return o;
}
export const poligono = (pts: P[]) => {
  const s = new Shape();
  pts.forEach(([x, z], i) => (i ? s.lineTo(x, z) : s.moveTo(x, z)));
  s.closePath();
  return s;
};

export function suelo(m: Materiales): Mesh {
  const g = new ShapeGeometry(poligono([[-90, -90], [90, -90], [90, 90], [-90, 90]]));
  g.rotateX(-Math.PI / 2);
  const o = malla(g, m.asfalto);
  o.receiveShadow = true;
  return o;
}

/** Manzana en la esquina (sx, sz): banqueta con guarnición y jardín interior. */
export function esquina(m: Materiales, sx: number, sz: number, hx: number, hz: number, radio: number, glorieta = 0, finX = 80, finZ = 80): Group {
  const contorno = (d: number): P[] => {
    const [x0, z0] = [hx + d, hz + d];
    const pts: P[] = [];
    if (!glorieta) {
      const r = Math.max(0.6, radio - d * 0.4);
      for (let i = 0; i <= 12; i++) {
        const a = Math.PI + (i / 12) * (Math.PI / 2);
        pts.push([x0 + r + r * Math.cos(a), z0 + r + r * Math.sin(a)]);
      }
    } else {
      const R = glorieta + d;
      const bezier = (a: P, b: P, c: P) => {
        for (let i = 0; i <= 8; i++) {
          const t = i / 8;
          pts.push([0, 1].map((k) => (1 - t) ** 2 * a[k] + 2 * t * (1 - t) * b[k] + t * t * c[k]) as P);
        }
      };
      const [aX, aZ] = [Math.acos(x0 / R), Math.asin(z0 / R)];
      const q = 0.14;
      const punto = (a: number): P => [R * Math.cos(a), R * Math.sin(a)];
      bezier([x0, R * Math.sin(aX) + 4], punto(aX), punto(aX - q));
      for (let i = 1; i < 12; i++) pts.push(punto(aX - q + ((aZ + q - (aX - q)) * i) / 12));
      bezier(punto(aZ + q), punto(aZ), [R * Math.cos(aZ) + 4, z0]);
    }
    pts.push([finX, z0], [finX, finZ], [x0, finZ]);
    return pts.map(([x, z]) => [x * sx, z * sz]);
  };
  const g = new Group();
  g.add(losa(poligono(contorno(0)), 0.16, liso('#ebe7dd')), losa(poligono(contorno(0.28)), 0.18, m.banqueta), losa(poligono(contorno(2.7)), 0.24, m.pasto));
  return g;
}

export function camellon(m: Materiales, x: number, z0: number, z1: number, ancho: number): Group {
  const forma = (d: number) => {
    const [a, s, i, f] = [ancho / 2 - d, new Shape(), z0 + d, z1 - d];
    s.moveTo(x - a, i + a);
    s.absarc(x, i + a, a, Math.PI, 2 * Math.PI, false);
    s.lineTo(x + a, f - a);
    s.absarc(x, f - a, a, 0, Math.PI, false);
    return s;
  };
  const g = new Group();
  g.add(losa(forma(0), 0.18, liso('#ebe7dd')), losa(forma(0.25), 0.24, m.pasto));
  return g;
}

export const raya = (ancho: number, largo: number, x: number, z: number, giro = 0) => {
  const g = new PlaneGeometry(ancho, largo);
  g.rotateX(-Math.PI / 2);
  g.rotateY(giro);
  g.translate(x, 0.02, z);
  return g;
};
export const unir = (gs: BufferGeometry[], mat: Material) => {
  const o = malla(mergeGeometries(gs), mat);
  o.receiveShadow = true;
  return o;
};

/** Raya discontinua entre dos puntos. */
export function discontinua(m: Materiales, [x0, z0]: P, [x1, z1]: P, ancho = 0.16): Mesh {
  const L = Math.hypot(x1 - x0, z1 - z0);
  const giro = Math.atan2(x1 - x0, z1 - z0);
  const gs: BufferGeometry[] = [];
  for (let s = 1; s < L; s += 4.5) gs.push(raya(ancho, 2.2, x0 + ((x1 - x0) * s) / L, z0 + ((z1 - z0) * s) / L, giro));
  return unir(gs, m.pintura);
}
export const continua = (m: Materiales, x: number, z: number, ancho: number, largo: number, mat = m.pintura) =>
  unir([raya(ancho, largo, x, z)], mat);

/** Paso peatonal. `eje` es la dirección en que caminan los peatones. */
export function paso(m: Materiales, eje: 'x' | 'z', desde: number, hasta: number, centro: number, ancho = 3): Mesh {
  const gs: BufferGeometry[] = [];
  for (let p = desde + 0.6; p < hasta - 0.2; p += 1.1) gs.push(eje === 'x' ? raya(0.55, ancho, p, centro) : raya(ancho, 0.55, centro, p));
  return unir(gs, m.pintura);
}

export function circuloDiscontinuo(m: Materiales, r: number, ancho = 0.16): Mesh {
  const n = Math.round((2 * Math.PI * r) / 3.4);
  return unir(Array.from({ length: n }, (_, i) => {
    const a = (i / n) * 2 * Math.PI;
    return raya(ancho, 1.7, r * Math.cos(a), r * Math.sin(a), -a);
  }), m.pintura);
}

/** Cinta con borde blanco y punta de flecha que marca el recorrido. */
export function flecha(t: Trayecto, desde: number, hasta: number, color: string): Group {
  const cinta = (ancho: number, y: number, col: string, punta: number) => {
    const [pos, idx, n]: [number[], number[], number] = [[], [], 60];
    const fin = hasta - 2.4;
    const [p, q] = [new Vector3(), new Vector3()];
    const lado = (s: number, w: number) => {
      t.en(s, p);
      t.en(s + 0.05, q).sub(p).normalize();
      return [p.x + q.z * w, y, p.z - q.x * w, p.x - q.z * w, y, p.z + q.x * w];
    };
    for (let i = 0; i <= n; i++) {
      pos.push(...lado(desde + ((fin - desde) * i) / n, ancho));
      if (i < n) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    }
    const b = pos.length / 3;
    pos.push(...lado(fin, ancho + punta));
    t.en(hasta + (ancho > 0.5 ? 0.3 : 0), p);
    pos.push(p.x, y, p.z);
    idx.push(b, b + 1, b + 2);
    const g = new BufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return malla(g, new MeshBasicMaterial({ color: col, toneMapped: false, side: DoubleSide }));
  };
  const g = new Group();
  g.add(cinta(0.52, 0.06, '#ffffff', 0.95), cinta(0.34, 0.09, color, 0.75));
  return g;
}

// ───────── vehículos y personas ─────────

/** Direccionales; 'ambas' son las intermitentes. */
export type Luces = 'izq' | 'der' | 'ambas';
export interface Auto extends Group {
  frenar(si: boolean): void;
  direccional(lado: Luces | null, encendida: boolean): void;
  rodar(metros: number): void;
}

const vidrio = liso('#151a20', 0.12, 0.5);
const hule = liso('#17181a', 0.9);
const rin = liso('#b9bec4', 0.35, 0.8);

/** Automóvil de 4.4 m con el frente hacia -z. */
const ambar = [0.95, 0.4].map((opacity) => new MeshBasicMaterial({ color: '#ffab1a', transparent: true, opacity, depthWrite: false, toneMapped: false }));
/** Resplandor de las direccionales, para que se distingan desde la cámara. */
export function destellos(x: number, z: number) {
  const lados = [-1, 1].map((s) => {
    const g = new Group();
    for (const p of [-z, z]) ambar.forEach((m, i) => {
      const o = new Mesh(new CircleGeometry(i ? 0.62 : 0.3, 20).rotateX(-Math.PI / 2), m);
      o.position.set(s * x, 1 + i * 0.01, p);
      g.add(o);
    });
    g.visible = false;
    return g;
  });
  return { o: lados, ver(lado: Luces | null, on: boolean) { lados.forEach((g, i) => { g.visible = on && !!lado && lado !== (i ? 'izq' : 'der'); }); } };
}

export function auto(color: string, abierto = false): Auto {
  const g = new Group() as Auto;
  const pintura = liso(color, 0.28, 0.25);
  const planta = (a: number, frente: number, atras: number, nariz: number) => {
    const s = new Shape();
    s.moveTo(-a * nariz, -frente);
    s.quadraticCurveTo(0, -frente - 0.16, a * nariz, -frente);
    s.quadraticCurveTo(a, -frente + 0.08, a, -frente + 0.75);
    s.lineTo(a, atras - 0.4);
    s.quadraticCurveTo(a, atras, a * 0.8, atras);
    s.lineTo(-a * 0.8, atras);
    s.quadraticCurveTo(-a, atras, -a, atras - 0.4);
    s.lineTo(-a, -frente + 0.75);
    s.quadraticCurveTo(-a, -frente + 0.08, -a * nariz, -frente);
    return s;
  };
  const cuerpo = new ExtrudeGeometry(planta(0.82, 2.02, 2.08, 0.66), { depth: 0.4, bevelSize: 0.1, bevelThickness: 0.12, bevelSegments: 4, curveSegments: 8 });
  cuerpo.rotateX(Math.PI / 2);
  g.add(malla(cuerpo, pintura, 0, 0.82, 0));

  // Cabina: tronco de pirámide de vidrio y techo del color del auto.
  if (!abierto) {
    const cab = new BoxGeometry(1.6, 0.5, 2.5);
    const p = cab.getAttribute('position');
    for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) p.setXYZ(i, p.getX(i) * 0.78, p.getY(i), p.getZ(i) * 0.5 + 0.1);
    cab.computeVertexNormals();
    g.add(malla(cab, vidrio, 0, 1.17, 0.3));
    const techo = new ExtrudeGeometry(planta(0.56, 0.58, 0.62, 0.85), { depth: 0.03, bevelSize: 0.06, bevelThickness: 0.03, bevelSegments: 2 });
    techo.rotateX(Math.PI / 2);
    g.add(malla(techo, pintura, 0, 1.46, 0.4));
    // Postes que separan los cristales laterales.
    for (const x of [-1, 1]) {
      const poste = malla(new BoxGeometry(0.05, 0.56, 0.1), pintura, x * 0.72, 1.17, 0.42);
      poste.rotation.z = x * 0.34;
      g.add(poste, malla(new BoxGeometry(0.22, 0.12, 0.14), pintura, x * 1.0, 0.98, -0.72));
    }
  } else g.add(malla(new BoxGeometry(1.5, 0.06, 2.5), liso('#2b2422', 0.95), 0, 0.96, 0.35), malla(new BoxGeometry(1.5, 0.42, 0.06), vidrio, 0, 1.2, -0.95));

  const ruedas: Object3D[] = [];
  for (const x of [-0.84, 0.84]) for (const z of [-1.32, 1.36]) {
    const r = new Group();
    const l = malla(new CylinderGeometry(0.33, 0.33, 0.24, 20), hule);
    const c = malla(new CylinderGeometry(0.19, 0.19, 0.26, 6), rin);
    l.rotation.z = c.rotation.z = Math.PI / 2;
    r.add(l, c);
    r.position.set(x, 0.33, z);
    ruedas.push(r);
    g.add(r);
  }

  const luz = (c: string, base: number) => new MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: base });
  const freno = luz('#c3141a', 0.25);
  const [izq, der] = [luz('#ff9a1f', 0), luz('#ff9a1f', 0)];
  const faro = luz('#fff6dd', 0.5);
  for (const x of [-1, 1]) {
    g.add(
      malla(new BoxGeometry(0.36, 0.13, 0.3), faro, x * 0.56, 0.72, -2.0),
      malla(new BoxGeometry(0.44, 0.14, 0.16), freno, x * 0.52, 0.76, 2.13),
      malla(new BoxGeometry(0.2, 0.15, 0.36), x < 0 ? izq : der, x * 0.83, 0.75, -1.86),
      malla(new BoxGeometry(0.2, 0.15, 0.3), x < 0 ? izq : der, x * 0.84, 0.77, 2.02),
    );
  }
  sombra(g);
  const brillo = destellos(0.92, 2);
  g.add(...brillo.o);
  g.frenar = (si) => { freno.emissiveIntensity = si ? 2.6 : 0.25; };
  g.direccional = (lado, on) => {
    brillo.ver(lado, on);
    izq.emissiveIntensity = on && lado && lado !== 'der' ? 3 : 0;
    der.emissiveIntensity = on && lado && lado !== 'izq' ? 3 : 0;
  };
  g.rodar = (d) => ruedas.forEach((r) => { r.rotation.x -= d / 0.33; });
  return g;
}

export interface Persona extends Group { caminar(fase: number): void }

export function persona(ropa: string, pantalon: string, tocado: 'palma' | 'gorra' | 'pelo' = 'palma'): Persona {
  const g = new Group() as Persona;
  const piel = liso('#a9704a');
  const parte = (r: number, l: number, m: Material, x: number, y: number) => {
    const eje = new Group();
    eje.position.set(x, y, 0);
    eje.add(malla(new CapsuleGeometry(r, l, 4, 10), m, 0, -l / 2, 0));
    g.add(eje);
    return eje;
  };
  const piernas = [parte(0.11, 0.6, liso(pantalon), -0.13, 0.82), parte(0.11, 0.6, liso(pantalon), 0.13, 0.82)];
  const brazos = [parte(0.08, 0.48, piel, -0.33, 1.38), parte(0.08, 0.48, piel, 0.33, 1.38)];
  g.add(malla(new CapsuleGeometry(0.24, 0.4, 6, 14), liso(ropa), 0, 1.15, 0));
  g.add(malla(new SphereGeometry(0.19, 16, 12), piel, 0, 1.76, 0));
  if (tocado === 'gorra') g.add(malla(new CylinderGeometry(0.21, 0.2, 0.14, 16), liso('#141b2c'), 0, 1.92, 0), malla(new BoxGeometry(0.3, 0.03, 0.2), liso('#141b2c'), 0, 1.87, -0.22));
  else if (tocado === 'pelo') g.add(malla(new SphereGeometry(0.205, 14, 10, 0, Math.PI * 2, 0, 1.5), liso('#2a1c14'), 0, 1.79, 0.02));
  else g.add(malla(new CylinderGeometry(0.4, 0.42, 0.04, 20), liso('#ead9a8'), 0, 1.85, 0), malla(new CylinderGeometry(0.17, 0.2, 0.17, 16), liso('#ead9a8'), 0, 1.95, 0));
  g.scale.setScalar(1.15); // algo mayor que lo real para leerse en pantalla pequeña
  sombra(g);
  g.caminar = (f) => {
    const a = Math.sin(f) * 0.55;
    piernas[0].rotation.x = brazos[1].rotation.x = a;
    piernas[1].rotation.x = brazos[0].rotation.x = -a;
  };
  return g;
}

// ───────── entorno ─────────

export type ColorLuz = 'rojo' | 'ambar' | 'verde';
export interface Semaforo extends Group { luz(c: ColorLuz | null): void }

/** Semáforo con ménsula: `x` poste, `brazo` posición del cabezal. */
export function semaforo(x: number, z: number, brazo: number): Semaforo {
  const g = new Group() as Semaforo;
  const metal = liso('#3b4046', 0.5, 0.5);
  g.add(malla(new CylinderGeometry(0.13, 0.17, 6.4, 12), metal, x, 3.2, z));
  g.add(malla(new BoxGeometry(Math.abs(brazo - x) + 1, 0.16, 0.16), metal, (x + brazo) / 2, 6.2, z));
  const caja = new Group();
  caja.add(malla(new BoxGeometry(1.25, 3.5, 0.5), liso('#1d2023', 0.6)));
  const def: [ColorLuz, string, number][] = [['rojo', '#ff1a14', 1.1], ['ambar', '#ffb300', 0], ['verde', '#19d35a', -1.1]];
  const focos = def.map(([id, c, y]) => {
    const mat = new MeshBasicMaterial({ color: c, toneMapped: false });
    const f = malla(new CylinderGeometry(0.42, 0.42, 0.12, 24), mat, 0, y, 0.28);
    f.rotation.x = Math.PI / 2;
    caja.add(f);
    return { id, mat, c };
  });
  caja.position.set(brazo, 5.4, z + 0.2);
  caja.scale.setScalar(1.45);
  caja.rotation.x = -0.35; // hacia la cámara, para que se lea
  g.add(caja);
  sombra(g);
  g.luz = (c) => focos.forEach((f) => f.mat.color.set(f.id === c ? f.c : '#33302c'));
  g.luz('rojo');
  return g;
}

const tronco = liso('#8b6a4a', 0.95);
/** Letrero de vuelta continua a la derecha con el formato del art. 316, de tamaño exagerado para que se lea en el celular. */
export function senalVueltaContinua(x: number, z: number): Group {
  const cv = document.createElement('canvas');
  [cv.width, cv.height] = [800, 480];
  const c = cv.getContext('2d')!;
  c.fillStyle = '#fff';
  c.fillRect(0, 0, 800, 480);
  c.strokeStyle = c.fillStyle = '#17191c';
  c.lineWidth = 18;
  c.strokeRect(20, 20, 760, 440);
  c.lineWidth = 48;
  c.beginPath();
  c.moveTo(310, 265);
  c.lineTo(310, 190);
  c.quadraticCurveTo(310, 135, 365, 135);
  c.lineTo(440, 135);
  c.stroke();
  c.beginPath();
  c.moveTo(430, 55);
  c.lineTo(540, 135);
  c.lineTo(430, 215);
  c.fill();
  c.textAlign = 'center';
  c.font = '800 88px Poppins, sans-serif';
  c.fillText('VUELTA', 400, 345, 700);
  c.fillText('CONTINUA', 400, 432, 700);
  const t = new CanvasTexture(cv);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  const g = new Group();
  g.add(malla(new CylinderGeometry(0.09, 0.09, 3.2, 10), liso('#8b9095', 0.5, 0.5), x, 1.6, z));
  const placa = malla(new BoxGeometry(4.4, 2.64, 0.1), liso('#8b9095'), x, 3.6, z + 0.1);
  const cara = malla(new PlaneGeometry(4.4, 2.64), new MeshBasicMaterial({ map: t, toneMapped: false }), 0, 0, 0.06);
  placa.add(cara);
  placa.rotation.x = -0.6;
  g.add(placa);
  return sombra(g);
}

export function arbol(x: number, z: number, r: () => number, flamboyan: boolean): Group {
  const g = new Group();
  const tonos = flamboyan ? ['#e4491f', '#f0662a', '#d23a1a'] : ['#3f6f2b', '#4d8032', '#5a8f3a'];
  g.add(malla(new CylinderGeometry(0.16, 0.26, 2.6, 8), tronco, 0, 1.3, 0));
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * 6.28 + r();
    const d = i ? 1.15 + r() * 0.5 : 0;
    const o = malla(new IcosahedronGeometry(1.05 + r() * 0.45, 1), liso(tonos[i % 3], 0.95), Math.cos(a) * d, 2.9 + r() * 0.7 + (i ? 0 : 0.6), Math.sin(a) * d);
    o.scale.y = 0.66;
    o.rotation.y = r() * 3;
    g.add(o);
  }
  g.position.set(x, 0.2, z);
  return sombra(g);
}

const hoja = (() => {
  const [pos, idx]: [number[], number[]] = [[], []];
  for (let i = 0; i <= 8; i++) {
    const t = i / 8;
    const w = Math.sin(Math.PI * Math.min(1, t * 0.92 + 0.08)) * 0.42;
    const y = 0.75 * t - 1.75 * t * t;
    pos.push(-w, y - 0.16, t * 2.7, 0, y, t * 2.7, w, y - 0.16, t * 2.7);
    if (i < 8) for (const k of [0, 1]) idx.push(i * 3 + k, i * 3 + k + 3, i * 3 + k + 1, i * 3 + k + 1, i * 3 + k + 3, i * 3 + k + 4);
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
})();
const palma1 = new MeshStandardMaterial({ color: '#4f8a34', roughness: 0.8, side: DoubleSide });
const palma2 = new MeshStandardMaterial({ color: '#6ba544', roughness: 0.8, side: DoubleSide });

export function palmera(x: number, z: number, alto: number, r: () => number): Group {
  const g = new Group();
  g.add(malla(new CylinderGeometry(0.13, 0.24, alto, 9), liso('#a89678', 0.95), 0, alto / 2, 0));
  for (let i = 0; i < 13; i++) {
    const h = malla(hoja, i % 2 ? palma1 : palma2, 0, alto, 0);
    h.rotation.order = 'YXZ';
    h.rotation.set(-0.15 + r() * 0.4, (i / 13) * 6.283 + r() * 0.2, 0);
    g.add(h);
  }
  g.position.set(x, 0.2, z);
  return sombra(g);
}

export function arbusto(x: number, z: number, s: number): Group {
  const g = new Group();
  for (const [dx, dz, e] of [[0, 0, 1], [0.6, 0.2, 0.75], [-0.4, 0.45, 0.7]]) {
    const o = malla(new IcosahedronGeometry(0.6 * e, 1), liso(e === 1 ? '#3f702b' : '#558a38', 0.95), dx, 0.4 * e, dz);
    o.scale.y = 0.8;
    g.add(o);
  }
  g.scale.setScalar(s);
  g.position.set(x, 0.2, z);
  return sombra(g);
}

/** Casa de fachada colonial: color vivo, marcos blancos y cornisa. El frente mira a +z. */
export function casa(x: number, z: number, ancho: number, color: string, giro = 0): Group {
  const g = new Group();
  const [muro, blanco, madera] = [liso(color, 0.95), liso('#f7f3e8', 0.9), liso('#5b3a24', 0.8)];
  const [alto, fondo] = [4.6, 7];
  g.add(malla(new BoxGeometry(ancho, alto, fondo), muro, 0, alto / 2, 0));
  g.add(malla(new BoxGeometry(ancho + 0.35, 0.3, fondo + 0.35), blanco, 0, alto, 0));
  g.add(malla(new BoxGeometry(ancho - 0.6, 0.06, fondo - 0.6), liso('#cfc6b4', 0.95), 0, alto + 0.18, 0));
  g.add(malla(new BoxGeometry(ancho + 0.1, 0.6, fondo + 0.1), blanco, 0, 0.3, 0));
  g.add(malla(new CylinderGeometry(0.6, 0.6, 1.1, 14), liso('#2a2c2e', 0.7), ancho * 0.3, alto + 0.7, -1.6));
  const n = Math.max(2, Math.round(ancho / 2.8));
  for (let i = 0; i < n; i++) {
    const px = ((i + 0.5) / n - 0.5) * ancho;
    const puerta = i === Math.floor(n / 2);
    const h = puerta ? 2.9 : 2.1;
    const y = puerta ? h / 2 : 1.95;
    g.add(malla(new BoxGeometry(1.5, h + 0.35, 0.12), blanco, px, y, fondo / 2), malla(new BoxGeometry(1.1, h, 0.18), madera, px, y, fondo / 2));
  }
  g.position.set(x, 0.2, z);
  g.rotation.y = giro;
  return sombra(g);
}

export const semilla = azar;
