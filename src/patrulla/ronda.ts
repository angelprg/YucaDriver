import { Group, Mesh, MeshBasicMaterial, RingGeometry, Vector3 } from 'three';
import { alistar, poner, type Escenario, type PistaLista, type Vista } from '../engine/escenario';
import { patrulla as autoPatrulla } from '../engine/moviles';
import type { Auto, Persona } from '../engine/piezas';
import { interpolar } from '../engine/trayecto';
import type { Nivel } from '../content/types';
import { elegirVariantes, entra, faltaDe, vale } from '../game/patrulla';
import { barajar } from '../game/reglas';
import { ligero, type Vehiculo } from './calle';
import type { Ambiente, Guion, Papel, Tramo, Variante } from './tipos';

const [ALTURA, DELANTE] = [74, 12.5];
const listas = new WeakMap<object, PistaLista>();
const lista = (p: Papel['pista']) => {
  let l = listas.get(p);
  if (!l) listas.set(p, (l = alistar(p)));
  return l;
};
const esVehiculo = (o: Auto | Persona): o is Vehiculo => 'encender' in o;

export interface EnCalle {
  p: Papel;
  o: Auto | Persona;
  e: Eslabon;
  resuelto: boolean;
  /** Segundos del tramo en que se vio infringiendo. */
  visto: [de: number, a: number] | null;
  fuera: number;
}
interface Eslabon { tramo: Tramo; guion: Guion; variantes: Variante[]; inicio: number; z: number; papeles: EnCalle[] }

export interface Oyente {
  /** El jugador tocó un vehículo. */
  toca(x: EnCalle): void;
  /** Un infractor salió de la pantalla sin ser señalado. */
  escapa(x: EnCalle): void;
}

/** Recorrido sin fin. Todo depende del reloj `t`, así que se puede regresar para repetir un momento. */
export class Ronda {
  readonly grupo = new Group();
  readonly patrulla = ligero(autoPatrulla());
  private cadena: Eslabon[] = [];
  private t = 1.5;
  private modo: 'corre' | 'pausa' | 'repite' = 'corre';
  private foco: EnCalle | null = null;
  private vista: Vista | null = null;
  private repeticion: { hasta: number; fin(): void } | null = null;
  private recientes: string[] = [];
  private anillo = new Mesh(new RingGeometry(2.75, 3.15, 40).rotateX(-Math.PI / 2), new MeshBasicMaterial({ color: '#ffd62e', toneMapped: false, transparent: true, depthTest: false }));

  constructor(private e: Escenario, private tramos: Tramo[], private oyente: Oyente, private turno: Nivel = 'facil', private ambiente?: Ambiente, private azar: () => number = Math.random) {
    this.grupo.add(this.patrulla, this.anillo);
    this.anillo.visible = false;
    this.patrulla.encender(true);
    this.sumar(barajar(tramos.filter((t) => !t.noPrimero && this.guiones(t).length), azar)[0]);
    this.sumar();
  }

  private guiones(t: Tramo) { return t.guiones.filter((g) => entra(g, this.turno) && (!g.solo || g.solo === this.ambiente)); }

  private sumar(tramo?: Tramo) {
    const previo = this.cadena.at(-1);
    const usados = this.cadena.slice(-3).map((x) => x.tramo);
    tramo ??= this.siguiente(usados);
    const posibles = this.guiones(tramo);
    const nuevos = posibles.filter((g) => !this.vistos.includes(g));
    const guion = barajar(nuevos.length ? nuevos : posibles, this.azar)[0];
    this.vistos = [...this.vistos, guion].slice(-9);
    const variantes = elegirVariantes(guion, this.recientes, this.azar, (f) => vale(f, this.turno));
    this.recientes = [...this.recientes, ...variantes.flatMap((v) => faltaDe(v) ?? [])].slice(-8);
    const el: Eslabon = {
      tramo, guion, variantes, papeles: [],
      inicio: previo ? previo.inicio + previo.guion.dura : 0,
      z: previo ? previo.z - (previo.tramo.largo + tramo.largo) / 2 : 0,
    };
    for (const o of Object.values(tramo.actores)) o.visible = false;
    el.papeles = [...guion.fijos, ...variantes.flatMap((v) => v.papeles)].map((p) => {
      const o = tramo.actores[p.actor];
      if (esVehiculo(o)) o.encender(!p.apagado);
      return { p, o, e: el, resuelto: false, visto: null, fuera: 0 };
    });
    tramo.grupo.position.z = el.z;
    this.grupo.add(tramo.grupo);
    this.cadena.push(el);
  }

  /** Prefiere las calles con algo que no se ha visto. */
  private siguiente(usados: Tramo[]) {
    const l = barajar(this.tramos.filter((t) => !usados.includes(t) && !t.noTras?.includes(usados.at(-1)?.id ?? '') && this.guiones(t).length), this.azar);
    return l.find((t) => this.guiones(t).some((g) => !this.vistos.includes(g))) ?? l[0];
  }
  private vistos: Guion[] = [];

  private get actual() {
    return this.cadena.filter((x) => this.t >= x.inicio).at(-1) ?? this.cadena[0];
  }

  get enCalle() { return this.cadena.flatMap((x) => x.papeles); }
  tiempo(x: EnCalle | Eslabon) { return this.t - ('e' in x ? x.e.inicio : x.inicio); }
  infringe(x: EnCalle) { return !!x.p.falta && this.tiempo(x) >= x.p.desde!; }
  /** Lugar en el mundo, un poco arriba del vehículo. */
  lugar(x: EnCalle, y = 0, dz = 0): Vector3 | null {
    return x.o.visible ? new Vector3(x.o.position.x, y, x.o.position.z + x.e.z + dz) : null;
  }
  /** Velocidad que se mide, solo en el tramo con radar. */
  get radar(): { va: number; limite: number } | null {
    const { guion, inicio } = this.actual;
    const t = this.t - inicio;
    const { ts, ss } = lista(guion.patrulla);
    return guion.radar && t >= guion.radar[0] - 1.4 && t <= guion.radar[1] ? { va: Math.round(((interpolar(ts, ss, t) - interpolar(ts, ss, t - 0.1)) / 0.1) * 5), limite: guion.radar[2] } : null;
  }

  avanzar(dt: number): Vista {
    if (this.modo !== 'pausa') this.t += dt * (this.modo === 'repite' ? 0.85 : 1);
    this.colocar(this.modo === 'pausa' ? 0 : dt);
    if (this.modo === 'corre') {
      if (this.cadena.at(-1)!.inicio <= this.t) {
        this.sumar();
        // Se conserva el tramo anterior para poder repetir lo que pasó en él.
        while (this.cadena.length > 3) this.grupo.remove(this.cadena.shift()!.tramo.grupo);
      }
      this.vigilar(dt);
    } else if (this.repeticion && this.t >= this.repeticion.hasta) {
      const { fin } = this.repeticion;
      this.repeticion = null;
      this.modo = 'pausa';
      fin();
    }
    const meta = this.meta();
    const k = this.vista ? 1 - Math.exp(-dt * (this.modo === 'corre' && !this.volviendo ? 60 : 7)) : 1;
    this.volviendo = Math.max(0, this.volviendo - dt);
    this.vista = this.vista ? { x: this.vista.x + (meta.x - this.vista.x) * k, z: this.vista.z + (meta.z - this.vista.z) * k, d: meta.d } : meta;
    return this.vista;
  }
  private volviendo = 0;

  private meta(): Vista {
    if (this.foco && this.modo === 'pausa') {
      const p = this.lugar(this.foco);
      if (p) return { x: p.x * 0.5 + this.foco.e.tramo.cx * 0.5, z: p.z, d: ALTURA };
    }
    const a = this.actual;
    const i = this.cadena.indexOf(a);
    const pz = this.patrulla.position.z;
    const avance = (a.z + a.tramo.largo / 2 - pz) / a.tramo.largo;
    // Entre dos tramos, el centro cambia poco a poco.
    const cerca = 24 / a.tramo.largo;
    const otro = avance > 1 - cerca ? this.cadena[i + 1] : avance < cerca ? this.cadena[i - 1] : undefined;
    const u = otro ? 0.5 * (1 - Math.min(avance, 1 - avance) / cerca) : 0;
    return { x: a.tramo.cx * (1 - u) + (otro?.tramo.cx ?? 0) * u, z: pz - DELANTE, d: ALTURA };
  }

  private colocar(dt: number) {
    for (const x of this.cadena) {
      const t = this.t - x.inicio;
      for (const { p, o } of x.papeles) {
        const l = lista(p.pista);
        o.visible = t >= l.ts[0] && t <= l.ts.at(-1)!;
        if (!o.visible) continue;
        poner(o, l, t, dt);
        if (esVehiculo(o)) o.humear(this.t);
      }
      x.guion.animar?.(t);
      x.variantes.forEach((v) => v.animar?.(t));
    }
    const a = this.actual;
    poner(this.patrulla, lista(a.guion.patrulla), this.t - a.inicio, dt);
    this.patrulla.position.z += a.z;
    this.patrulla.humear(this.t);
    if (this.foco) {
      const p = this.lugar(this.foco, 0.12);
      this.anillo.visible = !!p;
      if (p) this.anillo.position.copy(p);
    } else this.anillo.visible = false;
  }

  /** Si el centro del vehículo queda a la vista, fuera de la barra. */
  aLaVista(x: EnCalle): boolean {
    const p = this.lugar(x, 0.6);
    if (!p) return false;
    const { x: a, y: b } = this.e.enPantalla(p);
    const { w, h } = this.e.tamano;
    return a > 0 && a < w && b > 72 && b < h;
  }

  private vigilar(dt: number) {
    for (const x of this.enCalle) {
      if (x.resuelto || !this.infringe(x)) continue;
      if (this.aLaVista(x)) {
        x.visto = [x.visto?.[0] ?? this.tiempo(x), this.tiempo(x)];
        x.fuera = 0;
      } else if (x.visto && (x.fuera += dt) > 0.25) {
        x.resuelto = true;
        this.oyente.escapa(x);
        return;
      }
    }
  }

  /** Busca el vehículo más cercano al dedo; el área es mayor que el auto. */
  tocar(px: number, py: number) {
    if (this.modo !== 'corre') return;
    let mejor: EnCalle | null = null;
    let min = 34;
    for (const x of this.enCalle) {
      if (!esVehiculo(x.o) || !(x.p.falta || x.p.porque)) continue;
      const c = this.lugar(x, 0.6);
      if (!c) continue;
      const eje = new Vector3(0, 0, (x.o.userData.medio?.[0] ?? 2.1) - 0.2).applyEuler(x.o.rotation);
      const [a, b] = [this.e.enPantalla(c.clone().add(eje)), this.e.enPantalla(c.clone().sub(eje))];
      const [dx, dy] = [b.x - a.x, b.y - a.y];
      const u = Math.max(0, Math.min(1, ((px - a.x) * dx + (py - a.y) * dy) / (dx * dx + dy * dy || 1)));
      const d = Math.hypot(px - a.x - dx * u, py - a.y - dy * u);
      if (d < min) [min, mejor] = [d, x];
    }
    if (mejor) this.oyente.toca(mejor);
  }

  pausar(foco: EnCalle | null = null, color = '#ffd62e') {
    this.modo = 'pausa';
    this.foco = foco;
    (this.anillo.material as MeshBasicMaterial).color.set(color);
  }

  seguir() {
    this.modo = 'corre';
    this.foco = null;
    this.volviendo = 0.8;
  }

  /** Regresa el reloj para mostrar la infracción desde el mismo ángulo. */
  repetir(x: EnCalle, fin: () => void) {
    const real = this.t;
    const [de, a] = x.visto ?? [x.p.desde!, x.p.desde! + 3];
    const c = lista(x.p.pista);
    const inmovil = c.ss.every((s) => s === c.ss[0]) && !x.e.variantes.some((v) => v.animar && v.papeles.includes(x.p));
    const ini = inmovil ? Math.max(de, (de + a) / 2 - 2) : Math.max(de - 1.3, x.p.desde! - 1.3);
    this.t = x.e.inicio + ini;
    this.modo = 'repite';
    this.foco = x;
    (this.anillo.material as MeshBasicMaterial).color.set('#ff2f22');
    this.vista = null;
    this.repeticion = {
      hasta: x.e.inicio + Math.min(a, ini + (inmovil ? 4 : 5)),
      fin: () => {
        // El cuadro queda detenido en la infracción mientras se lee la regla.
        this.alVolver = () => { this.t = real; this.vista = null; };
        fin();
      },
    };
  }
  private alVolver: (() => void) | null = null;
  saltar() { if (this.repeticion) this.t = Math.max(this.t, this.repeticion.hasta); }
  /** Termina la repetición y regresa al momento en que iba el recorrido. */
  volver() {
    this.alVolver?.();
    this.alVolver = null;
    this.seguir();
    this.volviendo = 0;
  }
}
