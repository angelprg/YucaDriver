import {
  AdditiveBlending, BoxGeometry, CanvasTexture, CircleGeometry, ConeGeometry, CylinderGeometry, DoubleSide, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, Object3D, Shape, ShapeGeometry, SphereGeometry, TorusGeometry,
} from 'three';
import { caja, cilindro } from './emblemas';
import { azar, liso } from './materiales';
import { destellos, auto, malla, persona, sombra, type Auto, type Persona } from './piezas';
import { dibujo } from './yucatan';

// ───────── vehículos ─────────

interface Caja { largo: number; ancho: number; alto: number; color: string; techo?: string }

/** Vehículo de caja (autobús, ambulancia, camión) con el frente hacia -z. */
export function vehiculo({ largo, ancho, alto, color, techo = color }: Caja): Auto {
  const g = new Group() as Auto;
  const [pintura, vidrio] = [liso(color, 0.4, 0.1), liso('#151a20', 0.12, 0.5)];
  const [L, A] = [largo / 2, ancho / 2];
  g.add(caja(ancho, alto, largo, pintura, 0, 0.45 + alto / 2, 0), caja(ancho * 0.94, 0.08, largo * 0.96, liso(techo, 0.5), 0, 0.49 + alto, 0));
  g.add(caja(ancho * 0.86, alto * 0.36, 0.06, vidrio, 0, 0.45 + alto * 0.7, -L - 0.01), caja(ancho * 0.7, alto * 0.3, 0.06, vidrio, 0, 0.45 + alto * 0.72, L + 0.01));
  const luz = (c: string, base: number) => new MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: base });
  const [freno, izq, der] = [luz('#c3141a', 0.25), luz('#ff9a1f', 0), luz('#ff9a1f', 0)];
  const ruedas: Object3D[] = [];
  for (const s of [-1, 1]) {
    g.add(caja(0.34, 0.16, 0.08, liso('#fff6dd', 0.4), s * A * 0.7, 0.75, -L - 0.03), caja(0.34, 0.18, 0.08, freno, s * A * 0.7, 0.8, L + 0.03));
    g.add(caja(0.16, 0.16, 0.12, s < 0 ? izq : der, s * A * 0.92, 0.95, -L), caja(0.16, 0.16, 0.12, s < 0 ? izq : der, s * A * 0.92, 1.05, L));
    for (const z of [-L * 0.64, L * 0.62]) {
      const r = malla(new CylinderGeometry(0.44, 0.44, 0.28, 18), liso('#17181a', 0.9), s * (A - 0.08), 0.44, z);
      r.rotation.z = Math.PI / 2;
      ruedas.push(r);
      g.add(r);
    }
  }
  sombra(g);
  const brillo = destellos(A, L);
  g.add(...brillo.o);
  g.frenar = (si) => { freno.emissiveIntensity = si ? 2.6 : 0.25; };
  g.direccional = (lado, on) => {
    brillo.ver(lado, on);
    izq.emissiveIntensity = on && lado && lado !== 'der' ? 3 : 0;
    der.emissiveIntensity = on && lado && lado !== 'izq' ? 3 : 0;
  };
  g.rodar = () => {};
  return g;
}

/** Foco que se enciende y apaga. */
const foco = (color: string, r: number) => {
  const mat = new MeshBasicMaterial({ color, toneMapped: false });
  return { o: malla(new SphereGeometry(r, 12, 8), mat), pon: (si: boolean) => { mat.color.set(si ? color : '#4a4038'); } };
};

export type ConLuces = Auto & { destello(t: number | null): void };

export function ambulancia(): ConLuces {
  const g = vehiculo({ largo: 5.6, ancho: 2.1, alto: 2.1, color: '#f7f7f4' }) as ConLuces;
  const rojo = liso('#d8232a', 0.6);
  for (const s of [-1, 1]) g.add(caja(0.04, 0.3, 5.5, rojo, s * 1.06, 1.35, 0));
  g.add(caja(0.42, 0.05, 1.5, rojo, 0, 2.66, 0.7), caja(1.5, 0.05, 0.42, rojo, 0, 2.66, 0.7));
  const [a, b] = [foco('#ff2a22', 0.27), foco('#2f7bff', 0.27)];
  a.o.position.set(-0.55, 2.75, -1.7);
  b.o.position.set(0.55, 2.75, -1.7);
  g.add(caja(1.8, 0.12, 0.4, liso('#23272b'), 0, 2.62, -1.7), a.o, b.o);
  g.destello = (t) => {
    const si = t !== null && Math.floor(t * 5) % 2 === 0;
    a.pon(si);
    b.pon(t !== null && !si);
  };
  g.destello(0);
  return g;
}

export function patrulla(): Auto {
  const g = auto('#f4f5f6');
  g.add(caja(1.1, 0.14, 0.3, liso('#23272b'), 0, 1.56, 0.4), caja(0.45, 0.16, 0.28, liso('#d8232a', 0.4), -0.3, 1.6, 0.4), caja(0.45, 0.16, 0.28, liso('#1f62d6', 0.4), 0.3, 1.6, 0.4), caja(1.7, 0.03, 0.9, liso('#1c3f8f', 0.5), 0, 0.95, -1.5));
  return g;
}

export function autobusEscolar(): ConLuces {
  const g = vehiculo({ largo: 8, ancho: 2.4, alto: 2.5, color: '#f5b31a', techo: '#fff7df' }) as ConLuces;
  const [vidrio, negro] = [liso('#151a20', 0.12, 0.5), liso('#17191c')];
  for (const s of [-1, 1]) {
    for (let i = 0; i < 5; i++) g.add(caja(0.05, 0.7, 1, vidrio, s * 1.2, 2.2, -2.4 + i * 1.3));
    g.add(caja(0.05, 0.12, 7.9, negro, s * 1.21, 1.55, 0));
  }
  const cara = new MeshStandardMaterial({ map: letras('ESCOLAR', '#f5b31a', '#17191c', 512, 128) });
  const placa = malla(new BoxGeometry(2.2, 0.62, 0.06), [cara, cara, cara, cara, cara, cara], 0, 3.25, 3.95);
  placa.rotation.x = -0.75;
  g.add(placa);
  const focos = [-0.95, 0.95].map((x) => {
    const f = foco('#ff2a22', 0.34);
    f.o.position.set(x, 3.12, 4.05);
    g.add(f.o);
    return f;
  });
  g.destello = (t) => focos.forEach((f, i) => f.pon(t !== null && (Math.floor(t * 2.6) + i) % 2 === 0));
  g.destello(0);
  return g;
}

/** Camioneta de redilas cargada con pencas de henequén. */
export function camioneta(): Auto {
  const g = vehiculo({ largo: 1.9, ancho: 1.9, alto: 1.5, color: '#3f7d6e' });
  const madera = liso('#9b7447', 0.95);
  g.add(caja(2, 0.2, 3.5, madera, 0, 0.75, 2.5), caja(0.1, 0.8, 3.5, madera, -0.98, 1.2, 2.5), caja(0.1, 0.8, 3.5, madera, 0.98, 1.2, 2.5));
  const r = azar(5);
  for (let i = 0; i < 16; i++) {
    const p = malla(new ConeGeometry(0.13, 1.5, 5), liso(i % 2 ? '#6f9a72' : '#88ad7f', 0.9), (r() - 0.5) * 1.5, 1.25 + r() * 0.4, 1.3 + r() * 2.5);
    p.rotation.set(Math.PI / 2, 0, (r() - 0.5) * 0.8);
    g.add(p);
  }
  for (const s of [-1, 1]) {
    const l = cilindro(0.44, 0.44, 0.28, liso('#17181a', 0.9), s * 0.86, 0.44, 3.2);
    l.rotation.z = Math.PI / 2;
    g.add(l);
  }
  for (const o of g.children) o.position.z -= 1.4;
  sombra(g);
  return g;
}

/** Tren de tres coches. Se mueve como una persona: solo avanza. */
export function tren(): Persona {
  const g = new Group() as Persona;
  const [blanco, verde, vidrio] = [liso('#f3f5f2', 0.4), liso('#1f8a78', 0.45), liso('#151a20', 0.12, 0.5)];
  for (let i = 0; i < 3; i++) {
    const z = i * 12.4;
    g.add(caja(2.9, 2.5, 12, blanco, 0, 2.15, z), caja(2.96, 0.7, 12.02, verde, 0, 1.2, z), caja(2.98, 0.75, 10.8, vidrio, 0, 2.45, z), caja(2.2, 0.25, 11, verde, 0, 3.5, z), caja(2.4, 0.7, 11, liso('#2b2f33'), 0, 0.55, z));
  }
  const nariz = malla(new SphereGeometry(1.45, 20, 14), blanco, 0, 1.9, -6);
  nariz.scale.set(1, 0.95, 1.35);
  g.add(nariz, caja(1.9, 0.7, 0.8, vidrio, 0, 2.7, -7));
  g.caminar = () => {};
  sombra(g);
  return g;
}

export function ciclista(ropa: string): Persona {
  const g = new Group() as Persona;
  const metal = liso('#c22f2a', 0.4, 0.3);
  const ruedas = [-0.62, 0.62].map((z) => {
    const r = new Group();
    r.add(malla(new TorusGeometry(0.38, 0.05, 8, 22), liso('#17181a', 0.9)), caja(0.7, 0.03, 0.03, liso('#b9bec4'), 0, 0, 0), caja(0.03, 0.7, 0.03, liso('#b9bec4'), 0, 0, 0));
    const eje = new Group();
    eje.rotation.y = Math.PI / 2;
    eje.position.set(0, 0.42, z);
    eje.add(r);
    g.add(eje);
    return r;
  });
  g.add(caja(0.07, 0.07, 1.1, metal, 0, 0.78, 0), caja(0.07, 0.5, 0.07, metal, 0, 0.72, 0.35), caja(0.62, 0.05, 0.06, metal, 0, 1.12, -0.5), caja(0.22, 0.07, 0.3, liso('#17191c'), 0, 1.0, 0.35));
  const cuerpo = cilindro(0.2, 0.18, 0.7, liso(ropa), 0, 1.42, 0.12, 12);
  cuerpo.rotation.x = -0.45;
  g.add(cuerpo, malla(new SphereGeometry(0.17, 14, 10), liso('#a9704a'), 0, 1.9, -0.12));
  const casco = malla(new SphereGeometry(0.22, 14, 10, 0, Math.PI * 2, 0, 1.6), liso('#f7f5ee', 0.4), 0, 1.93, -0.1);
  g.add(casco);
  const piernas = [-1, 1].map((s) => {
    const p = caja(0.13, 0.62, 0.15, liso('#2b3a55'), s * 0.13, 0.78, 0.08);
    g.add(p, caja(0.08, 0.08, 0.55, liso('#a9704a'), s * 0.24, 1.36, -0.22));
    return p;
  });
  g.scale.setScalar(1.2);
  sombra(g);
  g.caminar = (f) => {
    ruedas.forEach((r) => { r.rotation.z = f * 0.7; });
    piernas.forEach((p, i) => { p.position.y = 0.78 + Math.sin(f * 0.6 + i * Math.PI) * 0.12; });
  };
  return g;
}

export function escolar(color: string): Persona {
  const g = persona('#ffffff', '#24405f', 'pelo');
  g.add(caja(0.36, 0.46, 0.2, liso(color), 0, 1.2, 0.3));
  g.scale.setScalar(1.25);
  return sombra(g);
}

export const agente = () => {
  const g = persona('#1c2b52', '#141b2c', 'gorra');
  g.add(caja(0.56, 0.62, 0.56, liso('#e2f02c', 0.6), 0, 1.14, 0), caja(0.58, 0.1, 0.58, liso('#f4f5f6', 0.4), 0, 1.12, 0), caja(1, 0.12, 1, liso('#f4f5f6'), 0, 0.02, 0));
  g.scale.setScalar(2.1);
  return sombra(g);
};

/** Auto sin techo, con cuatro ocupantes a la vista. `cinturon(i, si)`: 0 conductor, 1 copiloto, 2 y 3 atrás. */
export function autoFamiliar(color: string) {
  const g = auto(color, true);
  const cintas = [[-0.4, 0.05], [0.4, 0.05], [-0.4, 1.1], [0.4, 1.1]].map(([x, z], i) => {
    const ropa = ['#f3d35b', '#e58aa0', '#7fc0a8', '#f1f0ec'][i];
    g.add(caja(0.58, 0.7, 0.16, liso('#6e4a34', 0.9), x, 1.25, z + 0.34), cilindro(0.22, 0.24, 0.62, liso(ropa), x, 1.25, z, 14), malla(new SphereGeometry(0.2, 16, 12), liso('#a9704a'), x, 1.76, z));
    g.add(malla(new SphereGeometry(0.215, 14, 10, 0, Math.PI * 2, 0, 1.4), liso(i % 2 ? '#2a1c14' : '#3b2a1c'), x, 1.8, z + 0.03));
    const c = new Group();
    const cinta = new MeshBasicMaterial({ color: '#ff5a1f', toneMapped: false });
    // Banda diagonal al frente y sobre el hombro, visible desde arriba.
    for (const [w, h, y, dz, rx, rz] of [[0.13, 0.7, 1.32, -0.27, -0.12, 0.6], [0.15, 0.46, 1.6, -0.05, 1.45, 0]]) {
      const b = malla(new BoxGeometry(w, h, 0.05), cinta, rz ? x : x + (x < 0 ? -0.15 : 0.15), y, z + dz);
      b.rotation.set(rx, 0, rz * (x < 0 ? 1 : -1));
      c.add(b);
    }
    c.visible = false;
    g.add(c);
    return c;
  });
  sombra(g);
  return Object.assign(g, { cinturon: (i: number, si: boolean) => { cintas[i].visible = si; } });
}

/** Haz de luz sobre el pavimento, delante del auto. */
export function haz(largo: number, ancho: number, fuerza: number): Mesh {
  const s = new Shape();
  s.moveTo(-0.7, 2);
  s.lineTo(-ancho, largo);
  s.quadraticCurveTo(0, largo * 1.12, ancho, largo);
  s.lineTo(0.7, 2);
  const o = new Mesh(new ShapeGeometry(s).rotateX(-Math.PI / 2), new MeshBasicMaterial({ color: '#ffd978', blending: AdditiveBlending, transparent: true, opacity: fuerza, depthWrite: false, side: DoubleSide, toneMapped: false }));
  o.position.y = 0.07;
  return o;
}

// ───────── señales y objetos ─────────

export function letras(texto: string, fondo: string, tinta: string, w = 512, h = 256): CanvasTexture {
  return dibujo(w, h, (c) => {
    c.fillStyle = fondo;
    c.fillRect(0, 0, w, h);
    c.strokeStyle = c.fillStyle = tinta;
    c.lineWidth = h * 0.045;
    c.strokeRect(h * 0.05, h * 0.05, w - h * 0.1, h * 0.9);
    const ls = texto.split('\n');
    const alto = (h * 0.8) / ls.length;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = `800 ${Math.min(alto * 0.86, h * 0.6)}px Poppins, sans-serif`;
    ls.forEach((l, i) => c.fillText(l, w / 2, h * 0.12 + alto * (i + 0.5), w * 0.86));
  });
}

/** Placa inclinada hacia la cámara, sobre un poste. */
export function enPoste(x: number, z: number, alto: number, placa: Object3D): Group {
  const g = new Group();
  placa.position.set(0, alto, 0.12);
  placa.rotation.x = -0.6;
  g.add(cilindro(0.07, 0.07, alto, liso('#7d858c', 0.5, 0.5), 0, alto / 2, 0, 10), placa);
  g.position.set(x, 0.18, z);
  return sombra(g);
}

export function letrero(texto: string, x: number, z: number, o: { fondo?: string; tinta?: string; w?: number; h?: number; alto?: number } = {}): Group {
  const { fondo = '#ffffff', tinta = '#17191c', w = 3, h = 1.7, alto = 3 } = o;
  const [cara, canto] = [new MeshBasicMaterial({ map: letras(texto, fondo, tinta, Math.round((512 * w) / 3), Math.round((512 * h) / 3)) }), liso('#7d858c')];
  return enPoste(x, z, alto, malla(new BoxGeometry(w, h, 0.07), [canto, canto, canto, canto, cara, canto]));
}

export function senalAlto(x: number, z: number): Group {
  const map = dibujo(512, 512, (c) => {
    const oct = (r: number, color: string) => {
      c.fillStyle = color;
      c.beginPath();
      for (let i = 0; i < 8; i++) c.lineTo(256 + r * Math.cos((i + 0.5) * (Math.PI / 4)), 256 + r * Math.sin((i + 0.5) * (Math.PI / 4)));
      c.fill();
    };
    oct(256, '#ffffff');
    oct(232, '#c8161d');
    c.fillStyle = '#ffffff';
    c.font = '800 150px Poppins, sans-serif';
    c.textAlign = 'center';
    c.fillText('ALTO', 256, 310);
  });
  const placa = new Group();
  const cara = malla(new CircleGeometry(1.25, 8, Math.PI / 8), new MeshBasicMaterial({ map }));
  cara.position.z = 0.04;
  placa.add(cara);
  return enPoste(x, z, 2.9, placa);
}

/** Cruz de San Andrés del cruce de ferrocarril. */
export function cruzFerrocarril(x: number, z: number): Group {
  const p = new Group();
  for (const s of [-1, 1]) {
    const b = malla(new BoxGeometry(2.6, 0.5, 0.06), new MeshBasicMaterial({ map: letras(s < 0 ? 'FERROCARRIL' : 'CRUCE', '#ffffff', '#17191c', 512, 100) }), 0, 0, s * 0.03);
    b.rotation.z = s * 0.62;
    p.add(b);
  }
  return enPoste(x, z, 3.1, p);
}

export function cono(x: number, z: number): Group {
  const g = new Group();
  g.add(caja(0.6, 0.07, 0.6, liso('#e2571c'), 0, 0.04, 0), malla(new ConeGeometry(0.24, 0.85, 14), liso('#f06a24', 0.7), 0, 0.47, 0), cilindro(0.13, 0.18, 0.17, liso('#ffffff'), 0, 0.45, 0, 14));
  g.position.set(x, 0, z);
  g.scale.setScalar(1.25);
  return sombra(g);
}

/** Triángulo reflejante de advertencia, agrandado para leerse. */
export function triangulo(x: number, z: number): Group {
  const g = new Group();
  const t = malla(new TorusGeometry(0.75, 0.14, 4, 3), new MeshBasicMaterial({ color: '#ff3b1f', toneMapped: false }), 0, 0.75, 0);
  t.rotation.set(-0.5, 0, Math.PI / 6 + Math.PI / 3);
  g.add(t);
  g.position.set(x, 0, z);
  return sombra(g);
}

/** Celular flotante, para indicar que está sonando o en uso. */
export function telefono(): Group {
  const g = new Group();
  const pantalla = new MeshBasicMaterial({
    map: dibujo(128, 224, (c) => {
      c.fillStyle = '#0f3d2b';
      c.fillRect(0, 0, 128, 224);
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.arc(64, 74, 26, 0, 7);
      c.fill();
      c.fillRect(24, 106, 80, 26);
      c.fillStyle = '#19d35a';
      c.beginPath();
      c.arc(38, 184, 20, 0, 7);
      c.fill();
      c.fillStyle = '#e5322b';
      c.beginPath();
      c.arc(90, 184, 20, 0, 7);
      c.fill();
    }),
    toneMapped: false,
  });
  const p = malla(new BoxGeometry(0.92, 1.7, 0.05), pantalla);
  p.position.z = 0.09;
  g.add(caja(1.08, 1.95, 0.14, liso('#17191c', 0.4), 0, 0, 0), p);
  return g;
}

/** Escombros de una obra en el pavimento. */
export function escombro(x: number, z: number): Group {
  const g = new Group();
  const r = azar(12);
  g.add(malla(new CylinderGeometry(1.35, 1.5, 0.1, 18), liso('#5b4630', 1), 0, 0.05, 0));
  for (let i = 0; i < 16; i++) {
    const o = caja(0.5 + r() * 0.5, 0.35 + r() * 0.4, 0.5 + r() * 0.4, liso(i % 3 ? '#b7a98d' : '#8d7a5c', 1), (r() - 0.5) * 2.1, 0.25 + r() * 0.35, (r() - 0.5) * 2.1);
    o.rotation.set(r() * 3, r() * 3, r() * 3);
    g.add(o);
  }
  g.position.set(x, 0, z);
  return sombra(g);
}

/** Lluvia sobre la zona visible. Devuelve el objeto y su animación. */
export function lluvia(cx: number, cz: number): { o: InstancedMesh; animar(t: number): void } {
  const r = azar(3);
  const n = 420;
  const o = new InstancedMesh(new BoxGeometry(0.035, 1.5, 0.035), new MeshBasicMaterial({ color: '#e8f1f8', transparent: true, opacity: 0.5 }), n);
  const gotas = Array.from({ length: n }, () => [cx + (r() - 0.5) * 46, r() * 22, cz + (r() - 0.5) * 60]);
  const m = new Matrix4();
  o.frustumCulled = false;
  return {
    o,
    animar(t) {
      gotas.forEach(([x, y, z], i) => o.setMatrixAt(i, m.makeTranslation(x, (((y - t * 26) % 22) + 22) % 22, z)));
      o.instanceMatrix.needsUpdate = true;
    },
  };
}

/** Persona sentada en el suelo. */
export function sentada(ropa: string): Persona {
  const p = persona(ropa, '#3b4a63', 'pelo');
  for (const i of [0, 1]) p.children[i].rotation.x = -1.45;
  const g = new Group() as Persona;
  p.position.y = -0.72;
  g.add(p);
  g.caminar = () => {};
  return g;
}

/** Barra que mide una distancia, a lo largo de x o de z. */
export function medida(largo: number, eje: 'x' | 'z', color: string): Group {
  const g = new Group();
  const m = new MeshBasicMaterial({ color, toneMapped: false });
  const b = (l: number, a: number, k: number) => (eje === 'x' ? caja(l, 0.06, a, m, k, 0, 0) : caja(a, 0.06, l, m, 0, 0, k));
  g.add(b(largo, 0.16, 0), b(0.12, 0.8, -largo / 2), b(0.12, 0.8, largo / 2));
  return g;
}

/** Franja de color en la guarnición oriental. */
export const guarnicion = (x: number, z: number, largo: number, color: string) => caja(0.75, 0.26, largo, new MeshBasicMaterial({ color }), x + 0.28, 0.13, z);
