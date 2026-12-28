import { INFRACCIONES } from '../content/infracciones';
import type { Nivel } from '../content/types';
import * as P from '../game/patrulla';
import { guardar } from '../game/guardado';
import { NIVELES, siguienteNivel } from '../game/reglas';
import { deNoche } from '../patrulla/calle';
import { lluvia } from '../engine/moviles';
import type { Ambiente } from '../patrulla/tipos';
import { Ronda, type EnCalle } from '../patrulla/ronda';
import { tramos } from '../patrulla/tramos';
import { cita, esc, pts, type Juego } from './juego';
import * as S from './sonido';

type Desenlace = 'acierto' | 'omitida' | 'equivocada' | 'inocente';

const ICONO = {
  telefono: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h3l2 5-2.5 1.8a11 11 0 0 0 5.7 5.7L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z"/></svg>',
  cinturon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5.4" r="3"/><path d="M5 21v-4a7 7 0 0 1 14 0v4M8 12l8 9"/><path class="no" d="M3 3l18 18"/></svg>',
};
const TURNO: Record<Nivel, [string, string]> = {
  facil: ['Fácil', 'Reglas conocidas y poco tráfico'],
  medio: ['Medio', 'Preferencias de paso y carriles'],
  dificil: ['Difícil', 'De noche o con lluvia, con casos especiales'],
};
const NOMBRE = { telefono: 'Usa el teléfono', cinturon: 'Sin cinturón' };

/** Modo Patrulla: observar, señalar y elegir la infracción. */
export class ModoPatrulla {
  private ronda!: Ronda;
  private puntos = P.INICIO;
  private cuentas: Record<Desenlace, number> = { acierto: 0, omitida: 0, equivocada: 0, inocente: 0 };
  private repaso = new Set<string>();
  private maximo = P.INICIO;
  private meta = false;
  private turno: Nivel = 'facil';
  /** La noche y la lluvia se alternan. */
  private noche = Math.random() < 0.5;
  private burbujas = new Map<EnCalle, () => void>();
  private aviso = 0;

  constructor(private j: Juego) {}

  presentar() {
    const { j } = this;
    j.pantalla('portada', `<h1 class="cartel chico">Patrulla</h1>
      <section class="panel turnos"><p class="lema">La patrulla avanza sola. Tú vigilas.</p>
        <ul class="pasos">
          <li>Toca el auto que infringe y elige la infracción. Todo se detiene mientras eliges.</li>
          <li>Acertar suma 1. Señalar mal o dejar pasar una resta 1. Empiezas con ${P.INICIO}; en 0 termina.</li>
          <li>En un auto estacionado y apagado, la burbuja no es infracción.</li>
        </ul>
        <div class="burbujas-guia"><span><i class="burbuja">${ICONO.telefono}</i>${NOMBRE.telefono}</span><span><i class="burbuja">${ICONO.cinturon}</i>${NOMBRE.cinturon}</span><span><i class="burbuja num">60</i>Su velocidad</span></div>
        <div class="niveles">${NIVELES.map((n) => {
          const abierto = j.g.turnos.includes(n);
          return `<button class="nivel" data-turno="${n}" ${abierto ? '' : 'disabled'}><span><b>${TURNO[n][0]}</b>${abierto ? TURNO[n][1] : `Se abre con ${P.META} puntos en el anterior`}</span>${j.g.records[n] ? `<span class="marca">Récord<b>${j.g.records[n]}</b></span>` : ''}</button>`;
        }).join('')}</div><button class="texto" data-volver>Volver</button></section>`);
    j.al('[data-volver]', () => j.portada());
    j.al('[data-turno]', (b) => this.preparar(b.dataset.turno as Nivel));
  }

  private preparar(turno: Nivel) {
    this.turno = turno;
    this.noche = !this.noche;
    this.j.pantalla('portada', '<p class="cargando cartel chico">Preparando las calles…</p>');
    // Deja que se pinte el aviso antes de construir las calles.
    requestAnimationFrame(() => setTimeout(() => this.empezar(), 30));
  }

  empezar(azar: () => number = Math.random) {
    this.cerrar();
    this.puntos = this.maximo = P.INICIO;
    this.cuentas = { acierto: 0, omitida: 0, equivocada: 0, inocente: 0 };
    this.repaso.clear();
    this.meta = false;
    const ambiente: Ambiente | undefined = this.turno === 'dificil' ? (this.noche ? 'noche' : 'lluvia') : undefined;
    deNoche(ambiente === 'noche');
    this.ronda = new Ronda(this.j.e, tramos(this.turno), { toca: (x) => this.señalar(x), escapa: (x) => this.escapo(x) }, this.turno, ambiente, azar);
    const agua = ambiente === 'lluvia' ? lluvia(0, -14) : null;
    if (agua) this.ronda.grupo.add(agua.o);
    this.j.e.cargar({ ambiente, niebla: ambiente === 'lluvia' ? [12, 110] : undefined, animar: (t) => {
      agua?.animar(t);
      agua?.o.position.setZ(this.ronda.patrulla.position.z);
    }, grupo: this.ronda.grupo, actores: {}, avisos: [], resultados: {}, encuadre: { x: 0, z0: -30, z1: 30 }, intro: { dura: 0, pistas: {}, camara: [[0, { x: 0, z: 0, d: 74 }]] } });
    this.calle();
    this.j.e.conducir((dt) => {
      const v = this.ronda.avanzar(dt);
      this.marcar();
      return v;
    });
    this.j.e.tocarPantalla((x, y) => this.ronda.tocar(x, y));
  }

  private cerrar() {
    this.burbujas.forEach((f) => f());
    this.burbujas.clear();
    this.j.e.tocarPantalla(null);
  }

  private salir() {
    this.record();
    this.cerrar();
    this.j.e.detener();
    this.j.portada();
  }

  // ───────── pantalla durante el recorrido ─────────

  private barra(cambio = 0) {
    return `<header class="barra patrullando"><button class="redondo" data-salir aria-label="Salir al menú"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      <span class="medidor" hidden></span>
      <span class="puntaje ${cambio > 0 ? 'sube' : cambio < 0 ? 'baja' : ''}" role="status" aria-label="${pts(this.puntos)}"><b>${this.puntos}</b> ${this.puntos === 1 ? 'punto' : 'puntos'}</span></header>`;
  }

  private calle(cambio = 0, mensaje = '', tono = 'bien') {
    this.j.pantalla('patrulla', `${this.barra(cambio)}${mensaje ? `<p class="globo ${tono}" role="status">${mensaje}</p>` : ''}`, '.nada');
    this.j.al('[data-salir]', () => this.salir());
    clearTimeout(this.aviso);
    if (mensaje) this.aviso = window.setTimeout(() => this.j.ui.querySelector('.globo')?.remove(), 2600);
  }

  /** Pone al día las burbujas y el medidor de velocidad. */
  private marcar() {
    const { ronda: r } = this;
    const vigentes = new Set(r.enCalle);
    for (const [x, quitar] of this.burbujas) if (!vigentes.has(x)) {
      quitar();
      this.burbujas.delete(x);
    }
    for (const x of vigentes) if (x.p.burbuja && !this.burbujas.has(x)) {
      const b = x.p.burbuja;
      const el = document.createElement('i');
      el.className = `burbuja${typeof b === 'number' ? ' num' : ''}`;
      el.innerHTML = typeof b === 'number' ? String(b) : ICONO[b];
      const velocidad = () => {
        const [de, a] = x.e.guion.radar!;
        return r.tiempo(x) >= de - 1.4 && r.tiempo(x) <= a;
      };
      this.burbujas.set(x, this.j.e.etiquetar(el, () => (typeof b === 'number' && !velocidad() ? null : r.lugar(x, 1.4, -3.6)), undefined, true));
    }
    const m = this.j.ui.querySelector<HTMLElement>('.medidor');
    if (m) {
      const v = r.radar;
      m.hidden = !v;
      const texto = v ? `Tú: ${v.va} · Límite: ${v.limite}` : '';
      if (m.textContent !== texto) m.textContent = texto;
    }
  }

  // ───────── señalar ─────────

  private señalar(x: EnCalle) {
    if (x.resuelto) return;
    S.toque();
    const { ronda: r, j } = this;
    r.pausar(x);
    const ops = P.opcionesPara(x.p.falta ?? x.p.tienta, x.e.tramo.creibles);
    j.pantalla('patrulla', `${this.barra()}<section class="panel"><h1>¿Qué infracción cometió?</h1>
      <div class="opciones">${ops.map((id, i) => `<button data-op="${id}"><i>${'ABCD'[i]}</i><span>${esc(INFRACCIONES[id].conducta)}</span></button>`).join('')}</div>
      <button class="texto" data-nada>Me equivoqué</button></section>`);
    j.al('[data-salir]', () => this.salir());
    j.al('[data-nada]', () => {
      r.seguir();
      this.calle();
    });
    j.al('[data-op]', (b) => this.resolver(x, b.dataset.op!));
  }

  private resolver(x: EnCalle, op: string) {
    x.resuelto = true;
    const comete = this.ronda.infringe(x);
    if (comete && op === x.p.falta) {
      this.anotar('acierto', op);
      if (!this.meta && this.puntos >= P.META) return this.felicitar(x);
      S.acierto();
      this.ronda.seguir();
      const { conducta, articulo } = INFRACCIONES[op];
      this.calle(1, `<b>+1</b> ${esc(conducta)}. ${esc(articulo)}`);
      return;
    }
    this.anotar(comete ? 'equivocada' : 'inocente', x.p.falta && comete ? x.p.falta : op);
    S.error();
    if (comete) this.tarjeta(x, 'Era otra infracción', `Elegiste: ${INFRACCIONES[op].conducta}.`, x.p.falta!);
    else this.tarjeta(x, 'No infringía', x.p.falta ? 'Todavía no cometía ninguna infracción cuando lo señalaste.' : x.p.porque!, null, op);
  }

  private anotar(d: Desenlace, falta: string) {
    this.cuentas[d]++;
    this.puntos = Math.max(0, this.puntos + (d === 'acierto' ? 1 : -1));
    this.maximo = Math.max(this.maximo, this.puntos);
    if (d !== 'acierto') this.repaso.add(falta);
  }

  private escapo(x: EnCalle) {
    this.anotar('omitida', x.p.falta!);
    S.error();
    this.repeticion(x);
  }

  private repeticion(x: EnCalle) {
    const { j } = this;
    this.ronda.repetir(x, () => this.tarjeta(x, 'Se te pasó una', '', x.p.falta!));
    j.pantalla('escena mal', `${this.barra(-1)}<h2 class="cartel chico">Se te pasó</h2><button class="saltar" data-saltar>Saltar</button>`);
    j.e.panel = 0;
    j.e.cabecera = 0;
    j.al('[data-saltar]', () => this.ronda.saltar());
    j.al('[data-salir]', () => this.salir());
  }

  private tarjeta(x: EnCalle, titulo: string, texto: string, falta: string | null, mostrada = falta) {
    const { j } = this;
    this.ronda.pausar(x, falta ? '#ff2f22' : '#19a04f');
    const i = mostrada ? INFRACCIONES[mostrada] : null;
    j.pantalla('patrulla', `${this.barra(-1)}<section class="panel tarjeta"><h1><span class="menos">−1</span>${titulo}</h1>
      ${texto ? `<p>${esc(texto)}</p>` : ''}
      ${falta ? `<p class="regla"><b>${esc(i!.conducta)}</b>${esc(i!.articulo)}</p>` : ''}
      ${i ? `<details><summary>${falta ? 'Leer el texto del reglamento' : `Qué dice el ${esc(i.articulo.replace(/^Art/, 'art'))}`}</summary>${i.citas.map(cita).join('')}</details>` : ''}
      <div class="par">${falta ? '<button class="texto" data-otra>Ver otra vez</button>' : ''}<button class="principal" data-sigue>${this.puntos ? 'Seguir' : 'Ver resultado'}</button></div></section>`);
    j.al('[data-salir]', () => this.salir());
    j.al('[data-otra]', () => {
      this.ronda.volver();
      this.repeticion(x);
    });
    j.al('[data-sigue]', () => {
      if (!this.puntos) return this.resultado();
      this.ronda.volver();
      this.calle();
    });
  }

  // ───────── final ─────────

  /** Al llegar a la meta: felicita, abre el siguiente turno y lleva a él. */
  private felicitar(x: EnCalle) {
    this.meta = true;
    this.abrir();
    this.record();
    S.triunfo();
    const { j, cuentas: c } = this;
    this.ronda.pausar(x, '#19a04f');
    const [nombre] = TURNO[this.turno];
    const sig = siguienteNivel(this.turno);
    const errores = c.omitida + c.equivocada + c.inocente;
    j.pantalla('patrulla', `${this.barra(1)}<div class="confeti" aria-hidden="true">${'<i></i>'.repeat(24)}</div><section class="panel felicidades"><h1>¡Felicidades!</h1>
      <p>${sig ? `Completaste el turno ${nombre} con ${pts(this.puntos)}.` : `Llegaste a ${pts(this.puntos)} en Difícil: completaste los tres turnos.`}</p>
      <p class="nota">Detectaste ${c.acierto} ${c.acierto === 1 ? 'infracción' : 'infracciones'} y tuviste ${errores} ${errores === 1 ? 'error' : 'errores'}.</p>
      ${sig ? `<p class="regla sigue"><b>Sigue el turno ${TURNO[sig][0]}</b>${TURNO[sig][1]}</p><button class="principal" data-sig>Ir al turno ${TURNO[sig][0]}</button>` : ''}
      <button class="${sig ? 'texto' : 'principal'}" data-aqui>${sig ? 'Quedarme aquí' : 'Seguir'} por mi récord</button>${sig ? '' : '<button class="texto" data-menu>Menú</button>'}</section>`);
    j.al('[data-salir]', () => this.salir());
    j.al('[data-menu]', () => this.salir());
    j.al('[data-sig]', () => {
      this.cerrar();
      j.e.detener();
      this.preparar(sig!);
    });
    j.al('[data-aqui]', () => {
      this.ronda.seguir();
      this.calle();
    });
  }

  private abrir() {
    const { g } = this.j;
    const sig = siguienteNivel(this.turno);
    if (!sig || g.turnos.includes(sig)) return;
    g.turnos = [...g.turnos, sig];
    guardar(g);
  }

  private record() {
    const { g } = this.j;
    const nuevo = this.maximo > Math.max(g.records[this.turno] ?? 0, P.INICIO);
    if (nuevo) {
      g.records = { ...g.records, [this.turno]: this.maximo };
      guardar(g);
    }
    return nuevo;
  }

  private resultado() {
    const nuevo = this.record();
    const { cuentas: c, j } = this;
    const sig = siguienteNivel(this.turno);
    this.cerrar();
    j.e.detener();
    const fila = (n: number, t: string) => `<dt>${t}</dt><dd>${n}</dd>`;
    j.pantalla('hoja', `<section class="lectura"><header class="veredicto mal"><h1>Fin del turno ${TURNO[this.turno][0]}</h1></header>
      <p class="marcador"><b>${this.maximo}</b> ${nuevo ? 'puntos, tu nuevo récord' : `puntos como máximo${j.g.records[this.turno] ? `. Tu récord: ${j.g.records[this.turno]}` : ''}`}</p>
      <dl class="cuentas">${fila(c.acierto, 'Detectadas')}${fila(c.omitida, 'Se te pasaron')}${fila(c.equivocada, 'Infracción equivocada')}${fila(c.inocente, 'Señalaste a quien no infringía')}</dl>
      <h2>Para repasar</h2>
      ${[...this.repaso].map((id) => `<details><summary>${esc(INFRACCIONES[id].conducta)}</summary>${INFRACCIONES[id].citas.map(cita).join('')}</details>`).join('')}</section>
      <footer class="pie">${sig && j.g.turnos.includes(sig) ? `<button class="principal" data-sig>Ir al turno ${TURNO[sig][0]}</button><button class="texto" data-otra>Repetir</button>` : '<button class="principal" data-otra>Otra vez</button>'}<button class="texto" data-menu>Menú</button></footer>`);
    j.al('[data-otra]', () => this.preparar(this.turno));
    j.al('[data-sig]', () => this.preparar(sig!));
    j.al('[data-menu]', () => j.portada());
  }
}
