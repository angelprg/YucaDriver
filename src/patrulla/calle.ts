import { Group, Mesh, MeshBasicMaterial, CircleGeometry, PlaneGeometry, ShapeGeometry } from 'three';
import type { Clave, Pista } from '../engine/escenario';
import { liso } from '../engine/materiales';
import { haz as hazLargo } from '../engine/moviles';
import { humo, pinta } from '../engine/objetos';
import * as Z from '../engine/piezas';
import type { P } from '../engine/trayecto';
import * as Y from '../engine/yucatan';
import { dibujo } from '../engine/yucatan';
import { materiales } from '../scenes/calles';
import type { Ranura } from './tipos';

/** Media calzada de la avenida que comparten todos los tramos, y sus carriles. */
export const HX = 7.75;
export const [IZQ, DER] = [2.5, 6];
const FONDO = 44;
const COLORES = ['#e8a33d', '#d9694a', '#4d9aa8', '#e6c65a', '#c86f8a', '#7fae7a'];

const rect = (x0: number, x1: number, z0: number, z1: number) => Z.poligono([[x0, z0], [x1, z0], [x1, z1], [x0, z1]]);

export function piso(largo: number): Group {
  const g = new Group();
  const o = new Mesh(new ShapeGeometry(rect(-FONDO, FONDO, -largo / 2, largo / 2)).rotateX(-Math.PI / 2), materiales().asfalto);
  o.receiveShadow = true;
  g.add(o);
  return g;
}

/** Banqueta recta de z0 a z1. `bahia` la recorre hacia afuera; `corta` indica qué extremos dan a una calle. */
export function acera(g: Group, lado: -1 | 1, z0: number, z1: number, bahia?: { z0: number; z1: number; fondo: number }, corta: [number, number] = [0, 0]) {
  const l: P[] = [[HX, z0]];
  if (bahia) l.push([HX, bahia.z0 - 2.4], [HX + bahia.fondo, bahia.z0], [HX + bahia.fondo, bahia.z1], [HX, bahia.z1 + 2.4]);
  orilla(g, lado, [...l, [HX, z1]], corta);
}

/** Banqueta que sigue una línea cualquiera, de norte a sur. */
export function orilla(g: Group, lado: -1 | 1, linea: P[], corta: [number, number] = [0, 0]) {
  const m = materiales();
  const n = linea.length - 1;
  const capa = (d: number) => {
    const [a, b] = [linea[0][1] + corta[0] * d, linea[n][1] - corta[1] * d];
    const pts: P[] = linea.map(([x, z], i) => [x + d, i === 0 ? a : i === n ? b : z]);
    return Z.poligono([...pts, [FONDO, b], [FONDO, a]].map(([x, z]) => [x * lado, z]));
  };
  g.add(Z.losa(capa(0), 0.16, liso('#ebe7dd')), Z.losa(capa(0.28), 0.18, m.banqueta), Z.losa(capa(2.4), 0.24, m.pasto));
}

/** Camellón y rayas de carril entre z0 y z1. */
export function marcas(g: Group, z0: number, z1: number) {
  const m = materiales();
  g.add(Z.camellon(m, 0, z0, z1, 1.5));
  for (const s of [-1, 1]) g.add(Z.discontinua(m, [s * 4.25, z0], [s * 4.25, z1]));
}

/** Casas y árboles de un lado. `libres` son franjas (z) sin casas ni árboles. */
export function casas(g: Group, lado: -1 | 1, x: number, largo: number, semilla: number, libres: [number, number][] = []) {
  const r = Z.semilla(semilla);
  const cabe = (z: number, w: number) => libres.every(([a, b]) => z + w < a || z - w > b);
  const n = Math.floor(largo / 14);
  for (let i = 0; i < n; i++) {
    const z = (i - (n - 1) / 2) * (largo / n);
    if (cabe(z, 6.5)) g.add(Y.casona(lado * (x + 9.6), z, 13, 10, COLORES[(i + semilla) % COLORES.length], (-lado * Math.PI) / 2));
    const zp = z + largo / n / 2;
    if (i < n - 1 && cabe(zp, 2)) {
      const [xp, planta] = [lado * (x + 3.6), r()];
      g.add(planta < 0.35 ? Z.palmera(xp, zp, 4.4 + r(), r) : planta < 0.8 ? Z.arbol(xp + lado * 0.6, zp, r, planta < 0.65) : Y.buganvilia(xp, zp, 1.3));
    }
  }
}

// ───────── vehículos ligeros ─────────

const halo = [[0.34, 0.95], [0.75, 0.32]].map(([r, opacity]) => ({ r, m: new MeshBasicMaterial({ color: '#fff3c4', transparent: true, opacity, depthWrite: false, toneMapped: false }) }));
const haz = new MeshBasicMaterial({ color: '#fff0b0', transparent: true, opacity: 0.3, depthWrite: false });

/** Luz baja sobre el pavimento; solo se dibuja de noche. */
const baja = hazLargo(8, 2.4, 0.34);
const matBaja = baja.material as MeshBasicMaterial;
matBaja.visible = false;
export const deNoche = (si: boolean) => { matBaja.visible = si; };

export interface Vehiculo extends Z.Auto { encender(si: boolean): void; humear(t: number): void }

/**
 * Une las piezas de un auto por material, para que quepan muchos en pantalla, y le pone
 * luces y humo de escape, que solo se ven con el motor encendido.
 */
export const ligero = (a: Z.Auto, largo = 2.1, ancho = 0.56): Vehiculo => conMotor(fundido(a), largo, ancho);

export function fundido(a: Z.Auto): Z.Auto {
  // Los resplandores de las direccionales se encienden aparte: no se unen.
  const sueltos = a.children.filter((o) => o instanceof Group && !o.visible);
  sueltos.forEach((o) => a.remove(o));
  const g = new Group() as Z.Auto;
  g.add(...Z.fundir(a).children, ...sueltos);
  g.frenar = a.frenar;
  g.direccional = a.direccional;
  g.rodar = () => {};
  return g;
}

/** Pone luces y humo a un vehículo sin unir sus piezas, porque algunas se mueven o cambian. `faros`: cuáles sirven. */
export function conMotor<T extends Z.Auto>(a: T, largo = 2.1, ancho = 0.56, faros: number[] = [-1, 1]): T & Vehiculo {
  const g = a as T & Vehiculo;
  g.userData.medio = [largo, ancho + 0.37];
  const luces = new Group();
  for (const s of faros) {
    for (const [i, { r, m }] of halo.entries()) {
      const o = new Mesh(new CircleGeometry(r, 18).rotateX(-Math.PI / 2), m);
      o.position.set(s * ancho, 0.98 + i * 0.01, -largo + 0.05);
      luces.add(o);
    }
    const o = new Mesh(new PlaneGeometry(0.85, 2.3).rotateX(-Math.PI / 2), haz);
    o.position.set(s * ancho, 0.05, -largo - 1.2);
    luces.add(o);
  }
  if (faros.length > 1) {
    const o = baja.clone();
    o.position.z = 2.1 - largo;
    luces.add(o);
  }
  const escape = humo('#e4e6e8');
  escape.o.position.set(0.5, 0, largo + 0.1);
  escape.o.scale.setScalar(0.62);
  luces.add(escape.o);
  g.add(luces);
  g.encender = (si) => { luces.visible = si; };
  g.humear = (t) => escape.animar(t);
  return g;
}

export const auto = (color: string, abierto = false) => ligero(Z.auto(color, abierto));

// ───────── recorridos ─────────

/** Rectas de 300 m por un carril, hacia el norte (patrulla) o hacia el sur. */
export const norte = (x: number): P[] => [[x, 150], [x, 0], [x, -150]];
export const sur = (x: number): P[] => [[x, -150], [x, 0], [x, 150]];
/** Claves de una recta dadas solo por su z. */
export const alNorte = (x: number, claves: [t: number, z: number][], direccional?: Pista['direccional']): Pista => ({ ruta: norte(x), claves: claves.map(([t, z]): Clave => [t, 150 - z]), direccional });
export const alSur = (x: number, claves: [t: number, z: number][], direccional?: Pista['direccional']): Pista => ({ ruta: sur(x), claves: claves.map(([t, z]): Clave => [t, z + 150]), direccional });
/** Vehículo que no se mueve, con el frente al norte o al sur. */
export const quieto = (x: number, z: number, alSurMira = false): Pista => ({ ruta: alSurMira ? [[x, z - 1], [x, z + 9]] : [[x, z + 1], [x, z - 9]], claves: [[-30, 1], [90, 1]] });
/** Conductor de frente con teléfono, sin cinturón o sin falta alguna. */
export const enMarcha = (momento: number, actor: string, pista: Pista, desde: number): Ranura => ({
  momento, comun: true,
  faltas: [{ papeles: [{ actor, pista, falta: '197-I', desde, burbuja: 'telefono' }] }, { papeles: [{ actor, pista, falta: '204-I', desde, burbuja: 'cinturon' }] }],
  bien: [{ papeles: [{ actor, pista, porque: 'Conduce atento y con el cinturón puesto. No infringe.' }] }],
});

/** Estacionado y apagado: puede llevar una burbuja que ahí no es infracción (art. 197: "durante la conducción"). */
export const APAGADO = (que: string) => `Está estacionado y apagado. ${que} solo es infracción mientras se conduce.`;
const conBurbuja = { telefono: ['Usar el teléfono', '197-I'], cinturon: ['Ir sin cinturón', '204-I'] } as const;
/** Auto estacionado que nunca infringe; a veces lleva burbuja, para que verla no baste. */
export const aparcado = (actor: string, pista: Pista, porque: string, tienta: string): Ranura => ({
  momento: 0, comun: true, faltas: [],
  bien: [
    { papeles: [{ actor, pista, apagado: true, porque, tienta }] },
    ...(['telefono', 'cinturon'] as const).map((burbuja) => ({ papeles: [{ actor, pista, apagado: true, burbuja, porque: APAGADO(conBurbuja[burbuja][0]), tienta: conBurbuja[burbuja][1] }] })),
  ],
});

/**
 * Señal para quien llega por una calle lateral desde la derecha: mira hacia ese auto, no hacia
 * la patrulla, y su texto se repite pintado en el carril que debe obedecerla.
 */
export function paraLateral(senal: Group, x: number, z: number, texto: string, carril: [x: number, z: number]): Group {
  const g = new Group();
  const giro = new Group();
  // De perfil casi no se vería desde arriba: se recuesta un poco más que las otras.
  senal.children[1].rotation.x = -1;
  giro.add(senal);
  giro.position.set(x, 0, z);
  giro.rotation.y = Math.PI / 2;
  const map = dibujo(512, 256, (c) => {
    c.fillStyle = '#f4f4ef';
    c.font = '800 200px Poppins, sans-serif';
    c.textAlign = 'center';
    c.fillText(texto, 256, 200, 500);
  });
  const piso = new Mesh(new PlaneGeometry(4.6, 2.3).rotateX(-Math.PI / 2), new MeshBasicMaterial({ map, transparent: true, alphaTest: 0.4 }));
  piso.position.set(carril[0], 0.036, carril[1]);
  piso.rotation.y = Math.PI / 2;
  g.add(giro, piso);
  return g;
}

/** Verde de la ciclovía. */
export const VERDE = '#4caf78';

/** Bicicleta pintada en la ciclovía. */
export function biciPiso(x: number, z: number) {
  const map = dibujo(256, 256, (c) => {
    c.strokeStyle = '#ffffff';
    c.lineWidth = 16;
    c.lineCap = c.lineJoin = 'round';
    for (const cx of [62, 194]) { c.beginPath(); c.arc(cx, 160, 46, 0, 7); c.stroke(); }
    c.beginPath();
    c.moveTo(62, 160); c.lineTo(104, 86); c.lineTo(176, 86); c.lineTo(194, 160); c.moveTo(104, 86); c.lineTo(134, 160); c.lineTo(176, 86); c.moveTo(134, 160); c.lineTo(62, 160); c.moveTo(168, 60); c.lineTo(200, 60);
    c.stroke();
  });
  const o = pinta(1.5, 1.5, x, z, null);
  const mat = (o.material as ReturnType<typeof liso>).clone();
  Object.assign(mat, { map, transparent: true });
  o.material = mat;
  o.position.y += 0.012;
  return o;
}
