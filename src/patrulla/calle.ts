import { Group, Mesh, MeshBasicMaterial, CircleGeometry, PlaneGeometry, ShapeGeometry } from 'three';
import type { Clave, Pista } from '../engine/escenario';
import { liso } from '../engine/materiales';
import { humo } from '../engine/objetos';
import * as Z from '../engine/piezas';
import type { P } from '../engine/trayecto';
import * as Y from '../engine/yucatan';
import { materiales } from '../scenes/calles';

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
  const m = materiales();
  const capa = (d: number) => {
    const x = HX + d;
    const pts: P[] = [[x, z0 + corta[0] * d]];
    if (bahia) pts.push([x, bahia.z0 - 2.4], [x + bahia.fondo, bahia.z0], [x + bahia.fondo, bahia.z1], [x, bahia.z1 + 2.4]);
    pts.push([x, z1 - corta[1] * d], [FONDO, z1 - corta[1] * d], [FONDO, z0 + corta[0] * d]);
    return Z.poligono(pts.map(([a, b]) => [a * lado, b]));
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

export interface Vehiculo extends Z.Auto { encender(si: boolean): void; humear(t: number): void }

/**
 * Une las piezas de un auto por material, para que quepan muchos en pantalla, y le pone
 * luces y humo de escape, que solo se ven con el motor encendido.
 */
export function ligero(a: Z.Auto, largo = 2.1, ancho = 0.56): Vehiculo {
  // Los resplandores de las direccionales se encienden aparte: no se unen.
  const sueltos = a.children.filter((o) => o instanceof Group && !o.visible);
  sueltos.forEach((o) => a.remove(o));
  const g = new Group() as Vehiculo;
  g.add(...Z.fundir(a).children, ...sueltos);
  const luces = new Group();
  for (const s of [-1, 1]) {
    for (const [i, { r, m }] of halo.entries()) {
      const o = new Mesh(new CircleGeometry(r, 18).rotateX(-Math.PI / 2), m);
      o.position.set(s * ancho, 0.98 + i * 0.01, -largo + 0.05);
      luces.add(o);
    }
    const o = new Mesh(new PlaneGeometry(0.85, 2.3).rotateX(-Math.PI / 2), haz);
    o.position.set(s * ancho, 0.05, -largo - 1.2);
    luces.add(o);
  }
  const escape = humo('#e4e6e8');
  escape.o.position.set(0.5, 0, largo + 0.1);
  escape.o.scale.setScalar(0.62);
  luces.add(escape.o);
  g.add(luces);
  g.frenar = a.frenar;
  g.direccional = a.direccional;
  g.rodar = () => {};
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
