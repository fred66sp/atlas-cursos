// Curso demostrativo. La plantilla interpreta esta estructura; no necesita regenerarse por curso.
window.COURSE = {
  id: "harness-01",
  version: 3,
  title: "Harness Engineering",
  subtitle: "Del modelo capaz al agente fiable",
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
        {
          id: "baseline",
          nav: "Baseline vs harness",
          tag: "04 — PRÁCTICA",
          title: "Mide el harness contra su ausencia.",
          lead: "La forma más honesta de valorar un harness es compararlo con no tenerlo.",
          body: "Toma una app pequeña de cuatro funciones: ventana, lista de documentos, panel de preguntas y respuestas, y directorio de datos local. Ejecútala dos veces con el mismo modelo y la misma tarea: una solo con el prompt y otra con un harness mínimo colocado de antemano: AGENTS.md con stack y comandos, init.sh que prepara el entorno y feature_list.json con las funciones y su verificación. Compara funciones completadas, calidad y tiempo.",
          note: {
            label: "CONDICIÓN DEL EXPERIMENTO",
            text: "Si cambias de modelo o de tarea entre ejecuciones, la diferencia ya no se puede atribuir al harness.",
          },
          visual: {
            kind: "comparison",
            left: {
              caption: "SIN HARNESS",
              value: "Solo el prompt",
              sub: "Mide lo que sale",
            },
            right: {
              caption: "HARNESS MÍNIMO",
              value: "AGENTS.md + init.sh + feature_list",
              sub: "Mide la diferencia",
            },
          },
          question:
            "¿Qué hace concluyente la comparación entre baseline y harness mínimo?",
          options: [
            "Cambiar de modelo en la segunda ejecución.",
            "Mantener modelo y tarea, y cambiar solo el harness.",
            "Ejecutar únicamente la versión con harness.",
          ],
          correct: 1,
          explanation:
            "La comparación controlada es lo que permite atribuir la diferencia al harness.",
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
        {
          id: "repositorio",
          nav: "Fuente de verdad",
          tag: "04 — FUENTE DE VERDAD",
          title: "Lo que no está en el repo no existe.",
          lead: "Para el agente solo existen el prompt, los archivos del repositorio y la salida de sus herramientas.",
          body: "Sus conversaciones de Slack, los tickets o la wiki no llegan a su contexto: trabaja como un ingeniero encerrado en el repositorio. Por eso el estado y el conocimiento deben vivir dentro, en archivos versionados. Aplícale ACID: atomicidad (una operación lógica, un punto de control), consistencia (predicados comprobables tras cada operación), aislamiento (agentes concurrentes no se pisan) y durabilidad (lo crítico, versionado).",
          note: {
            label: "PRUEBA DE ARRANQUE EN FRÍO",
            text: "Una sesión nueva debe responder cinco preguntas usando solo el repo: qué es el sistema, cómo se organiza, cómo se ejecuta, cómo se verifica y dónde estamos.",
          },
          visual: {
            kind: "checklist",
            items: [
              "Qué es el sistema",
              "Cómo se organiza",
              "Cómo se ejecuta",
              "Cómo se verifica",
              "Dónde estamos",
            ],
          },
          question:
            "Una sesión nueva no sabe dónde quedó el trabajo anterior. ¿Qué falla?",
          options: [
            "La durabilidad del estado: el progreso no vive en el repo.",
            "El modelo, que debería recordar sesiones pasadas.",
            "La velocidad de las herramientas.",
          ],
          correct: 0,
          explanation:
            "El estado persistente en archivos versionados es lo que da continuidad al agente.",
        },
        {
          id: "instrucciones",
          nav: "Archivo router",
          tag: "05 — INSTRUCCIONES",
          title: "El archivo de entrada es un router, no una enciclopedia.",
          lead: "Cada error no se arregla añadiendo otra regla al mismo archivo.",
          body: "El ciclo vicioso es conocido: un fallo, una regla nueva, un archivo de 600 líneas que consume 10-20K tokens antes de empezar. Un texto largo desborda el presupuesto de contexto, sufre el efecto lost in the middle (los modelos usan peor lo que está en medio), mezcla restricciones duras con notas históricas y acumula contradicciones. Reduce AGENTS.md a 50-200 líneas con resumen, comandos de arranque, restricciones globales (máximo 15) y enlaces a documentos temáticos de 50-150 líneas que se cargan bajo demanda.",
          note: {
            label: "DIVULGACIÓN PROGRESIVA",
            text: "Como en una buena interfaz: primero lo general y los detalles solo cuando hacen falta.",
          },
          visual: {
            kind: "layers",
            items: [
              ["01", "Router", "AGENTS.md: 50-200 líneas"],
              ["02", "Temáticos", "Documentos de 50-150 bajo demanda"],
              ["03", "Módulo", "Conocimiento junto al código"],
            ],
          },
          question:
            "Tu AGENTS.md tiene 600 líneas y una regla de seguridad situada a mitad del texto se incumple a menudo. ¿Qué lo explica?",
          options: [
            "Que el modelo carece de capacidad para leer reglas.",
            "El efecto lost in the middle: lo que cae en medio de un texto largo se usa peor.",
            "Que las reglas de seguridad no sirven para el agente.",
          ],
          correct: 1,
          explanation:
            "Reducir el archivo a un router y mover el detalle a documentos temáticos combate ese efecto.",
        },
        {
          id: "inicializacion",
          nav: "Fase de init",
          tag: "06 — ARRANQUE",
          title: "Preparar no es trabajar.",
          lead: "El agente no debería arrancar en frío: la inicialización es su propia fase.",
          body: "Sin preparación, gasta contexto explorando la estructura, descubriendo dependencias y comprobando versiones; cada minuto de exploración es un minuto menos para la tarea. Un init.sh reproducible y rápido (menos de 30 segundos) debe verificar el entorno, leer el estado previo (PROGRESS.md, DECISIONS.md), ejecutar la verificación base y fijar el contexto de la tarea. Separa preparación de ejecución y comprueba que funcionó: tras el init debe poder responder qué es el proyecto, cuál es el estado y qué herramientas tiene.",
          note: {
            label: "CHECKPOINT DE ENTRADA",
            text: "Si el agente no puede responder esas tres preguntas tras el init, la inicialización falló.",
          },
          visual: {
            kind: "cycle",
            items: [
              "Verificar entorno",
              "Leer estado",
              "Check base",
              "Fijar tarea",
            ],
          },
          question:
            "El agente dedica la primera media hora de cada sesión a redescubrir el proyecto. ¿Qué falta?",
          options: [
            "Una fase de inicialización con un init.sh que prepare el entorno y lea el estado.",
            "Un modelo con más parámetros.",
            "Más herramientas disponibles en el prompt.",
          ],
          correct: 0,
          explanation:
            "Preparar el arranque como fase propia evita repetir exploración en cada sesión.",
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
        {
          id: "wip",
          nav: "Una tarea a la vez",
          tag: "05 — LÍMITES",
          title: "Haz menos, pero termina.",
          lead: "Si la capacidad es C y activas k tareas, cada una recibe C/k: demasiadas tareas a la vez no terminan ninguna.",
          body: "El flujo WIP=1 es: cola de funciones, seleccionar exactamente una, trabajar solo en ella, verificar de extremo a extremo y, si pasa, desbloquear la siguiente. Los datos de Anthropic muestran un 37 % más de tasa de completitud con «pequeño siguiente paso» que con prompts amplios, y una correlación negativa entre más código generado y más funcionalidades terminadas. El sobrealcance y la sub-completitud se alimentan: atención diluida, código a medias, más complejidad, más sobrealcance.",
          note: {
            label: "REGLA",
            text: "La evidencia de completitud debe ser ejecutable («curl devuelve 201»), no subjetiva («el código se ve bien»).",
          },
          visual: {
            kind: "cycle",
            items: [
              "Cola",
              "Una tarea",
              "Verificar E2E",
              "Desbloquear siguiente",
            ],
          },
          question:
            "El agente toca cinco funciones a la vez y no termina ninguna. ¿Qué estrategia aplicas?",
          options: [
            "Darle más contexto para que acelere.",
            "WIP=1: una función cada vez, verificada antes de la siguiente.",
            "Quitarle las herramientas de verificación.",
          ],
          correct: 1,
          explanation:
            "Limitar el trabajo en progreso concentra la atención y eleva la tasa de completitud.",
        },
        {
          id: "feature-list",
          nav: "Lista de funciones",
          tag: "06 — ALCANCE",
          title: "Una lista de funciones es una primitiva, no una nota.",
          lead: "Sin ella, el agente juzga «terminado» con su estándar implícito.",
          body: "«Hecho el login, casi el carrito» no es un estado que una sesión nueva pueda usar. Cada entrada necesita la triple: descripción de comportamiento («POST /cart/items devuelve 201»), comando de verificación y estado (no empezado, activo, bloqueado, pasando). Cuatro componentes dependen de la lista: planificador, verificador, generador de handoff y medidor de progreso. Con pass-state gating el agente no cambia estados: solicita verificación y el harness decide; una función pasando no vuelve atrás. Calibra la granularidad: una función debe completarse en una sesión.",
          note: {
            label: "FUENTE ÚNICA",
            text: "Toda la información de alcance deriva de una sola lista, no de conversaciones ni TODOs sueltos.",
          },
          visual: {
            kind: "layers",
            items: [
              ["01", "Comportamiento", "Qué debe hacer"],
              ["02", "Verificación", "El check exacto"],
              ["03", "Estado", "Lo decide el harness"],
            ],
          },
          question:
            "¿Quién debe decidir que una función pasa de activa a pasando?",
          options: [
            "El harness, tras ejecutar el comando de verificación.",
            "El agente, al terminar de escribir el código.",
            "Cualquiera que edite la lista a mano.",
          ],
          correct: 0,
          explanation:
            "El pass-state gating quita al agente la potestad de declararse terminado.",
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
    {
      id: "continuidad",
      title: "Continuidad y estado persistente",
      description:
        "Cómo conservar contexto, decisiones y estado entre sesiones.",
      steps: [
        {
          id: "contexto-vivo",
          nav: "Contexto entre sesiones",
          tag: "01 — CONTEXTO VIVO",
          title: "El contexto se agota; el porqué se pierde.",
          lead: "Las ventanas de contexto no son infinitas: ni siquiera 1M de tokens basta para las tareas complejas.",
          body: "Durante la compactación se conserva el qué —el código—, pero el porqué de las decisiones se diluye. Si el agente percibe que el contexto se agota, aparece ansiedad de contexto: se apresura a terminar, salta la verificación y elige soluciones simples. Un reset abre una sesión limpia desde artefactos persistidos: PROGRESS.md, DECISIONS.md, commits como puntos de control e init.sh con rutinas de entrada y salida. Con modelos sensibles a esa ansiedad, el reset es crítico; con otros, la compactación puede bastar.",
          note: {
            label: "PUNTO CLAVE",
            text: "Trata al agente como un ingeniero con amnesia: al terminar, deja escrito qué se hizo, por qué y qué sigue.",
          },
          visual: {
            kind: "comparison",
            left: {
              caption: "COMPACTACIÓN",
              value: "Resume la sesión",
              sub: "Conserva el qué; pierde el porqué",
            },
            right: {
              caption: "RESET",
              value: "Sesión nueva",
              sub: "Limpia, pero exige artefactos completos",
            },
          },
          question:
            "Una sesión larga va a agotar el contexto y el agente empieza a saltarse tests. ¿Qué haces?",
          options: [
            "Dejarlo terminar rápido para no perder tiempo.",
            "Cerrar con un reset y reanudar desde PROGRESS.md, DECISIONS.md y el último commit.",
            "Ampliar el límite de tokens y no registrar nada.",
          ],
          correct: 1,
          explanation:
            "El reset evita la ansiedad de contexto si los artefactos permiten reconstruir el estado en menos de 3 minutos.",
        },
        {
          id: "handoff",
          nav: "Handoff limpio",
          tag: "02 — CIERRE LIMPIO",
          title: "Limpiar después es no limpiar nunca.",
          lead: "Sin higiene al cerrar, el proyecto con agentes se degrada sesión a sesión.",
          body: "Sin limpieza, en la semana 1 el build y los tests están al 100 % y el arranque tarda 5 minutos, pero en la semana 12 caen al 68 % y al 61 %, y el arranque pasa a más de 60 minutos. Con estrategia de limpieza, la semana 12 mantiene el build al 97 %, los tests al 95 % y el arranque en 9 minutos. El clean state tiene cinco dimensiones: build que compila, tests que pasan, progreso registrado en un artefacto legible por máquina, artefactos sin temporales ni debug ni TODOs, e inicio con ruta estándar disponible. La limpieza debe ser idempotente —repetirla deja el mismo resultado— y conviene simplificar el harness cada mes: desactiva un componente y, si nada se degrada, elimínalo.",
          note: {
            label: "REGLA",
            text: "«Limpiar después» equivale a nunca limpiar.",
          },
          visual: {
            kind: "comparison",
            left: {
              caption: "SIN LIMPIEZA · SEMANA 12",
              value: "68 % build · 61 % tests",
              sub: "Arranque: más de 60 min",
            },
            right: {
              caption: "CON LIMPIEZA · SEMANA 12",
              value: "97 % build · 95 % tests",
              sub: "Arranque: 9 min",
            },
          },
          question:
            "La sesión termina con tests en rojo, un archivo temporal y un TODO sin resolver. ¿Qué haces antes de cerrar?",
          options: [
            "Cerrar ya; la próxima sesión lo arreglará.",
            "Dejarlo apuntado en un mensaje y limpiar cuando haya tiempo.",
            "Dejar build y tests en verde, retirar temporales y registrar el progreso.",
          ],
          correct: 2,
          explanation:
            "El handoff limpio exige las cinco dimensiones antes de cerrar, no promesas para después.",
        },
        {
          id: "workspace",
          nav: "Workspace legible",
          tag: "03 — ARRANQUE EN FRÍO",
          title: "Una sesión nueva debe orientarse sola.",
          lead: "Reorganiza el repositorio para que una sesión nueva responda cinco preguntas sin ayuda.",
          body: "Las cinco preguntas son: qué es el sistema, cómo está organizado, cómo se ejecuta, cómo se verifica y dónde estamos ahora. Para responderlas solo con el repo, deja AGENTS.md en la raíz —de 50 a 100 líneas—, un ARCHITECTURE.md en cada módulo, PROGRESS.md con el estado actual y comandos de verificación explícitos. Prueba el arranque en frío: abre una sesión sin contexto previo y comprueba si puede orientarse con esos artefactos.",
          note: {
            label: "PRUEBA DE ARRANQUE",
            text: "Si una sesión nueva no responde las cinco preguntas con el repo, el workspace aún no es legible.",
          },
          visual: {
            kind: "checklist",
            items: [
              "Qué es el sistema",
              "Cómo está organizado",
              "Cómo se ejecuta",
              "Cómo se verifica",
              "Dónde estamos ahora",
            ],
          },
          question:
            "Abres una sesión nueva y el agente tarda en encontrar cómo se ejecutan los tests. ¿Qué falta?",
          options: [
            "Un AGENTS.md con los comandos de verificación explícitos.",
            "Más tokens de salida.",
            "Un commit con más cambios.",
          ],
          correct: 0,
          explanation:
            "El workspace debe hacer visible la ruta de ejecución y verificación sin exploración previa.",
        },
        {
          id: "multisesion",
          nav: "Continuidad medida",
          tag: "04 — CONTINUIDAD MEDIDA",
          title: "Mide lo que cuesta retomar el trabajo.",
          lead: "Una tarea que abarca tres o más sesiones sirve para comparar continuidad sin y con artefactos.",
          body: "Ejecuta la misma tarea primero sin artefactos y después con PROGRESS.md, DECISIONS.md y puntos de control. Registra tres métricas: tiempo de reconstrucción al inicio de cada sesión, tasa de completitud de funcionalidades y consistencia de decisiones entre sesiones. El objetivo es bajar el coste de reconstrucción por debajo de 3 minutos y evitar que cada sesión contradiga la anterior. Para tareas cortas puedes trabajar dentro de una sesión; para las largas, reparte entre sesiones.",
          note: {
            label: "MÉTRICA CLAVE",
            text: "El coste de reconstrucción con buenos artefactos debe quedar por debajo de 3 minutos.",
          },
          visual: {
            kind: "layers",
            items: [
              ["01", "Reconstrucción", "Tiempo al arrancar"],
              ["02", "Completitud", "Funcionalidades terminadas"],
              ["03", "Consistencia", "Decisiones alineadas"],
            ],
          },
          question:
            "Tras tres sesiones, cada una elige un enfoque distinto y tarda 20 minutos en entender dónde quedó todo. ¿Qué mides?",
          options: [
            "Solo la velocidad del modelo.",
            "Tiempo de reconstrucción, completitud y consistencia de decisiones.",
            "El número de archivos del repositorio.",
          ],
          correct: 1,
          explanation:
            "Son las tres métricas de continuidad entre sesiones y revelan el problema.",
        },
        {
          id: "indice",
          nav: "Índice incremental",
          tag: "05 — ÍNDICE FIEL",
          title: "El índice debe reflejar el código real.",
          lead: "Mantén un índice del proyecto actualizado mientras el agente trabaja, sin reiniciar.",
          body: "Usa feature_list.json como fuente de verdad y actualízalo tras cada commit. Después verifica que el índice refleja el estado real del código, no solo lo que el agente recuerda haber hecho. La prueba es sencilla: compara el índice con el repositorio y corrige cualquier discrepancia antes de continuar.",
          note: {
            label: "FUENTE DE VERDAD",
            text: "El índice solo es útil si coincide con el estado real del código.",
          },
          visual: {
            kind: "cycle",
            items: [
              "Trabajar",
              "Actualizar el índice",
              "Verificar contra el código",
            ],
          },
          question:
            "El agente añade una función nueva y actualiza feature_list.json, pero no comprueba el código. ¿Qué riesgo hay?",
          options: [
            "Que el índice crezca demasiado.",
            "Que el índice mienta sobre el estado real del proyecto.",
            "Que se pierdan los commits anteriores.",
          ],
          correct: 1,
          explanation:
            "Actualizar tras el commit no basta si no verificas que el índice coincide con el código.",
        },
      ],
      exam: [
        {
          id: "c4-1",
          question:
            "Un agente con el contexto casi lleno empieza a saltarse la verificación. ¿Qué decisión encaja mejor con la ansiedad de contexto?",
          options: [
            "Cerrar la sesión y reanudar con un reset desde artefactos completos.",
            "Pedirle que termine rápido y confiar en su resumen.",
            "Ampliar la ventana a 1M de tokens, que elimina el problema.",
          ],
          correct: 0,
          explanation:
            "Ante la ansiedad de contexto, el reset limpio con artefactos evita que el agente precipite el cierre.",
        },
        {
          id: "c4-2",
          question:
            "¿Cuál de estas acciones describe una limpieza idempotente al cerrar la sesión?",
          options: [
            "Ejecutarla una vez y no repetirla nunca.",
            "Ejecutarla varias veces y obtener siempre el mismo estado limpio.",
            "Borrar todos los artefactos para empezar de cero.",
          ],
          correct: 1,
          explanation:
            "La limpieza idempotente deja el mismo resultado aunque se repita.",
        },
        {
          id: "c4-3",
          question:
            "Una sesión nueva consulta feature_list.json y da por hecho que todo está al día, pero el código no coincide. ¿Qué falla?",
          options: [
            "La fuente de verdad está desincronizada del estado real.",
            "El repositorio tiene demasiados commits.",
            "Falta ampliar el contexto a 1M de tokens.",
          ],
          correct: 0,
          explanation:
            "El índice incremental solo es fiable si verificas su correspondencia con el código tras cada commit.",
        },
      ],
    },
    {
      id: "verificacion",
      title: "Verificación real",
      description:
        "Cómo separar la confianza del agente de la evidencia y montar comprobaciones que no engañen.",
      steps: [
        {
          id: "victoria",
          nav: "Sesgo de confianza",
          tag: "01 — VERIFICAR TERMINACIÓN",
          title: "El agente no es un juez fiable de su trabajo.",
          lead: "Un agente tiende a declarar terminada su tarea antes de que la calidad sea suficiente.",
          body: "Los modelos modernos expresan más confianza que su precisión real (Guo et al., 2017), y Anthropic observó que, al evaluarse a sí mismos, se dan notas demasiado altas aunque el resultado no llegue. Por eso separa al trabajador del verificador y escalona la comprobación: sintaxis y análisis estático (lint, tipos), comportamiento en ejecución (tests, arranque, rutas críticas) y confirmación de sistema (E2E, integración, simulación de usuario). El primer nivel debe pasar, pero no basta; el segundo es la evidencia central y el tercero, la última línea. En datos de Anthropic con el mismo modelo y prompt, sin harness: 20 minutos y 9 $ sin funcionalidades core; con planner, generator y evaluator: 6 horas y 200 $, juego jugable.",
          note: {
            label: "REGLA DE ORO",
            text: "Quien genera el código no debe juzgar si está bien, y refactorizar de paso altera la frontera entre lo verificado y lo que no.",
          },
          visual: {
            kind: "layers",
            items: [
              ["01", "Sintaxis", "Lint y tipos: necesario, no basta"],
              [
                "02",
                "Comportamiento",
                "Tests y rutas críticas: evidencia central",
              ],
              ["03", "Sistema", "E2E e integración: última línea"],
            ],
          },
          question:
            "El agente termina, pasa lint y tipos, y afirma que la función está lista. ¿Qué falta?",
          options: [
            "Nada: los tipos y el lint son la prueba definitiva.",
            "Comprobar el comportamiento en ejecución y, si hay sistema en juego, una prueba E2E.",
            "Probar con otro modelo antes de ejecutar tests.",
          ],
          correct: 1,
          explanation:
            "El análisis estático es necesario, pero la evidencia central está en el runtime y la última línea, en el sistema.",
        },
        {
          id: "e2e",
          nav: "Pruebas end-to-end",
          tag: "02 — PUNTOS CIEGOS",
          title: "Las unitarias aíslan; las E2E conectan.",
          lead: "Una batería de tests unitarios puede estar en verde y la aplicación fallar al operar.",
          body: "Los mocks ocultan incompatibilidades de interfaz (rutas relativas frente a absolutas), estado caducado tras migrar el esquema de la caché, fugas en el ciclo de vida de recursos (handles, conexiones, sockets) y fallos que solo aparecen en el entorno real. Si el agente sabe que será probado de extremo a extremo, tiene en cuenta las interacciones entre componentes, respeta los límites arquitectónicos y cubre las rutas de error. Además, cada regla documentada debería tener una prueba o un lint en CI: hay que impedir invariantes, no microgestionar la implementación.",
          note: {
            label: "FEEDBACK ACUMULADO",
            text: "Cada comentario recurrente de una revisión se promueve a verificación automatizada.",
          },
          visual: {
            kind: "checklist",
            items: [
              "Rutas relativas frente a absolutas",
              "Caché con esquema anterior",
              "Handles y conexiones sin cerrar",
              "Funciona con mock, falla en real",
            ],
          },
          question:
            "Los tests unitarios pasan, pero tras migrar el esquema la app devuelve datos antiguos de la caché. ¿Qué señala el caso?",
          options: [
            "Un punto ciego que las unitarias no ven porque aíslan el componente con mocks.",
            "Que los tests unitarios deben eliminarse.",
            "Que el problema es solo de rendimiento y no requiere prueba.",
          ],
          correct: 0,
          explanation:
            "La propagación de estado entre componentes solo aflora en una prueba de extremo a extremo.",
        },
        {
          id: "qa",
          nav: "Sistema de verificación",
          tag: "03 — MONTA TU QA",
          title: "Cada restricción merece una prueba.",
          lead: "Un sistema de QA fundamentado cubre tres capas y aprende de cada revisión.",
          body: "Organiza la verificación en sintaxis (lint y tipos), comportamiento (unitarias e integración) y sistema (E2E). Para cada restricción arquitectónica que documentes, escribe la prueba o el lint que la impone en integración continua. Cuando una revisión deja un comentario que se repite, conviértelo en una comprobación automática: el harness se refuerza con cada ciclo.",
          note: {
            label: "ERRORES ÚTILES",
            text: "Un mensaje de error debe explicar qué falló, dónde mirar y cómo arreglarlo, como una corrección con bolígrafo rojo.",
          },
          visual: {
            kind: "cycle",
            items: ["Revisar", "Detectar patrón", "Automatizar", "Verificar"],
          },
          question:
            "El mismo comentario de revisión aparece por tercera vez en distintos cambios. ¿Qué hace un harness sano?",
          options: [
            "Anotarlo en un documento que nadie consulta.",
            "Convertirlo en una prueba o un lint que falle en CI.",
            "Pedir al revisor que deje de señalarlo.",
          ],
          correct: 1,
          explanation:
            "Promover el comentario recurrente a verificación automatizada endurece el harness.",
        },
      ],
      exam: [
        {
          id: "c5-1",
          question:
            "El agente evalúa su propio código y asegura que está excelente. ¿Cómo debes interpretarlo?",
          options: [
            "Como evidencia suficiente si el modelo es grande.",
            "Con cautela: los agentes dan valoraciones demasiado positivas de su propio trabajo.",
            "Como prueba de que ya no hacen falta tests.",
          ],
          correct: 1,
          explanation:
            "La autoevaluación tiende al sesgo positivo incluso cuando la calidad es insuficiente.",
        },
        {
          id: "c5-2",
          question:
            "¿Por qué una prueba unitaria con mocks puede no detectar un fallo de integración?",
          options: [
            "Porque siempre tarda demasiado en ejecutarse.",
            "Porque el aislamiento esconde incompatibilidades de interfaz, estado o entorno real.",
            "Porque no ejecuta código del proyecto.",
          ],
          correct: 1,
          explanation:
            "Las E2E cubren interacciones y rutas que el aislamiento con mocks deja fuera.",
        },
        {
          id: "c5-3",
          question:
            "¿Qué hacer con una restricción arquitectónica documentada?",
          options: [
            "Confiar en que el agente la recuerde en cada tarea.",
            "Añadirla a un documento cada vez más extenso.",
            "Acompañarla de una prueba o un lint en CI que la impida.",
          ],
          correct: 2,
          explanation:
            "Las reglas ejecutables impiden violar invariantes sin microgestionar la implementación.",
        },
      ],
    },
    {
      id: "observabilidad",
      title: "Observabilidad y runtime",
      description:
        "Mide lo que hace el agente y por qué debería aceptarse su trabajo.",
      steps: [
        {
          id: "observar",
          nav: "Dos capas",
          tag: "01 — OBSERVABILIDAD",
          title: "Sin observabilidad todo es juicio subjetivo.",
          lead: "No puedes distinguir lo correcto de lo que solo parece correcto.",
          body: "Sin observabilidad, la evaluación se vuelve mística y sin rúbricas, los reintentos son conjeturas ciegas y el handoff consume entre el 30 y el 50 % del tiempo en diagnóstico redundante. Hay dos capas: la de sistema responde qué hizo el sistema; la de proceso, por qué debería aceptarse. Por eso la observabilidad es arquitectónica, no un añadido final.",
          note: {
            label: "IDEA FUNDAMENTAL",
            text: "La observabilidad se diseña con el harness; sin ella se pierde entre el 30 y el 50 % del tiempo en diagnóstico.",
          },
          visual: {
            kind: "layers",
            items: [
              [
                "01",
                "Capa de sistema",
                "Logs, trazas, eventos y health checks",
              ],
              [
                "02",
                "Capa de proceso",
                "Planes, rúbricas y criterios de aceptación",
              ],
            ],
          },
          question:
            "El agente reintenta tres veces sin saber por qué falló la anterior. ¿Qué falta?",
          options: [
            "Más capacidad de cómputo en el modelo.",
            "Observabilidad para diagnosticar cada intento.",
            "Un prompt más persuasivo.",
          ],
          correct: 1,
          explanation:
            "Sin trazas ni criterios, los reintentos son conjeturas ciegas.",
        },
        {
          id: "contratos",
          nav: "Contratos y rúbricas",
          tag: "02 — CONTRATOS Y RÚBRICAS",
          title: "Acuerda antes de programar y puntúa con criterio.",
          lead: "Un sprint contract y una rúbrica convierten la aceptación en algo reproducible.",
          body: "El sprint contract es un acuerdo negociado entre generador y evaluador antes de programar: fija alcance con qué cambiar y qué no, estándares de verificación y exclusiones. La rúbrica transforma «¿está bien?» en puntuación estructurada por dimensiones como corrección, arquitectura, tests y cobertura. Con OpenTelemetry se estandarizan las trazas: una por sesión, un span por tarea y sub-spans por paso de verificación, integrables con Jaeger o Zipkin.",
          note: {
            label: "RECUERDA",
            text: "El contrato fija qué se acepta y la rúbrica hace reproducible la evaluación entre distintos evaluadores.",
          },
          visual: {
            kind: "action",
            items: [
              "Sprint contract: alcance, estándares y exclusiones",
              "Rúbrica por dimensiones: corrección, arquitectura, tests, cobertura",
              "Trazas estándar con OpenTelemetry",
            ],
          },
          question:
            "Dos evaluadores revisan la misma entrega y llegan a veredictos distintos. ¿Qué añadirías?",
          options: [
            "Una rúbrica con dimensiones y puntuación estructurada.",
            "Un plazo más corto para evaluar.",
            "Más ejemplos en el prompt del agente.",
          ],
          correct: 0,
          explanation:
            "La rúbrica hace reproducibles las evaluaciones entre distintos evaluadores.",
        },
        {
          id: "debug-runtime",
          nav: "Instrumentar el harness",
          tag: "03 — INSTRUMENTACIÓN",
          title: "Instrumenta el harness de punta a punta.",
          lead: "Lleva las dos capas a un harness real y usa OpenTelemetry como estándar.",
          body: "Instrumenta el harness con observabilidad de sistema (logs, trazas y health checks) y de proceso (sprint contracts y rúbricas). Una traza por sesión, un span por tarea y sub-spans por paso de verificación te permiten ver tanto qué hizo el sistema como por qué se acepta el resultado. Exporta las trazas a Jaeger o Zipkin para depurar el runtime.",
          note: {
            label: "APLICA ESTO",
            text: "Si no puedes seguir una sesión entera en una traza, el harness aún no es observable.",
          },
          visual: {
            kind: "checklist",
            items: [
              "Logs y trazas activos",
              "Health checks configurados",
              "Sprint contract acordado",
              "Rúbrica aplicada",
              "Trazas exportadas a Jaeger o Zipkin",
            ],
          },
          question:
            "Quieres saber en qué paso de verificación falló una tarea concreta de una sesión. ¿Cómo lo resuelves?",
          options: [
            "Preguntando al agente qué cree que falló.",
            "Buscando en una traza por sesión el span de la tarea y sus sub-spans de verificación.",
            "Revisando solo los logs del sistema operativo.",
          ],
          correct: 1,
          explanation:
            "La jerarquía traza, span y sub-span localiza el fallo dentro de la sesión.",
        },
      ],
      exam: [
        {
          id: "c6-1",
          question:
            "¿Qué capa de observabilidad responde «por qué debería aceptarse» el resultado?",
          options: [
            "La capa de proceso: planes, rúbricas y criterios de aceptación.",
            "La capa de sistema: logs y health checks.",
            "La capa de red del proveedor del modelo.",
          ],
          correct: 0,
          explanation:
            "La capa de sistema dice qué pasó; la de proceso justifica la aceptación.",
        },
        {
          id: "c6-2",
          question: "¿Qué incluye un sprint contract antes de programar?",
          options: [
            "Solo la fecha de entrega.",
            "Alcance, estándares de verificación y exclusiones.",
            "Los pesos del modelo que se usará.",
          ],
          correct: 1,
          explanation:
            "Es un acuerdo previo que concreta qué cambiar, qué no y qué cuenta como terminado.",
        },
        {
          id: "c6-3",
          question:
            "Según la estandarización con OpenTelemetry, ¿cómo se organizan las trazas?",
          options: [
            "Un span por sesión y trazas independientes por archivo.",
            "Una traza por reintento y sin sub-spans.",
            "Una traza por sesión, un span por tarea y sub-spans por paso de verificación.",
          ],
          correct: 2,
          explanation:
            "Esa jerarquía permite seguir la sesión completa y depurar cada tarea.",
        },
      ],
    },
    {
      id: "bucles",
      title: "Bucles y grafos",
      description:
        "Del primer bucle autónomo al grafo multiagente que lo coordina.",
      steps: [
        {
          id: "loop",
          nav: "Del prompt al bucle",
          tag: "01 — LOOP ENGINEERING",
          title: "Un buen loop empieza por saber cuándo parar.",
          lead: "Pasar de prompts largos a un objetivo que se verifica y se detiene solo.",
          body: "La evolución va del prompting manual paso a paso y los prompts multi-paso a la auto-reflexión del agente y, por último, al juicio independiente con /goal, que exige objetivo, método de verificación y condición de parada. Existen loops por turnos, por objetivo, por tiempo y por eventos, y primitivas como automations, worktrees, skills, connectors, sub-agentes y estado externo. En el caso Cherny se fusionaron 259 PRs en 30 días, con un 80 % del código escrito por IA y un 76 % de éxito. Empieza por un /goal, un cron o un archivo markdown y vigila cuatro costes silenciosos: deuda de verificación, deterioro de comprensión, rendición cognitiva y explosión de tokens.",
          note: {
            label: "SEPARACIÓN CLAVE",
            text: "Quien escribe no juzga: separa siempre el generador del evaluador.",
          },
          visual: {
            kind: "layers",
            items: [
              ["01", "Prompt manual", "Paso a paso"],
              ["02", "Multi-paso", "Prompts largos"],
              ["03", "Auto-reflexión", "El agente decide"],
              ["04", "/goal", "Juicio independiente"],
            ],
          },
          question:
            "Tu agente dice haber terminado una migración, pero solo él la ha revisado. ¿Qué falta en tu loop?",
          options: [
            "Un método de verificación independiente.",
            "Un prompt más largo con más pasos.",
            "Subir el límite de tokens.",
          ],
          correct: 0,
          explanation: "Quien escribe no debería juzgar su propio resultado.",
        },
        {
          id: "grafo",
          nav: "Un grafo compensa",
          tag: "02 — GRAPH ENGINEERING",
          title: "Un grafo coordina varios loops; no siempre hace falta.",
          lead: "El grafo apila una capa de sistema multiagente sobre el loop y el contexto.",
          body: "Un grafo tiene cuatro piezas: nodos (unidades de trabajo, incluso agentes completos), aristas (entrega, paralelismo, condición, fallo o retroceso), estado compartido y routing dinámico. Se diferencia de un workflow en que los nodos pueden ser agentes y el routing es dinámico; el grafo generaliza el workflow. Compensa cuando se cumplen al menos tres de cinco señales: la tarea se divide, hay ramificaciones o retrocesos, el estado intermedio merece guardarse, el resultado se acepta de forma inequívoca y la colaboración supera el coste de coordinación. Las anclas —resultados de negocio, ground truth y muestreo manual— fijan el grafo al mundo real, aunque añadir nodos no optimiza el cuello de botella: tu atención.",
          note: {
            label: "FALLOS DEL LOOP ÚNICO",
            text: "Vigila Goodhart (el número sube y el negocio empeora), la ceguera hacia arriba y el conflicto entre loops independientes.",
          },
          visual: {
            kind: "orbit",
            center: "GRAFO",
            items: ["Nodos", "Aristas", "Estado compartido", "Routing"],
          },
          question:
            "Tu tarea se repite sin ramificaciones, no guarda estado intermedio y un solo agente la resuelve bien. ¿Qué haces?",
          options: [
            "Montar un grafo con cuatro nodos.",
            "Quedarte con un loop único.",
            "Añadir más sub-agentes en paralelo.",
          ],
          correct: 1,
          explanation:
            "No se cumplen las señales que justifican el coste de coordinación.",
        },
        {
          id: "primer-bucle",
          nav: "Montar el loop",
          tag: "03 — PRIMER BUCLE",
          title: "Empieza por una tarea recurrente y un archivo markdown.",
          lead: "El primer loop autónomo se monta con objetivo, parada, roles separados, memoria y temporizador.",
          body: "Elige una tarea que se repita y escribe el objetivo y la condición de parada antes de automatizar nada. Separa dos roles: el implementador lee la tarea, escribe código y tests; el verificador ejecuta los tests de forma independiente y revisa el diff. Añade memoria en un archivo markdown para conservar el estado entre iteraciones y pon un temporizador para lanzar el loop.",
          note: {
            label: "EL ROL QUE FALTA",
            text: "El verificador no escribe el código: ejecuta los tests y revisa el diff.",
          },
          visual: {
            kind: "cycle",
            items: ["Implementar", "Verificar", "Registrar", "Repetir"],
          },
          question:
            "Montas tu primer loop para actualizar dependencias cada semana. ¿Qué papel debe ejecutar los tests y revisar el diff?",
          options: [
            "El mismo implementador que escribió el cambio.",
            "Ninguno: basta con revisar el resumen del agente.",
            "Un verificador independiente.",
          ],
          correct: 2,
          explanation:
            "Separar maker y checker evita que quien escribe juzgue su propio trabajo.",
        },
        {
          id: "primer-grafo",
          nav: "Del loop al grafo",
          tag: "04 — PRIMER GRAFO",
          title: "Dibuja el grafo antes de programarlo.",
          lead: "Convierte el loop anterior en nodos, aristas, estado y routing explícitos.",
          body: "Pasa el loop a nodos especializados —research, implement, verify y merge— unidos por aristas explícitas de paralelismo, condición y retroceso. Define qué estado se comparte y qué reglas de routing deciden el siguiente nodo. Hazlo en seis pasos: definir el estado compartido, enumerar los nodos (cada uno un agente completo), conectar aristas, escribir las reglas de routing, colgar checkpoints y ejecutar el grafo. El documento graph.md es el plano escrito a mano y el código debe corresponderse uno a uno con él.",
          note: {
            label: "PLANO Y CÓDIGO",
            text: "No ejecutes el grafo hasta tener graph.md: es el plano que el código debe reflejar uno a uno.",
          },
          visual: {
            kind: "action",
            items: [
              "Definir estado compartido",
              "Enumerar nodos",
              "Conectar aristas",
              "Escribir routing",
              "Colgar checkpoints",
            ],
          },
          question:
            "Vas a convertir tu loop de revisión de dependencias en un grafo. ¿Qué haces primero?",
          options: [
            "Definir el estado compartido y graph.md.",
            "Escribir el código de todos los nodos.",
            "Lanzar cuatro agentes en paralelo.",
          ],
          correct: 0,
          explanation:
            "El estado compartido y el plano preceden a la ejecución.",
        },
      ],
      exam: [
        {
          id: "c7-1",
          question: "¿Qué tres elementos necesita un /goal mínimo?",
          options: [
            "Modelo grande, más contexto y más tokens.",
            "Objetivo, método de verificación y condición de parada.",
            "Un workflow, un cron y un canal de Slack.",
          ],
          correct: 1,
          explanation:
            "Sin verificación ni parada, el loop no sabe si ha terminado.",
        },
        {
          id: "c7-2",
          question:
            "¿Cuándo está justificado usar un grafo en lugar de un loop único?",
          options: [
            "Cuando se cumplen al menos tres de las cinco señales de grafo.",
            "Siempre que haya más de un agente disponible.",
            "Solo cuando la tarea es lineal y determinista.",
          ],
          correct: 0,
          explanation:
            "El grafo compensa cuando la división, el estado o la coordinación aportan valor.",
        },
        {
          id: "c7-3",
          question:
            "En un grafo, ¿qué diferencia principal hay frente a un workflow?",
          options: [
            "Los nodos no pueden usar herramientas.",
            "No existe estado compartido.",
            "Los nodos pueden ser agentes y el routing es dinámico.",
          ],
          correct: 2,
          explanation:
            "El workflow encadena funciones deterministas con aristas fijas; el grafo generaliza ese patrón.",
        },
      ],
    },
    {
      id: "analisis",
      title: "Análisis de harness reales",
      description:
        "Cuatro harness en producción: Claude Code, Codex, DeepSeek Harness y Pi.",
      steps: [
        {
          id: "claude-code",
          nav: "Claude Code",
          tag: "01 — CLAUDE CODE",
          title: "El bucle es simple; el harness, enorme.",
          lead: "El núcleo de Claude Code es un ciclo while sencillo; casi todo su código está en lo que lo rodea.",
          body: "Las instrucciones se reparten en cuatro alcances de CLAUDE.md —organización, usuario, proyecto y local—, se cargan bajo demanda por subdirectorio y se complementan con auto memory de 200 líneas o 25 KB. El contexto pasa por un pipeline de compaction en cinco niveles, desde la poda sin pérdida y la extracción estructurada hasta el resumen con pérdida mediante LLM y un circuit breaker. Las sesiones viven en history.jsonl, en solo añadir, con resume y fork.",
          note: {
            label: "CUATRO EXTENSIONES",
            text: "CLAUDE.md define qué es el proyecto, Skills cómo hacer algo, MCP a qué conectarse y Hooks cuándo imponerlo.",
          },
          visual: {
            kind: "orbit",
            center: "CICLO WHILE",
            items: [
              "Permissions",
              "Compaction",
              "Hooks",
              "Subagents",
              "Sesiones",
            ],
          },
          question:
            "Quieres que cada edición de fichero pase por el linter aunque el agente no lo recuerde. ¿Qué usas?",
          options: [
            "Un hook PostToolUse con la comprobación obligatoria.",
            "Un CLAUDE.md de alcance local con el recordatorio.",
            "Un subagent con historial sidechain propio.",
          ],
          correct: 0,
          explanation:
            "Los hooks imponen restricciones deterministas en lugar de confiar en la instrucción.",
        },
        {
          id: "codex",
          nav: "Codex",
          tag: "02 — CODEX",
          title: "Convenciones del repositorio, no puntos de extensión.",
          lead: "OpenAI entregó con Codex un producto de más de 1M de líneas, y Codex escribió cada una.",
          body: "Su harness se apoya en convenciones del repositorio: AGENTS.md es una página de índice de unas 100 líneas que apunta a docs/ para el detalle e impone invariantes sin microgestionar la implementación. La ingeniería de contexto sigue Write-Select-Compress-Isolate: escribir contexto fuera de la ventana, seleccionar solo los tokens necesarios, comprimir y aislar con subagents; al actualizar solo se emiten los campos modificados del contexto, como CWD, rama y filesystem. Cada tarea trabaja en su propio worktree con su stack local de observabilidad, y los subagents, herramientas del núcleo spawn y wait, heredan AGENTS.md pero ejecutan en contexto propio.",
          note: {
            label: "PRINCIPIO",
            text: "Los límites se imponen por el entorno, no por peticiones en las instrucciones.",
          },
          visual: {
            kind: "layers",
            items: [
              ["01", "Escribir", "Contexto fuera de la ventana"],
              ["02", "Seleccionar", "Solo los tokens necesarios"],
              ["03", "Comprimir", "Compaction automática y manual"],
              ["04", "Aislar", "Subagents con contexto propio"],
            ],
          },
          question:
            "El repositorio acumula cientos de convenciones. ¿Cómo debe ser el AGENTS.md de Codex?",
          options: [
            "Una página de índice de unas 100 líneas que remite a docs/ para el detalle.",
            "Una enciclopedia que copie todas las convenciones en cada tarea.",
            "Un prompt de sistema generado en cada ejecución.",
          ],
          correct: 0,
          explanation:
            "El AGENTS.md orienta y apunta al detalle sin microgestionar la implementación.",
        },
        {
          id: "deepseek",
          nav: "DeepSeek Harness",
          tag: "03 — DEEPSEEK HARNESS",
          title: "Núcleo de plugins, sin capacidades privilegiadas.",
          lead: "Frente a «LLM + ciclo fijo + herramientas fijas», DeepSeek Harness es «modelo + núcleo de plugins» Cordis.",
          body: "El núcleo no posee ninguna capacidad específica del agente: son Services en tres capas —definición, proveedor y consumidor— y los proveedores son intercambiables bajo la misma interfaz, como Local FS, E2B FS y Remote FS, o Shell, Subprocess, Sandbox, Web, LLM y SubAgent. El ciclo ya no es «LLM → herramienta → LLM», sino un pipeline donde cada etapa es un punto de eventos —turn/start, assemble, pre-step, LLM request, stream, tool call, pre-execute, execute, post-execute, result, step/end— en el que permissions, memoria, políticas y logs se conectan como listeners. Bajo la regla «model-visible means logged», todo lo que entra en el contexto del modelo deja rastro en un Session Event Log append-only: la observabilidad es una restricción de primer orden. Hasta el adaptador de modelo, el registro de herramientas, el log de sesión y el propio agent loop son plugins.",
          note: {
            label: "PRINCIPIO",
            text: "«Model-visible means logged»: nada entra en el contexto del modelo sin dejar registro.",
          },
          visual: {
            kind: "cycle",
            items: [
              "turn/start",
              "assemble",
              "LLM request",
              "tool call",
              "post-execute",
              "step/end",
            ],
          },
          question:
            "Necesitas mover la ejecución de ficheros de Local FS a E2B FS sin reescribir el agente. ¿Cómo lo haces?",
          options: [
            "Cambias el proveedor del Service manteniendo la interfaz de definición y consumidor.",
            "Añades una instrucción al system prompt para que use E2B.",
            "Modificas el agent loop porque el núcleo está privilegiado.",
          ],
          correct: 0,
          explanation:
            "Los capability seams permiten intercambiar proveedores sin tocar al consumidor.",
        },
        {
          id: "pi",
          nav: "Pi",
          tag: "04 — PI",
          title: "Minimizar el núcleo y devolver el control.",
          lead: "Pi es un minimal agent harness: no optimiza un agente concreto, reduce el núcleo y devuelve la decisión al usuario.",
          body: "Se personaliza en cuatro capas: Extensions, hooks en TypeScript sobre eventos del ciclo de vida; Skills, paquetes bajo demanda; prompt templates en Markdown; y themes. Las instrucciones cargan AGENTS.md de forma jerárquica —global, directorios padre y proyecto— y admiten un SYSTEM.md por proyecto que reemplaza o amplía el prompt de sistema. En estado va más lejos: compaction programable con un punto de corte de unos 20K tokens recientes, contexto dinámico que permite inyectar mensajes, filtrar historial, implementar RAG o construir memoria, y un árbol de sesiones con /tree y exportación a HTML o gist.",
          note: {
            label: "ESTRATEGIA",
            text: "La compaction es una estrategia reemplazable, no una política fija del harness.",
          },
          visual: {
            kind: "checklist",
            items: ["Extensions", "Skills", "Prompt templates", "Themes"],
          },
          question:
            "Tras dos intentos de diseño quieres volver al estado anterior de la sesión sin perder el resto del trabajo. ¿Qué usas?",
          options: [
            "La compaction programable con corte en 20K tokens.",
            "El árbol de sesiones con /tree.",
            "Un theme distinto para distinguir la rama.",
          ],
          correct: 1,
          explanation:
            "El árbol de sesiones permite volver a cualquier nodo y ramificar en un solo archivo.",
        },
      ],
      exam: [
        {
          id: "c8-1",
          question:
            "Quieres que las operaciones de bajo riesgo sigan sin interrumpir y que las de alto riesgo pidan confirmación. ¿Qué mecanismo de Claude Code se ajusta?",
          options: [
            "Los permisos con sus siete modos y el clasificador ML.",
            "La auto memory de 200 líneas y 25 KB.",
            "El almacenamiento append-only en history.jsonl.",
          ],
          correct: 0,
          explanation:
            "El clasificador de permisos permite las acciones de bajo riesgo y consulta las de alto riesgo.",
        },
        {
          id: "c8-2",
          question:
            "En Codex, ¿qué reduce el contexto que se envía al actualizar el estado de la sesión?",
          options: [
            "Emitir solo los campos modificados del contexto, como CWD, rama y filesystem.",
            "Reenviar entero el AGENTS.md en cada turno.",
            "Desactivar los subagents con configuración .toml.",
          ],
          correct: 0,
          explanation:
            "La ingeniería de contexto selecciona y envía solo lo que cambió.",
        },
        {
          id: "c8-3",
          question:
            "Quieres filtrar el historial e inyectar mensajes en Pi sin tocar el núcleo. ¿Qué capa usas?",
          options: ["Los themes.", "Los prompt templates.", "Las Extensions."],
          correct: 2,
          explanation:
            "Las Extensions exponen los eventos del ciclo de vida y permiten implementar contexto dinámico.",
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
    {
      id: "x9",
      question:
        "¿Por qué una lista de funciones con estados es más útil que una nota «casi terminado»?",
      options: [
        "Porque el estado y la verificación son ejecutables por el harness.",
        "Porque ocupa menos líneas.",
        "Porque la escribe el agente sin revisión.",
      ],
      correct: 0,
      explanation:
        "El harness puede planificar, verificar y medir sobre estados ejecutables.",
    },
    {
      id: "x10",
      question:
        "Un AGENTS.md de 600 líneas mezcla restricciones duras con notas históricas. ¿Qué arquitectura lo corrige?",
      options: [
        "Un router corto con documentos temáticos bajo demanda.",
        "Añadir aún más reglas al final.",
        "Duplicar el archivo en cada módulo.",
      ],
      correct: 0,
      explanation:
        "El router mantiene el contexto esencial y el detalle se carga solo cuando hace falta.",
    },
    {
      id: "x11",
      question: "¿Qué distingue la observabilidad de sistema de la de proceso?",
      options: [
        "La de sistema registra logs, trazas y health checks; la de proceso, planes, rúbricas y criterios de aceptación.",
        "La de sistema es opcional; la de proceso, decorativa.",
        "No hay diferencia: ambas son logs.",
      ],
      correct: 0,
      explanation:
        "La de sistema dice qué hizo el sistema; la de proceso, por qué debería aceptarse.",
    },
    {
      id: "x12",
      question:
        "Montas un loop que ejecuta cambios sin fin porque nadie comprueba el resultado. ¿Qué pieza falta?",
      options: [
        "Una condición de parada ligada a una verificación independiente.",
        "Más agentes en paralelo.",
        "Un modelo con más contexto.",
      ],
      correct: 0,
      explanation:
        "Sin verificación ni parada, el loop no sabe si ha terminado.",
    },
  ],
};
