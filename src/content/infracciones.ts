import type { Infraccion } from './types';

export const INFRACCIONES: Record<string, Infraccion> = {
  '308-I': {
    articulo: 'Art. 308, fracción I',
    conducta: 'No respetar la luz roja del semáforo',
    gravedad: 'grave',
    multa: '16 a 18 UMA',
    citas: [
      {
        ref: 'Art. 308, fracción I',
        texto:
          'Frente a una indicación de luz roja, los conductores deberán detener la marcha en la línea del alto marcada sobre la superficie de rodamiento.',
        pagina: 128,
      },
    ],
  },
  '236-III': {
    articulo: 'Art. 236, fracción III',
    conducta: 'Exceder el límite de velocidad en una avenida con camellón',
    gravedad: 'grave',
    multa: '19 a 25 UMA',
    citas: [
      {
        ref: 'Art. 236, fracción III',
        texto:
          'Avenidas divididas por camellón: 60 kilómetros por hora máxima y 40 kilómetros por hora mínima;',
        pagina: 102,
      },
    ],
  },
  '231-I-III': {
    articulo: 'Art. 231, fracciones I y III',
    conducta: 'Salir a la derecha de la glorieta desde el carril izquierdo',
    gravedad: 'leve',
    multa: null,
    citas: [
      {
        ref: 'Art. 231, fracción I, inciso b (carril izquierdo)',
        texto:
          'Circular al derredor de la glorieta, para incorporarse a una calle transversal a la izquierda o continuar de frente.',
        pagina: 99,
      },
      {
        ref: 'Art. 231, fracción III, inciso b (carril derecho)',
        texto:
          'Circular al derredor de la glorieta, para incorporarse a una calle transversal a la derecha.',
        pagina: 100,
      },
    ],
  },
  '241': {
    articulo: 'Art. 241',
    conducta: 'No ceder el paso a un peatón',
    gravedad: 'grave',
    multa: '16 a 18 UMA',
    citas: [
      {
        ref: 'Art. 241',
        texto:
          'En intersecciones o zonas marcadas de paso peatonal y paso preferencial de ciclistas donde haya o no semáforos, señales o agentes que regulen el tránsito, los conductores tendrán la obligación de ceder el paso a los transeúntes y ciclistas que se encuentren en la superficie de rodamiento correspondiente al sentido de circulación de los vehículos.',
        pagina: 103,
      },
    ],
  },
  '251-I': {
    articulo: 'Art. 251, fracción I',
    conducta: 'Dar vuelta continua a la derecha desde otro carril',
    gravedad: 'leve',
    multa: null,
    citas: [
      {
        ref: 'Art. 251, fracción I',
        texto:
          'Circular por el carril derecho desde una cuadra o 50 metros, aproximadamente, antes de realizar la vuelta derecha continua;',
        pagina: 107,
      },
    ],
  },
};
