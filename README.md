# YucaDriver

Juego educativo en 3D para celular vertical: decide en situaciones viales y conoce el fundamento en el Reglamento de la Ley de Tránsito y Vialidad del Estado de Yucatán. No oficial y sin valor de asesoría jurídica.

**Estado:** 88 situaciones jugables (29 en Fácil, 30 en Medio y 29 en Difícil), en revisión.

También incluye el modo Patrulla (tres turnos, 19 calles y 54 infracciones), definido en `docs/03-modo-patrulla.md`. Su código está en `src/patrulla`.

```bash
npm install
npm run dev           # desarrollo
npm test              # reglas y citas contra el reglamento
npm run build         # sitio estático en dist/
npm run build:single  # un solo HTML en dist-single/
```

## Publicación

`.github/workflows/pages.yml` corre las pruebas y compila en cada push. Publica el sitio solo desde la rama predeterminada, con el repositorio público y Pages activado (Settings → Pages → Source: GitHub Actions).

| Carpeta | Contenido |
|---|---|
| `src/content` | Situaciones e infracciones con cita, página, gravedad y multa |
| `src/game` | Puntos, suspensión, criterios legales y guardado local |
| `src/engine` | Cámara, animación y piezas 3D dibujadas por código |
| `src/scenes` | Escenas y animación de cada respuesta |
| `src/ui` | Pantallas y sonido |
| `docs` | Definición del proyecto y contradicciones del reglamento |

`tests/fixtures/reglamento-paginas.json` contiene el texto del PDF por página. Las pruebas verifican que cada cita exista literalmente en la página indicada.
