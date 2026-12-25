# YucaDriver: definición del proyecto

**Estado: plan aprobado.** Las 88 situaciones están construidas; las 50 agregadas después (F13 a F29, M14 a M30 y D14 a D29) están en revisión y cada una evalúa un artículo distinto. **Cambio del 24-dic-2026:** una sola infracción por pregunta; se replantearon las situaciones y se agregaron variantes (M13 y D13).

Fuente jurídica única: Reglamento de la Ley de Tránsito y Vialidad del Estado de Yucatán, última reforma D.O. 26-mayo-2025 (en adelante, RLTV).

## 1. Qué es

Juego web en 3D con cámara aérea inclinada, en español y para celular vertical. El jugador es el conductor de un automóvil particular. Ve una situación vial, elige qué hacer, observa la consecuencia y lee el fundamento jurídico. Empieza con una licencia de 9 puntos y la pierde si sus infracciones la agotan.

## 2. Decisiones acordadas

| Tema | Decisión |
|---|---|
| Puntos | Sistema oficial: 9 puntos; leve −1, grave −3, muy grave = suspensión (arts. 453 y 454) |
| Situaciones | Solo decisiones del conductor: acción, carril o lugar. No se juzga a otros conductores |
| Gráficos | 3D real con Three.js y cámara fija; todo dibujado por código |
| Criterio legal | Se elige al inicio entre tres modos (sección 5) |
| Dificultad | Por complejidad de la regla, no por gravedad |
| Recuperación | Cada nivel representa un año; al empezarlo vuelves a 9 puntos |
| Contenido | 88 situaciones: 29 en Fácil, 30 en Medio y 29 en Difícil; cada partida usa 8 |
| Una infracción por pregunta | Cada pregunta evalúa una sola regla. Todas sus opciones incorrectas cometen esa misma infracción y la escena no mezcla temas |
| Descuento | Según la gravedad de esa infracción |
| Art. 195 | Solo se aplica cuando la imprudencia es el tema de la situación |
| Opciones | 4 en decisiones; en carriles, tantas como carriles haya |
| Tiempo | Sin límite |
| Fundamento | Resumen + cita textual desplegable |
| Avance | Desbloqueo progresivo |
| Plataforma | Solo celular vertical; en computadora se ve dentro de un marco vertical |
| Publicación | Sitio estático, sin cuentas ni servidor |

## 3. Assets

**No se necesita ningún asset, así que no hay documento de prompts.** Autos, calles, vegetación, fachadas, personas, señales y licencia se construyen con geometría, SVG y CSS. Los sonidos se sintetizan con Web Audio y se pueden silenciar.

Si después quieres más detalle visual, podremos añadir texturas y preparar entonces sus prompts.

## 4. Reglas de puntos

| Gravedad | Efecto | Fundamento |
|---|---|---|
| Leve | −1 | Art. 454, fracción I |
| Grave | −3 | Art. 454, fracción II |
| Muy grave | Suspensión inmediata | Art. 454, tercer párrafo |

El reglamento **acumula** puntos hasta 9. El juego muestra lo mismo como cuenta regresiva: "te quedan 9 antes de la suspensión".

**Pantalla de suspensión (art. 454):**

- Solo leves: 3 meses.
- Solo graves: 6 meses.
- Leves y graves combinadas: 4 meses y 15 días.
- Muy grave: 6 meses la primera vez y 12 la segunda. El navegador recuerda si ya hubo una.

**Una sola infracción por pregunta:**

1. Todas las opciones incorrectas infringen el mismo artículo. Solo en velocidad puede variar la gravedad, porque el propio art. 236 la aumenta al superar 30%.
2. La escena y las opciones no introducen otros temas. Por ejemplo, no se combina un alto con exceso de velocidad ni un peatón con una elección de carril.
3. Si dos normas castigan la misma conducta, se muestra solo una, la más específica. Es un criterio nuestro.
4. Una infracción sin fila en el catálogo ni mención en los arts. 446 y 447 es leve (art. 445). Se muestra "sin monto específico".
5. Las multas se muestran en UMA, no en pesos, porque el valor de la UMA no está en el RLTV.

**Respuestas válidas adicionales:** si el reglamento permite más de una conducta, la pregunta puede tener dos respuestas válidas. Ambas cuentan como acierto y no restan puntos. Ejemplo: en D04, esperar el verde es válido porque el art. 251 dice que la vuelta continua en rojo no es obligatoria.

**Lugares emblemáticos:** las escenas recrean sitios de Yucatán. No se nombra ni se le hace un acercamiento: el jugador lo reconoce por sí mismo.

| Escena | Lugar |
|---|---|
| Glorieta (M01, M02, M13) | Monumento a la Patria |
| Semáforo (F01) | Palacio Cantón |
| Vuelta a la derecha en rojo (D04) | Gran Museo del Mundo Maya |
| Vuelta con auto adelante (D13) | Casas Cámara |
| F02, F11, M08, D03, D11 | Catedral de Mérida |
| F07, M12 | Convento amarillo de Izamal |
| F03, M03, D12 | Arco colonial del Centro de Mérida |
| F09, F12, M05, M11 | Palacio Cantón |
| F10, M10, D06 | Casas Cámara |
| M04, D10 | Gran Museo del Mundo Maya |
| M06, M09, D09 | Hacienda henequenera |
| M07, D08 | Malecón y faro de Progreso |
| D01 | Periférico, con paso elevado |
| D05 | Lagunas rosas de Las Coloradas |
| D07 | Pirámide de Chichén Itzá |
| F04, F05, F06, F08, D02 | Calles y escuela genéricas |
| F14, F23, M14, M29, D14, D22, D28 | Catedral de Mérida |
| F20, M19, M30, D20 | Convento amarillo de Izamal |
| F16, M15, M21, D21, D24 | Casas Cámara |
| F18, F29, M20, D17, D27 | Palacio Cantón |
| F27, M26, D29 | Gran Museo del Mundo Maya |
| F21, M17, M28, D16, D23 | Hacienda henequenera |
| F19, F26, M27, D18 | Pirámide de Chichén Itzá |
| F24, M16, D25 | Arco colonial del Centro de Mérida |
| F25 | Malecón y faro de Progreso |
| F13, F15, F17, F22, F28, M18, M22 a M25, D15, D19, D26 | Calles, comercios y escuela genéricos |

En D05 la carretera se dibuja acortada (10 m de escena equivalen a 50 m) y la pantalla lo avisa.

Son versiones simplificadas, hechas a partir de descripciones publicadas y sin fotografías a la vista: colores y proporciones son aproximados y conviene revisarlos. El trazo de las calles, los carriles y las señales son del juego, no los del lugar real; el juego lo avisa en "Cómo se juega". El lugar nunca debe tapar lo necesario para decidir.

**Señalización visible:** la escena muestra todo lo que hace falta para decidir. El semáforo queda siempre a la vista, sin letreros encima. En las vueltas continuas hay un letrero; es una ayuda visual del juego, porque el art. 251 permite la maniobra sin exigir señal. Su formato (rectángulo horizontal blanco con letras, símbolo y filete negros) sigue el art. 316.

## 5. Selector de criterio legal

Cada situación lleva una etiqueta: **C** (clara), **G** (solo hay discrepancia en la gravedad o la sanción) o **A** (texto ambiguo o que exige interpretación).

| Modo | Incluye | Situaciones | Qué ve el jugador |
|---|---|---|---|
| **Estricto** | C | 79 | Solo reglas sin conflicto detectado |
| **Criterio fijo** | C + G | 85 | Si difiere la gravedad, manda el Anexo I, con aviso |
| **Completo** | C + G + A | 88 | Además, los textos ambiguos, con la lectura usada y la alternativa |

- Para que la diferencia se note, cada partida reserva hasta la mitad de sus lugares (4 de 8) a situaciones G o A del nivel que el modo permita; el resto se sortea entre las claras.
- El desbloqueo de niveles se comparte entre modos, para que puedas compararlos sin repetir el avance.
- El modo aparece en la pantalla de resultados.

El detalle de cada conflicto está en [02-contradicciones-del-reglamento.md](02-contradicciones-del-reglamento.md).

## 6. Flujo del juego

1. **Inicio:** jugar, elegir criterio legal, sonido y aviso legal.
2. **Niveles:** Fácil abierto; Medio y Difícil con candado.
3. **Licencia:** tarjeta ficticia con 9 puntos, sin imitar una licencia oficial.
4. **Situación:** animación breve, pausa y pregunta. Se puede repetir la animación.
5. **Respuesta:** botones, o toque directo en el carril o lugar (A, B, C, D). Un botón de confirmar evita toques accidentales.
6. **Consecuencia:** la escena muestra lo elegido y, si fue incorrecto, también la maniobra correcta. Sin sangre ni imágenes explícitas.
7. **Fundamento:** resultado, puntos perdidos, explicación, artículo y fracción, gravedad, multa en UMA y texto literal desplegable. También se explica por qué fallan las demás opciones.
8. **Final:** resultados con repaso de errores, o suspensión con opción de reintentar.

Se supera un nivel al terminar las 8 situaciones con al menos 1 punto. La calificación (aciertos de 8) es informativa.

## 7. Banco de situaciones

✓ marca la opción correcta. Todas las incorrectas cometen la infracción de la cuarta columna, con los puntos entre paréntesis; **S** es suspensión inmediata. Los textos finales se pulirán sin cambiar la conducta.

### Fácil: una regla conocida

| ID | Tipo | Situación | Infracción evaluada | Correcta | Incorrectas |
|---|---|---|---|---|---|
| F01 | C | Semáforo en rojo y vas de frente | 308 I (−3) | ✓ Detenerte antes de la línea y esperar el verde | Pasar despacio si no viene nadie · Detenerte un momento y seguir en rojo · Detenerte después de la línea |
| F02 | C | Un peatón cruza por un paso marcado | 241 (−3) | ✓ Detenerte y cederle el paso | Pasar antes que él · Reducir y pasar frente a él · Avanzar para que se detenga |
| F03 | C | Suena tu celular en marcha | 197 I (−3) | ✓ No usarlo, o contestar con manos libres | Contestar con el teléfono en la mano · Escribir un mensaje · Grabar un audio con el teléfono en la mano |
| F04 | C | Vas a arrancar con tres pasajeros; todos los asientos tienen cinturón | 204 I (−3) | ✓ Todos con cinturón | Solo tú · Solo los de adelante · Nadie, por ser trayecto corto |
| F05 | C | Niños cruzan frente a su escuela | 176 III (−3) | ✓ Alto total y cederles el paso | Reducir sin detenerte · Pasar antes de que lleguen a tu carril · Avanzar poco a poco entre ellos |
| F06 | G | ¿A qué velocidad pasas por la zona escolar? | 236 VI (−3 o S) | ✓ 20 km/h | 24 km/h (−3) · 40 km/h (S) · 60 km/h (S) |
| F07 | C | Señal de alto | 242 I (−1) | ✓ Detenerte por completo antes del cruce | Reducir y seguir · Seguir porque no viene nadie · Detenerte cuando ya entraste al cruce |
| F08 | C | Un operativo te pide la prueba de alcohol | 326 (S) | ✓ Acceder a la prueba | Negarte · Pedir que la haga tu pasajero en tu lugar · Retirarte sin hacerla |
| F09 | C | Elige dónde estacionarte según el color de la guarnición | 265 VII (−1) | ✓ A: sin pintura | B: amarilla · C: roja · D: mitad sin pintura y mitad amarilla |
| F10 | C | Ambulancia con sirena y torreta detrás de ti | 287 (−3) | ✓ Reducir, orillarte a la derecha fuera de la intersección y ceder | Mantener carril y velocidad · Acelerar para ir delante de ella · Detenerte dentro de la intersección |
| F11 | C | Elige carril (3) para dar vuelta continua a la derecha, con luz verde | 251 I (−1) | ✓ C: derecho | A: izquierdo · B: central |
| F12 | G | Chocaste y hay una persona lesionada | 399 II (S) | ✓ Permanecer, avisar y facilitar asistencia | Huir · Irte y reportarlo mañana · Dejar tus datos y no volver |
| F13 | C | Vas a llevar en tu auto a una niña de 3 años. ¿Cómo viaja? | 48 (−3) | ✓ En una silla porta-infante, en el asiento de atrás | En brazos de un familiar, en el asiento de atrás · Atrás, con el cinturón de seguridad de adulto · En la silla porta-infante, en el asiento de adelante |
| F14 | C | Un agente te pide tu licencia de conducir. | 120 (−1) | ✓ Presentarla y entregársela | Decirle que la dejé en casa · Mostrarla de lejos, sin entregársela · No darla, porque no cometí ninguna falta |
| F15 | C | Terminaste tu refresco y te queda la botella de vidrio. ¿Qué haces con ella? | 205 VI (−3) | ✓ Guardarla en el auto y tirarla en un bote de basura | Lanzarla al camellón, donde no estorba · Arrojarla por la ventana si no viene nadie · Aventarla junto a la banqueta, sin que se rompa |
| F16 | C | Ya te estacionaste y vas a bajar. Un ciclista se acerca por el lado de tu puerta. | 216 (−1) | ✓ Esperar a que pase y después abrir | Abrir ya, para que él me vea y frene · Abrir la puerta a la mitad y esperar así · Abrir y dejarla así mientras junto mis cosas |
| F17 | C | Llegas a cargar gasolina. ¿Qué haces con el motor? | 217 I (−1) | ✓ Apagarlo antes de que empiecen a cargar | Dejarlo encendido para no apagar el clima · Dejarlo encendido, porque será rápido · Apagarlo cuando ya estén cargando |
| F18 | C | Hay mucho tráfico y la ciclovía de tu derecha está vacía. | 234 Bis (−1) | ✓ Seguir en mi carril y esperar | Avanzar por la ciclovía mientras esté vacía · Usarla solo unos metros, hasta la esquina · Meter la mitad del auto para ir adelantando |
| F19 | C | En una zona con radar, un agente te hace la señal de detenerte. | 240 (−1) | ✓ Detenerme donde me indica | Seguir, porque creo que iba a buena velocidad · Bajar la velocidad y pasar junto a él · Seguir y detenerme unas calles adelante |
| F20 | C | Vas a dar vuelta a la derecha en la siguiente calle y un auto viene detrás. ¿Cómo avisas? | 249 (−1) | ✓ Con la direccional derecha, antes de llegar a la calle | Con la direccional, justo al empezar a girar · Solo frenando, porque la luz de freno ya avisa · No aviso, porque la calle es tranquila |
| F21 | C | Hay espacio libre en ambos lados de la calle. ¿Cómo dejas tu auto? | 261 I (−1) | ✓ En el sentido de la circulación y pegado a la acera | En el lado contrario, mirando hacia los autos que vienen · A medio metro de la acera, para bajar con comodidad · Atravesado, con el frente hacia la acera |
| F22 | C | El único cajón libre es para personas con discapacidad. No tienes la placa ni el tarjetón. | 270 (−3) | ✓ Buscar otro lugar, aunque quede más lejos | Usarlo solo cinco minutos · Usarlo con las intermitentes encendidas · Usarlo, porque está vacío y nadie lo necesita |
| F23 | C | Llevas varias cajas en tu auto. ¿Cómo las acomodas? | 277 (−1) | ✓ Repartidas abajo, sin tapar ninguna ventana | Apiladas atrás, hasta el techo · Junto a mí, hasta cubrir la ventana derecha · Una encima del tablero |
| F24 | C | Es de noche y uno de los dos faros de tu auto no enciende. | 29 (−1) | ✓ Dejar el auto y arreglar el faro antes de circular | Conducir despacio con un solo faro · Conducir con la luz alta del otro faro · Conducir pegado a otro auto, para usar su luz |
| F25 | C | Bebiste y tu medición rebasa el máximo permitido. Quieres volver a casa. | 328, primer párrafo (S) | ✓ Pedir un taxi y dejar mi auto | Conducir despacio y con cuidado · Tomar un café y conducir · Conducir, porque vivo muy cerca |
| F26 | C | Llevas horas manejando en carretera y se te cierran los ojos. | 194 (−1) | ✓ Detenerme en un parador y descansar | Abrir la ventana, subir la música y seguir · Seguir más despacio · Seguir, porque falta poco para llegar |
| F27 | C | Tu semáforo cambió a verde, pero un adulto mayor todavía cruza. | 190 (−1) | ✓ Esperar hasta que termine de cruzar | Avanzar en cuanto deje libre mi carril · Avanzar despacio, detrás de él · Avanzar, porque ya tengo luz verde |
| F28 | C | Vas a salir y quieres encontrar libre el lugar frente a tu casa. | 162 V (−1) | ✓ Dejarlo libre: la calle es de todos | Poner unas cubetas · Poner un par de sillas · Poner conos, porque se ven oficiales |
| F29 | C | Golpeaste un auto estacionado y su dueño no está. No hay heridos. | 400 I (−3) | ✓ Quedarme ahí e informar a la Secretaría | Dejar una nota con mi teléfono e irme · Irme, porque el golpe es pequeño · Irme y reportarlo mañana |

### Medio: preferencias y carriles

| ID | Tipo | Situación | Infracción evaluada | Correcta | Incorrectas |
|---|---|---|---|---|---|
| M01 | C | Glorieta de 2 carriles; saldrás a la derecha (caso del video) | 231 I y III (−1) | ✓ B: derecho | A: izquierdo |
| M02 | C | Glorieta de 2 carriles; darás vuelta a la izquierda | 231 III (−1) | ✓ A: izquierdo | B: derecho |
| M03 | C | Cruce sin señales, calles iguales; llega un auto por tu derecha | 242 III (−1) | ✓ Cederle el paso | Pasar primero · Avanzar despacio sin cederle · Hacerle señas de que espere y pasar |
| M04 | C | Semáforo verde, pero no hay espacio adelante | 219 (−1) | ✓ Esperar antes de la intersección | Avanzar porque está en verde · Avanzar y esperar dentro · Avanzar aunque la parte trasera quede en el cruce |
| M05 | C | Semáforo verde, pero el agente te da la espalda (alto) | 306 I (−1) | ✓ Obedecer al agente | Seguir porque está en verde · Reducir y seguir · Detenerte un momento y seguir sin su señal |
| M06 | C | Vehículo lento en vía de doble sentido con raya continua | 324 I b (−1) | ✓ Seguir detrás a distancia segura | Rebasar si no viene nadie · Rebasar invadiendo solo medio carril · Rebasar porque va lento |
| M07 | C | ¿Qué distancia dejas al adelantar a un ciclista? | 218 II (−1) | ✓ 1.5 m | 1.2 m · 1 m · 0.5 m |
| M08 | C | Vuelta a la izquierda en doble sentido, con autos de frente | 243 (−1) | ✓ Esperar y cederles el paso | Girar antes que ellos · Girar entre dos autos y hacerlos frenar · Avanzar hasta que te dejen pasar |
| M09 | C | Cruce de ferrocarril: ¿dónde haces alto? | 223 (−1) | ✓ A 5 m o más del riel | A 4 m · A 2 m · No hago alto, solo reduzco |
| M10 | C | Girarás por un cruce marcado de ciclovía y pasa un ciclista | 241 (−3) | ✓ Detenerte y cederle el paso | Girar antes que él · Reducir y pasar frente a él · Avanzar para que se detenga |
| M11 | G | ¿A qué velocidad circulas en avenida con camellón, sin señal de velocidad? | 236 III (−3 o S) | ✓ 55 km/h | 70 km/h (−3) · 75 km/h (−3) · 85 km/h (S) |
| M12 | A | Vuelta a la izquierda, de calle de un sentido (3 carriles) a otra de un sentido | 250 II b (−1) | ✓ A: izquierdo | B: central · C: derecho |
| M13 | C | Glorieta de 2 carriles; seguirás de frente | 231 I y III (sin falta posible) | ✓ A: izquierdo · ✓ B: derecho | Ninguna: el reglamento permite ambos carriles |
| M14 | C | Una persona en la banqueta levanta su bastón blanco hacia arriba. No hay paso pintado. | 191 (−1) | ✓ Detenerme y dejarla cruzar | Pasar, porque aquí no hay paso peatonal · Pasar, porque todavía no baja a la calle · Bajar la velocidad y pasar con cuidado |
| M15 | C | Estás estacionado junto a la acera y quieres incorporarte. Un auto se acerca por ese carril. | 196 III (−1) | ✓ Esperar a que pase y salir poco a poco | Salir rápido, antes de que llegue · Encender la direccional y salir · Asomar el frente para que me deje entrar |
| M16 | C | Una llanta se quedó sin aire. El taller está a cinco calles. | 215 (−3) | ✓ Orillarme y cambiarla antes de seguir | Ir despacio hasta el taller · Avanzar pegado a la orilla · Avanzar con las intermitentes encendidas |
| M17 | C | Vas por una vía de acceso controlado y ves tu destino a un lado. La salida está más adelante. | 220 (−1) | ✓ Seguir hasta la salida señalizada | Salir por la brecha que hicieron otros autos · Cruzar el pasto si no viene nadie · Salir por el pasto muy despacio |
| M18 | C | En una zona escolar, un auxiliar con chaleco te indica alto. No ves a nadie cruzando. | 174 (−1) | ✓ Detenerme hasta que me dé el paso | Seguir, porque no es agente de tránsito · Seguir, porque nadie está cruzando · Bajar la velocidad y pasar |
| M19 | C | Vas por el carril izquierdo y necesitas llegar al derecho. ¿Cómo cambias? | 226 (−1) | ✓ De carril en carril, con direccional y verificando | Cruzando los dos carriles de una vez, con direccional · De carril en carril, pero sin direccional · Con direccional, sin revisar: ellos me dan espacio |
| M20 | C | En esta calle hay dos carriles por sentido. Los tuyos van lentos y los contrarios están vacíos. | 229 (−1) | ✓ Seguir en los carriles de mi lado | Adelantar por los carriles contrarios · Usar el lado contrario solo hasta la esquina · Avanzar sobre la línea central |
| M21 | C | Quieres regresar y solo te separa un camellón bajo. El retorno está más adelante. | 232 (−1) | ✓ Seguir hasta el retorno | Subir despacio y cruzar el camellón · Cruzar si no viene nadie · Subirme al camellón y esperar ahí |
| M22 | C | Te acercas a la salida de los bomberos. No se oye ninguna sirena y vas dentro del límite. | 238 VI (−1) | ✓ Bajar la velocidad al pasar | Mantener mi velocidad, porque voy dentro del límite · Reducir solo si oigo una sirena · Acelerar para pasar pronto |
| M23 | C | Sales de tu cochera y una persona camina por la banqueta. | 244 (−1) | ✓ Esperar a que pase y después salir | Salir antes de que llegue · Avanzar despacio para que se detenga · Avanzar y quedarme sobre la banqueta |
| M24 | C | Sales en reversa de un cajón y un auto viene de frente por la calle. | 246, primer párrafo (−1) | ✓ Esperar a que pase y después salir | Salir rápido, antes de que llegue · Salir despacio para que me vea y frene · Sacar la mitad del auto y esperar ahí |
| M25 | C | Un auto va detrás de ti y ves de repente la tienda que buscabas. | 248 (−1) | ✓ Seguir y buscar dónde detenerme poco a poco | Frenar de golpe, antes de pasarme · Encender las intermitentes y frenar de golpe · Frenar fuerte un momento para leer el letrero |
| M26 | C | Vas a seguir de frente. ¿Qué carril tomas? | 253 (−1) | ✓ B: central | A: izquierdo · C: derecho |
| M27 | C | En una carretera de dos carriles, un auto ya te está adelantando por la izquierda. | 255 VI (−1) | ✓ Mantenerme a la derecha, sin acelerar | Acelerar para que no me pase · Acelerar solo un poco · Acercarme al centro para que desista |
| M28 | C | En esta calle hay ciclovía. ¿En qué lugar puedes estacionarte? | 267 Bis (−1) | ✓ B: dentro de las marcas blancas | A: a la mitad de las marcas · C: donde no hay marcas · D: sobre la ciclovía |
| M29 | C | Vas a cruzar la calle y seguir de frente. ¿Qué luces usas para avisar? | 276 (−1) | ✓ Ninguna: solo sigo de frente | Las intermitentes, para avisar que sigo · La direccional izquierda, por precaución · Las intermitentes, solo al cruzar |
| M30 | C | Llegas a una señal de ceda el paso y un auto viene por la avenida. | 312 II (−1) | ✓ Reducir y detenerme si hace falta, para que pase | Entrar, porque la señal no dice alto · Entrar rápido, antes de que llegue · Entrar despacio para que él frene |

### Difícil: excepciones y distancias

| ID | Tipo | Situación | Infracción evaluada | Correcta | Incorrectas |
|---|---|---|---|---|---|
| D01 | G | Solo puedes ir a 65 km/h en el Periférico; elige carril | 236 II (−3) | ✓ C: derecho | A: izquierdo · B: central |
| D02 | C | Transporte escolar detenido con luces de advertencia | 257 XIII (−1) | ✓ Esperar detrás | Adelantarlo despacio · Adelantarlo si no ves niños · Adelantarlo antes de que bajen |
| D03 | C | Elige dónde estacionarte según la distancia a la intersección | 265 I (−1) | ✓ A: a 16 m | B: a 11 m · C: a 6 m · D: a 1 m |
| D04 | C | Vuelta a la derecha con semáforo en rojo y letrero de vuelta continua, sin peatones | 308 I (−3) | ✓ Detenerte, observar a ambos lados y girar · ✓ Esperar el verde para dar vuelta (también válida, art. 251) | Girar sin detenerte, por ser vuelta continua · Girar detrás del auto que ya hizo su alto |
| D05 | C | Avería en una carretera de un solo sentido: ¿dónde colocas los dispositivos? | 262 I (−1) | ✓ Tres, a 150, 100 y 50 m hacia atrás | Tres, a 50, 30 y 10 m · Uno, a 150 m · Dos, a 100 y 50 m |
| D06 | C | Semáforo con rojo intermitente | 308 III (−1) | ✓ Alto, verificar y continuar | Solo reducir la velocidad · Seguir si no viene nadie · Detenerte después de la línea |
| D07 | C | Te pasaste de tu salida en una vía de circulación continua | 221 (−1) | ✓ Seguir y volver por una ruta permitida | Reversa de 30 m · Reversa de 10 m · Reversa con luces intermitentes |
| D08 | C | De noche, con luz alta en carretera oscura, viene un auto de frente | 274 I c (−1) | ✓ Cambiar a luz baja en cuanto se aproxima | Mantener la luz alta · Cambiar solo si él te hace señas · Cambiar cuando ya esté a tu lado |
| D09 | A | Bebiste y tu prueba marca una BAC de 0.070 en la unidad del reglamento | 331 I (−3) | ✓ No conducir; que maneje alguien sobrio | Conducir despacio · Tomar café y conducir · Conducir solo unas calles |
| D10 | A | Lluvia fuerte y poca visibilidad en avenida de 60 | 195, con apoyo del 237 (−3) | ✓ Reducir la velocidad según la visibilidad | Mantener 60 porque es el límite · Mantener 60 con luces intermitentes · Mantener 60 porque conoces la vía |
| D11 | C | Tu calle termina en una intersección "T" sin señales y viene un auto por la transversal | 247 IV (−1) | ✓ Cederle el paso | Entrar porque llegaste antes · Entrar porque giras a la derecha · Avanzar para que frene |
| D12 | C | Un obstáculo bloquea tu carril en calle de dos sentidos y viene un auto de frente | 227 (−1) | ✓ Esperar, cederle el paso y luego rodear | Rodear primero · Rodear al mismo tiempo que él pasa · Avanzar para que él se detenga |
| D13 | C | Hay letrero de vuelta continua a la derecha y quieres girar en rojo, pero el auto de adelante va de frente | 251, párrafo posterior a la fracción IV (−1) | ✓ Esperar detrás de él hasta el verde | Rodearlo y girar, por ser vuelta continua · Rodearlo solo si no viene nadie · Esperar unos segundos y rodearlo |
| D14 | C | Tienes permiso para aprender a conducir, tu instructor te acompaña y son las 18:30. | 121, segundo párrafo (−3) | ✓ Dejar que maneje mi instructor | Practicar en una calle tranquila · Practicar con las luces encendidas · Conducir solo el tramo de vuelta a casa |
| D15 | C | Vas a entrar a un estacionamiento y debes atravesar la ciclovía. Viene un ciclista. | 193 Quater VI (−1) | ✓ Esperar a que pase y después entrar | Entrar, porque ya puse la direccional · Entrar rápido, antes de que llegue · Avanzar y detenerme sobre la ciclovía |
| D16 | C | Vas por el carril de la salida, pero quieres seguir de frente. Te separa una isleta pintada en el piso. | 222, primer párrafo (−1) | ✓ Tomar la salida y regresar por otra calle | Cruzar sobre las rayas, porque no hay borde · Cruzarla si no viene nadie · Cruzar solo la punta, donde es angosta |
| D17 | G | Esta calle tiene tres carriles y dos sentidos. Vas de frente, sin adelantar a nadie. ¿Qué carril tomas? | 228 (−1) | ✓ C: derecho | A: izquierdo · B: central |
| D18 | C | Bajas una pendiente larga en carretera. ¿Cómo controlas la velocidad? | 239 (−1) | ✓ Con el motor, en una velocidad baja | En neutral, para gastar menos gasolina · Con el embrague oprimido y frenando · En neutral, frenando de vez en cuando |
| D19 | C | Quieres dar vuelta en U, pero estás junto a una curva que no deja ver quién viene. | 252, segundo párrafo (−1) | ✓ Seguir hasta un lugar con buena visibilidad | Dar la vuelta rápido · Dar la vuelta con las intermitentes encendidas · Dar la vuelta en dos partes, asomándome antes |
| D20 | G | Vas detrás de un auto lento y faltan 10 metros para el cruce. | 256 II (−3) | ✓ Esperar y adelantarlo después del cruce | Adelantarlo antes de llegar al cruce · Adelantarlo, porque la raya es discontinua · Adelantarlo si no viene nadie de frente |
| D21 | C | Tu auto se detuvo por una falla en una calle de la ciudad. ¿Dónde colocas la señal de advertencia? | 263 (−1) | ✓ A: a 30 metros | B: a 20 metros · C: a 10 metros · D: a 3 metros |
| D22 | C | Las calles son de doble sentido y el norte está arriba. ¿En qué lugar puedes estacionarte? | 267 (−1) | ✓ D: costado sur (también válida: C: costado oriente) | A: costado norte · B: costado poniente |
| D23 | C | Es de día y tu camioneta lleva tablones que salen un metro por atrás. ¿Qué les colocas? | 281 (−1) | ✓ Un indicador a rayas y dos banderolas rojas | Solo una banderola roja · Solo el indicador a rayas · Nada, porque es de día y se ven bien |
| D24 | C | Tienes luz verde, pero una señal de obra desvía a todos a la derecha. | 298 II (−1) | ✓ Seguir el desvío a la derecha | Seguir de frente, porque tengo luz verde · Seguir de frente si no veo trabajadores · Seguir de frente despacio |
| D25 | C | En una obra, el trabajador está frente a ti con la bandera extendida hacia un lado. | 322 I (−1) | ✓ Hacer alto y esperar su señal | Pasar despacio, porque solo pide precaución · Pasar, porque me está dando el paso · Pasar si no hay máquinas en el camino |
| D26 | C | Tomaste un medicamento recetado y te sientes mareado y con mucho sueño. | 332, primer párrafo (S) | ✓ No conducir y pedir que otra persona maneje | Conducir, porque me lo recetó un médico · Conducir despacio y con las ventanas abiertas · Tomar un café y conducir |
| D27 | C | Tuviste un choque sin heridos. El agente ya tomó nota y dispone que retires tu auto. | 401, primer párrafo (−1) | ✓ Moverlo fuera de la calle | Dejarlo ahí hasta que llegue mi seguro · Dejarlo hasta ponerme de acuerdo con el otro conductor · Dejarlo y encender las intermitentes |
| D28 | C | Tu licencia está suspendida y tienes que ir a trabajar. | 453, primer párrafo (−3) | ✓ Ir en autobús | Conducir solo de la casa al trabajo · Conducir el auto de un familiar · Conducir temprano, cuando no hay tráfico |
| D29 | C | Una ambulancia con la sirena encendida abre camino entre el tráfico. Vas con prisa. | 286 (−3) | ✓ Dejar que se aleje y seguir a mi paso | Seguirla de cerca para avanzar más rápido · Seguirla dejando un auto de distancia · Seguirla con las intermitentes encendidas |

**Balance:** Fácil 27 C y 2 G; Medio 28 C, 1 G y 1 A; Difícil 24 C, 3 G y 2 A. Siempre hay al menos 8 situaciones por partida.

## 8. Reglas del juego que no vienen del reglamento

Se indicarán en "Cómo se juega" para no confundirlas con la ley:

- Que cada nivel represente un año. Se apoya en la vigencia de un año del art. 454.
- La clasificación en Fácil, Medio y Difícil.
- El desbloqueo, la calificación y los reintentos.
- Los criterios de interpretación de las secciones 4 y 5.

**Aviso legal:** juego educativo no oficial, sin valor de asesoría jurídica. El RLTV aplica en vías estatales y en las transferidas al Estado; los municipios pueden tener reglamento propio (art. 3).

## 9. Diseño técnico

- **Tecnología:** Vite, TypeScript (compila a JavaScript) y Three.js. La interfaz usa HTML y CSS sobre el lienzo 3D.
- **Contenido separado del motor:** cada situación es un dato con ID, nivel, etiqueta, escena, opciones, infracciones y explicación. Corregir un texto no exige tocar el motor.
- **Catálogo jurídico único:** cada infracción se define una vez con artículo, fracción, cita textual, gravedad, puntos, multa y página del PDF.
- **Escenas reutilizables:** glorieta, cruce, calle, avenida, carretera, Periférico, cruce de tren y zona escolar.
- **Guardado local:** niveles abiertos, modo, sonido y antecedente de falta muy grave. No se recopilan datos personales.
- **Accesibilidad:** letras además de colores, texto legible, botones amplios y animaciones reducidas si el celular lo solicita.

## 10. Etapas

1. **Prototipo:** motor, licencia, fundamento y las primeras situaciones (F01, M01, M02, M13, D04 y D13). Hecho.
2. **Nivel Fácil completo** y los tres modos. Hecho.
3. **Niveles Medio y Difícil.** Hecho; **aquí revisas las 88 situaciones.**
4. **Revisión jurídica, rendimiento en celular y publicación.** Publicar en GitHub Pages se te consultará aparte.

## 11. Criterios de aceptación

- Las 88 situaciones se juegan completas y tienen una respuesta principal; las alternativas válidas están marcadas y fundamentadas.
- Cada opción incorrecta tiene artículo, gravedad y puntos, y todas las de una pregunta comparten artículo. Una prueba automática lo verifica.
- Una prueba automática confirma que cada cita textual existe en el reglamento.
- Otra prueba confirma descuentos, suspensión, etiquetas por modo y desbloqueo.
- La interfaz funciona sin cortes de texto desde 360 × 640 px.
- Objetivo de 30 cuadros por segundo en un celular de gama media, por confirmar en un equipo real.

## 12. Fuera de esta versión

Motociclistas, ciclistas, peatones, transporte público y de carga como personajes jugables; "¿quién infringió?"; cuentas; tablas de posiciones; conducción libre y otros idiomas.
