# YucaDriver: definición del proyecto

**Estado: plan aprobado.** Etapa 1 (prototipo con F01, M01 y D04) lista para revisión.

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
| Contenido | 36 situaciones, 12 por nivel; cada partida usa 8 |
| Descuento | Según la opción elegida; si comete dos infracciones, se suman (art. 463) |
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

**Cómo se cuentan las infracciones de una opción:**

1. Solo cuenta la conducta que la opción describe de forma expresa.
2. Conductas distintas se suman (art. 463).
3. Si dos normas castigan la misma conducta, se aplica solo la más específica. Es un criterio nuestro.
4. Una infracción sin fila en el catálogo ni mención en los arts. 446 y 447 es leve (art. 445). Se muestra "sin multa específica en el catálogo".
5. Las multas se muestran en UMA, no en pesos, porque el valor de la UMA no está en el RLTV.

## 5. Selector de criterio legal

Cada situación lleva una etiqueta: **C** (clara), **G** (solo hay discrepancia en la gravedad o la sanción) o **A** (texto ambiguo o que exige interpretación).

| Modo | Incluye | Situaciones | Qué ve el jugador |
|---|---|---|---|
| **Estricto** | C | 29 | Solo reglas sin conflicto detectado |
| **Criterio fijo** | C + G | 33 | Si difiere la gravedad, manda el Anexo I, con aviso |
| **Completo** | C + G + A | 36 | Además, los textos ambiguos, con la lectura usada y la alternativa |

- Para que la diferencia se note, cada partida incluye **todas** las situaciones G o A que el modo permita en ese nivel; el resto se sortea.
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
7. **Fundamento:** resultado, puntos perdidos, explicación, artículo y fracción, gravedad, multa en UMA y texto literal desplegable. También se pueden consultar las demás opciones.
8. **Final:** resultados con repaso de errores, o suspensión con opción de reintentar.

Se supera un nivel al terminar las 8 situaciones con al menos 1 punto. La calificación (aciertos de 8) es informativa.

## 7. Banco de situaciones

✓ marca la opción correcta. Cada opción incorrecta indica artículo y puntos; **S** es suspensión inmediata. Los textos finales se pulirán sin cambiar la conducta.

### Fácil: una regla conocida

| ID | Tipo | Situación | Correcta | Incorrectas |
|---|---|---|---|---|
| F01 | C | Semáforo en rojo y vas de frente | ✓ Detenerte antes de la línea de alto | Pasar despacio si no viene nadie: 308 I (−3) · Cruzar a 70 en avenida de 60: 308 I + 236 III (−6) · Detenerte sobre el paso peatonal: 308 I (−3) |
| F02 | C | Peatón cruza por un paso marcado; otro auto ya se detuvo | ✓ Detenerte y cederle el paso | Pasar antes que él: 241 (−3) · Tocar el claxon y pasar: 241 + 197 IV (−4) · Adelantar al auto detenido: 241 + 257 XVII (−4) |
| F03 | C | Suena tu celular en marcha | ✓ No usarlo, o contestar con manos libres | Contestar con el teléfono en la mano: 197 I (−3) · Escribir un mensaje: 197 I (−3) · Ponerte audífonos en ambos oídos: 197 II (−3) |
| F04 | C | Vas a arrancar con tres pasajeros; todos los asientos tienen cinturón | ✓ Todos con cinturón | Solo tú: 204 I (−3) · Solo los de adelante: 204 I (−3) · Nadie, por ser trayecto corto: 204 I (−3) |
| F05 | C | Niños cruzan frente a su escuela | ✓ Alto total y cederles el paso | Reducir sin detenerte: 176 III (−3) · Adelantar al auto de enfrente y pasar antes: 176 III + 257 IV (−4) · Esperar estacionado en doble fila: 176 IV (−1) |
| F06 | G | ¿A qué velocidad pasas por la zona escolar? | ✓ 20 km/h | 24 km/h: 236 VI (−3) · 40 km/h: 236, exceso de 30% (S) · 60 km/h: 236, exceso de 30% (S) |
| F07 | C | Señal de alto, sin tráfico | ✓ Detenerte por completo antes del cruce | Reducir y seguir: 242 I (−1) · Detenerte invadiendo la acera prolongada: 242 I (−1) · Tocar el claxon y pasar: 242 I + 197 IV (−2) |
| F08 | C | Un operativo te pide la prueba de alcohol | ✓ Acceder a la prueba | Negarte: 326 (S) · Pedir que la haga tu pasajero en tu lugar: 326 (S) · Acceder, pero estorbar la labor del agente: 205 V (−1) |
| F09 | C | Elige dónde estacionarte | ✓ A: cajón permitido | B: rampa para personas con discapacidad: 265 XI (−3) · C: guarnición roja: 265 VII (−1) · D: doble fila: 265 VIII (−1) |
| F10 | C | Ambulancia con sirena y torreta detrás de ti | ✓ Reducir, orillarte a la derecha fuera de la intersección y ceder | Mantener carril y velocidad: 287 (−3) · Dejarla pasar y seguirla: 286 (−3) · Detenerte dentro de la intersección: 287 (−3) |
| F11 | C | Elige carril (3) para la vuelta continua a la derecha | ✓ C: derecho | A: izquierdo: 251 I (−1) · B: central: 251 I (−1) |
| F12 | G | Chocaste y hay una persona lesionada | ✓ Permanecer, avisar y facilitar asistencia | Huir: 399 II (S) · Irte y reportarlo mañana: 399 II (S) · Moverla sin necesidad ni peligro: 399 III (−1) |

### Medio: preferencias y carriles

| ID | Tipo | Situación | Correcta | Incorrectas |
|---|---|---|---|---|
| M01 | C | Glorieta de 2 carriles; saldrás a la derecha (caso del video) | ✓ B: derecho | A: izquierdo: 231 I y III (−1) |
| M02 | C | Glorieta de 3 carriles; irás a la izquierda | ✓ A: izquierdo | B: central: 231 II (−1) · C: derecho: 231 III (−1) |
| M03 | C | Cruce sin señales, calles iguales; llega un auto por tu derecha | ✓ Cederle el paso | Pasar primero: 242 III (−1) · Acelerar a 50 en calle de 40: 242 III + 236 V (−4) · Bloquearle el paso a media intersección: 242 III + 197 XIII (−2) |
| M04 | C | Semáforo verde, pero no hay espacio adelante | ✓ Esperar antes de la intersección | Avanzar y quedar dentro: 219 (−1) · Tocar el claxon y avanzar: 219 + 197 IV (−2) · Avanzar por el sentido contrario: 197 VII (−1) |
| M05 | C | Semáforo verde, pero el agente te da la espalda (alto) | ✓ Obedecer al agente | Seguir porque está en verde: 306 I (−1) · Tocar el claxon y seguir: 306 I + 197 IV (−2) · Detenerte sobre el paso peatonal: 306 I (−1) |
| M06 | C | Vehículo lento en vía de doble sentido con raya continua | ✓ Seguir detrás a distancia segura | Rebasar por la izquierda: 324 I b (−1) · Adelantar por el acotamiento: 257 II (−1) · Pegarte para presionarlo: 218 I a (−1) |
| M07 | C | Vas a adelantar a un ciclista | ✓ Dejar al menos 1.5 m | Dejar 1 m: 218 II (−1) · Emparejarte en su carril a 50 cm: 218 II + 197 XVII (−2) · Usar el claxon para que se quite: 197 IV (−1) |
| M08 | C | Vuelta a la izquierda en doble sentido, con autos de frente | ✓ Avisar con la direccional y ceder el paso | Girar antes que ellos: 243 (−1) · Ceder, pero girar sin direccional: 249 II (−1) · Esperar invadiendo su carril: 197 VII (−1) |
| M09 | C | Cruce de ferrocarril en vía de dos carriles y doble sentido | ✓ Alto a 5 m o más del riel y verificar | Alto a 2 m: 223 (−1) · Reducir y pasar sin alto: 223 (−1) · Adelantar al auto detenido y cruzar: 256 II + 223 (−4) |
| M10 | C | Girarás por un cruce marcado de ciclovía y pasa un ciclista | ✓ Cederle el paso | Girar antes que él: 241 (−3) · Detenerte obstruyendo la ciclovía: 197 XX (−1) · Circular por la ciclovía para adelantarte: 197 XXI (−1) |
| M11 | G | ¿A qué velocidad circulas en avenida con camellón, sin señal de velocidad? | ✓ 55 km/h | 25 km/h: 236, menos de la mínima (−3) · 70 km/h: 236 III (−3) · 80 km/h: 236, exceso de 30% (S) |
| M12 | A | Vuelta a la izquierda, de calle de un sentido (3 carriles) a otra de un sentido | ✓ A: izquierdo | B: central: 250 II b (−1) · C: derecho: 250 II b (−1) |

### Difícil: excepciones, distancias y dobles infracciones

| ID | Tipo | Situación | Correcta | Incorrectas |
|---|---|---|---|---|
| D01 | G | Solo puedes ir a 65 km/h en el Periférico; elige carril | ✓ C: derecho | A: izquierdo: 236 II b (−3) · B: central: 236 II a (−3) |
| D02 | C | Transporte escolar detenido con luces de advertencia, en calle de un carril por sentido | ✓ Esperar detrás | Adelantar por la izquierda: 257 XIII (−1) · Adelantar por la derecha: 257 XIII + 257 I (−2) · Tocar el claxon y adelantar: 257 XIII + 197 IV (−2) |
| D03 | C | Elige dónde estacionarte | ✓ A: a 16 m de la intersección, sin restricciones | B: a 10 m de la intersección: 265 I (−1) · C: a 6 m de un hidrante: 265 III (−1) · D: a 4 m de una rampa: 265 XI (−3) |
| D04 | C | Semáforo rojo; quieres dar vuelta continua a la derecha y hay un peatón cruzando | ✓ Detenerte en el carril derecho, ceder y girar con precaución | Girar sin detenerte, detrás del peatón: 308 I (−3) · Detenerte y girar antes que el peatón: 241 (−3) · Hacerlo bien, pero desde el carril central: 251 I (−1) |
| D05 | C | Avería sobre una carretera de un solo sentido | ✓ Dispositivos a 150, 100 y 50 m hacia atrás | No colocar ninguno: 262 (−1) · Uno solo a 20 m: 262 I (−1) · Tres a 50, 30 y 10 m: 262 I (−1) |
| D06 | C | Semáforo con rojo intermitente en cruce de doble sentido | ✓ Alto, verificar y continuar | Solo reducir la velocidad: 308 III (−1) · Alto sobre el paso peatonal: 308 III (−1) · Adelantar al que se detuvo y pasar: 308 III + 257 VI (−2) |
| D07 | C | Te pasaste de tu salida en una vía de circulación continua | ✓ Seguir y volver por una ruta permitida | Reversa de 30 m: 221 (−1) · Reversa de 10 m: 221 (−1) · Volver en sentido contrario: 197 VII (−1) |
| D08 | C | De noche, con luz alta en carretera oscura, viene un auto de frente | ✓ Cambiar a luz baja | Mantener la luz alta: 274 I c (−1) · Apagar los faros: 274 I (−1) · Luz baja más faro buscador hacia él: 274 VI (−1) |
| D09 | A | Bebiste y tu prueba marcaría una BAC de 0.070 en la unidad del reglamento | ✓ No conducir; que maneje alguien sobrio | Conducir despacio: 331 I (−3) · Conducir usando el teléfono en la mano: 331 I + 197 I (−6) · Conducir y negarte a la prueba: 326 (S) |
| D10 | A | Lluvia fuerte y poca visibilidad en avenida de 60 | ✓ Reducir la velocidad y aumentar la distancia | Mantener 60 aunque casi no veas: 195 y 237 (−3) · Reducir, pero ir pegado al de enfrente: 218 I a (−1) · Zigzaguear para salir pronto: 197 XVI (−3) |
| D11 | C | Tu calle termina en una intersección "T" sin señales y viene un auto por la transversal | ✓ Avisar tu vuelta y cederle el paso | Entrar primero: 247 IV (−1) · Entrar primero y sin direccional: 247 IV + 249 II (−2) · Esperar obstruyendo la transversal: 197 XIII (−1) |
| D12 | C | Un obstáculo bloquea tu carril en calle de dos sentidos y viene un auto de frente | ✓ Esperar, cederle el paso y luego rodear | Invadir su carril primero: 227 (−1) · Acelerar a 50 en calle de 40 y pasar primero: 227 + 236 V (−4) · Tocar el claxon e invadir: 227 + 197 IV (−2) |

**Balance:** Fácil 10 C y 2 G; Medio 10 C, 1 G y 1 A; Difícil 9 C, 1 G y 2 A. Siempre hay al menos 8 situaciones por partida.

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

1. **Prototipo:** motor, licencia, fundamento y tres situaciones (F01, M01 y D04). **Aquí revisas el aspecto y el ritmo antes de continuar.**
2. **Nivel Fácil completo** y los tres modos.
3. **Niveles Medio y Difícil.**
4. **Revisión jurídica, rendimiento en celular y publicación.** Publicar en GitHub Pages se te consultará aparte.

## 11. Criterios de aceptación

- Las 36 situaciones se juegan completas y tienen una sola respuesta correcta.
- Cada opción incorrecta tiene artículo, gravedad y puntos.
- Una prueba automática confirma que cada cita textual existe en el reglamento.
- Otra prueba confirma sumas, suspensión, etiquetas por modo y desbloqueo.
- La interfaz funciona sin cortes de texto desde 360 × 640 px.
- Objetivo de 30 cuadros por segundo en un celular de gama media, por confirmar en un equipo real.

## 12. Fuera de esta versión

Motociclistas, ciclistas, peatones, transporte público y de carga como personajes jugables; "¿quién infringió?"; cuentas; tablas de posiciones; conducción libre y otros idiomas.
