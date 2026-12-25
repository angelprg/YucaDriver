import { MAS } from './mas';
import { RESTO } from './resto';
import type { Situacion } from './types';
import { INFRACCIONES } from './infracciones';

export const SITUACIONES: Situacion[] = [
  ...RESTO,
  ...MAS,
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
    id: 'M02',
    nivel: 'medio',
    etiqueta: 'C',
    tipo: 'carril',
    titulo: 'Glorieta: vuelta a la izquierda',
    pregunta: 'Vas a dar vuelta a la izquierda en la glorieta. ¿Qué carril tomas?',
    escena: 'glorieta-izquierda',
    opciones: [
      {
        id: 'A',
        texto: 'Carril A, izquierdo',
        infraccion: null,
        explicacion: 'El carril izquierdo es el que permite rodear la glorieta para salir a la izquierda.',
      },
      {
        id: 'B',
        texto: 'Carril B, derecho',
        infraccion: '231-III',
        explicacion:
          'Desde el carril derecho solo puedes salir a la derecha o continuar de frente. Si sigues girando, cruzas el camino de quien sale de frente desde el carril izquierdo.',
      },
    ],
    fundamento: [
      {
        ref: 'Art. 231, fracción I, inciso b (carril izquierdo)',
        texto:
          'Circular al derredor de la glorieta, para incorporarse a una calle transversal a la izquierda o continuar de frente.',
        pagina: 99,
      },
    ],
  },
  {
    id: 'M13',
    nivel: 'medio',
    etiqueta: 'C',
    tipo: 'carril',
    titulo: 'Glorieta: seguir de frente',
    pregunta: 'Vas a seguir de frente en la glorieta. ¿Qué carril tomas?',
    escena: 'glorieta-frente',
    opciones: [
      {
        id: 'A',
        texto: 'Carril A, izquierdo',
        infraccion: null,
        explicacion: 'Para seguir de frente sirven los dos carriles. Lo importante es mantenerte en el tuyo hasta salir.',
      },
      {
        id: 'B',
        texto: 'Carril B, derecho',
        infraccion: null,
        tambienValida: true,
        explicacion: 'Para seguir de frente sirven los dos carriles. Lo importante es mantenerte en el tuyo hasta salir.',
      },
    ],
    fundamento: [
      {
        ref: 'Art. 231, fracción I, inciso b (carril izquierdo)',
        texto:
          'Circular al derredor de la glorieta, para incorporarse a una calle transversal a la izquierda o continuar de frente.',
        pagina: 99,
      },
      {
        ref: 'Art. 231, fracción III, inciso a (carril derecho)',
        texto: 'Circular al derredor de la glorieta continuando de frente, y',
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
    pregunta: 'Quieres dar vuelta a la derecha. Hay letrero de vuelta continua y el semáforo está en rojo. ¿Qué haces?',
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
  {
    id: 'D13',
    nivel: 'dificil',
    etiqueta: 'C',
    tipo: 'decision',
    titulo: 'Auto adelante en rojo',
    pregunta: 'Hay vuelta continua a la derecha y quieres girar en rojo, pero el auto de adelante va de frente. ¿Qué haces?',
    escena: 'vuelta-ocupada',
    opciones: [
      {
        id: 'esperar',
        texto: 'Esperar detrás de él hasta que cambie a verde',
        infraccion: null,
        explicacion: 'Quien va de frente debe esperar el verde, y tú, que vas detrás en ese carril, también.',
      },
      {
        id: 'continua',
        texto: 'Rodearlo y girar, porque la vuelta es continua',
        infraccion: '251-espera',
        explicacion: 'La vuelta continua no te autoriza a rodear al auto de adelante. Si él va de frente, debes esperar el verde.',
      },
      {
        id: 'nadie',
        texto: 'Rodearlo y girar solo si no viene nadie',
        infraccion: '251-espera',
        explicacion: 'Que el cruce esté libre no cambia la regla: detrás de un auto que va de frente se espera el verde.',
      },
      {
        id: 'segundos',
        texto: 'Esperar unos segundos y rodearlo si no avanza',
        infraccion: '251-espera',
        explicacion: 'La espera termina cuando el semáforo cambia a verde, no después de unos segundos.',
      },
    ],
    fundamento: [
      {
        ref: 'Art. 251, párrafo posterior a la fracción IV',
        texto:
          'si el conductor que transita adelante pretende continuar de frente, los conductores que le sigan en ese carril para dar vuelta a la derecha, deberán esperar a que el semáforo marque luz verde.',
        pagina: 108,
      },
    ],
  },
];
