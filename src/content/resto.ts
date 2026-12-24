import { INFRACCIONES } from './infracciones';
import type { Cita, Etiqueta, Nivel, Situacion } from './types';

type Op = [id: string, texto: string, infraccion: string | null, explicacion: string];
interface Ficha {
  tipo?: Situacion['tipo'];
  titulo: string;
  pregunta: string;
  opciones: Op[];
  /** Por omisión, las citas de la infracción que evalúa la pregunta. */
  fundamento?: Cita[];
  aviso?: string;
}

const NIVEL: Record<string, Nivel> = { F: 'facil', M: 'medio', D: 'dificil' };

/** La escena se llama igual que la situación. */
function ficha(id: string, etiqueta: Etiqueta, f: Ficha): Situacion {
  const falta = f.opciones.find((o) => o[2])![2]!;
  return {
    id,
    nivel: NIVEL[id[0]],
    etiqueta,
    tipo: f.tipo ?? 'decision',
    titulo: f.titulo,
    pregunta: f.pregunta,
    escena: id,
    opciones: f.opciones.map(([i, texto, infraccion, explicacion]) => ({ id: i, texto, infraccion, explicacion })),
    fundamento: f.fundamento ?? INFRACCIONES[falta].citas,
    ...(f.aviso ? { aviso: f.aviso } : {}),
  };
}

const AVISO_30 =
  'Criterio aplicado: el art. 446 incluye este exceso entre las graves, pero el art. 236, el 447 y el catálogo de multas lo tratan como muy grave cuando pasa de 30%. Aquí manda el catálogo.';

export const RESTO: Situacion[] = [
  // ───────── Fácil ─────────
  ficha('F02', 'C', {
    titulo: 'Peatón en el paso',
    pregunta: 'Una persona ya cruza por el paso marcado, frente a tu carril. ¿Qué haces?',
    opciones: [
      ['ceder', 'Detenerme y dejar que termine de cruzar', null, 'La persona ya está en tu lado de la calle, así que debes cederle el paso.'],
      ['antes', 'Pasar rápido, antes de que llegue frente a mí', '241', 'Ganarle el paso es no cederlo. Debes detenerte.'],
      ['reducir', 'Bajar la velocidad y pasar frente a ella', '241', 'Ir despacio no basta: ceder el paso es dejar que cruce primero.'],
      ['avanzar', 'Avanzar poco a poco para que se detenga', '241', 'Obligarla a detenerse es lo contrario de cederle el paso.'],
    ],
  }),
  ficha('F03', 'C', {
    titulo: 'Suena el celular',
    pregunta: 'Vas manejando y suena tu celular. ¿Qué haces?',
    opciones: [
      ['manos', 'No tocarlo, o contestar solo con manos libres', null, 'El reglamento solo permite comunicarte al conducir mediante manos libres.'],
      ['contestar', 'Contestar con el celular en la mano', '197-I', 'Tener el celular en la mano está prohibido aunque la llamada sea corta.'],
      ['mensaje', 'Escribir un mensaje rápido', '197-I', 'Escribir es usar el celular al conducir, y además te hace quitar la vista de la calle.'],
      ['audio', 'Grabar un audio con el celular en la mano', '197-I', 'Un audio también es usar el celular. Solo se permite con manos libres.'],
    ],
  }),
  ficha('F04', 'C', {
    titulo: 'Antes de arrancar',
    pregunta: 'Vas a arrancar con tres pasajeros. ¿Quiénes deben llevar puesto el cinturón?',
    opciones: [
      ['todos', 'Los cuatro, también los de atrás', null, 'La obligación es para conductores y pasajeros, sin importar el asiento.'],
      ['yo', 'Solo yo, porque conduzco', '204-I', 'Tus pasajeros también deben usarlo.'],
      ['adelante', 'Solo los dos de adelante', '204-I', 'Quienes viajan atrás también deben usarlo si el auto tiene cinturones.'],
      ['nadie', 'Nadie, porque el trayecto es corto', '204-I', 'La regla no hace excepción por la distancia.'],
    ],
  }),
  ficha('F05', 'C', {
    titulo: 'Salida de la escuela',
    pregunta: 'Niñas y niños cruzan frente a la escuela. ¿Qué haces?',
    opciones: [
      ['alto', 'Hacer alto total y dejar que crucen', null, 'Frente a una escuela debes ceder el paso con el auto totalmente detenido.'],
      ['reducir', 'Bajar la velocidad sin detenerme', '176-III', 'El reglamento pide alto total, no solo ir despacio.'],
      ['antes', 'Pasar antes de que lleguen a mi carril', '176-III', 'Debes detenerte y dejar que crucen primero.'],
      ['poco', 'Avanzar poco a poco entre ellos', '176-III', 'Avanzar entre ellos no es alto total ni cederles el paso.'],
    ],
  }),
  ficha('F06', 'G', {
    titulo: 'Zona escolar',
    pregunta: 'Entras a una zona escolar señalizada. ¿A qué velocidad circulas?',
    opciones: [
      ['v20', '20 km/h', null, 'Es la velocidad máxima en zonas escolares.'],
      ['v24', '24 km/h', '236-VI', 'Rebasas el máximo de 20 km/h en 20%. Es infracción grave.'],
      ['v40', '40 km/h', '236-VI-30', 'Vas al doble del máximo de 20 km/h. Pasar de 30% es infracción muy grave.'],
      ['v60', '60 km/h', '236-VI-30', 'Vas al triple del máximo de 20 km/h. Pasar de 30% es infracción muy grave.'],
    ],
    aviso: AVISO_30,
  }),
  ficha('F07', 'C', {
    titulo: 'Señal de alto',
    pregunta: 'Llegas a una esquina con señal de alto y no ves a nadie. ¿Qué haces?',
    opciones: [
      ['alto', 'Detenerme por completo antes del cruce', null, 'La señal obliga a detener totalmente el auto sin rebasar la acera.'],
      ['reducir', 'Bajar la velocidad y seguir', '242-I', 'Reducir no es detenerse por completo.'],
      ['nadie', 'Seguir, porque no viene nadie', '242-I', 'La señal obliga a detenerte aunque la calle esté vacía.'],
      ['dentro', 'Detenerme ya dentro del cruce, para ver mejor', '242-I', 'El alto se hace antes, sin rebasar la acera ni la línea de los edificios.'],
    ],
  }),
  ficha('F08', 'C', {
    titulo: 'Punto de revisión',
    pregunta: 'En un punto de revisión, el agente te pide hacer la prueba de alcohol. ¿Qué haces?',
    opciones: [
      ['acceder', 'Hacer la prueba', null, 'Todos los conductores están obligados a aceptar estas pruebas.'],
      ['negarme', 'Negarme, porque no he bebido', '326', 'La obligación es para todos, hayan bebido o no.'],
      ['pasajero', 'Pedir que la haga mi pasajero', '326', 'La prueba es para quien conduce. Ofrecer a otra persona equivale a negarte.'],
      ['irme', 'Retirarme sin hacerla', '326', 'Irte es negarte a la prueba.'],
    ],
  }),
  ficha('F09', 'C', {
    tipo: 'lugar',
    titulo: 'Dónde estacionarte',
    pregunta: 'Mira el color de la guarnición. ¿En qué lugar puedes estacionarte?',
    opciones: [
      ['A', 'Lugar A, sin pintura', null, 'Es el único lugar que no tiene la guarnición amarilla ni roja.'],
      ['B', 'Lugar B, guarnición amarilla', '265-VII', 'El amarillo en la guarnición prohíbe estacionarse.'],
      ['C', 'Lugar C, guarnición roja', '265-VII', 'El rojo en la guarnición prohíbe estacionarse.'],
      ['D', 'Lugar D, mitad amarilla', '265-VII', 'Parte de tu auto queda junto a la guarnición amarilla.'],
    ],
  }),
  ficha('F10', 'C', {
    titulo: 'Ambulancia detrás',
    pregunta: 'Detrás de ti viene una ambulancia con sirena y torreta encendidas. ¿Qué haces?',
    opciones: [
      ['orillar', 'Reducir y orillarme a la derecha, fuera del cruce', null, 'Así le dejas libre el paso sin obstruir la intersección.'],
      ['mantener', 'Seguir en mi carril a la misma velocidad', '287', 'Debes bajar la velocidad y hacerte a la derecha para que pase.'],
      ['acelerar', 'Acelerar para ir delante de ella', '287', 'El reglamento pide disminuir la velocidad y ceder el paso, no abrirle camino.'],
      ['dentro', 'Detenerme donde esté, aunque sea en el cruce', '287', 'Debes orillarte fuera de la intersección. Dentro le estorbas.'],
    ],
  }),
  ficha('F11', 'C', {
    tipo: 'carril',
    titulo: 'Carril para vuelta continua',
    pregunta: 'En el siguiente cruce darás vuelta continua a la derecha. ¿Qué carril tomas?',
    opciones: [
      ['A', 'Carril A, izquierdo', '251-I', 'Cruzas por delante de los otros dos carriles. Debes ir antes en el derecho.'],
      ['B', 'Carril B, central', '251-I', 'Le cierras el paso a quien va por el carril derecho.'],
      ['C', 'Carril C, derecho', null, 'Debes circular por el carril derecho desde una cuadra o unos 50 metros antes.'],
    ],
  }),
  ficha('F12', 'G', {
    titulo: 'Después de un choque',
    pregunta: 'Tuviste un choque y hay una persona lesionada. ¿Qué haces?',
    opciones: [
      ['permanecer', 'Quedarme, pedir auxilio y facilitar la atención', null, 'Debes permanecer en el lugar y procurar que se avise a emergencias y a la autoridad.'],
      ['huir', 'Irme de inmediato', '399-II', 'Irte se considera abandono de víctima o fuga.'],
      ['manana', 'Irme y reportarlo mañana', '399-II', 'Reportarlo después no sustituye quedarte a facilitar la ayuda.'],
      ['datos', 'Dejar mis datos y no volver', '399-II', 'Solo puedes retirarte un momento para pedir auxilio, y debes regresar.'],
    ],
    aviso:
      'Criterio aplicado: esta conducta no aparece en las listas de los arts. 446 y 447, pero el catálogo la sanciona con 90 a 100 UMA, el rango de las muy graves.',
  }),

  // ───────── Medio ─────────
  ficha('M03', 'C', {
    titulo: 'Cruce sin señales',
    pregunta: 'Dos calles iguales, sin señales. Otro auto llega al mismo tiempo por tu derecha. ¿Qué haces?',
    opciones: [
      ['ceder', 'Dejarlo pasar primero', null, 'En calles iguales y sin señales, cede quien ve al otro venir por su derecha.'],
      ['primero', 'Pasar primero', '242-III', 'La preferencia es del auto que llega por tu derecha.'],
      ['despacio', 'Avanzar despacio sin detenerme', '242-III', 'Si te metes al cruce antes que él, no le estás cediendo el paso.'],
      ['senas', 'Hacerle señas para que espere y pasar', '242-III', 'Una seña tuya no cambia quién tiene la preferencia.'],
    ],
  }),
  ficha('M04', 'C', {
    titulo: 'Verde, pero sin espacio',
    pregunta: 'Tienes luz verde, pero la fila del otro lado no deja espacio para tu auto. ¿Qué haces?',
    opciones: [
      ['esperar', 'Esperar antes del cruce hasta que haya espacio', null, 'Aunque la luz lo permita, no puedes avanzar si no vas a dejar libre el cruce.'],
      ['verde', 'Avanzar, porque está en verde', '219', 'El verde no te permite quedarte atravesado en el cruce.'],
      ['dentro', 'Entrar al cruce y esperar ahí', '219', 'Esperar dentro bloquea a quienes cruzan.'],
      ['trasera', 'Avanzar, aunque la parte trasera quede en el cruce', '219', 'Todo tu auto debe dejar libre la intersección.'],
    ],
  }),
  ficha('M05', 'C', {
    titulo: 'Agente en el cruce',
    pregunta: 'El semáforo está en verde, pero el agente te da la espalda. ¿Qué haces?',
    opciones: [
      ['obedecer', 'Detenerme en la línea hasta que me dé el paso', null, 'El frente o la espalda del agente hacia ti significa alto.'],
      ['verde', 'Seguir, porque está en verde', '306-I', 'La posición del agente te indica alto, aunque el semáforo esté en verde.'],
      ['reducir', 'Bajar la velocidad y seguir con cuidado', '306-I', 'Su señal significa detener la marcha, no reducirla.'],
      ['momento', 'Detenerme un momento y seguir sin su señal', '306-I', 'El alto dura hasta que el agente te dé el paso.'],
    ],
    fundamento: [
      INFRACCIONES['306-I'].citas[0],
    ],
  }),
  ficha('M06', 'C', {
    titulo: 'Camioneta lenta',
    pregunta: 'Vas detrás de una camioneta lenta. La raya central es continua. ¿Qué haces?',
    opciones: [
      ['detras', 'Seguir detrás, a distancia segura', null, 'La raya continua entre sentidos contrarios prohíbe rebasar.'],
      ['nadie', 'Rebasarla si no viene nadie de frente', '324-I', 'La prohibición no depende de que haya tráfico.'],
      ['medio', 'Rebasarla ocupando solo medio carril contrario', '324-I', 'Cruzar la raya para rebasar está prohibido, aunque sea en parte.'],
      ['lento', 'Rebasarla, porque va demasiado lento', '324-I', 'La lentitud del otro vehículo no es una excepción.'],
    ],
  }),
  ficha('M07', 'C', {
    titulo: 'Adelantar a un ciclista',
    pregunta: 'Vas a adelantar a un ciclista. ¿Cuánto espacio dejas entre tu auto y él?',
    opciones: [
      ['d15', '1.5 metros', null, 'Es la distancia mínima que marca el reglamento.'],
      ['d12', '1.2 metros', '218-II', 'Faltan 30 centímetros para el mínimo de metro y medio.'],
      ['d10', '1 metro', '218-II', 'El mínimo es metro y medio.'],
      ['d05', 'Medio metro', '218-II', 'Es un tercio de la distancia mínima.'],
    ],
  }),
  ficha('M08', 'C', {
    titulo: 'Vuelta a la izquierda',
    pregunta: 'Quieres dar vuelta a la izquierda en una calle de doble sentido y vienen autos de frente. ¿Qué haces?',
    opciones: [
      ['esperar', 'Esperar a que pasen y luego girar', null, 'Quien da vuelta a la izquierda cede el paso a quienes vienen de frente.'],
      ['antes', 'Girar antes de que lleguen', '243', 'Les cortas el paso. Ellos tienen la preferencia.'],
      ['entre', 'Girar entre los dos autos, aunque el segundo frene', '243', 'Si el otro tiene que frenar, no le cediste el paso.'],
      ['avanzar', 'Irme metiendo hasta que me dejen pasar', '243', 'Forzarlos a detenerse no es ceder el paso.'],
    ],
  }),
  ficha('M09', 'C', {
    titulo: 'Cruce de ferrocarril',
    pregunta: 'Te acercas a un cruce de ferrocarril. ¿Dónde haces alto?',
    opciones: [
      ['d5', 'A 5 metros del riel más cercano', null, 'Es la distancia mínima. También puedes detenerte antes.'],
      ['d4', 'A 4 metros del riel', '223', 'Falta un metro para la distancia mínima.'],
      ['d2', 'A 2 metros del riel, para ver mejor', '223', 'Quedas demasiado cerca. El mínimo son 5 metros.'],
      ['no', 'No hago alto, solo bajo la velocidad', '223', 'El alto es obligatorio en el cruce de ferrocarril.'],
    ],
  }),
  ficha('M10', 'C', {
    titulo: 'Ciclista en su cruce',
    pregunta: 'Vas a girar a la derecha y un ciclista ya cruza por el paso de la ciclovía. ¿Qué haces?',
    opciones: [
      ['ceder', 'Detenerme y dejar que pase', null, 'Debes ceder el paso a peatones y también a ciclistas que ya cruzan.'],
      ['antes', 'Girar antes que él', '241', 'Le cortas el paso cuando él ya está cruzando.'],
      ['reducir', 'Bajar la velocidad y girar frente a él', '241', 'Ir despacio no basta: él debe pasar primero.'],
      ['avanzar', 'Avanzar poco a poco para que se detenga', '241', 'Obligarlo a detenerse no es cederle el paso.'],
    ],
  }),
  ficha('M11', 'G', {
    titulo: 'Avenida con camellón',
    pregunta: 'Circulas por una avenida con camellón, sin letrero de velocidad. ¿A cuánto vas?',
    opciones: [
      ['v55', '55 km/h', null, 'Estás entre el mínimo de 40 y el máximo de 60 km/h.'],
      ['v70', '70 km/h', '236-III', 'Rebasas el máximo de 60 km/h en casi 17%. Es infracción grave.'],
      ['v75', '75 km/h', '236-III', 'Rebasas el máximo de 60 km/h en 25%. Es infracción grave.'],
      ['v85', '85 km/h', '236-III-30', 'Rebasas el máximo de 60 km/h en casi 42%. Pasar de 30% es infracción muy grave.'],
    ],
    aviso: AVISO_30,
  }),
  ficha('M12', 'A', {
    tipo: 'carril',
    titulo: 'Izquierda en un solo sentido',
    pregunta: 'Vas por una calle de un solo sentido y darás vuelta a la izquierda. ¿Qué carril tomas?',
    opciones: [
      ['A', 'Carril A, izquierdo', null, 'La vuelta se hace desde el extremo del carril izquierdo.'],
      ['B', 'Carril B, central', '250-II', 'Le cierras el paso a quien va por el carril izquierdo.'],
      ['C', 'Carril C, derecho', '250-II', 'Cruzas por delante de los otros dos carriles.'],
    ],
    aviso:
      'Tema ambiguo: los encabezados del art. 250 parecen intercambiados. La fracción II dice "a la derecha", pero describe vueltas a la izquierda. Aquí vale la maniobra descrita.',
  }),

  // ───────── Difícil ─────────
  ficha('D01', 'G', {
    tipo: 'carril',
    titulo: 'Lento en el Periférico',
    pregunta: 'Vas por el Periférico y solo puedes circular a 65 km/h. ¿Qué carril tomas?',
    opciones: [
      ['A', 'Carril A, izquierdo', '236-II', 'El mínimo del carril izquierdo es 70 km/h.'],
      ['B', 'Carril B, central', '236-II', 'El mínimo del carril central es 70 km/h.'],
      ['C', 'Carril C, derecho', null, 'Es el único carril que permite 65 km/h: va de 60 a 80.'],
    ],
    fundamento: [
      {
        ref: 'Art. 236, fracción II, inciso c',
        texto: 'Velocidad máxima, 80 kilómetros por hora y mínima, 60 kilómetros por hora, en el carril derecho.',
        pagina: 101,
      },
      ...INFRACCIONES['236-II'].citas,
    ],
    aviso:
      'Criterio aplicado: el art. 236 llama grave a circular 30% por debajo del mínimo, pero el catálogo sanciona como grave cualquier velocidad inferior. Aquí manda el catálogo.',
  }),
  ficha('D02', 'C', {
    titulo: 'Transporte escolar detenido',
    pregunta: 'El transporte escolar de adelante se detuvo y encendió sus luces de advertencia. ¿Qué haces?',
    opciones: [
      ['esperar', 'Esperar detrás hasta que apague las luces', null, 'Está prohibido adelantarlo mientras las luces avisan que suben o bajan escolares.'],
      ['despacio', 'Adelantarlo despacio', '257-XIII', 'La prohibición no depende de la velocidad.'],
      ['ninos', 'Adelantarlo si no veo niños del lado izquierdo', '257-XIII', 'Las luces encendidas bastan para que esté prohibido.'],
      ['antes', 'Adelantarlo antes de que empiecen a bajar', '257-XIII', 'La prohibición empieza al encender las luces, no cuando bajan.'],
    ],
  }),
  ficha('D03', 'C', {
    tipo: 'lugar',
    titulo: 'Cerca de la esquina',
    pregunta: 'Las distancias se miden desde la esquina hasta tu auto. ¿En qué lugar puedes estacionarte?',
    opciones: [
      ['A', 'Lugar A, a 16 metros', null, 'Es el único lugar que respeta los 15 metros mínimos.'],
      ['B', 'Lugar B, a 11 metros', '265-I', 'Faltan 4 metros para los 15 que se exigen.'],
      ['C', 'Lugar C, a 6 metros', '265-I', 'Debes dejar al menos 15 metros hasta la intersección.'],
      ['D', 'Lugar D, a 1 metro', '265-I', 'Quedas pegado a la esquina. El mínimo son 15 metros.'],
    ],
  }),
  ficha('D05', 'C', {
    titulo: 'Avería en carretera',
    pregunta: 'Tu auto se descompuso en una carretera de un solo sentido. ¿Cómo colocas los dispositivos de advertencia?',
    opciones: [
      ['tres', 'Tres: a 150, 100 y 50 metros hacia atrás', null, 'Así avisas con tiempo a quien viene por tu carril.'],
      ['cerca', 'Tres: a 50, 30 y 10 metros hacia atrás', '262-I', 'Son tres, pero están demasiado cerca del auto.'],
      ['uno', 'Uno solo, a 150 metros', '262-I', 'En una vía de un solo sentido deben ser tres.'],
      ['dos', 'Dos: a 100 y 50 metros', '262-I', 'Falta el de 150 metros, que es el primer aviso.'],
    ],
  }),
  ficha('D06', 'C', {
    titulo: 'Rojo intermitente',
    pregunta: 'El semáforo parpadea en rojo. ¿Qué haces?',
    opciones: [
      ['alto', 'Detenerme en la línea y seguir si es seguro', null, 'El rojo intermitente funciona como un alto: te detienes, verificas y continúas.'],
      ['reducir', 'Bajar la velocidad y pasar con cuidado', '308-III', 'Debes detenerte. Bajar la velocidad no basta.'],
      ['nadie', 'Seguir, si no viene nadie', '308-III', 'Primero debes detenerte, aunque el cruce esté vacío.'],
      ['despues', 'Detenerme después de la línea y seguir', '308-III', 'El alto se hace en la línea, no después.'],
    ],
  }),
  ficha('D07', 'C', {
    titulo: 'Te pasaste de la salida',
    pregunta: 'En una vía de circulación continua te pasaste de tu salida. El camino adelante está libre. ¿Qué haces?',
    opciones: [
      ['seguir', 'Seguir y volver por una ruta permitida', null, 'Solo se puede retroceder si algo te impide continuar.'],
      ['r30', 'Regresar en reversa unos 30 metros', '221', 'Pasarte de la salida no es obstrucción ni causa de fuerza mayor.'],
      ['r10', 'Regresar en reversa, pero solo unos metros', '221', 'La prohibición no depende de la distancia.'],
      ['inter', 'Regresar en reversa con las intermitentes', '221', 'Las luces no te autorizan a retroceder.'],
    ],
  }),
  ficha('D08', 'C', {
    titulo: 'Luz alta de noche',
    pregunta: 'De noche llevas la luz alta y un auto se acerca de frente. ¿Qué haces?',
    opciones: [
      ['baja', 'Cambiar a luz baja en cuanto se aproxima', null, 'Así evitas deslumbrar a quien viene de frente.'],
      ['alta', 'Mantener la luz alta para ver mejor', '274-I', 'Deslumbras al otro conductor. Debes cambiar a luz baja.'],
      ['senas', 'Cambiar solo si me hace señas con las luces', '274-I', 'Debes hacerlo sin que te lo pidan, en cuanto se aproxima.'],
      ['lado', 'Cambiar cuando ya esté a mi lado', '274-I', 'Para entonces ya lo deslumbraste.'],
    ],
  }),
  ficha('D09', 'A', {
    titulo: 'Después de la fiesta',
    pregunta: 'Bebiste en una fiesta y tu medición marca 0.070 en la escala del reglamento. ¿Qué haces?',
    opciones: [
      ['sobrio', 'No conducir: que maneje alguien sobrio', null, 'Conducir con 0.070 es infracción. La salida segura es no manejar.'],
      ['despacio', 'Conducir despacio', '331-I', 'La infracción depende de la tasa de alcohol, no de la velocidad.'],
      ['cafe', 'Tomar un café y conducir', '331-I', 'El café no baja la tasa de alcohol en la sangre.'],
      ['calles', 'Conducir solo unas calles', '331-I', 'La regla no hace excepción por la distancia.'],
    ],
    aviso:
      'Tema ambiguo: el reglamento escribe la tasa en "miligramos por 100 mililitros", pero la escala habitual usa gramos. Aquí se usa la cifra tal como aparece. Además, el catálogo anota esta multa en el artículo "33"; por su contenido corresponde al 331.',
  }),
  ficha('D10', 'A', {
    titulo: 'Lluvia fuerte',
    pregunta: 'Vas a 60 km/h, el máximo de la avenida, y empieza una lluvia que casi no deja ver. ¿Qué haces?',
    opciones: [
      ['reducir', 'Bajar la velocidad según lo que alcanzo a ver', null, 'Debes ajustar la velocidad a las condiciones del clima, aunque el límite permita más.'],
      ['limite', 'Seguir a 60, porque es el límite permitido', '195', 'El límite es para condiciones normales. Con poca visibilidad, mantenerlo es conducir sin cuidado.'],
      ['inter', 'Seguir a 60 con las intermitentes', '195', 'Las intermitentes no te dan más espacio para frenar.'],
      ['conozco', 'Seguir a 60, porque conozco la avenida', '195', 'Conocer la calle no te deja ver lo que hay adelante.'],
    ],
    aviso:
      'Tema ambiguo: leído literalmente, el art. 195 volvería grave casi cualquier falta por descuido. En el juego solo se aplica aquí, donde la imprudencia es el tema.',
  }),
  ficha('D11', 'C', {
    titulo: 'La calle termina en T',
    pregunta: 'Tu calle termina en "T", sin señales, y viene un auto por la transversal. Vas a girar a la derecha. ¿Qué haces?',
    opciones: [
      ['ceder', 'Dejarlo pasar y luego entrar', null, 'Quien llega por la calle que termina cede el paso a quien va por la transversal.'],
      ['antes', 'Entrar, porque llegué antes', '247-IV', 'La preferencia no depende de quién llegó primero.'],
      ['derecha', 'Entrar, porque giro a la derecha', '247-IV', 'Girar a la derecha no te da preferencia en una "T".'],
      ['avanzar', 'Avanzar poco a poco para que frene', '247-IV', 'Obligarlo a frenar no es cederle el paso.'],
    ],
  }),
  ficha('D12', 'C', {
    titulo: 'Obstáculo en tu carril',
    pregunta: 'Unos escombros tapan tu carril y viene un auto de frente. ¿Qué haces?',
    opciones: [
      ['esperar', 'Esperar a que pase y luego rodearlos', null, 'Para usar el carril contrario debes ceder el paso a quien viene de frente.'],
      ['primero', 'Rodearlos rápido, antes de que llegue', '227', 'El otro auto tiene la preferencia en su carril.'],
      ['vez', 'Rodearlos al mismo tiempo que él pasa', '227', 'No cabe tu auto junto al suyo. Debes esperar.'],
      ['avanzar', 'Asomarme al otro carril para que él se detenga', '227', 'Obligarlo a detenerse no es cederle el paso.'],
    ],
  }),
];
