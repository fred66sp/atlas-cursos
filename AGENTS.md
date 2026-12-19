@.tasks-ai/AGENTS.md
@.tasks-ai/CONTRATO_ETIQUETAS.md

# Guía para agentes — atlas-cursos

Colección de cursos interactivos de ATLAS · Learning Studio: HTML, CSS y JS sin
frameworks ni build. Cada curso es una página autónoma que se abre desde su
carpeta. Antes de escribir, lee el documento que posee el dato: aquí solo se
enlaza, no se duplica.

## Qué se busca y dónde vive

| Se busca | Vive en |
|---|---|
| Ciclo del tablero y operaciones de tareas | [.tasks-ai/AGENTS.md](.tasks-ai/AGENTS.md) |
| Encargos, destacados y gestión de etiquetas | [.tasks-ai/CONTRATO_ETIQUETAS.md](.tasks-ai/CONTRATO_ETIQUETAS.md) |
| Memoria de continuidad (arranque y operaciones) | ACM: `acm start` / `acm aif` — README en `~/PROJECTS/Agent-Continuity-Memory` |

## Estructura

`cursos/NN-Nombre/` es un curso autocontenido, generado desde `plantilla/`:

- `index.html`: estructura y semántica de la vista.
- `styles.css`: identidad visual, diseño responsive, modo claro y oscuro.
- `app.js`: reproductor, navegación, preguntas, exámenes, progreso y certificado.
- `course.js`: contenido del curso en `window.COURSE`, separado de la plantilla.
- `logo.svg`, `favicon.svg`, `README.md`: identidad gráfica y documentación del curso.

`plantilla/` es la fuente única del motor: sus `app.js`, `styles.css` e
`index.html` (con marcadores `{{...}}`) se copian a cada curso. Un curso nuevo se
crea con `./scripts/nuevo-curso.sh NN-Nombre "Título" "Subtítulo"`, que estampa
los metadatos; después solo se escribe `course.js` y se ajustan origen y README.
Un cambio del motor se hace en `plantilla/`, se propaga a los cursos y se
comprueba con `./scripts/nuevo-curso.sh --check`, que informa de cualquier
deriva.

## Convención front-end (tríada separada)

- `index.html` lleva solo estructura y semántica: ni `style=""` ni `onclick=""`
  en el marcado, ni `<style>` ni scripts con contenido en línea. La presentación
  vive en `styles.css` y el comportamiento en `app.js`, cargado con `defer` desde
  `<head>`.
- JS no escribe estilos: nada de `element.style.propiedad = valor`. Los valores
  de presentación que dependen del runtime se comunican como variables CSS con
  `element.style.setProperty('--variable', valor)` y es el CSS quien decide cómo
  consumirlas (una variable por valor, no posiciones compuestas).
- Si el efecto ya existe en el CSS en forma de clase, JS añade la clase
  (`classList.add`) en vez de inyectar propiedades.
- Los selectores de JS van por atributos `data-*` o ids dedicados, nunca por
  clases de presentación: así el CSS puede renombrar sus clases sin romper la
  lógica.
- Las vistas se generan desde `app.js` a partir de `course.js`; el HTML nunca
  replica su contenido.

## Formato

Biome formatea HTML, CSS y JS (`biome.json`); `opencode.json` lo conecta como
formateador del proyecto. Se revisa con `biome check` y se aplica con
`biome format --write`.

## Servidores

Ambos dejan su estado en `.run/` (fuera de Git):

- `./serve-web.sh`: sirve la raíz del repositorio en `http://127.0.0.1:8768` para
  revisar los cursos por HTTP (`PORT` cambia el puerto).
- `./serve.sh`: arranca el tablero tasks-ai en `http://127.0.0.1:8890`.

## Cierre de cada cambio

- Verificación proporcional al impacto, ejecutada en local y con comando
  observado.
- Si toca el producto, la bitácora del tablero habla del qué y del porqué de cara
  a las personas, no de ramas ni hashes (eso vive en Git).
