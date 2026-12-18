# ATLAS · Learning Studio — Especificaciones para Agentes IA

Curso interactivo de formación en HTML, CSS y JavaScript, sin frameworks ni build. Abre `index.html` en el navegador.

## Experiencia

- Curso completo **Especificaciones para Agentes IA** (v1): 7 capítulos, 25 pasos, 25 preguntas de refuerzo, 7 exámenes de capítulo de 3 preguntas y examen final de 10.
- Construido a partir de las 8 notas del *Curso de Especificaciones para Agentes IA* de la bóveda local (00 índice + módulos 01–07 sobre Spec-Driven Development). Cada nota tiene al menos un paso que la cubre; el contenido está adaptado, no copiado. El índice funciona como presentación y guía del recorrido. El material de origen es la bóveda local, por eso `source` apunta a `#` y la atribución vive aquí.
- Refuerzo inmediato de cada paso: hay que responder correctamente para avanzar desde ese paso. Se puede reintentar.
- Exámenes puntuados por capítulo (umbral configurable, 70 % por defecto); intentos ilimitados. Se abre el siguiente capítulo cuando se aprueba el examen anterior.
- Valoración voluntaria del capítulo, 1–5, independiente de las notas.
- Examen final habilitado al superar todos los capítulos. Certificado descargable mediante impresión/Guardar como PDF tras aprobar; el nombre lo escribe el alumno.
- Estado guardado en `localStorage` del navegador. Favicon y logotipo SVG propios. Radio general de 4px.

## Capítulos

1. **Por qué especificar** — vibe coding, la analogía de la construcción, la spec como contrato y el espectro de rigor.
2. **Qué es SDD** — definición y cadena idea→verify, los cuatro pilares, los tres niveles (spec-first, spec-anchored, spec-as-source) y el cambio de rol del desarrollador.
3. **Anatomía de una especificación** — requisitos y escenarios, requisitos SHALL verificables, GIVEN/WHEN/THEN, delta specs y checklist de calidad.
4. **El pipeline SDD** — las 7 fases y sus artefactos, el contexto limpio por fase y cuándo utilizar cada tramo según la situación.
5. **Tu primera spec** — ejercicio guiado de bookmarks: propuesta con no-objetivos, requisitos, escenarios, delta de etiquetas y propuesta de ampliación con solución guiada.
6. **De spec a implementación** — lectura ordenada de artefactos, flujo de implementación con parada ante ambigüedad, comparación dashboard con y sin SDD, y verificación manual, con agente o BDD con su ciclo de feedback.
7. **Errores comunes** — errores de especificación, de pipeline y de colaboración con agentes, con checklist anti-errores.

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
