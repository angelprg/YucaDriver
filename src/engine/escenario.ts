import {
  ACESFilmicToneMapping, Color, DirectionalLight, Fog, HemisphereLight, MathUtils, PCFShadowMap, PerspectiveCamera, Plane,
  Raycaster, Scene, Vector2, Vector3, WebGLRenderer, type Group, type Mesh,
} from 'three';
import type { Auto, Luces, Persona } from './piezas';
import { interpolar, Trayecto, type P } from './trayecto';

/** Clave de movimiento: segundo y lugar (un punto de la ruta o metros recorridos). */
export type Clave = [t: number, lugar: P | number];

export interface Pista {
  ruta: P[] | Trayecto;
  claves: Clave[];
  direccional?: Luces;
  /** Segundos en que circula en reversa. */
  reversa?: [de: number, a: number];
}
export interface Vista { x: number; z: number; d: number }
/** Zona que debe quedar completa en pantalla, de z0 (lejos) a z1 (cerca). La distancia se calcula. */
export interface Encuadre { x: number; z0: number; z1: number }
export interface Aviso { texto: string; tono: 'rojo' | 'verde' | 'azul' | 'oscuro' | 'senal'; en: string | [number, number, number]; de: number; a: number; lado?: Lado }
/** Hacia dónde se extiende la etiqueta desde su punto; así no lo tapa en ninguna pantalla. */
export type Lado = 'izq' | 'der';

export interface Clip {
  dura: number;
  pistas: Record<string, Pista>;
  camara: [t: number, v: Vista | Encuadre][];
  avisos?: Aviso[];
  eventos?: [t: number, f: () => void][];
  /** Personaje cuya ruta se dibuja con una flecha. */
  flecha?: { actor: string; hasta: P };
  choque?: number;
}

export interface Mundo {
  grupo: Group;
  actores: Record<string, Auto | Persona>;
  intro: Clip;
  resultados: Record<string, Clip>;
  /** Zona visible mientras se responde. */
  encuadre: Encuadre;
  /** Avisos fijos mientras se responde. */
  avisos: Aviso[];
  /** Regresa luces y objetos a su estado inicial. */
  inicio?(): void;
  /** Zonas tocables. `letra` es el lugar de su etiqueta; por omisión, al inicio del carril. */
  carriles?: { id: string; x: number; z: number; ancho: number; largo: number; letra?: P }[];
  ambiente?: 'noche' | 'lluvia';
  /** Distancias de la niebla más allá de la cámara, si la de ambiente estorba. */
  niebla?: [cerca: number, lejos: number];
  /** Movimiento continuo, como torretas o lluvia. Recibe segundos. */
  animar?(t: number): void;
}

export const reducirMovimiento = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const ELEVACION = MathUtils.degToRad(57);
const mezclar = (a: Vista, b: Vista, u: number): Vista => ({
  x: MathUtils.lerp(a.x, b.x, u), z: MathUtils.lerp(a.z, b.z, u), d: MathUtils.lerp(a.d, b.d, u),
});

export interface PistaLista { ruta: Trayecto; ts: number[]; ss: number[]; pista: Pista }

export function alistar(pista: Pista): PistaLista {
  const ruta = pista.ruta instanceof Trayecto ? pista.ruta : new Trayecto(pista.ruta);
  return {
    ruta, pista,
    ts: pista.claves.map(([t]) => t),
    ss: pista.claves.map(([, l]) => (typeof l === 'number' ? l : ruta.cerca(l))),
  };
}

const [P0, P1, P2] = [new Vector3(), new Vector3(), new Vector3()];
/** Pone a un actor donde le toca en el segundo `t` de su pista. */
export function poner(o: Auto | Persona, { ruta, ts, ss, pista }: PistaLista, t: number, dt: number) {
  const s = interpolar(ts, ss, t);
  const antes = interpolar(ts, ss, t - 0.08);
  ruta.en(s, P0);
  const atras = pista.reversa && t >= pista.reversa[0] && t < pista.reversa[1] && s > 0.4;
  ruta.en(atras ? s - 0.4 : Math.min(s + 0.4, ruta.largo), P1);
  if (P1.distanceTo(P0) < 0.1) P1.copy(P0).multiplyScalar(2).sub(ruta.en(ruta.largo - 0.4, P2));
  o.position.set(P0.x, 0, P0.z);
  o.rotation.set(0, Math.atan2(P0.x - P1.x, P0.z - P1.z), 0);
  const v = (s - antes) / 0.08;
  if ('frenar' in o) {
    const v0 = (antes - interpolar(ts, ss, t - 0.16)) / 0.08;
    o.frenar(v < 0.15 || v < v0 - 0.12);
    o.rodar(v * dt);
    o.direccional(pista.direccional ?? null, (performance.now() / 380) % 2 < 1);
  } else {
    o.caminar(v > 0.1 ? s * 3.4 : 0);
  }
}

export class Escenario {
  readonly escena = new Scene();
  readonly camara = new PerspectiveCamera(34, 1, 1, 340);
  private r: WebGLRenderer;
  private vista: Vista = { x: 0, z: 0, d: 60 };
  private margen = 0;
  private margenMeta = 0;
  private techo = 0;
  private techoMeta = 0;
  private cortar: (() => void) | null = null;
  private previo = 0;
  private alTocar: ((p: Vector3) => void) | null = null;
  private etiquetas: { el: HTMLElement; pos: () => Vector3 | null; lado?: Lado; libre?: boolean }[] = [];
  private alTocarPantalla: ((x: number, y: number) => void) | null = null;
  private cuadro: ((dt: number) => void) | null = null;
  private mundo: Mundo | null = null;
  private sacudida = 0;
  private sol: DirectionalLight;
  private cielo = new HemisphereLight('#dcecff', '#8b8468', 1.5);
  velocidad = 1;

  constructor(private lienzo: HTMLCanvasElement, private capa: HTMLElement) {
    this.r = new WebGLRenderer({ canvas: lienzo, antialias: true, powerPreference: 'high-performance' });
    this.r.shadowMap.enabled = true;
    this.r.shadowMap.type = PCFShadowMap;
    this.r.toneMapping = ACESFilmicToneMapping;
    this.r.toneMappingExposure = 1.12;
    this.escena.background = new Color('#c9dcc0');
    this.escena.fog = new Fog('#c9dcc0', 170, 300);
    this.escena.add(this.cielo);
    const sol = (this.sol = new DirectionalLight('#fff0d2', 3.4));
    sol.castShadow = true;
    sol.shadow.mapSize.set(2048, 2048);
    Object.assign(sol.shadow.camera, { left: -42, right: 42, top: 42, bottom: -42, near: 1, far: 130 });
    sol.shadow.bias = -0.0006;
    sol.shadow.normalBias = 0.04;
    this.escena.add(sol, sol.target);
    new ResizeObserver(() => this.ajustar()).observe(lienzo.parentElement!);
    this.ajustar();
    lienzo.addEventListener('pointerup', (e) => this.tocar(e));
    this.r.setAnimationLoop((t) => this.pintar(t));
  }

  private ajustar() {
    const { clientWidth: w, clientHeight: h } = this.lienzo.parentElement!;
    if (!w || !h) return;
    this.r.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.r.setSize(w, h, false);
    this.camara.aspect = w / h;
    this.camara.updateProjectionMatrix();
  }

  /** Píxeles ocultos bajo el panel inferior: el encuadre se centra en lo visible. */
  set panel(px: number) { this.margenMeta = px; }
  /** Píxeles ocupados arriba por la barra y el título. */
  set cabecera(px: number) { this.techoMeta = px; }

  cargar(m: Mundo) {
    if (this.mundo && this.mundo !== m) {
      this.escena.remove(this.mundo.grupo);
      // Libera la memoria gráfica; si la escena vuelve, se carga de nuevo.
      this.mundo.grupo.traverse((o) => (o as Partial<Mesh>).geometry?.dispose());
    }
    this.mundo = m;
    this.escena.add(m.grupo);
    this.ambientar(m.ambiente);
    this.reposar();
  }

  private ambientar(a: Mundo['ambiente']) {
    const [sol, cielo, tono, fondo] = a === 'noche' ? [0.95, 1.15, '#a9bdff', '#1b2638'] as const
      : a === 'lluvia' ? [0.7, 1.35, '#dfe8f2', '#8d9aa3'] as const : [3.4, 1.5, '#fff0d2', '#c9dcc0'] as const;
    this.sol.intensity = sol;
    this.sol.color.set(tono);
    this.cielo.intensity = cielo;
    (this.escena.background as Color).set(fondo);
    const niebla = this.escena.fog as Fog;
    niebla.color.set(fondo);
  }

  /** Estado al terminar la introducción, que es cuando se hace la pregunta. */
  reposar(encuadrar = true) {
    const m = this.mundo!;
    this.detener();
    m.inicio?.();
    this.colocar(this.preparar(m.intro), m.intro.dura, 0);
    if (encuadrar) this.vista = this.encuadrar(m.encuadre);
  }

  /** Aleja la cámara lo necesario para mostrar la zona entre la barra y el panel. */
  private encuadrar({ x, z0, z1 }: Encuadre): Vista {
    const h = this.lienzo.parentElement!.clientHeight;
    const visible = Math.max(150, h - this.margenMeta - this.techoMeta - 24);
    const tan = 2 * Math.tan(MathUtils.degToRad(this.camara.fov / 2));
    return { x, z: (z0 + z1) / 2, d: ((z1 - z0) * Math.sin(ELEVACION) * h) / (tan * visible) };
  }

  private preparar(c: Clip): Record<string, PistaLista> {
    return Object.fromEntries(Object.entries(c.pistas).map(([id, p]) => [id, alistar(p)]));
  }

  private colocar(pistas: Record<string, PistaLista>, t: number, dt: number) {
    for (const [id, lista] of Object.entries(pistas)) poner(this.mundo!.actores[id], lista, t, dt);
  }

  private vistaEn(cs: [number, Vista][], t: number): Vista {
    let i = 0;
    while (i < cs.length - 2 && t > cs[i + 1][0]) i++;
    const [t0, a] = cs[i];
    const [t1, b] = cs[i + 1] ?? cs[i];
    const u = t1 > t0 ? MathUtils.smoothstep(t, t0, t1) : 1;
    return mezclar(a, b, u);
  }

  /** Reproduce un clip. Se resuelve al terminar o al llamar a `saltar`. */
  reproducir(c: Clip, crearAviso: (a: Aviso) => HTMLElement, alChocar?: () => void): { fin: Promise<void>; saltar(): void } {
    this.detener();
    const pistas = this.preparar(c);
    const inicio = { ...this.vista };
    const camara = c.camara.map(([k, v]): [number, Vista] => [k, 'd' in v ? v : this.encuadrar(v)]);
    const eventos = [...(c.eventos ?? [])];
    const avisos = (c.avisos ?? []).map((a) => ({ a, quitar: null as null | (() => void) }));
    let t = 0;
    let chocado = false;
    let resolver!: () => void;
    const fin = new Promise<void>((r) => (resolver = r));
    const terminar = () => {
      if (this.cortar !== terminar) return;
      this.cuadro = this.cortar = null;
      avisos.forEach((x) => x.quitar?.());
      resolver();
    };
    const avanzar = (dt: number) => {
      t += dt * this.velocidad;
      while (eventos.length && t >= eventos[0][0]) eventos.shift()![1]();
      this.colocar(pistas, Math.min(t, c.dura), dt * this.velocidad);
      const v = this.vistaEn(camara, t);
      const u = reducirMovimiento() ? 1 : MathUtils.smoothstep(t, 0, 0.9);
      this.vista = mezclar(inicio, v, u);
      for (const x of avisos) {
        const ver = t >= x.a.de && t < x.a.a;
        if (ver && !x.quitar) {
          const en = x.a.en;
          x.quitar = this.etiquetar(crearAviso(x.a), typeof en === 'string'
            ? () => this.junto(en)
            : () => new Vector3(...en), x.a.lado);
        } else if (!ver && x.quitar) {
          x.quitar();
          x.quitar = null;
        }
      }
      if (c.choque !== undefined && t >= c.choque && !chocado) {
        chocado = true;
        if (!reducirMovimiento()) this.sacudida = 0.45;
        alChocar?.();
      }
      if (t >= c.dura) terminar();
    };
    this.cuadro = avanzar;
    this.cortar = terminar;
    avanzar(0);
    return { fin, saltar: terminar };
  }

  detener() {
    this.cortar?.();
    this.cuadro = null;
  }

  /** Lugar para la etiqueta de un actor, sin taparlo. */
  junto(id: string): Vector3 {
    const o = this.mundo!.actores[id];
    return 'frenar' in o ? o.position.clone().add(new Vector3(0, 0, 3.7)) : o.position.clone().setY(4.2);
  }

  /** Movimiento continuo de cámara para la portada. */
  pasear(v: Vista) {
    let t = 0;
    this.cuadro = (dt) => {
      if (!reducirMovimiento()) t += dt;
      this.vista = { x: v.x + Math.sin(t * 0.16) * 2.4, z: v.z + Math.cos(t * 0.13) * 1.8, d: v.d };
    };
  }

  /** `libre`: la etiqueta puede salir de la pantalla con lo que señala. Se oculta si `pos` da null. */
  etiquetar(el: HTMLElement, pos: () => Vector3 | null, lado?: Lado, libre = false): () => void {
    const e = { el, pos, lado, libre };
    this.capa.append(el);
    this.etiquetas.push(e);
    return () => {
      el.remove();
      this.etiquetas = this.etiquetas.filter((x) => x !== e);
    };
  }

  tocarSuelo(f: ((p: Vector3) => void) | null) { this.alTocar = f; }

  /** Toques en píxeles de la escena. */
  tocarPantalla(f: ((x: number, y: number) => void) | null) { this.alTocarPantalla = f; }

  /** Lugar de un punto del mundo en la pantalla, en píxeles. */
  enPantalla(p: Vector3): { x: number; y: number } {
    const { clientWidth: w, clientHeight: h } = this.lienzo.parentElement!;
    const q = p.clone().project(this.camara);
    return { x: ((q.x + 1) / 2) * w, y: ((1 - q.y) / 2) * h };
  }
  get tamano() { return { w: this.lienzo.parentElement!.clientWidth, h: this.lienzo.parentElement!.clientHeight }; }

  /** Entrega el control de cada cuadro: `f` avanza la escena y devuelve lo que ve la cámara. */
  conducir(f: (dt: number) => Vista) {
    this.detener();
    this.cuadro = (dt) => { this.vista = f(dt); };
  }

  private tocar(e: PointerEvent) {
    if (this.alTocarPantalla) {
      const c = this.lienzo.getBoundingClientRect();
      this.alTocarPantalla(e.clientX - c.left, e.clientY - c.top);
      return;
    }
    if (!this.alTocar) return;
    const b = this.lienzo.getBoundingClientRect();
    const rayo = new Raycaster();
    rayo.setFromCamera(new Vector2(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2), this.camara);
    const p = rayo.ray.intersectPlane(new Plane(new Vector3(0, 1, 0), 0), new Vector3());
    if (p) this.alTocar(p);
  }

  private pintar(ms: number) {
    const dt = Math.min(0.05, (ms - this.previo) / 1000 || 0);
    this.previo = ms;
    this.cuadro?.(dt);
    this.mundo?.animar?.(ms / 1000);
    // La niebla depende de la distancia de la cámara. Con lluvia, el fondo de lo visible se pierde.
    const lluvia = this.mundo?.ambiente === 'lluvia';
    Object.assign(this.escena.fog as Fog, { near: this.vista.d + (this.mundo?.niebla?.[0] ?? (lluvia ? -4 : 80)), far: this.vista.d + (this.mundo?.niebla?.[1] ?? (lluvia ? 34 : 210)) });
    const k = reducirMovimiento() ? 1 : Math.min(1, dt * 7);
    this.margen += (this.margenMeta - this.margen) * k;
    this.techo += (this.techoMeta - this.techo) * k;
    const { clientWidth: w, clientHeight: h } = this.lienzo.parentElement!;
    if (!w || !h) return;
    const { x, z, d } = this.vista;
    this.sacudida = Math.max(0, this.sacudida - dt);
    const s = this.sacudida * 0.7;
    const c = this.camara;
    c.position.set(x + (Math.random() - 0.5) * s, d * Math.sin(ELEVACION), z + d * Math.cos(ELEVACION) + (Math.random() - 0.5) * s);
    c.lookAt(x, 0, z);
    c.setViewOffset(w, h, 0, (this.margen - this.techo) / 2, w, h);
    this.sol.target.position.set(x, 0, z);
    this.sol.position.set(x - 24, 42, z + 17);
    c.updateMatrixWorld();
    const p = new Vector3();
    for (const { el, pos, lado, libre } of this.etiquetas) {
      const en = pos();
      el.style.visibility = en ? '' : 'hidden';
      if (!en) continue;
      p.copy(en).project(c);
      const medio = el.offsetWidth / 2 + 8;
      const corre = lado ? (lado === 'izq' ? -1 : 1) * (medio - 4) : 0;
      const px0 = ((p.x + 1) / 2) * w + corre;
      const px = libre ? px0 : MathUtils.clamp(px0, medio, w - medio);
      el.style.transform = `translate(${px}px, ${((1 - p.y) / 2) * h}px) translate(-50%, -50%)`;
    }
    this.r.render(this.escena, c);
  }
}
