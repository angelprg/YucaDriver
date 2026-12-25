import {
  BoxGeometry, CircleGeometry, CylinderGeometry, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, Object3D, PlaneGeometry, RingGeometry, SphereGeometry, Vector3,
} from 'three';
import { caja, cilindro } from './emblemas';
import { liso } from './materiales';
import { agente, enPoste, letras, vehiculo } from './moviles';
import { auto, losa, malla, persona, poligono, sombra, type Auto, type Persona } from './piezas';
import { dibujo } from './yucatan';

// ───────── vehículos ─────────

export function taxi(): Auto {
  const g = auto('#f7f7f4');
  const cara = new MeshBasicMaterial({ map: letras('TAXI', '#ffd62e', '#17191c', 512, 200) });
  const placa = malla(new BoxGeometry(1.5, 0.62, 0.2), cara, 0, 1.9, 0.5);
  placa.rotation.x = -0.7;
  g.add(placa, caja(1.9, 0.14, 2.4, liso('#ffd62e', 0.5), 0, 0.62, 0.1));
  return g;
}

/** Autobús urbano de 9 m. */
export function autobus(): Auto {
  const g = vehiculo({ largo: 9, ancho: 2.4, alto: 2.6, color: '#2f9a63', techo: '#f7f7f4' });
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) g.add(caja(0.05, 0.75, 1.05, liso('#151a20', 0.12, 0.5), s * 1.2, 2.3, -3.2 + i * 1.3));
  const cara = new MeshBasicMaterial({ map: letras('AUTOBÚS', '#f7f7f4', '#1c5f3d', 640, 160) });
  const placa = malla(new PlaneGeometry(2, 5).rotateX(-Math.PI / 2), new MeshBasicMaterial({ map: rotado(cara), transparent: true }), 0, 3.16, 0);
  g.add(placa);
  return g;
}
/** Textura del letrero girada, para leerse a lo largo del techo. */
function rotado(m: MeshBasicMaterial) {
  const t = m.map!.clone();
  t.center.set(0.5, 0.5);
  t.rotation = Math.PI / 2;
  return t;
}

/** Camioneta de carga con tablones que salen un metro. `poner` muestra el indicador y las banderolas. */
export function camionetaTablones() {
  const g = vehiculo({ largo: 1.9, ancho: 1.9, alto: 1.5, color: '#1f62d6' });
  const madera = liso('#8a6239', 0.95);
  g.add(caja(2, 0.2, 3.5, liso('#3b4046'), 0, 0.75, 2.5));
  for (const s of [-1, 1]) {
    g.add(caja(0.1, 0.45, 3.5, liso('#1f62d6', 0.4), s * 0.98, 1.05, 2.5));
    const l = cilindro(0.44, 0.44, 0.28, liso('#17181a', 0.9), s * 0.86, 0.44, 3.2);
    l.rotation.z = Math.PI / 2;
    g.add(l);
  }
  for (let i = 0; i < 5; i++) g.add(caja(0.3, 0.14, 4.3, i % 2 ? madera : liso('#c79a5f', 0.95), -0.7 + i * 0.35, 1.32, 3.15));
  const rayas = dibujo(512, 80, (c) => {
    c.fillStyle = '#fff';
    c.fillRect(0, 0, 512, 80);
    c.strokeStyle = '#111';
    c.lineWidth = 26;
    for (let x = -80; x < 560; x += 72) {
      c.beginPath();
      c.moveTo(x, 90);
      c.lineTo(x + 100, -10);
      c.stroke();
    }
  });
  // Un poco más grande que lo real para que se lea.
  const indicador = malla(new BoxGeometry(2.1, 0.6, 0.08), new MeshBasicMaterial({ map: rayas }), 0, 1.35, 5.4);
  indicador.rotation.x = -0.6;
  const banderas = [-1, 1].map((s) => {
    const b = malla(new BoxGeometry(0.62, 0.62, 0.05), new MeshBasicMaterial({ color: '#e3121b' }), s * 0.95, 1.55, 5.5);
    b.rotation.x = -0.6;
    return b;
  });
  g.add(indicador, ...banderas);
  for (const o of g.children) o.position.z -= 1.4;
  sombra(g);
  return Object.assign(g, { poner(ind: boolean, n: number) { indicador.visible = ind; banderas.forEach((b, i) => { b.visible = i < n; }); } });
}

/** Ocupante sentado, sin piernas a la vista. */
export function sentado(x: number, z: number, ropa: string, escala = 1): Group {
  const g = new Group();
  g.add(cilindro(0.22, 0.24, 0.62, liso(ropa), 0, 0.31, 0, 14), malla(new SphereGeometry(0.2, 16, 12), liso('#a9704a'), 0, 0.82, 0), malla(new SphereGeometry(0.215, 14, 10, 0, Math.PI * 2, 0, 1.4), liso('#2a1c14'), 0, 0.86, 0.03));
  g.scale.setScalar(escala);
  g.position.set(x, 0.96, z);
  return g;
}

/** Auto sin techo con sus cuatro asientos y quien conduce. */
export function autoAbierto(color: string): Auto {
  const g = auto(color, true);
  for (const [x, z] of [[-0.4, 0.05], [0.4, 0.05], [-0.4, 1.1], [0.4, 1.1]]) g.add(caja(0.58, 0.7, 0.16, liso('#6e4a34', 0.9), x, 1.25, z + 0.34));
  g.add(sentado(-0.4, 0.05, '#f3d35b'));
  return sombra(g);
}

/** Silla porta-infante con una niña. */
export function portaInfante(x: number, z: number): Group {
  const g = new Group();
  const [c, b] = [liso('#e5322b', 0.6), liso('#17191c', 0.8)];
  const nina = sentado(0, 0, '#f3a6bd', 0.72);
  nina.position.set(0, 0.22, 0);
  g.add(caja(0.72, 0.22, 0.66, c, 0, 0.12, 0), caja(0.72, 0.85, 0.14, c, 0, 0.55, 0.3), caja(0.12, 0.55, 0.6, c, -0.36, 0.42, 0.02), caja(0.12, 0.55, 0.6, c, 0.36, 0.42, 0.02), caja(0.07, 0.4, 0.05, b, -0.1, 0.5, -0.2), caja(0.07, 0.4, 0.05, b, 0.1, 0.5, -0.2), nina);
  g.position.set(x, 1, z);
  return g;
}

// ───────── personas ─────────

/** Paleta de alto en la mano derecha levantada. */
const paleta = () => {
  const g = new Group();
  const cara = new MeshBasicMaterial({ map: letras('ALTO', '#c8161d', '#ffffff', 256, 256) });
  const disco = malla(new CylinderGeometry(0.42, 0.42, 0.05, 8, 1, false, Math.PI / 8).rotateY(Math.PI / 2), [liso('#ffffff'), cara, cara], 0, 0.5, 0);
  disco.rotation.x = Math.PI / 2 - 0.5;
  g.add(caja(0.06, 0.6, 0.06, liso('#f7f5ee'), 0, 0, 0), disco);
  return g;
};

/** Agente de frente al jugador con la señal de detención. Su ruta debe ir hacia el sur. */
export function agenteAlto(): Persona {
  const g = agente();
  const p = paletaAlFrente();
  p.position.set(-0.62, 1.75, -0.1);
  g.add(p);
  return g;
}
/** La persona mira a -z; la paleta debe verse por ese lado. */
function paletaAlFrente() {
  const p = paleta();
  p.rotation.y = Math.PI;
  return p;
}

/** Auxiliar escolar: chaleco naranja y paleta. */
export function auxiliarEscolar(): Persona {
  const g = persona('#ffffff', '#24405f', 'palma');
  const p = paletaAlFrente();
  p.position.set(-0.62, 1.75, -0.1);
  g.add(caja(0.56, 0.62, 0.56, liso('#ff7a1a', 0.6), 0, 1.14, 0), caja(0.58, 0.1, 0.58, liso('#f4f5f6', 0.4), 0, 1.12, 0), p);
  g.scale.setScalar(2);
  return sombra(g);
}

/** Trabajador con el brazo de la banderola extendido horizontalmente. */
export function banderero(): Persona & { siga(si: boolean): void } {
  const g = persona('#ff7a1a', '#3b4a63', 'pelo');
  const [alto, baja] = [new Group(), new Group()];
  const roja = new MeshBasicMaterial({ color: '#e3121b' });
  const bandera = (x: number, y: number) => {
    const b = malla(new BoxGeometry(0.75, 0.62, 0.04), roja, x, y, 0);
    b.rotation.x = 0.45;
    return b;
  };
  alto.add(caja(0.7, 0.16, 0.16, liso('#a9704a'), 0.62, 1.38, 0), caja(0.9, 0.05, 0.05, liso('#f7f5ee'), 1.3, 1.38, 0), bandera(1.42, 1.05));
  baja.add(bandera(0.6, 0.55));
  g.add(malla(new SphereGeometry(0.24, 14, 10, 0, Math.PI * 2, 0, 1.6), liso('#ffd62e', 0.5), 0, 1.82, 0), caja(0.5, 0.12, 0.52, liso('#e2f02c', 0.6), 0, 1.2, 0), alto, baja);
  g.scale.setScalar(2);
  baja.visible = false;
  return Object.assign(sombra(g), { siga(si: boolean) { alto.visible = !si; baja.visible = si; } });
}

/** Persona con discapacidad visual que levanta su bastón blanco. */
export function conBastonBlanco(): Persona & { levantar(si: boolean): void } {
  const g = persona('#4d9aa8', '#26303f', 'pelo');
  const [arriba, abajo] = [new Group(), new Group()];
  const [blanco, rojo, piel] = [new MeshBasicMaterial({ color: '#ffffff' }), new MeshBasicMaterial({ color: '#e3121b' }), liso('#a9704a')];
  arriba.add(caja(0.19, 1.8, 0.04, new MeshBasicMaterial({ color: '#17191c' }), 0.36, 2.6, -0.12), caja(0.14, 0.6, 0.14, piel, 0.36, 1.65, -0.05), caja(0.09, 1.5, 0.09, blanco, 0.36, 2.6, -0.05), caja(0.11, 0.25, 0.11, rojo, 0.36, 3.2, -0.05));
  const v = caja(0.08, 1.3, 0.08, blanco, 0.36, 0.55, -0.5);
  v.rotation.x = 0.6;
  abajo.add(v);
  g.add(arriba, abajo, caja(0.36, 0.09, 0.08, liso('#111'), 0, 1.8, -0.17));
  g.scale.setScalar(1.6);
  abajo.visible = false;
  return Object.assign(sombra(g), { levantar(si: boolean) { arriba.visible = si; abajo.visible = !si; } });
}

export function adultoMayor(): Persona {
  const g = persona('#f1f0ec', '#5b4a3a', 'palma');
  const b = caja(0.07, 1, 0.07, liso('#5b3a20'), 0.42, 0.5, -0.32);
  b.rotation.x = 0.25;
  g.add(b);
  g.scale.setScalar(1.55);
  return sombra(g);
}

/** Objeto que se desplaza, como una botella. */
export const cosa = (...ps: Object3D[]): Persona => {
  const g = new Group() as Persona;
  g.add(...ps);
  g.caminar = () => {};
  return sombra(g);
};

/** Botella de vidrio acostada, agrandada para verse. */
export function botella(): Persona {
  const v = liso('#2f9a4a', 0.15, 0.2);
  const [c, k] = [cilindro(0.22, 0.22, 0.75, v, 0, 0.24, 0, 14), cilindro(0.08, 0.12, 0.4, v, 0, 0.24, -0.55, 10)];
  c.rotation.x = k.rotation.x = Math.PI / 2;
  return cosa(c, k, malla(new CylinderGeometry(0.23, 0.23, 0.25, 14).rotateX(Math.PI / 2), liso('#e5322b'), 0, 0.24, 0));
}

// ───────── señales y marcas ─────────

export function senalCeda(x: number, z: number): Group {
  const map = dibujo(512, 460, (c) => {
    c.clearRect(0, 0, 512, 460);
    const t = (k: number, color: string) => {
      c.fillStyle = color;
      c.beginPath();
      c.moveTo(4 + k * 1.75, 4 + k);
      c.lineTo(508 - k * 1.75, 4 + k);
      c.lineTo(256, 448 - k * 2);
      c.fill();
    };
    t(0, '#c8161d');
    t(46, '#ffffff');
    c.fillStyle = '#17191c';
    c.textAlign = 'center';
    c.font = '800 66px Poppins, sans-serif';
    c.fillText('CEDA', 256, 135);
    c.font = '800 48px Poppins, sans-serif';
    c.fillText('EL PASO', 256, 192, 190);
  });
  const placa = malla(new PlaneGeometry(2.9, 2.6), new MeshBasicMaterial({ map, transparent: true, alphaTest: 0.4 }));
  return enPoste(x, z, 3, placa);
}

/** Letrero flotante sobre el auto, para el tablero o la hora. */
export function panel(texto: string, fondo: string, tinta = '#ffffff', w = 1.8, h = 1.1): Group {
  const g = new Group();
  const p = malla(new BoxGeometry(w, h, 0.08), new MeshBasicMaterial({ map: letras(texto, fondo, tinta, Math.round(260 * w), Math.round(260 * h)), toneMapped: false }));
  p.rotation.x = -0.75;
  g.add(p);
  return g;
}

const blanca = new MeshBasicMaterial({ color: '#f4f4ef' });
/** Rectángulo pintado en el pavimento. */
export const pinta = (w: number, l: number, x: number, z: number, color: string | null = null) => {
  const o = new Mesh(new PlaneGeometry(w, l).rotateX(-Math.PI / 2), color ? liso(color, 0.9) : blanca);
  o.position.set(x, 0.035, z);
  o.receiveShadow = !!color;
  return o;
};

/** Flecha de piso para vuelta: -1 a la izquierda, 1 a la derecha, 0 de frente. */
export function flechaVuelta(x: number, z: number, lado: -1 | 0 | 1): Group {
  const g = new Group();
  if (!lado) g.add(losa(poligono([[-0.2, 2], [0.2, 2], [0.2, -0.6], [0.85, -0.6], [0, -2.3], [-0.85, -0.6], [-0.2, -0.6]]), 0.03, blanca));
  else {
    const p: [number, number][] = [[-0.6, 2], [-0.2, 2], [-0.2, -0.75], [0.35, -0.75], [0.35, -0.1], [1.5, -1], [0.35, -1.9], [0.35, -1.2], [-0.6, -1.2]];
    g.add(losa(poligono(lado > 0 ? p : p.map(([a, b]): [number, number] => [-a, b]).reverse()), 0.03, blanca));
  }
  g.position.set(x, 0, z);
  return g;
}

/** Símbolo de accesibilidad pintado sobre azul. */
export function simboloAcceso(x: number, z: number, lado = 2.4): Mesh {
  const map = dibujo(256, 256, (c) => {
    c.fillStyle = '#1557b8';
    c.fillRect(0, 0, 256, 256);
    c.strokeStyle = c.fillStyle = '#fff';
    c.lineWidth = 18;
    c.lineCap = c.lineJoin = 'round';
    c.beginPath();
    c.arc(118, 46, 19, 0, 7);
    c.fill();
    c.beginPath();
    c.moveTo(118, 82);
    c.lineTo(122, 146);
    c.lineTo(172, 146);
    c.lineTo(196, 206);
    c.stroke();
    c.beginPath();
    c.moveTo(120, 112);
    c.lineTo(166, 112);
    c.stroke();
    c.beginPath();
    c.arc(116, 172, 52, 0.35, 4.3);
    c.stroke();
  });
  const o = new Mesh(new PlaneGeometry(lado, lado).rotateX(-Math.PI / 2), new MeshStandardMaterial({ map, roughness: 0.9 }));
  o.position.set(x, 0.05, z);
  return o;
}

/** Letra pintada en el pavimento. */
export function letraPiso(letra: string, x: number, z: number, lado = 1.6): Mesh {
  const map = dibujo(256, 256, (c) => {
    c.fillStyle = '#fff';
    c.font = '800 240px Poppins, sans-serif';
    c.textAlign = 'center';
    c.fillText(letra, 128, 214);
  });
  const o = new Mesh(new PlaneGeometry(lado, lado).rotateX(-Math.PI / 2), new MeshBasicMaterial({ map, transparent: true, depthWrite: false }));
  o.position.set(x, 0.05, z);
  return o;
}

// ───────── construcciones y objetos ─────────

const muro = (texto: string, fondo: string, tinta: string, w: number, h: number) => {
  const p = malla(new BoxGeometry(w, h, 0.1), new MeshBasicMaterial({ map: letras(texto, fondo, tinta, Math.round(130 * w), Math.round(130 * h)) }));
  p.rotation.x = -0.6;
  return p;
};

/** Local con rótulo. El frente mira a la calle, al poniente. */
export function local(texto: string, x: number, z: number, color: string, puertas = 0, puerta = '#c9cdd0'): Group {
  const g = new Group();
  g.add(caja(8, 4.4, 11, liso(color, 0.9), 0, 2.2, 0), caja(8.4, 0.4, 11.4, liso('#fbf6ea', 0.9), 0, 4.6, 0), caja(7.4, 0.06, 10.4, liso('#c98a63', 0.95), 0, 4.82, 0));
  for (let i = 0; i < puertas; i++) g.add(caja(0.12, 3.1, 3.2, liso(puerta, 0.6), -4.05, 1.55, (i - (puertas - 1) / 2) * 3.7));
  if (!puertas) g.add(caja(0.12, 1.8, 3, liso('#4d6f7a', 0.4), -4.05, 1.6, 2.6), caja(0.12, 2.6, 1.6, liso('#5b3a20', 0.8), -4.05, 1.3, -1.6));
  const r = muro(texto, '#ffffff', '#17191c', 6.2, 1.5);
  r.position.set(-0.8, 5.6, 3.4);
  g.add(r);
  g.position.set(x, 0.2, z);
  return sombra(g);
}

/** Bomba de gasolina y su manguera, que llega hasta (dx, dz). */
export function bomba(x: number, z: number, dx: number, dz: number) {
  const g = new Group();
  g.add(caja(2, 0.2, 3.4, liso('#ebe7dd'), 0, 0.1, 0), caja(0.95, 2.1, 1.3, liso('#1f8a4c', 0.5), 0, 1.25, 0), caja(1, 0.4, 1.35, liso('#d8232a', 0.5), 0, 2.45, 0), caja(0.05, 0.6, 0.8, liso('#f7f7f4', 0.4), -0.5, 1.7, 0));
  const manguera = new Group();
  const L = Math.hypot(dx, dz, 0.4);
  const t = cilindro(0.09, 0.09, L, liso('#17191c', 0.8), dx / 2, 1.1, dz / 2, 8);
  t.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), new Vector3(dx / L, -0.4 / L, dz / L));
  manguera.add(t, caja(0.3, 0.2, 0.3, liso('#d8232a'), dx, 0.95, dz));
  g.add(manguera);
  g.position.set(x, 0, z);
  sombra(g);
  return { o: g, manguera };
}

/** Humo del escape, para mostrar que el motor está en marcha. */
export function humo(color = '#8f959b') {
  const o = new Group();
  const ms = Array.from({ length: 5 }, () => malla(new SphereGeometry(0.3, 10, 8), new MeshBasicMaterial({ color, transparent: true, opacity: 0.6, depthWrite: false })));
  o.add(...ms);
  return {
    o,
    animar(t: number) {
      ms.forEach((m, i) => {
        const u = (t * 0.7 + i / ms.length) % 1;
        m.position.set(Math.sin(i * 2 + t) * 0.15, 0.4 + u * 0.9, u * 2.2);
        m.scale.setScalar(0.5 + u * 1.5);
        (m.material as MeshBasicMaterial).opacity = 0.65 * (1 - u);
      });
    },
  };
}

const carton = [liso('#c69a63', 0.95), liso('#b5864e', 0.95)];
export const paquete = (x: number, y: number, z: number, l = 0.6, i = 0) => {
  const g = new Group();
  g.add(caja(l, l, l, carton[i % 2], 0, l / 2, 0), caja(l * 0.2, l + 0.02, l + 0.02, liso('#e8d6ae'), 0, l / 2, 0));
  g.position.set(x, y, z);
  return g;
};

export function cubeta(x: number, z: number): Group {
  const g = new Group();
  g.add(cilindro(0.42, 0.32, 0.75, liso('#2f7bd6', 0.6), 0, 0.38, 0), cilindro(0.36, 0.36, 0.02, liso('#17324f'), 0, 0.76, 0));
  g.position.set(x, 0, z);
  return sombra(g);
}

export function silla(x: number, z: number, giro = 0): Group {
  const g = new Group();
  const m = liso('#f7f5ee', 0.6);
  g.add(caja(0.85, 0.1, 0.8, m, 0, 0.62, 0), caja(0.85, 0.9, 0.1, m, 0, 1.05, 0.38));
  for (const x_ of [-0.36, 0.36]) for (const z_ of [-0.34, 0.34]) g.add(caja(0.09, 0.62, 0.09, m, x_, 0.31, z_));
  g.position.set(x, 0, z);
  g.rotation.y = giro;
  return sombra(g);
}

export function bote(x: number, z: number): Group {
  const g = new Group();
  g.add(cilindro(0.5, 0.42, 1.2, liso('#1f8a4c', 0.6), 0, 0.6, 0), cilindro(0.55, 0.55, 0.12, liso('#14613a', 0.6), 0, 1.24, 0));
  g.position.set(x, 0.18, z);
  return sombra(g);
}

/** Barrera de obra con franjas. */
export function barrera(x: number, z: number, w = 2.6): Group {
  const g = new Group();
  for (const y of [0.7, 1.2]) for (let i = 0; i < 6; i++) g.add(caja(w / 6, 0.3, 0.08, i % 2 ? liso('#ffffff') : liso('#f06a24'), -w / 2 + (i + 0.5) * (w / 6), y, 0));
  for (const s of [-1, 1]) g.add(caja(0.1, 1.4, 0.5, liso('#7d858c'), s * w * 0.42, 0.7, 0));
  g.position.set(x, 0, z);
  return sombra(g);
}

/** Portezuela izquierda del auto. `abrir` recibe de 0 a 1. */
export function portezuela(color: string) {
  const o = new Group();
  o.add(caja(0.1, 0.62, 1.25, liso(color, 0.28, 0.25), 0, 0, 0.62), caja(0.06, 0.4, 0.95, liso('#151a20', 0.12, 0.5), 0.02, 0.45, 0.68), caja(0.02, 0.5, 1.1, liso('#2b2422'), 0.06, 0, 0.62));
  o.position.set(-0.9, 0.72, -0.62);
  sombra(o);
  return { o, abrir(k: number) { o.rotation.y = -k * 1.15; } };
}

/** Rosa de los vientos: norte, sur, oriente y poniente. */
export function rosaDeLosVientos(x: number, z: number): Group {
  const map = dibujo(512, 512, (c) => {
    c.fillStyle = '#ffffff';
    c.beginPath();
    c.arc(256, 256, 250, 0, 7);
    c.fill();
    c.strokeStyle = '#17324f';
    c.lineWidth = 14;
    c.stroke();
    const punta = (a: number, color: string) => {
      c.save();
      c.translate(256, 256);
      c.rotate(a);
      c.fillStyle = color;
      c.beginPath();
      c.moveTo(0, -130);
      c.lineTo(38, 0);
      c.lineTo(-38, 0);
      c.fill();
      c.restore();
    };
    [0, 1, 2, 3].forEach((i) => punta((i * Math.PI) / 2, i ? '#17324f' : '#d8232a'));
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '800 92px Poppins, sans-serif';
    ([['N', 256, 78, '#d8232a'], ['S', 256, 440, '#17324f'], ['O', 440, 260, '#17324f'], ['P', 76, 260, '#17324f']] as const).forEach(([l, a, b, k]) => {
      c.fillStyle = k;
      c.fillText(l, a, b);
    });
  });
  const g = new Group();
  const p = malla(new CircleGeometry(2.3, 40).rotateX(-Math.PI / 2 + 0.25), new MeshBasicMaterial({ map, toneMapped: false }), 0, 1.4, 0);
  g.add(p);
  g.position.set(x, 0, z);
  return g;
}


/** Aro rojo que marca una llanta. */
export const anillo = (x: number, z: number) => malla(new RingGeometry(0.62, 0.8, 28).rotateX(-Math.PI / 2), new MeshBasicMaterial({ color: '#ff2f22' }), x, 0.09, z);
