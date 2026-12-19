// Contenido del curso. La plantilla (app.js) interpreta esta estructura;
// este archivo es lo único que cambia entre cursos.
window.COURSE = {
  id: "{{ID}}",
  version: 1,
  title: "Título del curso",
  subtitle: "Subtítulo breve",
  // source apunta al material de origen; usa "#" si no tiene URL pública y
  // atribuye en el README del curso.
  source: "#",
  author: "ATLAS · Learning Studio",
  passingScore: 70,
  chapters: [
    {
      id: "capitulo-1",
      title: "Título del capítulo",
      description: "Qué aprendizaje cubre este capítulo.",
      steps: [
        {
          id: "paso-1",
          nav: "Etiqueta corta del índice",
          tag: "01 — SECCIÓN DEL PASO",
          title: "Una sola idea principal por paso.",
          lead: "La idea en una frase.",
          body: "Explicación breve, con un ejemplo concreto. Adapta el contenido de la fuente; no copies textos extensos.",
          note: {
            label: "IDEA FUNDAMENTAL",
            text: "El matiz que conviene retener.",
          },
          // Opcional: bloques de código (comandos, fragmentos) con una etiqueta.
          code: [
            {
              label: "Ejemplo",
              lines: ["comando --opcion", "segunda línea"],
            },
          ],
          // Opcional. Tipos: comparison, orbit, layers, checklist, cycle, action.
          // Ver cursos existentes para la forma exacta de cada tipo.
          visual: {
            kind: "comparison",
            left: { caption: "ANTES", value: "Situación", sub: "Qué pasa" },
            right: { caption: "DESPUÉS", value: "Mejora", sub: "Qué cambia" },
          },
          question: "Pregunta de refuerzo del paso.",
          options: [
            "Opción incorrecta.",
            "Opción correcta.",
            "Otra incorrecta.",
          ],
          correct: 1,
          explanation: "Por qué la respuesta correcta lo es.",
        },
      ],
      exam: [
        {
          id: "e1-1",
          question: "Pregunta de examen del capítulo.",
          options: ["Incorrecta.", "Correcta.", "Incorrecta."],
          correct: 1,
          explanation: "Explicación de la respuesta.",
        },
      ],
    },
  ],
  finalExam: [
    {
      id: "x1",
      question: "Pregunta del examen final.",
      options: ["Incorrecta.", "Correcta.", "Incorrecta."],
      correct: 1,
      explanation: "Explicación de la respuesta.",
    },
  ],
};
