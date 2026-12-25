import type { Infraccion } from './types';

/** Un artículo por cada pregunta de la segunda entrega. Los que no tienen multa propia son leves por el art. 445. */
export const MAS_INFRACCIONES: Record<string, Infraccion> = {
  '48': {
    articulo: 'Art. 48',
    conducta: 'Llevar a un menor de cinco años sin silla porta-infante en el asiento posterior',
    gravedad: 'grave',
    multa: '16 a 18 UMA',
    citas: [
      { ref: 'Art. 48', pagina: 25, texto: 'deberá contar con una silla porta-infante, para la transportación de pasajeros menores de cinco años de edad, la cual deberá colocarse en el asiento posterior, en caso de contar con dicho asiento.' },
    ],
  },
  '120': {
    articulo: 'Art. 120',
    conducta: 'No presentar y entregar la licencia al agente',
    gravedad: 'leve',
    multa: '13 a 15 UMA',
    citas: [
      { ref: 'Art. 120', pagina: 58, texto: 'De igual forma, los conductores estarán obligados a presentar y entregar el permiso o la licencia respectiva a los agentes, cuando les sea requerida.' },
    ],
  },
  '205-VI': {
    articulo: 'Art. 205, fracción VI',
    conducta: 'Arrojar envases de cristal en la vía pública',
    gravedad: 'grave',
    multa: '19 a 25 UMA',
    citas: [
      { ref: 'Art. 205, fracción VI', pagina: 93, texto: 'Arrojar colillas de cigarro o envases de cristal en la vías públicas de jurisdicción estatal,' },
    ],
  },
  '216': {
    articulo: 'Art. 216',
    conducta: 'Abrir la puerta y entorpecer la circulación',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      { ref: 'Art. 216', pagina: 96, texto: 'Ninguna persona deberá abrir las portezuelas de un vehículo por el lado de circulación, excepto los conductores, que sólo podrán abrir la que le corresponde, sin entorpecer la circulación y sólo por el tiempo estrictamente necesario para su ascenso o descenso.' },
    ],
  },
  '217-I': {
    articulo: 'Art. 217, fracción I',
    conducta: 'Cargar combustible con el motor en marcha',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      { ref: 'Art. 217, fracción I', pagina: 96, texto: 'Se prohíbe cargar combustible a: I. Vehículos con el motor en marcha, y' },
    ],
  },
  '234-Bis': {
    articulo: 'Art. 234 Bis',
    conducta: 'Usar o invadir la infraestructura ciclista con un auto',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      { ref: 'Art. 234 Bis', pagina: 100, texto: 'Los conductores de vehículos que no sean de propulsión humana no podrán hacer uso o invadir la infraestructura ciclista, a menos que esta lo permita, de acuerdo con la señalética correspondiente.' },
    ],
  },
  '240': {
    articulo: 'Art. 240',
    conducta: 'No atender la señal de detención de un agente',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      { ref: 'Art. 240', pagina: 103, texto: 'Los conductores deberán atender las señales de detención emitidas por los agentes, de manera especial en las zonas controladas por radar.' },
    ],
  },
  '249': {
    articulo: 'Art. 249',
    conducta: 'Cambiar de dirección sin avisar con tiempo',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      { ref: 'Art. 249, fracción II', pagina: 106, texto: 'Para cambiar de dirección deberá usar la luz direccional correspondiente.' },
      { ref: 'Art. 249, último párrafo', pagina: 106, texto: 'Todas las señales deberán realizarse con tiempo suficiente para que los otros conductores que vienen atrás tomen las precauciones debidas.' },
    ],
  },
  '261-I': {
    articulo: 'Art. 261, fracción I',
    conducta: 'Estacionarse mal orientado o separado de la acera',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      { ref: 'Art. 261, fracción I', pagina: 112, texto: 'El Vehículo deberá quedar orientado en el sentido de la circulación, con las ruedas paralelas a la orilla de la vía;' },
      { ref: 'Art. 261, fracción I, inciso a)', pagina: 112, texto: 'En zonas urbanas, las ruedas contiguas a la acera deberán quedar a no más de 20 centímetros de ésta;' },
    ],
  },
  '270': {
    articulo: 'Art. 270',
    conducta: 'Ocupar un lugar exclusivo para personas con discapacidad sin placa ni tarjetón',
    gravedad: 'grave',
    multa: '19 a 25 UMA',
    citas: [
      { ref: 'Art. 270', pagina: 116, texto: 'Para hacer uso de los lugares exclusivos de estacionamiento para personas con discapacidad, el Vehículo deberá contar con la placa de circulación para personas con discapacidad o con el tarjetón para pasajeros con discapacidad, colocados en los lugares señalados en este Reglamento.' },
    ],
  },
  '277': {
    articulo: 'Art. 277',
    conducta: 'Llevar bultos que obstruyen la visibilidad',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      { ref: 'Art. 277', pagina: 119, texto: 'Se prohíbe llevar bultos u objetos que obstruyan la visibilidad del Conductor al frente, a los lados o en la parte posterior del Vehículo.' },
    ],
  },
  '29': {
    articulo: 'Art. 29',
    conducta: 'Conducir sin uno de los faros principales',
    gravedad: 'leve',
    multa: '1 a 5 UMA',
    citas: [
      { ref: 'Art. 29', pagina: 20, texto: 'deberá estar provisto de dos faros principales delanteros que proyecten luz blanca,' },
    ],
  },
  '328': {
    articulo: 'Art. 328, primer párrafo',
    conducta: 'Conducir por encima del límite de alcohol',
    gravedad: 'muy-grave',
    multa: '90 a 100 UMA',
    citas: [
      { ref: 'Art. 328, primer párrafo', pagina: 146, texto: 'No podrán circular en las vías públicas de jurisdicción estatal, los vehículos cuyos conductores presenten una tasa de alcohol en la sangre (BAC) superior a 0.080 miligramos por 100 mililitros o de alcohol en aire espirado (BrAC) superior a 0.40 miligramos/litro.' },
    ],
  },
  '194': {
    articulo: 'Art. 194',
    conducta: 'Conducir sin condiciones físicas o mentales satisfactorias',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      { ref: 'Art. 194', pagina: 87, texto: 'Para conducir un vehículo de combustión, híbrido o mixto o eléctrico, es necesario estar en condiciones físicas y mentales satisfactorias, portar el permiso o la licencia para conducir y la tarjeta de circulación.' },
    ],
  },
  '190': {
    articulo: 'Art. 190',
    conducta: 'No esperar a que una persona adulta mayor termine de cruzar',
    gravedad: 'leve',
    multa: null,
    citas: [
      { ref: 'Art. 190, segundo párrafo', pagina: 84, texto: 'Los conductores de vehículos que se encuentren detenidos en los cruces, estarán obligados a retardar la marcha de sus vehículos hasta que los senescentes y las personas con discapacidad, han cruzados totalmente la Vía Pública.' },
    ],
  },
  '162-V': {
    articulo: 'Art. 162, fracción V',
    conducta: 'Poner objetos para apartar estacionamiento en la vía pública',
    gravedad: 'leve',
    multa: '9 a 12 UMA',
    citas: [
      { ref: 'Art. 162', pagina: 74, texto: 'Se prohíbe realizar en la Vía Pública los siguientes actos:' },
      { ref: 'Art. 162, fracción V', pagina: 74, texto: 'Instalar boyas, topes o cualquier objeto que afecte el tránsito, sin autorización de la autoridad competente, así como fijar objetos para apartar áreas de estacionamiento;' },
    ],
  },
  '400-I': {
    articulo: 'Art. 400, fracción I',
    conducta: 'Irse sin informar después de causar daños',
    gravedad: 'grave',
    multa: '16 a 18 UMA',
    citas: [
      { ref: 'Art. 400, fracción I', pagina: 179, texto: 'Detener inmediatamente sus vehículos en el lugar del suceso o tan cerca como sea posible, permanecer en dicho sitio e informar a la Secretaría, para que ésta tome conocimiento de los hechos, y proceda conforme a derecho, y' },
    ],
  },
  '191': {
    articulo: 'Art. 191',
    conducta: 'No respetar el paso de una persona con discapacidad visual',
    gravedad: 'leve',
    multa: null,
    citas: [
      { ref: 'Art. 191', pagina: 84, texto: 'Las personas con disminución visual tendrán derecho de paso permanente, podrán usar un bastón de color blanco con el que deberán apuntar hacia arriba cuando requieran auxilio para cruzar la calle, así como también silbatos o perros guías amaestrados para poder ser distinguidos por los conductores.' },
    ],
  },
  '196-III': {
    articulo: 'Art. 196, fracción III',
    conducta: 'Iniciar la marcha sin ceder el paso',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      { ref: 'Art. 196, fracción III', pagina: 87, texto: 'Iniciar la marcha con precaución y gradualmente, cediendo el paso a los peatones y vehículos que se encuentren en movimiento;' },
    ],
  },
  '215': {
    articulo: 'Art. 215',
    conducta: 'Circular con una llanta totalmente desinflada',
    gravedad: 'grave',
    multa: '19 a 25 UMA',
    citas: [
      { ref: 'Art. 215', pagina: 96, texto: 'Se prohíbe el tránsito de vehículos en la Vía Pública, con rodada metálica o cadenas, con uno o más neumáticos desinflados totalmente, o con aparatos y objetos arrastrados, que dañen el pavimento,' },
    ],
  },
  '220': {
    articulo: 'Art. 220',
    conducta: 'Salir de una vía de acceso controlado por un lugar no designado',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      { ref: 'Art. 220', pagina: 97, texto: 'En vías de accesos controlados, se prohíbe la entrada y salida de vehículos fuera de los lugares expresamente designados para ello.' },
    ],
  },
  '174': {
    articulo: 'Art. 174',
    conducta: 'No respetar las indicaciones del auxiliar escolar',
    gravedad: 'leve',
    multa: null,
    citas: [
      { ref: 'Art. 174', pagina: 80, texto: 'En las zonas escolares, los peatones y conductores en general, deberán respetar las disposiciones de este Reglamento y las indicaciones que emitan el Comisionado Escolar, el Auxiliar Escolar y el Patrullero Escolar.' },
    ],
  },
  '226': {
    articulo: 'Art. 226',
    conducta: 'Cambiar de carril de forma intempestiva',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      { ref: 'Art. 226', pagina: 98, texto: 'Podrá cambiar a otro carril cerciorado de que podrá llevar a cabo esta maniobra con la necesaria seguridad, haciéndolo de forma escalonada, de carril en carril, y utilizando sus luces direccionales.' },
    ],
  },
  '229': {
    articulo: 'Art. 229',
    conducta: 'Circular a la izquierda de la línea central en una vía de cuatro carriles',
    gravedad: 'leve',
    multa: '13 a 15 UMA',
    citas: [
      { ref: 'Art. 229', pagina: 99, texto: 'Cuando un Vehículo transite en una vía de cuatro carriles con circulación en ambos sentidos, no deberá ser conducido por el lado izquierdo de la línea central de la vía.' },
    ],
  },
  '232': {
    articulo: 'Art. 232',
    conducta: 'Cruzar o estacionarse en el camellón',
    gravedad: 'leve',
    multa: null,
    citas: [
      { ref: 'Art. 232', pagina: 100, texto: 'Cuando la superficie de rodamiento de una vía esté dividida longitudinalmente por un camellón cerrado, línea continua o una barrera, ningún Vehículo transitará o cruzará por el espacio divisorio, ni se estacionará en éste.' },
    ],
  },
  '238-VI': {
    articulo: 'Art. 238, fracción VI',
    conducta: 'No reducir la velocidad en la salida de vehículos de emergencia',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      { ref: 'Art. 238', pagina: 103, texto: 'El Conductor deberá disminuir su velocidad, independientemente de los límites establecidos, en los siguientes sitios:' },
      { ref: 'Art. 238, fracción VI', pagina: 103, texto: 'Salidas de vehículos de emergencia, y' },
    ],
  },
  '244': {
    articulo: 'Art. 244',
    conducta: 'No ceder el paso al salir de una cochera',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      { ref: 'Art. 244', pagina: 105, texto: 'Los conductores que tengan que cruzar la acera o para entrar o salir de cocheras particulares, de cajones de estacionamiento, públicos o privados, de áreas privadas, parques o cualquier lugar no destinado para circulación de vehículos, deberán ceder el paso a los peatones y vehículos en movimiento sobre los carriles de circulación, excepto cuando estos últimos circulen en reversa o en sentido contrario a la circulación.' },
    ],
  },
  '246': {
    articulo: 'Art. 246, primer párrafo',
    conducta: 'No ceder el paso al circular en reversa',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      { ref: 'Art. 246, primer párrafo', pagina: 105, texto: 'Los conductores de vehículos que circulen en reversa, deberán ceder el paso y permitir el libre movimiento a los que circulan de frente.' },
    ],
  },
  '248': {
    articulo: 'Art. 248',
    conducta: 'Frenar bruscamente sin una razón de seguridad',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      { ref: 'Art. 248', pagina: 106, texto: 'Ningún conductor de vehículo deberá frenar brusca o intempestivamente, a menos de que se encuentre obligado a ello por razones de seguridad.' },
    ],
  },
  '253': {
    articulo: 'Art. 253',
    conducta: 'Seguir de frente por un carril exclusivo para vueltas',
    gravedad: 'leve',
    multa: null,
    citas: [
      { ref: 'Art. 253', pagina: 108, texto: 'En los lugares donde existan carriles diseñados o señalados exclusivamente para realizar vueltas, quedará prohibida la circulación en sentido diferente al diseñado o señalado.' },
    ],
  },
  '255-VI': {
    articulo: 'Art. 255, fracción VI',
    conducta: 'Dificultar que te adelanten',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      { ref: 'Art. 255, fracción VI, inciso a)', pagina: 109, texto: 'Tomar su extrema derecha, ya sea por habérsele anunciado con señal de luz direccional o cambio de luces o por haber advertido la intención;' },
      { ref: 'Art. 255, fracción VI, inciso b)', pagina: 109, texto: 'No aumentar la velocidad en su Vehículo hasta que haya sido completamente adelantado, y' },
    ],
  },
  '267-Bis': {
    articulo: 'Art. 267 Bis',
    conducta: 'Estacionarse fuera de las marcas en una calle con ciclovía',
    gravedad: 'leve',
    multa: null,
    citas: [
      { ref: 'Art. 267 Bis', pagina: 115, texto: 'Los conductores de vehículos podrán estacionarse en las calles donde exista infraestructura ciclista, siempre y cuando lo hagan dentro de las marcas en color blanco que se encuentren sobre la superficie de rodamiento y que tengan el signo de estacionamiento.' },
    ],
  },
  '276': {
    articulo: 'Art. 276',
    conducta: 'Usar direccionales o intermitentes sin necesidad',
    gravedad: 'leve',
    multa: '1 a 5 UMA',
    citas: [
      { ref: 'Art. 276', pagina: 118, texto: 'Se prohíbe el uso de luces direccionales o de emergencia en casos innecesarios.' },
    ],
  },
  '312-II': {
    articulo: 'Art. 312, fracción II',
    conducta: 'No respetar la señal de ceda el paso',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      { ref: 'Art. 312, fracción II', pagina: 132, texto: 'El Conductor que se aproxime a una señal de “ceda el paso”, deberá disminuir la velocidad o detenerse si es necesario, para ceder el paso a cualquier vehículo que transite en una arteria considerada como de preferencia;' },
    ],
  },
  '121': {
    articulo: 'Art. 121, segundo párrafo',
    conducta: 'Conducir con permiso de aprendizaje fuera del horario',
    gravedad: 'grave',
    multa: '16 a 18 UMA',
    citas: [
      { ref: 'Art. 121, segundo párrafo', pagina: 58, texto: 'Los permisos para aprender a conducir serán validos en el horario comprendido de las 06:00 a las 18:00 horas, únicamente en los lugares o zonas señaladas por la Secretaría.' },
    ],
  },
  '193-Quater': {
    articulo: 'Art. 193 Quater, fracción VI',
    conducta: 'No ceder el paso a un ciclista al atravesar la ciclovía',
    gravedad: 'leve',
    multa: null,
    citas: [
      { ref: 'Art. 193 Quater, fracción VI', pagina: 86, texto: 'Cuando los vehículos se incorporen a alguna calle o el conductor pretenda ingresar su vehículo a algún bien inmueble, y que para tal fin sea necesario atravesar infraestructura ciclista y existan ciclistas haciendo uso de esta;' },
    ],
  },
  '222': {
    articulo: 'Art. 222, primer párrafo',
    conducta: 'Conducir sobre una isleta o sus marcas',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      { ref: 'Art. 222, primer párrafo', pagina: 97, texto: 'Ningún Vehículo podrá ser conducido sobre una isleta, camellón o sus marcas de aproximación, ya sea que se encuentren pintadas o realzadas sobre la superficie de rodamiento.' },
    ],
  },
  '228': {
    articulo: 'Art. 228',
    conducta: 'Usar el carril izquierdo o el central sin estar permitido',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      { ref: 'Art. 228', pagina: 99, texto: 'En vías de tres carriles con circulación en ambos sentidos, ningún Vehículo deberá ser conducido por el carril izquierdo, el cual estará asignado al servicio público y solamente se podrá utilizar el carril central en los siguientes casos: I. Para adelantar a otro Vehículo, siempre y cuando el carril central se encuentre libre de vehículos en sentido opuesto, en un tramo que permita ejecutar la maniobra con seguridad, y II. Para cambiar de dirección a la izquierda.' },
    ],
  },
  '239': {
    articulo: 'Art. 239',
    conducta: 'Bajar una pendiente en neutral o con el embrague oprimido',
    gravedad: 'leve',
    multa: '13 a 15 UMA',
    citas: [
      { ref: 'Art. 239', pagina: 103, texto: 'Los conductores deberán controlar la velocidad con el motor cuando transiten en pendientes descendentes, por lo que se prohíbe transitar con la caja de velocidad en punto neutral o con el pedal de embrague oprimido.' },
    ],
  },
  '252': {
    articulo: 'Art. 252, segundo párrafo',
    conducta: 'Dar vuelta en U cerca de una curva sin visibilidad',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      { ref: 'Art. 252, segundo párrafo', pagina: 108, texto: 'Ningún Conductor deberá cambiar de dirección en “U” para colocarse en sentido opuesto, en o cerca de una curva o en una cima, donde su Vehículo no pueda ser visto por otro Conductor desde una distancia de seguridad, de acuerdo con la velocidad máxima permitida en la Vía Pública.' },
    ],
  },
  '256-II': {
    articulo: 'Art. 256, fracción II',
    conducta: 'Adelantar a menos de 15 metros de una intersección',
    gravedad: 'grave',
    multa: '16 a 18 UMA',
    citas: [
      { ref: 'Art. 256', pagina: 110, texto: 'Se prohíbe a los conductores adelantar a otro Vehículo por la izquierda en vías de dos carriles y circulación en ambos sentidos, en los siguientes casos:' },
      { ref: 'Art. 256, fracción II', pagina: 110, texto: 'Cuando el Vehículo llegue a una distancia de 15 metros antes de una intersección, cruce de ferrocarril, túnel o paso de desnivel.' },
    ],
  },
  '263': {
    articulo: 'Art. 263',
    conducta: 'Colocar mal la señal de un auto detenido por emergencia',
    gravedad: 'leve',
    multa: null,
    citas: [
      { ref: 'Art. 263', pagina: 113, texto: 'En los casos de estacionamiento por causas de fuerza mayor, en la superficie de rodamiento de zonas urbanas, los dispositivos de señalización autorizados deberán colocarse a 30 metros del Vehículo estacionado.' },
    ],
  },
  '267': {
    articulo: 'Art. 267',
    conducta: 'Estacionarse en el costado poniente o norte en calles de doble sentido',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      { ref: 'Art. 267', pagina: 115, texto: 'Los conductores de vehículos en calles de doble sentido de circulación en que se permita el estacionamiento, estarán obligados a estacionarlos en los costados oriente o sur de la superficie de rodamiento, salvo los casos de excepción que estén señalados.' },
    ],
  },
  '281': {
    articulo: 'Art. 281',
    conducta: 'Llevar carga sobresaliente sin la señalización completa',
    gravedad: 'leve',
    multa: null,
    citas: [
      { ref: 'Art. 281, primer párrafo', pagina: 120, texto: 'cuando la carga de cualquier vehículo sobresalga longitudinalmente más de 50 centímetros de su extremo posterior, deberá colocarse en la parte más sobresaliente un indicador de peligro de forma rectangular de 30 centímetros de altura y con un ancho correspondiente al Vehículo,' },
      { ref: 'Art. 281, segundo párrafo', pagina: 120, texto: 'Durante el día, además del indicador de peligro, deberán colocarse en sus extremos dos banderolas rojas de forma cuadrangular de por lo menos 40 centímetros por lado.' },
    ],
  },
  '298-II': {
    articulo: 'Art. 298, fracción II',
    conducta: 'No obedecer la señalización de obra, que va antes que el semáforo',
    gravedad: 'leve',
    multa: null,
    citas: [
      { ref: 'Art. 298', pagina: 124, texto: 'Los Dispositivos para el Control del Tránsito y la Vialidad, tendrán el siguiente orden de prioridad: I. Señales e indicaciones de los agentes; II. Señalización circunstancial que modifique el régimen normal de utilización de la vía; III. Semáforos;' },
    ],
  },
  '322-I': {
    articulo: 'Art. 322, fracción I',
    conducta: 'No atender la señal de alto con bandera',
    gravedad: 'leve',
    multa: '6 a 8 UMA',
    citas: [
      { ref: 'Art. 322, fracción I', pagina: 141, texto: 'Alto: cuando el banderero se encuentre de frente o de espalda con el brazo que porta la banderola extendido horizontalmente;' },
    ],
  },
  '332': {
    articulo: 'Art. 332, primer párrafo',
    conducta: 'Conducir bajo el efecto de un medicamento que altera tu estado',
    gravedad: 'muy-grave',
    multa: '90 a 100 UMA',
    citas: [
      { ref: 'Art. 332, primer párrafo', pagina: 148, texto: 'No podrán circular en las vías públicas de jurisdicción estatal, los vehículos cuyos conductores hayan ingerido o incorporado a su organismo drogas, psicotrópicos, estupefacientes, u otras sustancias análogas, entre las que se incluirán, en cualquier caso, los medicamentes u otras sustancias bajo cuyo efecto se altere el estado físico o mental apropiado para conducir sin peligro.' },
    ],
  },
  '401': {
    articulo: 'Art. 401, primer párrafo',
    conducta: 'Negarse a retirar el vehículo tras un choque',
    gravedad: 'leve',
    multa: '13 a 15 UMA',
    citas: [
      { ref: 'Art. 401, primer párrafo', pagina: 180, texto: 'Los conductores implicados en un hecho o accidente de tránsito tendrán la obligación de retirarlos de la Vía Pública, cuando el Perito o cualquier Agente lo dispongan para evitar otros accidentes.' },
    ],
  },
  '453': {
    articulo: 'Art. 453, primer párrafo',
    conducta: 'Conducir con la licencia suspendida',
    gravedad: 'grave',
    multa: '19 a 25 UMA',
    citas: [
      { ref: 'Art. 453, primer párrafo', pagina: 201, texto: 'La suspensión de la licencia o permiso de conducir, trae como consecuencia la prohibición de conducir cualquier Vehículo de combustión, hibrido o mixto o eléctrico, por un tiempo determinado.' },
    ],
  },
  '286': {
    articulo: 'Art. 286',
    conducta: 'Seguir a un vehículo de emergencia en funciones',
    gravedad: 'grave',
    multa: '16 a 18 UMA',
    citas: [
      { ref: 'Art. 286', pagina: 121, texto: 'Ningún conductor deberá seguir a un vehículo de emergencia en funciones, ni detenerse o estacionarse a una distancia menor de 100 metros del lugar donde el equipo de emergencia se encuentre operando.' },
    ],
  },
};
