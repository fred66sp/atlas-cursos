# ATLAS · Learning Studio — Harness Engineering

Curso interactivo de formación en HTML, CSS y JavaScript, sin frameworks ni build. Abre `index.html` en el navegador.

## Experiencia

- Curso completo **Harness Engineering** (v0.3): 8 capítulos, 35 pasos, 35 preguntas de refuerzo, 8 exámenes de capítulo de 3 preguntas y examen final de 12.
- Construido a partir de las 26 notas del *Curso de Harness Engineering* de la bóveda (14 lecciones, 8 proyectos y 4 análisis de harness reales), que a su vez adapta [learn-harness-engineering](https://github.com/walkinglabs/learn-harness-engineering). Cada nota tiene un paso que la cubre; el contenido está adaptado, no copiado.
- Refuerzo inmediato de cada paso: hay que responder correctamente para avanzar desde ese paso. Se puede reintentar.
- Exámenes puntuados por capítulo (umbral configurable, 70 % por defecto); intentos ilimitados. Se abre el siguiente capítulo cuando se aprueba el examen anterior.
- Valoración voluntaria del capítulo, 1–5, independiente de las notas.
- Examen final habilitado al superar todos los capítulos. Certificado descargable mediante impresión/Guardar como PDF tras aprobar; el nombre lo escribe el alumno.
- Estado guardado en `localStorage` del navegador. Favicon y logotipo SVG propios. Radio general de 4px.

## Capítulos

1. **Capacidad y fiabilidad** — el problema y el experimento baseline vs harness mínimo.
2. **Las capas del fallo** — especificación, contexto, entorno, verificación, estado; el repositorio como fuente de verdad, el router de instrucciones y la fase de inicialización.
3. **Construir un harness fiable** — Definition of Done, AGENTS.md, bucle diagnóstico, medición, WIP=1 y listas de funciones.
4. **Continuidad y estado persistente** — contexto vivo, handoff limpio, workspace legible, continuidad multi-sesión e indexación incremental.
5. **Verificación real** — sesgo de confianza, pruebas end-to-end y sistema de QA fundamentado.
6. **Observabilidad y runtime** — capas de sistema y proceso, sprint contracts, rúbricas y OpenTelemetry.
7. **Bucles y grafos** — de `/goal` al grafo multiagente, con sus primeros proyectos.
8. **Análisis de harness reales** — Claude Code, Codex, DeepSeek Harness y Pi.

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

No hay backend ni cuentas de usuario, identidad verificada, anti-trampas ni certificados acreditados. El progreso está vinculado a este navegador y puede borrarse. El certificado es una **constancia local y demostrativa** de finalización, no un título oficial. Los umbrales, preguntas y textos son decisiones de diseño provisionales.
