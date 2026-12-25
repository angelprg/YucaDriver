import { MAS_INFRACCIONES } from './mas-infracciones';
import type { Infraccion } from './types';

export const INFRACCIONES: Record<string, Infraccion> = {
  ...MAS_INFRACCIONES,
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
  '231-III': {
    articulo: 'Art. 231, fracción III',
    conducta: 'Dar vuelta a la izquierda en la glorieta desde el carril derecho',
    gravedad: 'leve',
    multa: null,
    citas: [
      {
        ref: 'Art. 231, fracción III, inciso a (carril derecho)',
        texto: 'Circular al derredor de la glorieta continuando de frente, y',
        pagina: 100,
      },
      {
        ref: 'Art. 231, fracción III, inciso b (carril derecho)',
        texto:
          'Circular al derredor de la glorieta, para incorporarse a una calle transversal a la derecha.',
        pagina: 100,
      },
    ],
  },
  '251-espera': {
    articulo: 'Art. 251, párrafo posterior a la fracción IV',
    conducta: 'No esperar el verde detrás de un vehículo que va de frente',
    gravedad: 'leve',
    multa: null,
    citas: [
      {
        ref: 'Art. 251, párrafo posterior a la fracción IV',
        texto:
          'si el conductor que transita adelante pretende continuar de frente, los conductores que le sigan en ese carril para dar vuelta a la derecha, deberán esperar a que el semáforo marque luz verde.',
        pagina: 108,
      },
    ],
  },
  '241': {
    articulo: 'Art. 241',
    conducta: 'No ceder el paso a peatones o ciclistas en su cruce',
    gravedad: 'grave',
    multa: '16 a 18 UMA',
    citas: [
      {
        ref: 'Art. 241',
        texto:
          'los conductores tendrán la obligación de ceder el paso a los transeúntes y ciclistas que se encuentren en la superficie de rodamiento correspondiente al sentido de circulación de los vehículos.',
        pagina: 103,
      },
    ],
  },
  '197-I': {
    articulo: 'Art. 197, fracción I',
    conducta: 'Usar el celular al conducir sin manos libres',
    gravedad: 'grave',
    multa: '19 a 25 UMA',
    citas: [
      {
        ref: 'Art. 197, fracción I (prohibiciones)',
        texto:
          'Utilizar durante la conducción dispositivos de telefonía móvil y cualquier otro medio o sistema de comunicación, excepto cuando el desarrollo de la comunicación tenga lugar a través de un dispositivo de manos libres.',
        pagina: 88,
      },
    ],
  },
  '204-I': {
    articulo: 'Art. 204, fracción I',
    conducta: 'Circular sin que todos usen el cinturón de seguridad',
    gravedad: 'grave',
    multa: '16 a 18 UMA',
    citas: [
      {
        ref: 'Art. 204, fracción I',
        texto:
          'Usar el cinturón de seguridad en los vehículos que cuenten con dicho dispositivo;',
        pagina: 92,
      },
    ],
  },
  '176-III': {
    articulo: 'Art. 176, fracción III',
    conducta: 'No hacer alto total para ceder el paso a escolares',
    gravedad: 'grave',
    multa: '16 a 18 UMA',
    citas: [
      {
        ref: 'Art. 176, fracción III',
        texto:
          'Ceder el paso a las niñas, niños y adolescentes, efectuando alto total;',
        pagina: 80,
      },
    ],
  },
  '236-VI': {
    articulo: 'Art. 236, fracción VI',
    conducta: 'Exceder la velocidad máxima en zona escolar',
    gravedad: 'grave',
    multa: '19 a 25 UMA',
    citas: [
      {
        ref: 'Art. 236, fracción VI',
        texto:
          'Zonas escolares, de hospitales, templos y frente a centros de reunión debidamente indicados: 20 kilómetros por hora máximo.',
        pagina: 102,
      },
    ],
  },
  '236-VI-30': {
    articulo: 'Art. 236, fracción VI y antepenúltimo párrafo',
    conducta: 'Exceder por más de 30% la velocidad máxima en zona escolar',
    gravedad: 'muy-grave',
    multa: '90 a 100 UMA',
    citas: [
      {
        ref: 'Art. 236, fracción VI',
        texto:
          'Zonas escolares, de hospitales, templos y frente a centros de reunión debidamente indicados: 20 kilómetros por hora máximo.',
        pagina: 102,
      },
      {
        ref: 'Art. 236, antepenúltimo párrafo',
        texto:
          'Cuando los conductores superen en un 30 por ciento las velocidades máximas autorizadas en este Reglamento o a través de los Dispositivos para el Control del Tránsito y la Vialidad, la sanción será considerada Muy grave.',
        pagina: 102,
      },
    ],
  },
  '236-III': {
    articulo: 'Art. 236, fracción III',
    conducta: 'Exceder la velocidad máxima en avenida con camellón',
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
  '236-III-30': {
    articulo: 'Art. 236, fracción III y antepenúltimo párrafo',
    conducta: 'Exceder por más de 30% la velocidad máxima en avenida con camellón',
    gravedad: 'muy-grave',
    multa: '90 a 100 UMA',
    citas: [
      {
        ref: 'Art. 236, fracción III',
        texto:
          'Avenidas divididas por camellón: 60 kilómetros por hora máxima y 40 kilómetros por hora mínima;',
        pagina: 102,
      },
      {
        ref: 'Art. 236, antepenúltimo párrafo',
        texto:
          'Cuando los conductores superen en un 30 por ciento las velocidades máximas autorizadas en este Reglamento o a través de los Dispositivos para el Control del Tránsito y la Vialidad, la sanción será considerada Muy grave.',
        pagina: 102,
      },
    ],
  },
  '236-II': {
    articulo: 'Art. 236, fracción II',
    conducta: 'Circular por debajo de la velocidad mínima del carril',
    gravedad: 'grave',
    multa: '19 a 25 UMA',
    citas: [
      {
        ref: 'Art. 236, fracción II, inciso a',
        texto:
          'Velocidad máxima, 90 kilómetros por hora y mínima, 70 kilómetros por hora, en el carril central;',
        pagina: 101,
      },
      {
        ref: 'Art. 236, fracción II, inciso b',
        texto:
          'Velocidad máxima, 90 kilómetros por hora y mínima, 70 kilómetros por hora, en el carril izquierdo',
        pagina: 101,
      },
    ],
  },
  '242-I': {
    articulo: 'Art. 242, fracción I',
    conducta: 'No detenerse por completo ante la señal de alto',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      {
        ref: 'Art. 242, fracción I',
        texto:
          'En las esquinas o lugares donde exista señal gráfica de alto, los conductores deberán detener completamente sus vehículos, sin rebasar las aceras, las zonas de seguridad, la infraestructura ciclista o, en su caso, las líneas de los edificios;',
        pagina: 104,
      },
    ],
  },
  '242-III': {
    articulo: 'Art. 242, fracción III',
    conducta: 'No ceder el paso a quien se aproxima por la derecha',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      {
        ref: 'Art. 242, fracción III',
        texto:
          'Cuando dos vehículos se acerquen simultáneamente a una intersección sin señalamiento, procedentes de vías diferentes y de igual dimensión, el Conductor que mire al otro aproximarse por su lado derecho deberá cederle el paso;',
        pagina: 104,
      },
    ],
  },
  '326': {
    articulo: 'Art. 326',
    conducta: 'Negarse a la prueba para detectar alcohol',
    gravedad: 'muy-grave',
    multa: '90 a 100 UMA',
    citas: [
      {
        ref: 'Art. 326',
        texto:
          'Todos los conductores estarán obligados acceder a la aplicación de las pruebas que se establezcan para detectar posibles intoxicaciones derivadas del consumo de alcohol y de drogas, psicotrópicos, estupefacientes u otras sustancias análogas.',
        pagina: 145,
      },
    ],
  },
  '265-VII': {
    articulo: 'Art. 265, fracción VII',
    conducta: 'Estacionarse junto a una guarnición amarilla o roja',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      {
        ref: 'Art. 265, primer párrafo',
        texto:
          'Se prohíbe estacionar un Vehículo en la Vía Pública, en los siguientes lugares:',
        pagina: 113,
      },
      {
        ref: 'Art. 265, fracción VII',
        texto:
          'Al lado de guarniciones pintadas de color amarillo o rojo;',
        pagina: 114,
      },
    ],
  },
  '265-I': {
    articulo: 'Art. 265, fracción I',
    conducta: 'Estacionarse a menos de 15 metros de una intersección',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      {
        ref: 'Art. 265, primer párrafo',
        texto:
          'Se prohíbe estacionar un Vehículo en la Vía Pública, en los siguientes lugares:',
        pagina: 113,
      },
      {
        ref: 'Art. 265, fracción I',
        texto:
          'A menos de 15 metros de una intersección.',
        pagina: 113,
      },
    ],
  },
  '287': {
    articulo: 'Art. 287',
    conducta: 'No ceder el paso a un vehículo de emergencia',
    gravedad: 'grave',
    multa: '19 a 25 UMA',
    citas: [
      {
        ref: 'Art. 287',
        texto:
          'deberán disminuir la velocidad y ceder el paso al de emergencia, así como ocupar una posición paralela, lo más cercana posible al extremo del carril derecho o a la acera, y fuera de la intersección;',
        pagina: 121,
      },
    ],
  },
  '251-I': {
    articulo: 'Art. 251, fracción I',
    conducta: 'Dar vuelta continua a la derecha sin circular antes por el carril derecho',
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
  '399-II': {
    articulo: 'Art. 399, fracción II',
    conducta: 'Abandonar a una persona lesionada en un accidente',
    gravedad: 'muy-grave',
    multa: '90 a 100 UMA',
    citas: [
      {
        ref: 'Art. 399, fracción I',
        texto:
          'Permanecer en el lugar del accidente para prestar o facilitar la asistencia a los lesionados, y procurar que se avise al personal de auxilio y a la autoridad competente para que tomen conocimiento de los hechos;',
        pagina: 178,
      },
      {
        ref: 'Art. 399, fracción II',
        texto:
          'la conducta del conductor será considerada como abandono de victima y/o fuga;',
        pagina: 179,
      },
    ],
  },
  '219': {
    articulo: 'Art. 219',
    conducta: 'Avanzar sin espacio para dejar libre la intersección',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      {
        ref: 'Art. 219',
        texto:
          'Aun cuando los Dispositivos para el Control del Tránsito y la Vialidad lo permitan, se prohíbe a los conductores continuar la marcha, sí adelante no hay espacio suficiente para que su Vehículo deje libre la intersección.',
        pagina: 97,
      },
    ],
  },
  '306-I': {
    articulo: 'Art. 306, fracción I',
    conducta: 'No obedecer la señal de alto del agente',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      {
        ref: 'Art. 306, fracción I',
        texto:
          'Alto: cuando el frente o la espalda del Agente se encuentre dirigida hacia los vehículos de alguna vía, los conductores deberán detener la marcha en la línea de alto marcada sobre el pavimento;',
        pagina: 126,
      },
    ],
  },
  '324-I': {
    articulo: 'Art. 324, fracción I',
    conducta: 'Rebasar donde hay raya continua',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      {
        ref: 'Art. 324, fracción I, inciso b (rayas continuas)',
        texto:
          'Cuando se utilizan éstas como división de carriles de circulación contraria, indican una prohibición de rebasar.',
        pagina: 142,
      },
    ],
  },
  '218-II': {
    articulo: 'Art. 218, fracción II',
    conducta: 'Adelantar a un ciclista a menos de metro y medio',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      {
        ref: 'Art. 218, fracción II',
        texto:
          'Preservar una distancia de seguridad al adelantar vehículos menores o menores motorizados, principalmente bicicletas o motocicletas, que será de, por lo menos, metro y medio.',
        pagina: 97,
      },
    ],
  },
  '243': {
    articulo: 'Art. 243',
    conducta: 'No ceder el paso a los vehículos de frente al dar vuelta a la izquierda',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      {
        ref: 'Art. 243',
        texto:
          'El Conductor de un Vehículo que pretenda cambiar de dirección a la izquierda en vía de doble sentido de circulación, estará obligado a ceder el paso a los vehículos que circulen de frente.',
        pagina: 104,
      },
    ],
  },
  '223': {
    articulo: 'Art. 223',
    conducta: 'No hacer alto a cinco metros o más del riel',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      {
        ref: 'Art. 223',
        texto:
          'El conductor que se aproxime a un crucero de ferrocarril, deberá hacer alto a una distancia mínima de cinco metros del riel más cercano,',
        pagina: 97,
      },
    ],
  },
  '250-II': {
    articulo: 'Art. 250, fracción II, inciso b',
    conducta: 'Dar vuelta a la izquierda sin tomar el carril izquierdo',
    gravedad: 'leve',
    multa: null,
    citas: [
      {
        ref: 'Art. 250, fracción II, inciso b',
        texto:
          'En vías con circulación en un sólo sentido, tanto el movimiento para colocarse en posición como el cambio de dirección, se harán tomando el extremo del carril izquierdo adyacente a la acera o a la orilla de la vía,',
        pagina: 107,
      },
    ],
  },
  '257-XIII': {
    articulo: 'Art. 257, fracción XIII',
    conducta: 'Adelantar a un transporte escolar con las luces de advertencia encendidas',
    gravedad: 'leve',
    multa: '13 a 15 UMA',
    citas: [
      {
        ref: 'Art. 257, primer párrafo',
        texto:
          'Se prohíbe adelantar a vehículos:',
        pagina: 110,
      },
      {
        ref: 'Art. 257, fracción XIII',
        texto:
          'De transporte escolar que haya encendido sus luces de advertencia para bajar o subir escolares;',
        pagina: 111,
      },
    ],
  },
  '262-I': {
    articulo: 'Art. 262, fracción I',
    conducta: 'Colocar mal los dispositivos de advertencia por avería',
    gravedad: 'leve',
    multa: '13 a 15 UMA',
    citas: [
      {
        ref: 'Art. 262, fracción I',
        texto:
          'Si la vía es de un solo sentido, se colocarán tres dispositivos a 150, 100 y 50 metros hacia atrás del vehículo, en el centro del carril que aquél ocupa;',
        pagina: 112,
      },
    ],
  },
  '308-III': {
    articulo: 'Art. 308, fracción III',
    conducta: 'No detenerse en la línea ante el rojo intermitente',
    gravedad: 'leve',
    multa: null,
    citas: [
      {
        ref: 'Art. 308, fracción III',
        texto:
          'Cuando una lente de color rojo de un semáforo emita destellos intermitentes, los conductores de los vehículos deberán detener la marcha en la línea de alto, marcada sobre la superficie de rodamiento;',
        pagina: 128,
      },
      {
        ref: 'Art. 308, fracción III',
        texto:
          'podrán reanudar su marcha una vez que se hayan cerciorado de que no ponen en peligro a terceros;',
        pagina: 128,
      },
    ],
  },
  '221': {
    articulo: 'Art. 221',
    conducta: 'Retroceder en una vía de circulación continua',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      {
        ref: 'Art. 221',
        texto:
          'En vías de circulación continua o intersecciones, podrá retroceder únicamente cuando exista una obstrucción o causa de fuerza mayor que le impida continuar la marcha.',
        pagina: 97,
      },
    ],
  },
  '274-I': {
    articulo: 'Art. 274, fracción I, inciso c',
    conducta: 'No cambiar a luz baja ante un vehículo de frente',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      {
        ref: 'Art. 274, fracción I, inciso c',
        texto:
          'La luz alta deberá ser sustituida por la luz baja tan pronto como se aproxime un Vehículo en sentido opuesto, para evitar deslumbramiento, y',
        pagina: 117,
      },
    ],
  },
  '331-I': {
    articulo: 'Art. 331, fracción I',
    conducta: 'Conducir con una tasa de alcohol de 0.060 a 0.079',
    gravedad: 'grave',
    multa: '19 a 25 UMA',
    citas: [
      {
        ref: 'Art. 331, fracción I',
        texto:
          'Si el resultado de las pruebas practicadas arrojan una tasa de alcohol en la sangre (BAC) entre 0.060 y 0.079 miligramos por 100 mililitros',
        pagina: 147,
      },
    ],
  },
  '195': {
    articulo: 'Art. 195',
    conducta: 'Conducir sin el cuidado debido',
    gravedad: 'grave',
    multa: '16 a 18 UMA',
    citas: [
      {
        ref: 'Art. 195',
        texto:
          'Está prohibido conducir sin el cuidado debido o de manera imprudente.',
        pagina: 87,
      },
      {
        ref: 'Art. 195',
        texto:
          'La conducción sin cuidado y la conducción imprudente se sancionarán como infracciones graves, de acuerdo con lo dispuesto en este Reglamento.',
        pagina: 87,
      },
      {
        ref: 'Art. 237',
        texto:
          'los conductores deberán limitar la velocidad de sus vehículos tomando en cuenta sus condiciones físicas y psíquicas,',
        pagina: 102,
      },
    ],
  },
  '247-IV': {
    articulo: 'Art. 247, fracción IV',
    conducta: 'No ceder el paso a quien circula por la vía transversal',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      {
        ref: 'Art. 247, fracción IV',
        texto:
          'Los conductores que transiten sobre las calles que rematan en intersecciones “T” (ciegas) estarán obligados a cederles el paso a los que transiten en la vía transversal, y',
        pagina: 105,
      },
    ],
  },
  '227': {
    articulo: 'Art. 227',
    conducta: 'Rodear un obstáculo sin ceder el paso a quien viene de frente',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      {
        ref: 'Art. 227',
        texto:
          'En caso de que los conductores se encuentren con un obstáculo y fuere necesario transitar por la izquierda, lo harán cediendo el paso a los vehículos que se acerquen en sentido opuesto por la parte no obstruida.',
        pagina: 99,
      },
    ],
  },
};
