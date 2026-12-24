import type { Situacion } from './types';
import { INFRACCIONES } from './infracciones';

export const SITUACIONES: Situacion[] = [
  {
    id: 'F01',
    nivel: 'facil',
    etiqueta: 'C',
    tipo: 'decision',
    titulo: 'Luz roja',
    pregunta: 'Quieres seguir de frente y el semáforo está en rojo. ¿Qué haces?',
    escena: 'semaforo',
    opciones: [
      {
        id: 'alto',
        texto: 'Detenerme antes de la línea y esperar el verde',
        infraccion: null,
        explicacion: 'Con luz roja te detienes en la línea de alto y esperas a que cambie.',
      },
      {
        id: 'despacio',
        texto: 'Pasar despacio si no viene nadie',
        infraccion: '308-I',
        explicacion: 'La luz roja obliga a detenerse aunque el cruce parezca vacío. Ir despacio no cambia la regla.',
      },
      {
        id: 'momento',
        texto: 'Detenerme un momento y seguir en rojo',
        infraccion: '308-I',
        explicacion: 'Un semáforo en rojo fijo no funciona como una señal de alto. Para seguir de frente debes esperar el verde.',
      },
      {
        id: 'linea',
        texto: 'Detenerme después de la línea de alto',
        infraccion: '308-I',
        explicacion: 'Te detuviste, pero demasiado tarde. El alto se hace en la línea marcada, no después.',
      },
    ],
    fundamento: INFRACCIONES['308-I'].citas,
  },
  {
    id: 'M01',
    nivel: 'medio',
    etiqueta: 'C',
    tipo: 'carril',
    titulo: 'Glorieta: salir a la derecha',
    pregunta: 'Vas a salir a la derecha en la glorieta. ¿Qué carril tomas?',
    escena: 'glorieta',
    opciones: [
      {
        id: 'A',
        texto: 'Carril A, izquierdo',
        infraccion: '231-I-III',
        explicacion:
          'Desde el carril izquierdo puedes seguir girando, ir a la izquierda o de frente. Para salir a la derecha cruzas el camino de quien va en el carril derecho.',
      },
      {
        id: 'B',
        texto: 'Carril B, derecho',
        infraccion: null,
        explicacion: 'Desde el carril derecho puedes salir a la derecha o continuar de frente sin cruzarte con nadie.',
      },
    ],
    fundamento: [
      {
        ref: 'Art. 231, fracción III, inciso b (carril derecho)',
        texto:
          'Circular al derredor de la glorieta, para incorporarse a una calle transversal a la derecha.',
        pagina: 100,
      },
    ],
  },
  {
    id: 'D04',
    nivel: 'dificil',
    etiqueta: 'C',
    tipo: 'decision',
    titulo: 'Vuelta a la derecha en rojo',
    pregunta: 'Quieres dar vuelta a la derecha y el semáforo está en rojo. ¿Qué haces?',
    escena: 'vuelta',
    opciones: [
      {
        id: 'bien',
        texto: 'Detenerme, observar a ambos lados y girar',
        infraccion: null,
        explicacion: 'La vuelta continua a la derecha se permite con luz roja, pero primero te detienes y observas a ambos lados.',
      },
      {
        id: 'esperar',
        texto: 'Está en rojo, así que espero el verde para dar vuelta',
        infraccion: null,
        tambienValida: true,
        explicacion:
          'Esperar el verde no es infracción: la vuelta continua en rojo está permitida, pero no es obligatoria. También podrías detenerte, observar a ambos lados y girar.',
      },
      {
        id: 'sin-alto',
        texto: 'Girar sin detenerme, porque la vuelta es continua',
        infraccion: '308-I',
        explicacion: '“Continua” no significa sin alto. Con luz roja debes detenerte antes de girar.',
      },
      {
        id: 'seguir',
        texto: 'Girar detrás del otro auto, que ya hizo el alto',
        infraccion: '308-I',
        explicacion: 'El alto del auto de adelante no cuenta por ti. Cada conductor debe hacer el suyo.',
      },
    ],
    fundamento: [
      {
        ref: 'Art. 251, fracción II',
        texto:
          'Al llegar a la intersección, si el semáforo marca luz roja deberá detenerse y observar a ambos lados para ver si no existen peatones o vehículos que estén cruzando en ese momento, antes de proceder a dar la vuelta;',
        pagina: 107,
      },
      {
        ref: 'Art. 251, párrafo posterior a la fracción IV',
        texto:
          'La vuelta continua a la derecha con precaución, en cruceros con semáforo en luz roja no es obligatoria,',
        pagina: 108,
      },
    ],
  },
];
