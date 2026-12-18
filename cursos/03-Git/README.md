# ATLAS · Learning Studio — Git para el trabajo diario

Curso interactivo de formación en HTML, CSS y JavaScript, sin frameworks ni build. Abre `index.html` en el navegador.

## Experiencia

- Curso completo **Git para el trabajo diario** (v1): 7 capítulos, 27 pasos, 27 preguntas de refuerzo, 7 exámenes de capítulo de 3 preguntas y examen final de 10.
- Construido a partir de las 9 notas del *Curso GIT* de la bóveda local (00 índice, lecciones 01–07 y chuleta de comandos). Cada nota tiene al menos un paso que la cubre; el contenido está adaptado, no copiado. El índice funciona como presentación del recorrido y la chuleta cierra el curso como referencia. El material de origen es la bóveda local, por eso `source` apunta a `#` y la atribución vive aquí.
- Refuerzo inmediato de cada paso: hay que responder correctamente para avanzar desde ese paso. Se puede reintentar.
- Exámenes puntuados por capítulo (umbral configurable, 70 % por defecto); intentos ilimitados. Se abre el siguiente capítulo cuando se aprueba el examen anterior.
- Valoración voluntaria del capítulo, 1–5, independiente de las notas.
- Examen final habilitado al superar todos los capítulos. Certificado descargable mediante impresión/Guardar como PDF tras aprobar; el nombre lo escribe el alumno.
- Estado guardado en `localStorage` del navegador. Favicon y logotipo SVG propios. Radio general de 4px.

## Capítulos

1. **Git y tus primeros commits** — control de versiones distribuido, configuración inicial y el ciclo `init → status → add → commit → log`.
2. **Ramas y fusión** — ramas como punteros y `HEAD`, `switch` frente a `checkout`, fusión fast-forward o de tres vías y conflictos.
3. **Estado y staging** — las tres áreas, lectura de `status --short --branch`, `diff` y `restore`, y `.gitignore` para secretos.
4. **Rebase y su regla de oro** — qué reescribe `rebase`, cuándo elegirlo frente a `merge` y por qué no se reescribe historia compartida.
5. **Viajar y deshacer** — historial y modo detached, `reflog` como red de seguridad, modos de `reset` y `restore` frente a `revert`.
6. **Remotos, tags y conflictos** — `clone`/`remote`/`push`, `fetch` frente a `pull`, tags y `cherry-pick`, y resolución sistemática de conflictos.
7. **Git con agentes** — flujo de rama corta, commits convencionales, operaciones que exigen autorización, verificación previa y chuleta final con glosario.

## Estructura

- `index.html`: estructura de la vista, semántica y carga de scripts.
- `styles.css`: identidad visual, diseño responsive, modo claro y oscuro.
- `app.js`: reproductor, navegación, preguntas, exámenes, notas, progreso y certificado.
- `course.js`: contenido del curso, **separado** de la plantilla.
- `logo.svg`, `favicon.svg`: identidad gráfica.

La plantilla no cambia entre cursos: el contenido vive en `course.js`.

## Contrato de contenido

`window.COURSE` define `id`, `version`, `title`, `subtitle`, `source`, `author`, `passingScore`, `chapters`, `finalExam`. Cada capítulo incluye `id`, `title`, `description`, `steps[]` y `exam[]`. Cada paso incluye `id`, `nav`, `tag`, `title`, `lead`, `body`, `note`, `visual`, `question`, `options`, `correct` y `explanation`. Las preguntas de examen usan `id`, `question`, `options`, `correct` y `explanation`. Los visuales admiten los tipos `comparison`, `orbit`, `layers`, `checklist`, `cycle` y `action`.

### Reglas editoriales

1. Leer y comprender toda la fuente y distinguir datos, ejemplos y opiniones.
2. Proponer un mapa de capítulos que cubra el contenido sin omisiones materiales.
3. Dividir cada capítulo en pasos con una sola idea principal, texto breve y visual apropiada.
4. Cada paso enseña, plantea un caso y refuerza el aprendizaje con explicación.
5. Redactar exámenes con preguntas nuevas de aplicación, no solo repeticiones literales.
6. Incluir atribución y enlaces al material de origen; no copiar textos extensos.
7. Validar IDs únicos, referencias correctas, índices de respuesta y cobertura de contenidos.
8. Reutilizar la misma plantilla; generar únicamente los datos del curso y sus recursos necesarios.

## Límites deliberados

No hay backend ni cuentas de usuario, identidad verificada, anti-trampas ni certificados acreditados. El progreso está vinculado a este navegador y puede borrarse. El certificado es una **constancia local y demostrativa** de finalización, no un título oficial. Los umbrales, preguntas y textos son decisiones de diseño provisionales. El contenido se apoya en las notas locales de la bóveda; no se enlaza a una URL pública porque el material de origen no la tiene.
