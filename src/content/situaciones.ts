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
        texto: 'Detenerme antes de la línea de alto',
        infracciones: [],
        explicacion: 'Con luz roja te detienes en la línea de alto y dejas libre el paso peatonal.',
      },
      {
        id: 'despacio',
        texto: 'Pasar despacio si no viene nadie',
        infracciones: ['308-I'],
        explicacion: 'La luz roja obliga a detenerse aunque el cruce parezca vacío. Ir despacio no cambia la regla.',
      },
      {
        id: 'acelerar',
        texto: 'Acelerar a 70 km/h y cruzar; el límite es 60',
        infracciones: ['308-I', '236-III'],
        explicacion: 'Son dos infracciones distintas: pasarte la luz roja y exceder el límite de la avenida. Cada una se sanciona por separado (art. 463).',
      },
      {
        id: 'paso',
        texto: 'Detenerme sobre el paso peatonal',
        infracciones: ['308-I'],
        explicacion: 'Sí te detuviste, pero después de la línea de alto. Invades el espacio de los peatones.',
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
        infracciones: ['231-I-III'],
        explicacion:
          'Desde el carril izquierdo puedes seguir girando, ir a la izquierda o de frente. Para salir a la derecha cruzas el camino de quien va en el carril derecho.',
      },
      {
        id: 'B',
        texto: 'Carril B, derecho',
        infracciones: [],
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
    titulo: 'Vuelta continua a la derecha',
    pregunta: 'Vas a dar vuelta a la derecha. El semáforo está en rojo y un peatón está cruzando. ¿Qué haces?',
    escena: 'vuelta',
    opciones: [
      {
        id: 'bien',
        texto: 'Detenerme, dejar pasar al peatón y girar desde el carril derecho',
        infracciones: [],
        explicacion:
          'La vuelta continua a la derecha se permite con luz roja, pero primero te detienes, observas a ambos lados y cedes el paso.',
      },
      {
        id: 'sin-alto',
        texto: 'Girar sin detenerme, cuando el peatón ya pasó',
        infracciones: ['308-I'],
        explicacion: 'La vuelta continua no elimina el alto: con luz roja debes detenerte antes de girar.',
      },
      {
        id: 'antes',
        texto: 'Detenerme y girar antes de que pase el peatón',
        infracciones: ['241'],
        explicacion: 'Hiciste el alto, pero le quitaste el paso al peatón, que tiene la prioridad.',
      },
      {
        id: 'central',
        texto: 'Detenerme, ceder el paso y girar desde el carril central',
        infracciones: ['251-I'],
        explicacion: 'Cediste bien el paso, pero la vuelta se hace desde el carril derecho. Desde el central le cierras el camino a otro vehículo.',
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
        ref: 'Art. 251, fracción III',
        texto:
          'En el caso de que existan peatones o vehículos, deberá respetar el derecho de preferencia de paso, según sea el caso, y',
        pagina: 107,
      },
    ],
  },
];
