// Curso demostrativo. La plantilla interpreta esta estructura; no necesita regenerarse por curso.
window.COURSE = {
  id: "harness-01",
  version: 2,
  title: "Por qué fallan los agentes capaces",
  subtitle: "Fundamentos de Harness Engineering",
  source:
    "https://github.com/walkinglabs/learn-harness-engineering/blob/main/docs/es/lectures/lecture-01-why-capable-agents-still-fail/index.md",
  author: "ATLAS · Learning Studio",
  passingScore: 70,
  chapters: [
    {
      id: "fundamentos",
      title: "Capacidad y fiabilidad",
      description: "Por qué un modelo potente puede fallar en una tarea real.",
      steps: [
        {
          id: "brecha",
          nav: "El problema",
          tag: "01 — EL PUNTO DE PARTIDA",
          title: "Un gran modelo no garantiza un buen resultado.",
          lead: "Que un agente sea capaz de programar no significa que complete correctamente tu tarea.",
          body: "Imagina que pides una nueva función. El agente escribe código, asegura que ha terminado y descubres que ha roto algo que funcionaba. En un benchmark las tareas suelen estar mejor definidas; en un proyecto real abundan las reglas implícitas.",
          note: {
            label: "IDEA FUNDAMENTAL",
            text: "Capacidad del modelo y fiabilidad de ejecución son conceptos diferentes.",
          },
          visual: {
            kind: "comparison",
            left: {
              caption: "CAPACIDAD",
              value: "Modelo potente",
              sub: "Puede resolver problemas",
            },
            right: {
              caption: "FIABILIDAD",
              value: "Resultado correcto",
              sub: "Requiere buenas condiciones",
            },
          },
          question:
            "El agente dice «terminado», pero los tests fallan. ¿Qué investigarías?",
          options: [
            "Solo el tamaño del modelo.",
            "Las instrucciones, el contexto y la verificación.",
            "La velocidad de respuesta.",
          ],
          correct: 1,
          explanation:
            "Un modelo capaz también necesita criterios verificables y un entorno adecuado.",
        },
        {
          id: "caballo",
          nav: "Mismo modelo, distinto entorno",
          tag: "02 — EVIDENCIA",
          title: "El mismo modelo. Dos resultados distintos.",
          lead: "Cambiar el entorno puede modificar profundamente lo que un agente consigue.",
          body: "La lección compara dos ejecuciones de una herramienta de juegos retro con el mismo modelo y distintas configuraciones de harness. La ejecución con más apoyo produjo una jugabilidad más funcional, pero tampoco terminó la aplicación y consumió más recursos. No es una promesa de éxito automático.",
          note: {
            label: "MATIZ IMPORTANTE",
            text: "Más harness puede mejorar el resultado, pero implica costes y no garantiza terminar la tarea.",
          },
          visual: {
            kind: "comparison",
            left: {
              caption: "SIN APOYO",
              value: "Resultado incompleto",
              sub: "Interacción rota",
            },
            right: {
              caption: "CON HARNESS",
              value: "Mayor capacidad operativa",
              sub: "Jugabilidad parcial, mayor coste",
            },
          },
          question: "¿Qué demuestra mejor este ejemplo?",
          options: [
            "Que el harness asegura un producto acabado.",
            "Que un mismo modelo puede rendir de forma diferente según el entorno.",
            "Que siempre conviene ejecutar durante más horas.",
          ],
          correct: 1,
          explanation:
            "El cambio observado se asocia a la configuración del entorno, no a un cambio de modelo.",
        },
        {
          id: "harness",
          nav: "Qué es un harness",
          tag: "03 — CONCEPTO",
          title: "El harness es todo lo que rodea al modelo.",
          lead: "No es otro modelo ni un prompt mágico. Es la infraestructura que le permite trabajar.",
          body: "Incluye instrucciones, herramientas, contexto del repositorio, entorno de ejecución, comprobaciones y persistencia de estado. El modelo aporta capacidad; el harness ofrece condiciones para usarla.",
          note: {
            label: "RECUERDA",
            text: "Un harness bien diseñado vuelve el trabajo del agente más observable y controlable.",
          },
          visual: {
            kind: "orbit",
            center: "MODELO",
            items: [
              "Instrucciones",
              "Herramientas",
              "Contexto",
              "Verificación",
              "Estado",
            ],
          },
          question: "¿Qué pertenece al harness?",
          options: [
            "Los pesos entrenados del modelo.",
            "Los comandos de test y las reglas del repositorio.",
            "Los parámetros internos de la red neuronal.",
          ],
          correct: 1,
          explanation:
            "Las reglas y herramientas son componentes externos al modelo.",
        },
      ],
      exam: [
        {
          id: "f1",
          question: "¿Qué diferencia expresa mejor la brecha de capacidad?",
          options: [
            "La diferencia entre rendimiento en benchmarks y en tareas reales.",
            "La diferencia entre dos lenguajes de programación.",
            "La velocidad del procesador.",
          ],
          correct: 0,
          explanation:
            "Un benchmark suele ofrecer condiciones más controladas que un proyecto real.",
        },
        {
          id: "f2",
          question:
            "¿Cuál NO es una conclusión válida de la comparación de harness?",
          options: [
            "El entorno influye en el resultado.",
            "El harness garantiza una aplicación completamente terminada.",
            "El mismo modelo puede trabajar bajo condiciones diferentes.",
          ],
          correct: 1,
          explanation:
            "La ejecución más elaborada seguía teniendo limitaciones.",
        },
        {
          id: "f3",
          question: "Un archivo con reglas del proyecto es parte de…",
          options: [
            "El entrenamiento del modelo.",
            "La memoria biológica del programador.",
            "El harness.",
          ],
          correct: 2,
          explanation: "Es contexto externo y accionable para el agente.",
        },
      ],
    },
    {
      id: "diagnostico",
      title: "Las cinco capas del fallo",
      description: "Aprende a localizar por qué falló la ejecución.",
      steps: [
        {
          id: "especificacion",
          nav: "Tarea y contexto",
          tag: "01 — DIAGNÓSTICO",
          title: "No obligues al agente a adivinar.",
          lead: "«Añade búsqueda» no especifica qué resultados esperas.",
          body: "La primera capa es especificación: alcance, entradas y criterios. La segunda es contexto: stack, convenciones y reglas de negocio. Si no comunicas esos datos, el agente puede producir una solución plausible, pero equivocada.",
          note: {
            label: "DOS PREGUNTAS",
            text: "¿Estaba claro qué debía hacer? ¿Conocía las normas del proyecto?",
          },
          visual: {
            kind: "layers",
            items: [
              ["01", "Especificación", "Qué hay que conseguir"],
              ["02", "Contexto", "Cómo se trabaja aquí"],
            ],
          },
          question:
            "El agente usa SQLAlchemy antiguo porque desconoce la versión del proyecto. ¿Qué falla?",
          options: [
            "El contexto técnico.",
            "La conexión a Internet, necesariamente.",
            "La velocidad de inferencia.",
          ],
          correct: 0,
          explanation: "Faltan reglas y versiones disponibles para el agente.",
        },
        {
          id: "entorno",
          nav: "Entorno y verificación",
          tag: "02 — DIAGNÓSTICO",
          title: "El trabajo tiene que poder ejecutarse y comprobarse.",
          lead: "Una implementación convincente no equivale a una implementación funcional.",
          body: "La tercera capa es el entorno: dependencias, herramientas y versiones. La cuarta es verificación: tests, lint, comprobación de tipos y evidencias. La «brecha de verificación» aparece cuando la confianza de finalización supera la corrección real.",
          note: {
            label: "SEÑAL DE ALERTA",
            text: "Si el agente no sabe cómo comprobar la tarea, no puede demostrar que ha terminado.",
          },
          visual: {
            kind: "checklist",
            items: [
              "Dependencias instaladas",
              "Comandos de test claros",
              "Lint y tipos configurados",
              "Resultados verificados",
            ],
          },
          question:
            "El agente asegura que la API funciona, pero nunca ejecuta los tests. ¿Qué capa revisarías?",
          options: [
            "Gestión de estado.",
            "Feedback de verificación.",
            "Solo especificación visual.",
          ],
          correct: 1,
          explanation: "Sin pruebas no hay evidencia de corrección.",
        },
        {
          id: "estado",
          nav: "Estado entre sesiones",
          tag: "03 — DIAGNÓSTICO",
          title: "No vuelvas a descubrir lo que ya sabías.",
          lead: "Las sesiones largas necesitan continuidad.",
          body: "La quinta capa es gestión de estado. Si descubrimientos, decisiones y tareas pendientes desaparecen entre sesiones, el agente repite trabajo y puede contradecir decisiones anteriores. Una memoria recuperable reduce esta fricción.",
          note: {
            label: "PRINCIPIO",
            text: "La continuidad debe conservar decisiones útiles, no acumular ruido.",
          },
          visual: {
            kind: "cycle",
            items: ["Descubrir", "Registrar", "Retomar", "Verificar"],
          },
          question:
            "Un agente explora el mismo repositorio en cada sesión. ¿Qué capa es candidata?",
          options: [
            "Gestión de estado.",
            "Entrenamiento inicial del modelo.",
            "Resolución de pantalla.",
          ],
          correct: 0,
          explanation:
            "La persistencia del contexto relevante permite retomar el trabajo.",
        },
      ],
      exam: [
        {
          id: "d1",
          question: "Una tarea mal especificada afecta primero a…",
          options: ["La especificación.", "El estado.", "El favicon."],
          correct: 0,
          explanation: "Primero debes aclarar qué se espera.",
        },
        {
          id: "d2",
          question:
            "Tests ausentes y finalización sin evidencia indican un problema de…",
          options: [
            "Contexto gráfico.",
            "Verificación.",
            "Compresión de archivos.",
          ],
          correct: 1,
          explanation: "El resultado necesita comprobaciones ejecutables.",
        },
        {
          id: "d3",
          question:
            "¿Qué capa permite retomar decisiones de una sesión anterior?",
          options: [
            "Modelo base.",
            "Especificación de CSS.",
            "Gestión de estado.",
          ],
          correct: 2,
          explanation: "El estado persistente aporta continuidad.",
        },
      ],
    },
    {
      id: "practica",
      title: "Construir un harness fiable",
      description: "Criterios de terminado, diagnóstico y medición.",
      steps: [
        {
          id: "dod",
          nav: "Definition of Done",
          tag: "01 — CRITERIOS DE ÉXITO",
          title: "«Ya está hecho» no es una prueba.",
          lead: "Una Definition of Done convierte la intención en condiciones observables.",
          body: "En lugar de «añade búsqueda», concreta ruta, paginación, resaltado de resultados y comandos de test. Los criterios deben ser comprobables y comunicarse antes de ejecutar la tarea.",
          note: {
            label: "APLICA ESTO",
            text: "Define el resultado esperado y cómo demostrarlo, antes de delegar.",
          },
          visual: {
            kind: "checklist",
            items: [
              "Endpoint conforme al contrato",
              "Paginación comprobada",
              "Tests funcionales superados",
              "Tipos y lint correctos",
            ],
          },
          question: "¿Cuál es un criterio de finalización sólido?",
          options: [
            "«Parece que funciona».",
            "«El agente dice que está listo».",
            "«Los tests y criterios acordados se superan».",
          ],
          correct: 2,
          explanation:
            "La evidencia observable reduce la brecha de verificación.",
        },
        {
          id: "agentsmd",
          nav: "AGENTS.md",
          tag: "02 — INSTRUCCIONES",
          title: "Haz explícitas las reglas del proyecto.",
          lead: "No puedes exigir que el agente cumpla normas que no puede consultar.",
          body: "Un AGENTS.md accesible puede documentar stack, arquitectura, convenciones, restricciones y comandos de verificación. Debe ser breve, concreto y mantenerse actualizado.",
          note: {
            label: "BUENA PRÁCTICA",
            text: "Documenta lo que realmente cambia las decisiones del agente.",
          },
          visual: {
            kind: "action",
            items: [
              "Stack y versiones",
              "Convenciones arquitectónicas",
              "Comandos verificables",
              "Restricciones de negocio",
            ],
          },
          question: "¿Qué contenido aporta más valor en AGENTS.md?",
          options: [
            "Reglas y comandos reales del repositorio.",
            "Publicidad genérica del modelo.",
            "Una biografía extensa del desarrollador.",
          ],
          correct: 0,
          explanation:
            "El contexto accionable reduce interpretaciones erróneas.",
        },
        {
          id: "bucle",
          nav: "Bucle diagnóstico",
          tag: "03 — MEJORA CONTINUA",
          title: "Corrige la causa, no solo el síntoma.",
          lead: "Un fallo bien clasificado puede prevenir los siguientes.",
          body: "Ejecuta, observa el fallo, atribúyelo a una de las cinco capas, corrige el harness y vuelve a comprobar. Registra el resultado. Antes de cambiar de modelo, verifica si existe una causa estructural.",
          note: {
            label: "MODELO MENTAL",
            text: "El bucle diagnóstico produce aprendizaje acumulativo.",
          },
          visual: {
            kind: "cycle",
            items: [
              "Ejecutar",
              "Observar",
              "Atribuir",
              "Corregir",
              "Comprobar",
            ],
          },
          question:
            "Un agente repite un fallo por desconocer una regla. ¿Cuál es la mejor acción?",
          options: [
            "Repetir exactamente el prompt.",
            "Documentar la regla y volver a verificar.",
            "Desactivar todos los tests.",
          ],
          correct: 1,
          explanation: "La corrección del contexto evita recurrencia.",
        },
        {
          id: "experimento",
          nav: "Medir y experimentar",
          tag: "04 — APLICACIÓN",
          title: "Compara con evidencias.",
          lead: "Mejorar el harness no es cuestión de intuición.",
          body: "El experimento de OpenAI con un repositorio construido por agentes ilustra el trabajo de diseñar entornos y ciclos de feedback. Para comprobar mejoras en tu proyecto, ejecuta tareas comparables con el mismo modelo, observa resultados, mide los errores y registra sus causas.",
          note: {
            label: "RETO PERSONAL",
            text: "Haz una tarea de referencia, ajusta una capa y repite la medición.",
          },
          visual: {
            kind: "comparison",
            left: {
              caption: "SIN MEDIR",
              value: "Opiniones",
              sub: "«Creo que va mejor»",
            },
            right: {
              caption: "CON MEDICIÓN",
              value: "Evidencias",
              sub: "Aciertos, fallos y causas",
            },
          },
          question: "¿Qué comparación es más útil para valorar una mejora?",
          options: [
            "Cambiar tarea, modelo y entorno a la vez.",
            "Preguntar al agente si cree que es mejor.",
            "Mantener condiciones comparables y medir el efecto del cambio.",
          ],
          correct: 2,
          explanation: "Controlar variables facilita atribuir las mejoras.",
        },
      ],
      exam: [
        {
          id: "p1",
          question: "¿Cuál es el objetivo de una Definition of Done?",
          options: [
            "Definir condiciones verificables de finalización.",
            "Fijar un tiempo de respuesta arbitrario.",
            "Evitar toda documentación.",
          ],
          correct: 0,
          explanation: "Una DoD define resultados observables.",
        },
        {
          id: "p2",
          question:
            "¿Qué debes hacer después de diagnosticar la capa que falló?",
          options: [
            "Cambiar siempre de modelo.",
            "Corregir la capa y volver a comprobar.",
            "Cerrar la tarea sin prueba.",
          ],
          correct: 1,
          explanation: "Así se valida si la modificación resolvió el problema.",
        },
        {
          id: "p3",
          question: "¿Qué permite atribuir mejor un cambio de rendimiento?",
          options: [
            "Modificar simultáneamente todas las variables.",
            "Usar solo opiniones personales.",
            "Mantener comparables modelo y tarea, registrando resultados.",
          ],
          correct: 2,
          explanation:
            "La comparación controlada mejora la interpretación de resultados.",
        },
      ],
    },
  ],
  finalExam: [
    {
      id: "x1",
      question: "¿Por qué puede fallar un agente capaz?",
      options: [
        "Porque su capacidad no asegura un entorno de ejecución fiable.",
        "Porque ningún modelo puede usar herramientas.",
        "Porque siempre carece de memoria entrenada.",
      ],
      correct: 0,
      explanation:
        "La capacidad y la fiabilidad operativa son dimensiones distintas.",
    },
    {
      id: "x2",
      question: "¿Cuál es una pieza del harness?",
      options: [
        "La función de activación entrenada.",
        "Un AGENTS.md con reglas comprobables.",
        "Los pesos del modelo.",
      ],
      correct: 1,
      explanation: "Las instrucciones externas forman parte del harness.",
    },
    {
      id: "x3",
      question:
        "Un agente ignora requisitos porque no estaban especificados. ¿Qué capa revisarías?",
      options: [
        "Gestión de estado.",
        "Verificación visual.",
        "Especificación de tarea.",
      ],
      correct: 2,
      explanation:
        "Los requisitos deben estar definidos antes de la ejecución.",
    },
    {
      id: "x4",
      question: "¿Qué indica la brecha de verificación?",
      options: [
        "Diferencia entre confianza declarada y corrección real.",
        "Diferencia entre dos formatos de pantalla.",
        "Un fallo de conectividad exclusivamente.",
      ],
      correct: 0,
      explanation: "Decir «terminado» no aporta evidencia suficiente.",
    },
    {
      id: "x5",
      question: "¿Qué ayuda a evitar repetir descubrimientos entre sesiones?",
      options: [
        "Un prompt cada vez más largo sin estructura.",
        "Persistencia útil y recuperable de estado.",
        "Desactivar herramientas.",
      ],
      correct: 1,
      explanation: "Conservar decisiones y hallazgos aporta continuidad.",
    },
    {
      id: "x6",
      question: "¿Cuál es la secuencia más razonable ante un fallo recurrente?",
      options: [
        "Cambiar de modelo y olvidar el fallo.",
        "Repetir hasta tener suerte.",
        "Observar, atribuir, corregir y verificar.",
      ],
      correct: 2,
      explanation: "Es el bucle diagnóstico.",
    },
    {
      id: "x7",
      question: "¿Qué debe incluir una Definition of Done?",
      options: [
        "Resultados y comprobaciones verificables.",
        "Solo una fecha estimada.",
        "Una valoración subjetiva del agente.",
      ],
      correct: 0,
      explanation: "La DoD permite comprobar objetivamente si se terminó.",
    },
    {
      id: "x8",
      question: "¿Qué comparación ayuda a evaluar cambios de harness?",
      options: [
        "Usar cada vez un modelo y tarea distintos.",
        "Controlar variables y registrar resultados.",
        "Preguntar si el resultado parece elegante.",
      ],
      correct: 1,
      explanation: "Las comparaciones controladas generan evidencia útil.",
    },
  ],
};
