import '@fontsource/jersey-15/latin-400.css';
import '@fontsource/vt323/latin-400.css';
import '@fontsource/poppins/latin-500.css';
import '@fontsource/poppins/latin-700.css';
import '@fontsource/poppins/latin-800.css';
import './ui/estilos.css';
import './ui/pixel.css';
import type { Estilo } from './engine/escenario';
import { ambiente } from './scenes/calles';
import { Juego } from './ui/juego';

const $ = (id: string) => document.getElementById(id)!;
const VERSIONES: { estilo: Estilo; letra: string }[] = [{ estilo: '3d', letra: 'A' }, { estilo: 'pixel', letra: 'B' }];

async function iniciar() {
  const fuentes = ['500 20px Poppins', '700 20px Poppins', '800 20px Poppins', '20px "Jersey 15"', '20px VT323'];
  await Promise.all(fuentes.map((f) => document.fonts.load(f))).catch(() => {});
  ambiente.yucateco = true;
  const ui = $('ui');
  let juego: Juego;
  let fotos: string[];
  try {
    juego = new Juego($('lienzo') as HTMLCanvasElement, $('etiquetas'), ui);
    fotos = VERSIONES.map((v) => juego.retrato('glorieta', v.estilo));
  } catch (e) {
    console.error(e);
    ui.innerHTML = '<p class="cargando">Tu navegador no pudo iniciar los gráficos 3D. Activa WebGL o prueba con otro navegador.</p>';
    return;
  }
  // El orden cambia al azar para que la primera posición no favorezca a una versión.
  const orden = Math.random() < 0.5 ? [0, 1] : [1, 0];

  const elegir = () => {
    juego.estilo('3d');
    ui.className = 'comparar';
    ui.innerHTML = `<h1>¿Cuál abrirías primero?</h1><div class="versiones">${orden.map((i) =>
      `<button class="version v${VERSIONES[i].letra}" data-v="${i}"><img src="${fotos[i]}" alt="Glorieta yucateca vista desde arriba, versión ${VERSIONES[i].letra}"><b>Versión ${VERSIONES[i].letra}</b></button>`).join('')}</div>
      <p>Mismas preguntas y misma glorieta. Solo cambia el estilo.</p>`;
    ui.querySelectorAll<HTMLElement>('[data-v]').forEach((b) => b.addEventListener('click', () => jugar(Number(b.dataset.v))));
  };
  const jugar = (i: number) => {
    juego.estilo(VERSIONES[i].estilo);
    juego.probar({ ids: ['M01', 'M13', 'M02'], otra: () => jugar(1 - i), salir: elegir });
  };
  elegir();
  if (import.meta.env.DEV) Object.assign(window, { juego });
}
void iniciar();
