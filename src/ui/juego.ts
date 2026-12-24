import { Mesh, MeshBasicMaterial, PlaneGeometry, Vector3 } from 'three';
import { INFRACCIONES } from '../content/infracciones';
import { SITUACIONES } from '../content/situaciones';
import type { Cita, Criterio, Infraccion, Nivel, Opcion, Situacion } from '../content/types';
import { Escenario, type Aviso, type Clip, type Estilo } from '../engine/escenario';
import { flecha } from '../engine/piezas';
import { Trayecto } from '../engine/trayecto';
import { cargar, guardar } from '../game/guardado';
import * as R from '../game/reglas';
import { mundo } from '../scenes';
import * as S from './sonido';

const NOMBRE_NIVEL: Record<Nivel, [string, string]> = {
  facil: ['Fácil', 'Una regla conocida'],
  medio: ['Medio', 'Preferencias y carriles'],
  dificil: ['Difícil', 'Excepciones y distancias'],
};
const NOMBRE_CRITERIO: Record<Criterio, [string, string]> = {
  estricto: ['Estricto', 'Solo reglas sin contradicciones detectadas.'],
  fijo: ['Criterio fijo', 'Si difiere la gravedad, manda el catálogo de sanciones.'],
  completo: ['Completo', 'Incluye también textos ambiguos, con aviso.'],
};
const GRAVEDAD = { leve: 'Leve', grave: 'Grave', 'muy-grave': 'Muy grave' };

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const pts = (n: number) => `${n} ${n === 1 ? 'punto' : 'puntos'}`;
/** Respuesta correcta que se muestra como ejemplo. */
const principal = (s: Situacion) => s.opciones.find((x) => !x.infraccion && !x.tambienValida)!;
const infraccionDe = (o: Opcion): Infraccion | null => (o.infraccion ? INFRACCIONES[o.infraccion] : null);

const cita = (c: Cita) =>
  `<blockquote><p>“${esc(c.texto)}”</p><footer>${esc(c.ref)}, página ${c.pagina} del PDF</footer></blockquote>`;

export class Juego {
  private e: Escenario;
  private g = cargar();
  private licencia = R.licenciaNueva();
  private nivel: Nivel = 'facil';
  private cola: Situacion[] = [];
  private indice = 0;
  private historial: { s: Situacion; o: Opcion }[] = [];
  private limpiar: (() => void)[] = [];
  /** Si existe, es una partida de comparación: no guarda avance y al salir regresa a su página. */
  private prueba: { ids: string[]; otra: () => void; salir: () => void } | null = null;

  constructor(lienzo: HTMLCanvasElement, capa: HTMLElement, private ui: HTMLElement) {
    this.e = new Escenario(lienzo, capa);
    S.sonido.activo = this.g.sonido;
  }

  // ───────── utilidades de pantalla ─────────

  private pantalla(clase: string, html: string, enfocar = 'h1, h2'): HTMLElement {
    this.limpiar.splice(0).forEach((f) => f());
    this.ui.className = clase;
    this.ui.innerHTML = html;
    const panel = this.ui.querySelector<HTMLElement>('.panel');
    const escena = clase.startsWith('escena');
    // Durante un clip, el título y "Saltar" van abajo para no tapar el semáforo.
    this.e.panel = panel ? panel.offsetHeight : escena ? 92 : 0;
    this.e.cabecera = escena || clase === 'pregunta' ? 72 : 0;
    const t = this.ui.querySelector<HTMLElement>(enfocar);
    if (t) {
      t.tabIndex = -1;
      t.focus({ preventScroll: true });
    }
    return this.ui;
  }

  private al(sel: string, f: (b: HTMLElement) => void) {
    this.ui.querySelectorAll<HTMLElement>(sel).forEach((b) =>
      b.addEventListener('click', () => {
        S.toque();
        f(b);
      }));
  }

  private puntosHtml(antes = this.licencia.puntos) {
    const n = this.licencia.puntos;
    return `<div class="puntos" role="img" aria-label="${pts(n)} de ${R.PUNTOS_INICIALES}">${Array.from({ length: R.PUNTOS_INICIALES }, (_, i) =>
      `<i class="${i < n ? 'si' : i < antes ? 'pierde' : ''}"></i>`).join('')}<b>${n}</b></div>`;
  }

  private barra() {
    return `<header class="barra">
      <button class="redondo" data-salir aria-label="Salir al menú"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      ${this.puntosHtml()}
      <span class="cuenta">${this.indice + 1}/${this.cola.length}</span>
    </header>`;
  }

  // ───────── comparación de estilos ─────────

  estilo(e: Estilo) {
    this.e.estilo = e;
    S.sonido.retro = e === 'pixel';
    this.ui.parentElement!.classList.toggle('pixel', e === 'pixel');
  }

  retrato(escena: string, e: Estilo): string {
    this.estilo(e);
    const m = mundo(escena);
    this.e.cargar(m);
    return this.e.retrato(m.resultados.B, 2.7, { x: 8, z: 11, d: 104 });
  }

  probar(prueba: { ids: string[]; otra: () => void; salir: () => void }) {
    this.prueba = prueba;
    this.nivel = 'medio';
    this.licencia = R.licenciaNueva();
    this.historial = [];
    this.indice = 0;
    this.cola = prueba.ids.map((id) => SITUACIONES.find((s) => s.id === id)!);
    void this.situacion();
  }

  private finPrueba({ otra, salir }: { otra: () => void; salir: () => void }) {
    const bien = this.historial.filter((h) => !h.o.infraccion).length;
    this.pantalla('hoja', `<section class="lectura"><header class="veredicto bien"><h1>Fin de la prueba</h1>${this.puntosHtml()}</header>
      <p class="marcador"><b>${bien}</b> de ${this.historial.length} aciertos</p>
      <p>Ahora prueba la otra versión. Las preguntas son las mismas; fíjate en cuál entiendes mejor qué hacer.</p>
      ${this.repaso()}</section>
      <footer class="pie"><button class="principal" data-otra>Jugar la otra versión</button><button class="texto" data-menu>Ver las dos</button></footer>`);
    this.al('[data-otra]', otra);
    this.al('[data-menu]', salir);
  }

  // ───────── portada y menús ─────────

  portada() {
    if (this.prueba) return this.prueba.salir();
    this.e.cargar(mundo('glorieta'));
    this.e.pasear({ x: 2, z: 3, d: 72 });
    this.pantalla('portada', `
      <h1 class="cartel">YucaDriver</h1>
      <section class="panel">
        <p class="lema">Decide al volante. Conoce el reglamento.</p>
        <fieldset><legend>Criterio legal</legend>
          ${(Object.keys(NOMBRE_CRITERIO) as Criterio[]).map((c) => `
            <label class="criterio"><input type="radio" name="criterio" value="${c}" ${c === this.g.criterio ? 'checked' : ''}>
            <span><b>${NOMBRE_CRITERIO[c][0]}</b>${NOMBRE_CRITERIO[c][1]}</span></label>`).join('')}
        </fieldset>
        <button class="principal" data-jugar>Jugar</button>
        <div class="par"><button class="texto" data-ayuda>Cómo se juega</button>
        <button class="texto" data-sonido aria-pressed="${this.g.sonido}">Sonido: ${this.g.sonido ? 'sí' : 'no'}</button></div>
      </section>`);
    this.ui.querySelectorAll<HTMLInputElement>('[name=criterio]').forEach((i) =>
      i.addEventListener('change', () => {
        this.g.criterio = i.value as Criterio;
        guardar(this.g);
      }));
    this.al('[data-jugar]', () => this.niveles());
    this.al('[data-ayuda]', () => this.ayuda());
    this.al('[data-sonido]', (b) => {
      S.sonido.activo = this.g.sonido = !this.g.sonido;
      guardar(this.g);
      b.textContent = `Sonido: ${this.g.sonido ? 'sí' : 'no'}`;
      b.setAttribute('aria-pressed', String(this.g.sonido));
    });
  }

  private ayuda() {
    this.pantalla('hoja', `<section class="lectura"><h1>Cómo se juega</h1>
      <p>Observa la situación, elige y confirma. Verás qué provoca tu decisión y el artículo que la explica.</p>
      <h2>Tu licencia</h2>
      <ul><li>Infracción leve: pierdes 1 punto.</li><li>Infracción grave: pierdes 3.</li><li>Muy grave: suspensión inmediata.</li></ul>
      <p>El reglamento acumula puntos y suspende la licencia al llegar a 9 (arts. 453 y 454). Aquí ves los que te quedan.</p>
      <h2>Reglas propias del juego</h2>
      <p>No vienen del reglamento: que cada nivel represente un año y reinicie tus puntos, la dificultad, el desbloqueo de niveles y los tres criterios legales.</p>
      <h2>Aviso</h2>
      <p>Juego educativo no oficial. No es asesoría jurídica. Usa el Reglamento de la Ley de Tránsito y Vialidad del Estado de Yucatán, con la reforma del 26 de mayo de 2025. Los municipios pueden tener reglamento propio (art. 3).</p>
      <button class="principal" data-volver>Volver</button></section>`);
    this.al('[data-volver]', () => this.portada());
  }

  private niveles() {
    this.pantalla('portada', `
      <h1 class="cartel chico">Elige nivel</h1>
      <section class="panel"><div class="niveles">
        ${R.NIVELES.map((n) => {
          const abierto = this.g.abiertos.includes(n);
          return `<button class="nivel" data-nivel="${n}" ${abierto ? '' : 'disabled'}>
            <span><b>${NOMBRE_NIVEL[n][0]}</b>${abierto ? NOMBRE_NIVEL[n][1] : 'Termina el nivel anterior para abrirlo'}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">${abierto ? '<path d="M9 5l7 7-7 7"/>' : '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'}</svg></button>`;
        }).join('')}</div>
        <button class="texto" data-volver>Volver</button></section>`);
    this.al('[data-nivel]', (b) => this.mostrarLicencia(b.dataset.nivel as Nivel));
    this.al('[data-volver]', () => this.portada());
  }

  private mostrarLicencia(nivel: Nivel) {
    this.nivel = nivel;
    this.licencia = R.licenciaNueva();
    this.historial = [];
    this.indice = 0;
    this.cola = R.elegirSituaciones(SITUACIONES, nivel, this.g.criterio);
    this.pantalla('portada', `
      <article class="licencia">
        <header><b>Licencia de práctica</b><span>YucaDriver</span></header>
        <svg class="retrato" viewBox="0 0 80 96" aria-hidden="true"><rect width="80" height="96" rx="8" fill="#9fd0d6"/><path d="M8 96c2-22 16-30 32-30s30 8 32 30z" fill="#1f62d6"/><circle cx="40" cy="44" r="17" fill="#a9704a"/><ellipse cx="40" cy="33" rx="29" ry="6" fill="#ead9a8"/><path d="M25 32c0-14 6-19 15-19s15 5 15 19z" fill="#f3e6bd"/><path d="M25 29h30v4H25z" fill="#5b3a24"/></svg>
        <dl><dt>Nivel</dt><dd>${NOMBRE_NIVEL[nivel][0]}</dd><dt>Criterio</dt><dd>${NOMBRE_CRITERIO[this.g.criterio][0]}</dd></dl>
        ${this.puntosHtml()}
        <small>Tarjeta ficticia, sin validez oficial</small>
      </article>
      <section class="panel"><h1>Empiezas con 9 puntos</h1>
        <p>Si los pierdes todos, tu licencia queda suspendida. Una infracción muy grave la suspende de inmediato.</p>
        <button class="principal" data-ir>Arrancar</button>
        <button class="texto" data-volver>Volver</button></section>`);
    this.al('[data-ir]', () => void this.situacion());
    this.al('[data-volver]', () => this.niveles());
  }

  // ───────── situación ─────────

  private crearAviso = (a: Aviso) => {
    const el = document.createElement('span');
    el.className = `aviso ${a.tono}`;
    el.textContent = a.texto;
    return el;
  };

  private alSalir(saltar?: () => void) {
    this.al('[data-salir]', () => {
      saltar?.();
      this.e.detener();
      this.portada();
    });
  }

  /** Reproduce un clip con botón para saltarlo. Devuelve false si el jugador salió. */
  private async ver(c: Clip, titulo: string, tono: string): Promise<boolean> {
    let sigue = true;
    this.pantalla(`escena ${tono}`, `${this.barra()}<h2 class="cartel chico">${titulo}</h2><button class="saltar" data-saltar>Saltar</button>`);
    let quitar = () => {};
    if (c.flecha) {
      const { actor, hasta } = c.flecha;
      const p = c.pistas[actor];
      const ruta = p.ruta instanceof Trayecto ? p.ruta : (p.ruta = new Trayecto(p.ruta));
      const inicio = p.claves[0][1];
      const f = flecha(ruta, typeof inicio === 'number' ? inicio : ruta.cerca(inicio), ruta.cerca(hasta), tono === 'mal' ? '#d8232a' : '#1a9b4b');
      this.e.escena.add(f);
      quitar = () => this.e.escena.remove(f);
    }
    const rep = this.e.reproducir(c, this.crearAviso, S.golpe);
    this.al('[data-saltar]', () => rep.saltar());
    this.alSalir(() => {
      sigue = false;
      rep.saltar();
    });
    await rep.fin;
    quitar();
    return sigue;
  }

  private async situacion() {
    const s = this.cola[this.indice];
    const m = mundo(s.escena);
    this.e.cargar(m);
    if (await this.ver(m.intro, esc(s.titulo), 'neutro')) this.preguntar(s);
  }

  private preguntar(s: Situacion) {
    const m = mundo(s.escena);
    const carril = s.tipo === 'carril';
    const opciones = carril ? s.opciones : R.barajar(s.opciones);
    let elegida: Opcion | null = null;
    this.pantalla('pregunta', `${this.barra()}
      <section class="panel"><h1>${esc(s.pregunta)}</h1>
        ${carril ? '<p class="pista">Toca el carril en la calle o usa los botones.</p>' : ''}
        <div class="opciones ${carril ? 'carriles' : ''}" role="radiogroup" aria-label="Opciones">
          ${opciones.map((o, i) => `<button role="radio" aria-checked="false" data-op="${o.id}"><i>${carril ? o.id : 'ABCD'[i]}</i><span>${esc(carril ? o.texto.replace(/^Carril \w, /, '').replace(/^./, (x) => x.toUpperCase()) : o.texto)}</span></button>`).join('')}
        </div>
        <div class="par"><button class="texto" data-repetir>Ver otra vez</button>
        <button class="principal" data-ok disabled>Confirmar</button></div>
      </section>`);

    this.e.reposar();
    for (const a of m.avisos) {
      const en = a.en;
      this.limpiar.push(this.e.etiquetar(this.crearAviso(a), typeof en === 'string'
        ? () => m.actores[en].position.clone().add(new Vector3(-1.1, 0, 0))
        : () => new Vector3(...en), a.lado ?? 'izq'));
    }

    // Carriles tocables sobre el pavimento.
    const franjas = (m.carriles ?? []).map((c) => {
      const mat = new MeshBasicMaterial({ color: '#ffd93a', transparent: true, opacity: 0.4, depthWrite: false });
      const o = new Mesh(new PlaneGeometry(c.ancho, c.largo).rotateX(-Math.PI / 2), mat);
      o.position.set(c.x, 0.05, c.z);
      this.e.escena.add(o);
      const el = document.createElement('span');
      el.className = 'letra';
      el.textContent = c.id;
      const quitar = this.e.etiquetar(el, () => new Vector3(c.x, 0.1, c.z + 4.5));
      this.limpiar.push(() => {
        this.e.escena.remove(o);
        quitar();
      });
      return { c, mat, el };
    });

    const elegir = (id: string) => {
      elegida = s.opciones.find((o) => o.id === id)!;
      this.ui.querySelectorAll<HTMLElement>('[data-op]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.op === id)));
      franjas.forEach((f) => {
        f.mat.opacity = f.c.id === id ? 0.85 : 0.18;
        f.el.classList.toggle('elegida', f.c.id === id);
      });
      this.ui.querySelector<HTMLButtonElement>('[data-ok]')!.disabled = false;
    };
    this.al('[data-op]', (b) => elegir(b.dataset.op!));
    if (carril) {
      this.e.tocarSuelo((p) => {
        const c = m.carriles!.find((k) => Math.abs(p.x - k.x) < k.ancho / 2 + 0.2 && Math.abs(p.z - k.z) < k.largo / 2 + 2);
        if (c) {
          S.toque();
          elegir(c.id);
        }
      });
      this.limpiar.push(() => this.e.tocarSuelo(null));
    }
    this.al('[data-repetir]', () => void this.situacion());
    this.al('[data-ok]', () => elegida && void this.responder(s, elegida));
    this.alSalir();
  }

  private async responder(s: Situacion, o: Opcion) {
    const m = mundo(s.escena);
    const bien = !o.infraccion;
    this.e.reposar(false);
    if (!(await this.ver(m.resultados[o.id], bien ? 'Así sí' : 'Tu decisión', bien ? 'bien' : 'mal'))) return;
    if (!bien) {
      const correcta = principal(s);
      this.e.reposar(false);
      if (!(await this.ver(m.resultados[correcta.id], 'Así sí', 'bien'))) return;
    }
    const antes = this.licencia.puntos;
    this.licencia = R.aplicar(this.licencia, infraccionDe(o));
    this.historial.push({ s, o });
    if (bien) S.acierto();
    else S.error();
    this.fundamento(s, o, antes);
  }

  private resumen(o: Opcion) {
    const i = infraccionDe(o);
    return i ? `${i.articulo}, ${GRAVEDAD[i.gravedad].toLowerCase()}` : 'Opción válida, sin infracción';
  }

  private tarjeta(i: Infraccion) {
    return `<article class="falta"><header><b>${esc(i.articulo)}</b><span class="g ${i.gravedad}">${GRAVEDAD[i.gravedad]}</span></header>
      <p>${esc(i.conducta)}.</p>
      <dl><dt>Licencia</dt><dd>${i.gravedad === 'muy-grave' ? 'Suspensión' : `−${pts(R.PUNTOS[i.gravedad])}`}</dd>
      <dt>Multa</dt><dd>${i.multa ?? 'Sin monto específico'}</dd></dl>
      ${i.multa ? '' : '<p class="nota">El catálogo no tiene una fila para esta conducta. Es leve por el art. 445.</p>'}
      <details><summary>Leer el texto del reglamento</summary>${i.citas.map(cita).join('')}</details></article>`;
  }

  private fundamento(s: Situacion, o: Opcion, antes: number) {
    const falta = infraccionDe(o);
    const bien = !falta;
    const perdidos = antes - this.licencia.puntos;
    const fin = R.suspendida(this.licencia) || this.indice === this.cola.length - 1;
    this.pantalla('hoja', `<section class="lectura">
      <header class="veredicto ${bien ? 'bien' : 'mal'}"><h1>${bien ? 'Correcto' : `Pierdes ${pts(perdidos)}`}</h1>${this.puntosHtml(antes)}</header>
      <p class="elegiste">Elegiste: <b>${esc(o.texto)}</b></p>
      <p>${esc(o.explicacion)}</p>
      ${s.aviso ? `<p class="nota">${esc(s.aviso)}</p>` : ''}
      ${falta ? `<h2>Infracción</h2>${this.tarjeta(falta)}` : ''}
      <h2>La regla</h2>
      ${bien ? '' : `<p>Lo correcto: <b>${esc(principal(s).texto)}</b></p>`}
      <details ${bien ? 'open' : ''}><summary>${esc(s.fundamento.map((c) => c.ref).join('; '))}</summary>${s.fundamento.map(cita).join('')}</details>
      <h2>Las otras opciones</h2>
      ${s.opciones.filter((x) => x !== o && (bien || x !== principal(s))).map((x) => `<details><summary>${esc(x.texto)}</summary>
        <p>${esc(x.explicacion)}</p><p class="nota">${esc(this.resumen(x))}</p></details>`).join('') || '<p>No hay más opciones en esta situación.</p>'}
      </section><footer class="pie"><button class="principal" data-sigue>${fin ? 'Ver resultado' : 'Siguiente'}</button></footer>`);
    this.al('[data-sigue]', () => {
      if (R.suspendida(this.licencia)) this.suspension();
      else if (++this.indice < this.cola.length) void this.situacion();
      else this.resultado();
    });
  }

  // ───────── finales ─────────

  private repaso() {
    const malas = this.historial.filter((h) => h.o.infraccion);
    return malas.length
      ? `<h2>Para repasar</h2>${malas.map(({ s, o }) => `<details><summary>${esc(s.titulo)}</summary><p>Elegiste: ${esc(o.texto)}</p><p>${esc(o.explicacion)}</p><p class="nota">${esc(this.resumen(o))}</p></details>`).join('')}`
      : '';
  }

  private resultado() {
    if (this.prueba) return this.finPrueba(this.prueba);
    const sig = R.siguienteNivel(this.nivel);
    if (sig && !this.g.abiertos.includes(sig)) {
      this.g.abiertos.push(sig);
      guardar(this.g);
    }
    const bien = this.historial.filter((h) => !h.o.infraccion).length;
    this.pantalla('hoja', `<section class="lectura"><header class="veredicto bien"><h1>Conservas tu licencia</h1>${this.puntosHtml()}</header>
      <p class="marcador"><b>${bien}</b> de ${this.historial.length} ${this.historial.length === 1 ? 'acierto' : 'aciertos'}</p>
      <p>Nivel ${NOMBRE_NIVEL[this.nivel][0].toLowerCase()}, criterio ${NOMBRE_CRITERIO[this.g.criterio][0].toLowerCase()}. ${sig ? `Ya puedes jugar el nivel ${NOMBRE_NIVEL[sig][0].toLowerCase()}, con 9 puntos otra vez.` : 'Terminaste los tres niveles del prototipo.'}</p>
      ${this.repaso()}</section>
      <footer class="pie">${sig ? `<button class="principal" data-sig>Ir a nivel ${NOMBRE_NIVEL[sig][0].toLowerCase()}</button>` : ''}
      <div class="par"><button class="${sig ? 'texto' : 'principal'}" data-otra>Repetir nivel</button><button class="texto" data-menu>Menú</button></div></footer>`);
    this.al('[data-sig]', () => this.mostrarLicencia(sig!));
    this.finales();
  }

  private suspension() {
    const meses = R.duracionSuspension(this.licencia.cometidas, this.g.muyGravePrevia);
    if (this.licencia.cometidas.some((i) => i.gravedad === 'muy-grave')) {
      this.g.muyGravePrevia = true;
      guardar(this.g);
    }
    this.pantalla('hoja', `<section class="lectura"><header class="veredicto mal"><h1>Licencia suspendida</h1>${this.puntosHtml()}</header>
      <p class="marcador"><b>${meses}</b></p><p>Es la duración que marca el art. 454 para las infracciones que cometiste.</p>${this.repaso()}</section>
      <footer class="pie"><button class="principal" data-otra>Reintentar</button><button class="texto" data-menu>Menú</button></footer>`);
    this.finales();
  }

  private finales() {
    this.al('[data-otra]', () => this.mostrarLicencia(this.nivel));
    this.al('[data-menu]', () => this.portada());
  }
}
