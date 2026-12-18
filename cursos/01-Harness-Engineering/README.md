# ATLAS · Learning Studio — prototipo v0.2

Plantilla de formación interactiva en HTML, CSS y JavaScript, sin frameworks ni build. Abre `index.html` en el navegador.

## Experiencia

- Curso de demostración **Por qué fallan los agentes capaces**, adaptado de la [Lección 01 de Learn Harness Engineering](https://github.com/walkinglabs/learn-harness-engineering/blob/main/docs/es/lectures/lecture-01-why-capable-agents-still-fail/index.md).
- 3 capítulos, 10 pasos, 10 preguntas de refuerzo, 3 exámenes de capítulo con 3 preguntas cada uno, y examen final con 8 preguntas.
- Refuerzo inmediato de cada paso: hay que responder correctamente para avanzar desde ese paso. Se puede reintentar.
- Exámenes puntuados por capítulo (umbral configurable, 70 % por defecto); intentos ilimitados en este prototipo. Se abre el siguiente capítulo cuando se aprueba el examen anterior.
- Valoración voluntaria del capítulo, 1–5, independiente de las notas.
- Examen final habilitado al superar los capítulos. Certificado descargable mediante impresión/Guardar como PDF tras aprobar; el nombre lo escribe el alumno.
- Estado guardado en `localStorage` del navegador. Favicon y logotipo SVG propios. Radio general de 4px.

## Estructura

- `index.html`: estructura de la vista, semántica y carga de scripts.
- `styles.css`: identidad visual, diseño responsive, modo claro y oscuro.
- `app.js`: reproductor, navegación, preguntas, exámenes, notas, progreso y certificado.
- `course.js`: contenido del curso, **separado** de la plantilla.
- `logo.svg`, `favicon.svg`: identidad gráfica.

## Contrato de contenido para la futura skill

`window.COURSE` define `id`, `version`, `title`, `subtitle`, `source`, `author`, `passingScore`, `chapters`, `finalExam`. Cada capítulo incluye `id`, `title`, `description`, `steps[]` y `exam[]`. Cada paso incluye `id`, `nav`, `tag`, `title`, `lead`, `body`, `note`, `visual`, `question`, `options`, `correct` y `explanation`. Las preguntas de examen usan `id`, `question`, `options`, `correct` y `explanation`.

### Reglas editoriales sugeridas para la skill

1. Leer y comprender toda la fuente y distinguir datos, ejemplos y opiniones.
2. Proponer un mapa de capítulos que cubra el contenido sin omisiones materiales.
3. Dividir cada capítulo en pasos con una sola idea principal, texto breve y visual apropiada.
4. Cada paso enseña, plantea un caso y refuerza el aprendizaje con explicación.
5. Redactar exámenes con preguntas nuevas de aplicación, no solo repeticiones literales.
6. Incluir atribución y enlaces al material de origen; no copiar textos extensos.
7. Validar IDs únicos, referencias correctas, índices de respuesta y cobertura de contenidos.
8. Reutilizar la misma plantilla; generar únicamente los datos del curso y sus recursos necesarios.

## Límites deliberados del prototipo

No hay backend ni cuentas de usuario, identidad verificada, anti-trampas ni certificados acreditados. El progreso está vinculado a este navegador y puede borrarse. El certificado es una **constancia local y demostrativa** de finalización, no un título oficial. Los umbrales, preguntas y textos son decisiones de diseño provisionales.
