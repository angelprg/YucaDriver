import { ficha } from './ficha';
import type { Situacion } from './types';

/** Segunda entrega: 50 preguntas, cada una sobre un artículo distinto que el juego no evaluaba. */
export const MAS: Situacion[] = [
  // ───────── Fácil ─────────
  ficha('F13', 'C', {
    titulo: 'Viaje con una niña',
    pregunta: 'Vas a llevar en tu auto a una niña de 3 años. ¿Cómo viaja?',
    opciones: [
      ['bien', 'En una silla porta-infante, en el asiento de atrás', null, 'Menores de cinco años viajan en silla porta-infante, y esta va en el asiento posterior.'],
      ['m1', 'En brazos de un familiar, en el asiento de atrás', '48', 'Unos brazos no sustituyen la silla porta-infante.'],
      ['m2', 'Atrás, con el cinturón de seguridad de adulto', '48', 'A los 3 años le corresponde una silla porta-infante, no solo el cinturón.'],
      ['m3', 'En la silla porta-infante, en el asiento de adelante', '48', 'Si tu auto tiene asiento posterior, la silla va atrás.'],
    ],
  }),
  ficha('F14', 'C', {
    titulo: 'Te piden la licencia',
    pregunta: 'Un agente te pide tu licencia de conducir. ¿Qué haces?',
    opciones: [
      ['bien', 'Presentarla y entregársela', null, 'Debes llevarla contigo, presentarla y entregarla cuando el agente la requiera.'],
      ['m1', 'Decirle que la dejé en casa', '120', 'Debes llevarla contigo siempre que conduces.'],
      ['m2', 'Mostrarla de lejos, sin entregársela', '120', 'La obligación es presentarla y también entregarla.'],
      ['m3', 'No darla, porque no cometí ninguna falta', '120', 'Debes entregarla cuando el agente la requiera, aunque creas que no hiciste nada mal.'],
    ],
  }),
  ficha('F15', 'C', {
    titulo: 'Botella vacía',
    pregunta: 'Terminaste tu refresco y te queda la botella de vidrio. ¿Qué haces con ella?',
    opciones: [
      ['bien', 'Guardarla en el auto y tirarla en un bote de basura', null, 'Así el vidrio no llega a la calle, donde puede causar un accidente.'],
      ['m1', 'Lanzarla al camellón, donde no estorba', '205-VI', 'El camellón también es parte de la vía pública.'],
      ['m2', 'Arrojarla por la ventana si no viene nadie', '205-VI', 'Está prohibido aunque la calle esté vacía.'],
      ['m3', 'Aventarla junto a la banqueta, sin que se rompa', '205-VI', 'También es arrojar un envase de cristal en la vía pública.'],
    ],
  }),
  ficha('F16', 'C', {
    titulo: 'Antes de abrir la puerta',
    pregunta: 'Ya te estacionaste y vas a bajar. Un ciclista se acerca por el lado de tu puerta. ¿Qué haces?',
    opciones: [
      ['bien', 'Esperar a que pase y después abrir', null, 'Solo puedes abrir sin entorpecer la circulación y por el tiempo necesario para bajar.'],
      ['m1', 'Abrir ya, para que él me vea y frene', '216', 'Abrir frente a él entorpece su paso y puede tirarlo.'],
      ['m2', 'Abrir la puerta a la mitad y esperar así', '216', 'Aunque sea a la mitad, la puerta invade su camino.'],
      ['m3', 'Abrir y dejarla así mientras junto mis cosas', '216', 'La puerta solo puede quedar abierta el tiempo estrictamente necesario para bajar.'],
    ],
  }),
  ficha('F17', 'C', {
    titulo: 'En la gasolinera',
    pregunta: 'Llegas a cargar gasolina. ¿Qué haces con el motor?',
    opciones: [
      ['bien', 'Apagarlo antes de que empiecen a cargar', null, 'Está prohibido cargar combustible con el motor en marcha.'],
      ['m1', 'Dejarlo encendido para no apagar el clima', '217-I', 'El motor en marcha durante la carga está prohibido, sin importar el motivo.'],
      ['m2', 'Dejarlo encendido, porque será rápido', '217-I', 'No hay excepción por tiempo: el motor debe estar apagado.'],
      ['m3', 'Apagarlo cuando ya estén cargando', '217-I', 'Debe estar apagado desde antes de que empiece la carga.'],
    ],
  }),
  ficha('F18', 'C', {
    titulo: 'Ciclovía vacía',
    pregunta: 'Hay mucho tráfico y la ciclovía de tu derecha está vacía. ¿Qué haces?',
    opciones: [
      ['bien', 'Seguir en mi carril y esperar', null, 'La ciclovía es solo para vehículos de propulsión humana, salvo que la señalización lo permita.'],
      ['m1', 'Avanzar por la ciclovía mientras esté vacía', '234-Bis', 'Aunque no haya ciclistas, un auto no puede usarla.'],
      ['m2', 'Usarla solo unos metros, hasta la esquina', '234-Bis', 'La regla no permite tramos cortos.'],
      ['m3', 'Meter la mitad del auto para ir adelantando', '234-Bis', 'Invadir una parte también está prohibido.'],
    ],
  }),
  ficha('F19', 'C', {
    titulo: 'Señal de detención',
    pregunta: 'En una zona con radar, un agente te hace la señal de detenerte. ¿Qué haces?',
    opciones: [
      ['bien', 'Detenerme donde me indica', null, 'Debes atender la señal de detención, sobre todo en zonas controladas por radar.'],
      ['m1', 'Seguir, porque creo que iba a buena velocidad', '240', 'Primero te detienes; después puedes aclararlo con el agente.'],
      ['m2', 'Bajar la velocidad y pasar junto a él', '240', 'Te pidió detenerte, no solo ir más despacio.'],
      ['m3', 'Seguir y detenerme unas calles adelante', '240', 'La señal se atiende en ese lugar y en ese momento.'],
    ],
  }),
  ficha('F20', 'C', {
    titulo: 'Avisar que vas a girar',
    pregunta: 'Vas a dar vuelta a la derecha en la siguiente calle y un auto viene detrás. ¿Cómo avisas?',
    opciones: [
      ['bien', 'Con la direccional derecha, antes de llegar a la calle', null, 'La señal se da con tiempo suficiente para que quien viene atrás tome precauciones.'],
      ['m1', 'Con la direccional, justo al empezar a girar', '249', 'A esa altura, quien viene atrás ya no tiene tiempo de reaccionar.'],
      ['m2', 'Solo frenando, porque la luz de freno ya avisa', '249', 'La luz de freno avisa que reduces la velocidad, no que vas a girar.'],
      ['m3', 'No aviso, porque la calle es tranquila', '249', 'Para cambiar de dirección siempre debes usar la direccional.'],
    ],
  }),
  ficha('F21', 'C', {
    titulo: 'Cómo estacionarte',
    pregunta: 'Hay espacio libre en ambos lados de la calle. ¿Cómo dejas tu auto?',
    opciones: [
      ['bien', 'En el sentido de la circulación y pegado a la acera', null, 'El auto queda orientado como circulas, paralelo a la orilla y a no más de 20 centímetros de la acera.'],
      ['m1', 'En el lado contrario, mirando hacia los autos que vienen', '261-I', 'El auto debe quedar orientado en el sentido de la circulación.'],
      ['m2', 'A medio metro de la acera, para bajar con comodidad', '261-I', 'En la ciudad, la distancia máxima a la acera es de 20 centímetros.'],
      ['m3', 'Atravesado, con el frente hacia la acera', '261-I', 'Las ruedas deben quedar paralelas a la orilla de la vía.'],
    ],
  }),
  ficha('F22', 'C', {
    titulo: 'Cajón exclusivo',
    pregunta: 'El único cajón libre es para personas con discapacidad. No tienes la placa ni el tarjetón. ¿Qué haces?',
    opciones: [
      ['bien', 'Buscar otro lugar, aunque quede más lejos', null, 'Para usar ese cajón, el auto debe tener la placa o el tarjetón para personas con discapacidad.'],
      ['m1', 'Usarlo solo cinco minutos', '270', 'No hay excepción por tiempo corto.'],
      ['m2', 'Usarlo con las intermitentes encendidas', '270', 'Las intermitentes no sustituyen la placa ni el tarjetón.'],
      ['m3', 'Usarlo, porque está vacío y nadie lo necesita', '270', 'El lugar debe quedar disponible aunque en ese momento esté vacío.'],
    ],
  }),
  ficha('F23', 'C', {
    titulo: 'Cajas en el auto',
    pregunta: 'Llevas varias cajas en tu auto. ¿Cómo las acomodas?',
    opciones: [
      ['bien', 'Repartidas abajo, sin tapar ninguna ventana', null, 'Los bultos no deben quitarte visibilidad al frente, a los lados ni atrás.'],
      ['m1', 'Apiladas atrás, hasta el techo', '277', 'Tapan la vista hacia la parte posterior.'],
      ['m2', 'Junto a mí, hasta cubrir la ventana derecha', '277', 'Tapan la vista hacia un lado.'],
      ['m3', 'Una encima del tablero', '277', 'Tapa la vista hacia el frente.'],
    ],
  }),
  ficha('F24', 'C', {
    titulo: 'Un faro no enciende',
    pregunta: 'Es de noche y uno de los dos faros de tu auto no enciende. ¿Qué haces?',
    opciones: [
      ['bien', 'Dejar el auto y arreglar el faro antes de circular', null, 'El auto debe tener sus dos faros principales de luz blanca.'],
      ['m1', 'Conducir despacio con un solo faro', '29', 'Ir lento no sustituye el faro que falta.'],
      ['m2', 'Conducir con la luz alta del otro faro', '29', 'Sigue faltando uno de los dos faros obligatorios.'],
      ['m3', 'Conducir pegado a otro auto, para usar su luz', '29', 'Tu auto debe tener sus propios faros.'],
    ],
  }),
  ficha('F25', 'C', {
    titulo: 'Rebasaste el límite',
    pregunta: 'Bebiste y tu medición rebasa el máximo permitido. Quieres volver a casa. ¿Qué haces?',
    opciones: [
      ['bien', 'Pedir un taxi y dejar mi auto', null, 'Por encima del límite no puedes conducir. Un taxi te lleva sin riesgo.'],
      ['m1', 'Conducir despacio y con cuidado', '328', 'Con esa medición no puedes circular a ninguna velocidad.'],
      ['m2', 'Tomar un café y conducir', '328', 'El café no baja tu nivel de alcohol.'],
      ['m3', 'Conducir, porque vivo muy cerca', '328', 'La regla se aplica a cualquier distancia.'],
    ],
  }),
  ficha('F26', 'C', {
    titulo: 'Te vence el sueño',
    pregunta: 'Llevas horas manejando en carretera y se te cierran los ojos. ¿Qué haces?',
    opciones: [
      ['bien', 'Detenerme en un parador y descansar', null, 'Para conducir debes estar en condiciones físicas y mentales satisfactorias.'],
      ['m1', 'Abrir la ventana, subir la música y seguir', '194', 'Eso no quita el sueño: sigues sin condiciones para conducir.'],
      ['m2', 'Seguir más despacio', '194', 'Puedes quedarte dormido a cualquier velocidad.'],
      ['m3', 'Seguir, porque falta poco para llegar', '194', 'Aunque falte poco, no estás en condiciones de conducir.'],
    ],
  }),
  ficha('F27', 'C', {
    titulo: 'Aún no termina de cruzar',
    pregunta: 'Tu semáforo cambió a verde, pero un adulto mayor todavía cruza. ¿Qué haces?',
    opciones: [
      ['bien', 'Esperar hasta que termine de cruzar', null, 'Si estás detenido en el cruce, esperas hasta que haya cruzado totalmente.'],
      ['m1', 'Avanzar en cuanto deje libre mi carril', '190', 'Debes esperar a que termine de cruzar toda la calle, no solo tu carril.'],
      ['m2', 'Avanzar despacio, detrás de él', '190', 'La regla pide esperar, aunque vayas despacio.'],
      ['m3', 'Avanzar, porque ya tengo luz verde', '190', 'La luz verde no te permite pasar mientras él sigue cruzando.'],
    ],
  }),
  ficha('F28', 'C', {
    titulo: 'El lugar frente a tu casa',
    pregunta: 'Vas a salir y quieres encontrar libre el lugar frente a tu casa. ¿Qué haces?',
    opciones: [
      ['bien', 'Dejarlo libre: la calle es de todos', null, 'No se puede apartar estacionamiento en la vía pública.'],
      ['m1', 'Poner unas cubetas', '162-V', 'Está prohibido fijar objetos para apartar un lugar.'],
      ['m2', 'Poner un par de sillas', '162-V', 'Da igual el objeto: no puedes apartar la calle.'],
      ['m3', 'Poner conos, porque se ven oficiales', '162-V', 'Tampoco puedes usar conos sin autorización.'],
    ],
  }),
  ficha('F29', 'C', {
    titulo: 'Golpe a un auto estacionado',
    pregunta: 'Golpeaste un auto estacionado y su dueño no está. No hay heridos. ¿Qué haces?',
    opciones: [
      ['bien', 'Quedarme ahí e informar a la Secretaría', null, 'Si causas daños, debes detenerte, permanecer en el lugar e informar para que tomen conocimiento.'],
      ['m1', 'Dejar una nota con mi teléfono e irme', '400-I', 'La nota no sustituye permanecer en el lugar e informar.'],
      ['m2', 'Irme, porque el golpe es pequeño', '400-I', 'La obligación existe aunque el daño sea pequeño.'],
      ['m3', 'Irme y reportarlo mañana', '400-I', 'Debes permanecer en el lugar e informar en ese momento.'],
    ],
  }),
  // ───────── Medio ─────────
  ficha('M14', 'C', {
    titulo: 'Bastón blanco',
    pregunta: 'Una persona en la banqueta levanta su bastón blanco hacia arriba. No hay paso pintado. ¿Qué haces?',
    opciones: [
      ['bien', 'Detenerme y dejarla cruzar', null, 'Con el bastón hacia arriba pide auxilio para cruzar, y tiene derecho de paso permanente.'],
      ['m1', 'Pasar, porque aquí no hay paso peatonal', '191', 'Su derecho de paso es permanente: no depende de que haya un paso pintado.'],
      ['m2', 'Pasar, porque todavía no baja a la calle', '191', 'Levantar el bastón ya es su señal para cruzar.'],
      ['m3', 'Bajar la velocidad y pasar con cuidado', '191', 'Bajar la velocidad no es darle el paso.'],
    ],
  }),
  ficha('M15', 'C', {
    titulo: 'Salir del estacionamiento',
    pregunta: 'Estás estacionado junto a la acera y quieres incorporarte. Un auto se acerca por ese carril. ¿Qué haces?',
    opciones: [
      ['bien', 'Esperar a que pase y salir poco a poco', null, 'Al iniciar la marcha cedes el paso a los vehículos que ya están en movimiento.'],
      ['m1', 'Salir rápido, antes de que llegue', '196-III', 'Quien inicia la marcha cede el paso; no se lo gana.'],
      ['m2', 'Encender la direccional y salir', '196-III', 'La direccional avisa, pero no te da la preferencia.'],
      ['m3', 'Asomar el frente para que me deje entrar', '196-III', 'Lo obligas a frenar o a esquivarte, cuando él tiene el paso.'],
    ],
  }),
  ficha('M16', 'C', {
    titulo: 'Llanta sin aire',
    pregunta: 'Una llanta se quedó sin aire. El taller está a cinco calles. ¿Qué haces?',
    opciones: [
      ['bien', 'Orillarme y cambiarla antes de seguir', null, 'No puedes circular con una llanta totalmente desinflada que dañe el pavimento.'],
      ['m1', 'Ir despacio hasta el taller', '215', 'Está prohibido circular así, aunque vayas despacio.'],
      ['m2', 'Avanzar pegado a la orilla', '215', 'Por la orilla también dañas el pavimento.'],
      ['m3', 'Avanzar con las intermitentes encendidas', '215', 'Avisar a los demás no permite circular con la llanta desinflada.'],
    ],
  }),
  ficha('M17', 'C', {
    titulo: 'Salir de la vía rápida',
    pregunta: 'Vas por una vía de acceso controlado y ves tu destino a un lado. La salida está más adelante. ¿Qué haces?',
    opciones: [
      ['bien', 'Seguir hasta la salida señalizada', null, 'En estas vías solo se entra y se sale por los lugares designados.'],
      ['m1', 'Salir por la brecha que hicieron otros autos', '220', 'Una brecha no es un lugar designado para salir.'],
      ['m2', 'Cruzar el pasto si no viene nadie', '220', 'Está prohibido aunque no haya otros autos.'],
      ['m3', 'Salir por el pasto muy despacio', '220', 'La velocidad no importa: ahí no está permitido salir.'],
    ],
  }),
  ficha('M18', 'C', {
    titulo: 'Auxiliar escolar',
    pregunta: 'En una zona escolar, un auxiliar con chaleco te indica alto. No ves a nadie cruzando. ¿Qué haces?',
    opciones: [
      ['bien', 'Detenerme hasta que me dé el paso', null, 'Los conductores deben respetar las indicaciones del auxiliar escolar.'],
      ['m1', 'Seguir, porque no es agente de tránsito', '174', 'En las zonas escolares, el auxiliar también da indicaciones obligatorias.'],
      ['m2', 'Seguir, porque nadie está cruzando', '174', 'Debes respetar la indicación aunque no veas la razón.'],
      ['m3', 'Bajar la velocidad y pasar', '174', 'Te indicó alto, no reducir la velocidad.'],
    ],
  }),
  ficha('M19', 'C', {
    titulo: 'Dos carriles a la derecha',
    pregunta: 'Vas por el carril izquierdo y necesitas llegar al derecho. ¿Cómo cambias?',
    opciones: [
      ['bien', 'De carril en carril, con direccional y verificando', null, 'El cambio se hace de forma escalonada, con seguridad y usando las direccionales.'],
      ['m1', 'Cruzando los dos carriles de una vez, con direccional', '226', 'Se debe pasar de carril en carril, no todos de una vez.'],
      ['m2', 'De carril en carril, pero sin direccional', '226', 'En cada cambio debes usar la direccional.'],
      ['m3', 'Con direccional, sin revisar: ellos me dan espacio', '226', 'Primero debes cerciorarte de que puedes hacerlo con seguridad.'],
    ],
  }),
  ficha('M20', 'C', {
    titulo: 'Carriles contrarios vacíos',
    pregunta: 'En esta calle hay dos carriles por sentido. Los tuyos van lentos y los contrarios están vacíos. ¿Qué haces?',
    opciones: [
      ['bien', 'Seguir en los carriles de mi lado', null, 'En vías de cuatro carriles con dos sentidos no se circula a la izquierda de la línea central.'],
      ['m1', 'Adelantar por los carriles contrarios', '229', 'No puedes pasar a la izquierda de la línea central, aunque esté vacío.'],
      ['m2', 'Usar el lado contrario solo hasta la esquina', '229', 'La regla no permite tramos cortos.'],
      ['m3', 'Avanzar sobre la línea central', '229', 'La mitad de tu auto quedaría del lado izquierdo de la línea.'],
    ],
  }),
  ficha('M21', 'C', {
    titulo: 'El camellón es bajo',
    pregunta: 'Quieres regresar y solo te separa un camellón bajo. El retorno está más adelante. ¿Qué haces?',
    opciones: [
      ['bien', 'Seguir hasta el retorno', null, 'El camellón no se cruza, aunque sea bajo.'],
      ['m1', 'Subir despacio y cruzar el camellón', '232', 'Ningún vehículo puede cruzar por el espacio divisorio.'],
      ['m2', 'Cruzar si no viene nadie', '232', 'Está prohibido aunque la avenida esté vacía.'],
      ['m3', 'Subirme al camellón y esperar ahí', '232', 'Tampoco puedes detenerte y estacionarte en él.'],
    ],
  }),
  ficha('M22', 'C', {
    titulo: 'Estación de bomberos',
    pregunta: 'Te acercas a la salida de los bomberos. No se oye ninguna sirena y vas dentro del límite. ¿Qué haces?',
    opciones: [
      ['bien', 'Bajar la velocidad al pasar', null, 'En la salida de vehículos de emergencia se baja la velocidad, sin importar el límite.'],
      ['m1', 'Mantener mi velocidad, porque voy dentro del límite', '238-VI', 'Aquí debes reducir aunque respetes el límite.'],
      ['m2', 'Reducir solo si oigo una sirena', '238-VI', 'La obligación es por el lugar, no por la sirena.'],
      ['m3', 'Acelerar para pasar pronto', '238-VI', 'Debes hacer lo contrario: bajar la velocidad.'],
    ],
  }),
  ficha('M23', 'C', {
    titulo: 'Sales de tu cochera',
    pregunta: 'Sales de tu cochera y una persona camina por la banqueta. ¿Qué haces?',
    opciones: [
      ['bien', 'Esperar a que pase y después salir', null, 'Quien sale de una cochera cede el paso a los peatones y a los vehículos.'],
      ['m1', 'Salir antes de que llegue', '244', 'Ella tiene el paso; debes esperar.'],
      ['m2', 'Avanzar despacio para que se detenga', '244', 'Obligarla a parar no es cederle el paso.'],
      ['m3', 'Avanzar y quedarme sobre la banqueta', '244', 'Le tapas el camino en lugar de cederle el paso.'],
    ],
  }),
  ficha('M24', 'C', {
    titulo: 'Sales en reversa',
    pregunta: 'Sales en reversa de un cajón y un auto viene de frente por la calle. ¿Qué haces?',
    opciones: [
      ['bien', 'Esperar a que pase y después salir', null, 'Quien va en reversa cede el paso a quien circula de frente.'],
      ['m1', 'Salir rápido, antes de que llegue', '246', 'Él tiene el paso, aunque creas que alcanzas a salir.'],
      ['m2', 'Salir despacio para que me vea y frene', '246', 'Ir despacio no te da la preferencia.'],
      ['m3', 'Sacar la mitad del auto y esperar ahí', '246', 'La mitad de tu auto ya le estorba el paso.'],
    ],
  }),
  ficha('M25', 'C', {
    titulo: 'Ves la tienda tarde',
    pregunta: 'Un auto va detrás de ti y ves de repente la tienda que buscabas. ¿Qué haces?',
    opciones: [
      ['bien', 'Seguir y buscar dónde detenerme poco a poco', null, 'Solo puedes frenar bruscamente por razones de seguridad.'],
      ['m1', 'Frenar de golpe, antes de pasarme', '248', 'Encontrar una tienda no es una razón de seguridad.'],
      ['m2', 'Encender las intermitentes y frenar de golpe', '248', 'Las intermitentes no justifican frenar bruscamente.'],
      ['m3', 'Frenar fuerte un momento para leer el letrero', '248', 'Sigue siendo un frenado brusco sin razón de seguridad.'],
    ],
  }),
  ficha('M26', 'C', {
    tipo: 'carril',
    titulo: 'Flechas en el piso',
    pregunta: 'Vas a seguir de frente. ¿Qué carril tomas?',
    opciones: [
      ['A', 'Carril A, izquierdo', '253', 'Ese carril es solo para dar vuelta a la izquierda.'],
      ['B', 'Carril B, central', null, 'La flecha del carril central indica seguir de frente.'],
      ['C', 'Carril C, derecho', '253', 'Ese carril es solo para dar vuelta a la derecha.'],
    ],
  }),
  ficha('M27', 'C', {
    titulo: 'Te están adelantando',
    pregunta: 'En una carretera de dos carriles, un auto ya te está adelantando por la izquierda. ¿Qué haces?',
    opciones: [
      ['bien', 'Mantenerme a la derecha, sin acelerar', null, 'Debes tomar tu extrema derecha y no aumentar la velocidad hasta que termine de adelantarte.'],
      ['m1', 'Acelerar para que no me pase', '255-VI', 'No puedes aumentar la velocidad hasta que te haya adelantado por completo.'],
      ['m2', 'Acelerar solo un poco', '255-VI', 'Cualquier aumento alarga su maniobra y lo pone en peligro.'],
      ['m3', 'Acercarme al centro para que desista', '255-VI', 'Debes tomar tu extrema derecha, no estorbarle.'],
    ],
  }),
  ficha('M28', 'C', {
    tipo: 'lugar',
    titulo: 'Calle con ciclovía',
    pregunta: 'En esta calle hay ciclovía. ¿En qué lugar puedes estacionarte?',
    opciones: [
      ['A', 'Lugar A, a la mitad de las marcas', '267-Bis', 'El auto debe quedar completo dentro de las marcas.'],
      ['B', 'Lugar B, dentro de las marcas blancas', null, 'Junto a una ciclovía solo te estacionas dentro de las marcas blancas con el signo de estacionamiento.'],
      ['C', 'Lugar C, donde no hay marcas', '267-Bis', 'Sin marcas blancas no puedes estacionarte en esta calle.'],
      ['D', 'Lugar D, sobre la ciclovía', '267-Bis', 'La ciclovía queda fuera de las marcas de estacionamiento.'],
    ],
  }),
  ficha('M29', 'C', {
    titulo: 'Vas a seguir de frente',
    pregunta: 'Vas a cruzar la calle y seguir de frente. ¿Qué luces usas para avisar?',
    opciones: [
      ['bien', 'Ninguna: solo sigo de frente', null, 'Las direccionales y las intermitentes son para maniobras y emergencias. Seguir de frente no lo es.'],
      ['m1', 'Las intermitentes, para avisar que sigo', '276', 'Confunden a los demás y aquí son innecesarias.'],
      ['m2', 'La direccional izquierda, por precaución', '276', 'Anuncia una vuelta que no vas a hacer.'],
      ['m3', 'Las intermitentes, solo al cruzar', '276', 'Usarlas un momento también es innecesario.'],
    ],
  }),
  ficha('M30', 'C', {
    titulo: 'Ceda el paso',
    pregunta: 'Llegas a una señal de ceda el paso y un auto viene por la avenida. ¿Qué haces?',
    opciones: [
      ['bien', 'Reducir y detenerme si hace falta, para que pase', null, 'Con esta señal bajas la velocidad o te detienes para ceder el paso.'],
      ['m1', 'Entrar, porque la señal no dice alto', '312-II', 'No siempre obliga a parar, pero sí a ceder el paso.'],
      ['m2', 'Entrar rápido, antes de que llegue', '312-II', 'Él tiene la preferencia; no debes ganarle el paso.'],
      ['m3', 'Entrar despacio para que él frene', '312-II', 'Obligarlo a frenar es no cederle el paso.'],
    ],
  }),
  // ───────── Difícil ─────────
  ficha('D14', 'C', {
    titulo: 'Permiso para aprender',
    pregunta: 'Tienes permiso para aprender a conducir, tu instructor te acompaña y son las 18:30. ¿Qué haces?',
    opciones: [
      ['bien', 'Dejar que maneje mi instructor', null, 'El permiso para aprender solo es válido de 06:00 a 18:00 horas.'],
      ['m1', 'Practicar en una calle tranquila', '121', 'El horario se aplica en cualquier calle.'],
      ['m2', 'Practicar con las luces encendidas', '121', 'El problema es el horario del permiso, no la iluminación.'],
      ['m3', 'Conducir solo el tramo de vuelta a casa', '121', 'Después de las 18:00 el permiso no te autoriza a conducir.'],
    ],
  }),
  ficha('D15', 'C', {
    titulo: 'Atravesar la ciclovía',
    pregunta: 'Vas a entrar a un estacionamiento y debes atravesar la ciclovía. Viene un ciclista. ¿Qué haces?',
    opciones: [
      ['bien', 'Esperar a que pase y después entrar', null, 'El ciclista tiene preferencia cuando atraviesas la ciclovía para entrar a un inmueble.'],
      ['m1', 'Entrar, porque ya puse la direccional', '193-Quater', 'La direccional no te da la preferencia.'],
      ['m2', 'Entrar rápido, antes de que llegue', '193-Quater', 'Él tiene el paso; no debes ganárselo.'],
      ['m3', 'Avanzar y detenerme sobre la ciclovía', '193-Quater', 'Le cierras el paso en su propio carril.'],
    ],
  }),
  ficha('D16', 'C', {
    titulo: 'Isleta pintada',
    pregunta: 'Vas por el carril de la salida, pero quieres seguir de frente. Te separa una isleta pintada en el piso. ¿Qué haces?',
    opciones: [
      ['bien', 'Tomar la salida y regresar por otra calle', null, 'La isleta no se pisa. Si ya pasaste el punto para elegir, toma la salida.'],
      ['m1', 'Cruzar sobre las rayas, porque no hay borde', '222', 'La prohibición incluye las marcas pintadas, no solo las que tienen borde.'],
      ['m2', 'Cruzarla si no viene nadie', '222', 'Está prohibido aunque el otro carril esté vacío.'],
      ['m3', 'Cruzar solo la punta, donde es angosta', '222', 'Cualquier parte de la isleta está prohibida.'],
    ],
  }),
  ficha('D17', 'G', {
    tipo: 'carril',
    titulo: 'Tres carriles, dos sentidos',
    pregunta: 'Esta calle tiene tres carriles y dos sentidos. Vas de frente, sin adelantar a nadie. ¿Qué carril tomas?',
    opciones: [
      ['A', 'Carril A, izquierdo', '228', 'El carril izquierdo está asignado al servicio público.'],
      ['B', 'Carril B, central', '228', 'El central solo se usa para adelantar o para dar vuelta a la izquierda.'],
      ['C', 'Carril C, derecho', null, 'El derecho es tu carril. El central solo se usa para adelantar o para dar vuelta a la izquierda.'],
    ],
    aviso: 'Criterio aplicado: el art. 228 asigna el carril izquierdo al servicio público, pero no dice en qué sentido circula. El juego solo evalúa que un auto particular que va de frente debe usar el derecho.',
  }),
  ficha('D18', 'C', {
    titulo: 'Bajada larga',
    pregunta: 'Bajas una pendiente larga en carretera. ¿Cómo controlas la velocidad?',
    opciones: [
      ['bien', 'Con el motor, en una velocidad baja', null, 'En una bajada debes controlar la velocidad con el motor.'],
      ['m1', 'En neutral, para gastar menos gasolina', '239', 'Está prohibido bajar en neutral: pierdes la ayuda del motor.'],
      ['m2', 'Con el embrague oprimido y frenando', '239', 'Con el embrague oprimido, el motor no ayuda a controlar la velocidad.'],
      ['m3', 'En neutral, frenando de vez en cuando', '239', 'Los frenos pueden calentarse, y bajar en neutral está prohibido.'],
    ],
  }),
  ficha('D19', 'C', {
    titulo: 'Vuelta en U',
    pregunta: 'Quieres dar vuelta en U, pero estás junto a una curva que no deja ver quién viene. ¿Qué haces?',
    opciones: [
      ['bien', 'Seguir hasta un lugar con buena visibilidad', null, 'La vuelta en U está prohibida donde otros conductores no pueden verte a tiempo.'],
      ['m1', 'Dar la vuelta rápido', '252', 'Quien sale de la curva no alcanza a verte, aunque lo hagas rápido.'],
      ['m2', 'Dar la vuelta con las intermitentes encendidas', '252', 'Las luces no se ven detrás de la curva.'],
      ['m3', 'Dar la vuelta en dos partes, asomándome antes', '252', 'Te quedas atravesado donde no pueden verte.'],
    ],
  }),
  ficha('D20', 'G', {
    titulo: 'Cerca del cruce',
    pregunta: 'Vas detrás de un auto lento y faltan 10 metros para el cruce. ¿Qué haces?',
    opciones: [
      ['bien', 'Esperar y adelantarlo después del cruce', null, 'No se adelanta por la izquierda desde 15 metros antes de una intersección.'],
      ['m1', 'Adelantarlo antes de llegar al cruce', '256-II', 'A 10 metros ya estás dentro de la zona prohibida.'],
      ['m2', 'Adelantarlo, porque la raya es discontinua', '256-II', 'La raya lo permite en otros tramos, pero no a menos de 15 metros del cruce.'],
      ['m3', 'Adelantarlo si no viene nadie de frente', '256-II', 'La prohibición se aplica aunque el carril contrario esté libre.'],
    ],
    aviso: 'Criterio aplicado: el catálogo tiene dos filas parecidas. La fracción I aparece como leve y la II como grave. La regla de los 15 metros está en la fracción II, así que aquí cuenta como grave.',
  }),
  ficha('D21', 'C', {
    tipo: 'lugar',
    titulo: 'Emergencia en la ciudad',
    pregunta: 'Tu auto se detuvo por una falla en una calle de la ciudad. ¿Dónde colocas la señal de advertencia?',
    opciones: [
      ['A', 'Lugar A, a 30 metros', null, 'En zonas urbanas, el dispositivo va a 30 metros del auto detenido.'],
      ['B', 'Lugar B, a 20 metros', '263', 'Faltan 10 metros: la distancia es de 30.'],
      ['C', 'Lugar C, a 10 metros', '263', 'Es muy cerca para que los demás reaccionen. La distancia es de 30 metros.'],
      ['D', 'Lugar D, a 3 metros', '263', 'Casi no avisa a nadie. La distancia es de 30 metros.'],
    ],
  }),
  ficha('D22', 'C', {
    tipo: 'lugar',
    titulo: 'Oriente, poniente, norte o sur',
    pregunta: 'Las calles son de doble sentido y el norte está arriba. ¿En qué lugar puedes estacionarte?',
    opciones: [
      ['A', 'Lugar A, costado norte', '267', 'El costado norte no está permitido en calles de doble sentido, salvo que una señal lo indique.'],
      ['B', 'Lugar B, costado poniente', '267', 'El costado poniente no está permitido en calles de doble sentido, salvo que una señal lo indique.'],
      ['C', 'Lugar C, costado oriente', null, 'El costado oriente también está permitido en calles de doble sentido.', true],
      ['D', 'Lugar D, costado sur', null, 'En calles de doble sentido te estacionas en el costado oriente o en el sur.'],
    ],
  }),
  ficha('D23', 'C', {
    titulo: 'Tablones que sobresalen',
    pregunta: 'Es de día y tu camioneta lleva tablones que salen un metro por atrás. ¿Qué les colocas?',
    opciones: [
      ['bien', 'Un indicador a rayas y dos banderolas rojas', null, 'Si la carga sale más de 50 centímetros, de día lleva el indicador de peligro y dos banderolas rojas.'],
      ['m1', 'Solo una banderola roja', '281', 'Faltan el indicador de peligro y la otra banderola.'],
      ['m2', 'Solo el indicador a rayas', '281', 'De día también debe llevar dos banderolas rojas en los extremos.'],
      ['m3', 'Nada, porque es de día y se ven bien', '281', 'La señalización es obligatoria también de día.'],
    ],
  }),
  ficha('D24', 'C', {
    titulo: 'Obra en el cruce',
    pregunta: 'Tienes luz verde, pero una señal de obra desvía a todos a la derecha. ¿Qué haces?',
    opciones: [
      ['bien', 'Seguir el desvío a la derecha', null, 'La señalización temporal que cambia el uso de la vía va antes que el semáforo.'],
      ['m1', 'Seguir de frente, porque tengo luz verde', '298-II', 'La señal de obra tiene prioridad sobre el semáforo.'],
      ['m2', 'Seguir de frente si no veo trabajadores', '298-II', 'La señal vale aunque no haya nadie trabajando.'],
      ['m3', 'Seguir de frente despacio', '298-II', 'Ir despacio no cambia la indicación: hay que desviarse.'],
    ],
  }),
  ficha('D25', 'C', {
    titulo: 'Trabajador con bandera',
    pregunta: 'En una obra, el trabajador está frente a ti con la bandera extendida hacia un lado. ¿Qué haces?',
    opciones: [
      ['bien', 'Hacer alto y esperar su señal', null, 'El brazo con la bandera extendido horizontalmente significa alto.'],
      ['m1', 'Pasar despacio, porque solo pide precaución', '322-I', 'Para pedir precaución agita la bandera de arriba hacia abajo.'],
      ['m2', 'Pasar, porque me está dando el paso', '322-I', 'Para dar el paso se pone de perfil, con la bandera hacia abajo.'],
      ['m3', 'Pasar si no hay máquinas en el camino', '322-I', 'Debes obedecer su señal aunque veas el camino libre.'],
    ],
  }),
  ficha('D26', 'C', {
    titulo: 'Medicamento que da sueño',
    pregunta: 'Tomaste un medicamento recetado y te sientes mareado y con mucho sueño. ¿Qué haces?',
    opciones: [
      ['bien', 'No conducir y pedir que otra persona maneje', null, 'Los medicamentos cuentan si alteran tu estado para conducir sin peligro.'],
      ['m1', 'Conducir, porque me lo recetó un médico', '332', 'La receta no quita el efecto que tiene sobre ti.'],
      ['m2', 'Conducir despacio y con las ventanas abiertas', '332', 'El medicamento sigue alterando tu estado.'],
      ['m3', 'Tomar un café y conducir', '332', 'El café no elimina el efecto del medicamento.'],
    ],
  }),
  ficha('D27', 'C', {
    titulo: 'Retirar el auto',
    pregunta: 'Tuviste un choque sin heridos. El agente ya tomó nota y dispone que retires tu auto. ¿Qué haces?',
    opciones: [
      ['bien', 'Moverlo fuera de la calle', null, 'Cuando el agente o el perito lo dispone, debes retirarlo para evitar otros accidentes.'],
      ['m1', 'Dejarlo ahí hasta que llegue mi seguro', '401', 'Debes retirarlo cuando el agente lo dispone, aunque no haya llegado el seguro.'],
      ['m2', 'Dejarlo hasta ponerme de acuerdo con el otro conductor', '401', 'El acuerdo puede hacerse con los autos fuera de la calle.'],
      ['m3', 'Dejarlo y encender las intermitentes', '401', 'El agente dispuso retirarlo; señalarlo no basta.'],
    ],
  }),
  ficha('D28', 'C', {
    titulo: 'Licencia suspendida',
    pregunta: 'Tu licencia está suspendida y tienes que ir a trabajar. ¿Qué haces?',
    opciones: [
      ['bien', 'Ir en autobús', null, 'Durante la suspensión no puedes conducir ningún vehículo. El autobús sí es una opción.'],
      ['m1', 'Conducir solo de la casa al trabajo', '453', 'La suspensión no permite trayectos cortos ni necesarios.'],
      ['m2', 'Conducir el auto de un familiar', '453', 'La prohibición es para cualquier vehículo, no solo para el tuyo.'],
      ['m3', 'Conducir temprano, cuando no hay tráfico', '453', 'La suspensión vale a cualquier hora.'],
    ],
  }),
  ficha('D29', 'C', {
    titulo: 'Detrás de la ambulancia',
    pregunta: 'Una ambulancia con la sirena encendida abre camino entre el tráfico. Vas con prisa. ¿Qué haces?',
    opciones: [
      ['bien', 'Dejar que se aleje y seguir a mi paso', null, 'Ningún conductor debe seguir a un vehículo de emergencia en funciones.'],
      ['m1', 'Seguirla de cerca para avanzar más rápido', '286', 'Está prohibido seguirla, y puede frenar de repente.'],
      ['m2', 'Seguirla dejando un auto de distancia', '286', 'La prohibición es seguirla, a cualquier distancia corta.'],
      ['m3', 'Seguirla con las intermitentes encendidas', '286', 'Las intermitentes no convierten tu auto en vehículo de emergencia.'],
    ],
  }),
];
