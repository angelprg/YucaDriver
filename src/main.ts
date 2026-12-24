import '@fontsource/poppins/latin-500.css';
import '@fontsource/poppins/latin-700.css';
import '@fontsource/poppins/latin-800.css';
import './ui/estilos.css';
import { Juego } from './ui/juego';

const $ = (id: string) => document.getElementById(id)!;

async function iniciar() {
  // Las señales se dibujan con la tipografía del juego.
  await Promise.all(['500', '700', '800'].map((p) => document.fonts.load(`${p} 20px Poppins`))).catch(() => {});
  try {
    const juego = new Juego($('lienzo') as HTMLCanvasElement, $('etiquetas'), $('ui'));
    juego.portada();
    if (import.meta.env.DEV) Object.assign(window, { juego });
  } catch (e) {
    console.error(e);
    $('ui').innerHTML = '<p class="cargando">Tu navegador no pudo iniciar los gráficos 3D. Activa WebGL o prueba con otro navegador.</p>';
  }
}
void iniciar();
