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
};
