// Curso demostrativo. La plantilla interpreta esta estructura; no necesita regenerarse por curso.
window.COURSE = {
  id: "especificaciones-02",
  version: 1,
  title: "Especificaciones para Agentes IA",
  subtitle: "De la idea vaga a la spec verificable",
  source: "#",
  author: "ATLAS · Learning Studio",
  passingScore: 70,
  chapters: [
    {
      id: "por-que-especificar",
      title: "Por qué especificar",
      description:
        "Qué falla al delegar una idea vaga y por qué la especificación funciona como contrato.",
      steps: [
        {
          id: "vibe-coding",
          nav: "Vibe coding",
          tag: "01 — EL PROBLEMA",
          title: "Pedir sin precisar delega el diseño.",
          lead: "«Hazme un dashboard» es una intención, no un encargo verificable.",
          body: "Cuando describes solo un resultado deseado, el agente rellena los huecos con decisiones que nunca tomaste. El código puede parecer funcional, pero cuesta saber si resuelve lo que necesitabas y mantenerlo cuando el proyecto crece. Un estudio con 22.000 desarrolladores apunta en esa dirección: con alta adopción de IA los incidentes por pull request se triplicaron y los defectos subieron un 54 %. La causa no es la capacidad del modelo, sino dirigirlo mal.",
          note: {
            label: "DATO PARA CONTEXTUALIZAR",
            text: "El estudio no dice que la IA sea mala; señala que sin dirección aumenta la variabilidad del resultado.",
          },
          visual: {
            kind: "comparison",
            left: {
              caption: "SIN ESPECIFICACIÓN",
              value: "Intención vaga",
              sub: "El agente improvisa",
            },
            right: {
              caption: "CON ESPECIFICACIÓN",
              value: "Contrato claro",
              sub: "Criterios verificables",
            },
          },
          question:
            "Un agente entrega un dashboard que compila y se ve bien, pero no muestra los datos que pediste cruzar. ¿Qué falló primero?",
          options: [
            "El lenguaje de programación elegido.",
            "La falta de un resultado observable y verificable.",
            "La velocidad del modelo.",
          ],
          correct: 1,
          explanation:
            "Sin criterios acordados de antemano, el agente optimiza una apariencia plausible, no tu necesidad real.",
        },
        {
          id: "planos",
          nav: "Planos de construcción",
          tag: "02 — ANALOGÍA",
          title: "Nadie construye una casa sin planos.",
          lead: "Un albañil competente con instrucciones ambiguas construye una casa, no tu casa.",
          body: "Con dimensiones, materiales, distribución y puntos de luz, el resultado es predecible, verificable y corregible. La especificación cumple ese papel antes de la primera línea de código: fija el diseño, expone supuestos y permite detectar problemas en la planificación en lugar de después. Además persiste: la intención no se pierde entre sesiones ni hay que reconstruirla al revisar el código.",
          note: {
            label: "IDEA CLAVE",
            text: "La especificación traslada las decisiones importantes del código a un lugar revisable antes de ejecutar.",
          },
          visual: {
            kind: "layers",
            items: [
              ["01", "Dimensiones", "Qué se construye"],
              ["02", "Materiales", "Con qué"],
              ["03", "Distribución", "Cómo se organiza"],
              ["04", "Instalaciones", "Qué debe funcionar"],
            ],
          },
          question:
            "¿Qué problema evita principalmente tener «planos» antes de que el agente programe?",
          options: [
            "Que el código sea más largo.",
            "Descubrir tarde decisiones de diseño implícitas.",
            "Que el agente use un lenguaje concreto.",
          ],
          correct: 1,
          explanation:
            "Revisar un plano es barato; rehacer una construcción que no coincide con tu intención es caro.",
        },
        {
          id: "contrato-rigor",
          nav: "Contrato y rigor",
          tag: "03 — CONCEPTO",
          title: "Una spec es un contrato, no burocracia.",
          lead: "Tú defines el comportamiento observable, el agente lo implementa y ambos verifican.",
          body: "El código pasa a ser una implementación posible del contrato. Si el resultado falla, sabes qué comportamiento se rompió. Pero el rigor no es igual en todos los casos: una exploración puede bastar con una spec ligera o un prompt claro; un proyecto que va a crecer necesita specs formales que evolucionan con el código; un sistema crítico (fintech, salud, seguridad) exige spec-as-source con verificación automática. Aplica solo el mínimo rigor que elimine la ambigüedad de tu contexto.",
          note: {
            label: "REGLA PRÁCTICA",
            text: "El mínimo rigor necesario, no el máximo posible.",
          },
          visual: {
            kind: "layers",
            items: [
              ["01", "Exploración", "Spec ligera o prompt claro"],
              ["02", "Proyecto", "Specs formales vivas"],
              ["03", "Sistema crítico", "Spec-as-source verificada"],
            ],
          },
          question:
            "Prototipas una idea para decidir si merece la pena continuar. ¿Qué enfoque es más proporcional?",
          options: [
            "Spec-as-source con verificación automática total.",
            "Una spec ligera o un prompt claro con límites explícitos.",
            "Documentación formal exhaustiva de cada requisito.",
          ],
          correct: 1,
          explanation:
            "El rigor debe crecer con el coste de equivocarse y la vida prevista del sistema.",
        },
      ],
      exam: [
        {
          id: "e1-1",
          question:
            "El equipo tiene una API pequeña que mantendrán tres personas durante años. ¿Qué rigor encaja mejor?",
          options: [
            "Ninguno: solo prompts en el chat.",
            "Specs formales que evolucionan con el código.",
            "Spec-as-source aunque la spec cambie cada semana.",
          ],
          correct: 1,
          explanation:
            "Un proyecto que va a crecer requiere specs formales que se mantengan junto al código.",
        },
        {
          id: "e1-2",
          question:
            "Un agente implementa con precisión una petición ambigua y el resultado no coincide con lo esperado. ¿Cómo se interpreta?",
          options: [
            "No existía un contrato preciso que el agente pudiera cumplir.",
            "Es un fallo exclusivo del modelo.",
            "La especificación debía ser opcional.",
          ],
          correct: 0,
          explanation:
            "La especificación es el contrato; sin precisión, la verificación no tiene referencia.",
        },
        {
          id: "e1-3",
          question:
            "¿Por qué la especificación sobrevive mejor que el contexto de una sesión?",
          options: [
            "Porque ocupa más líneas.",
            "Porque es un artefacto persistente y revisable que puede consultarse de nuevo.",
            "Porque impide cambiar el código.",
          ],
          correct: 1,
          explanation:
            "Al vivir fuera de la conversación, la intención permanece disponible entre sesiones.",
        },
      ],
    },
    {
      id: "que-es-sdd",
      title: "Qué es SDD",
      description:
        "Spec-Driven Development: pilares, niveles de rigor y el cambio de rol del desarrollador.",
      steps: [
        {
          id: "definicion-sdd",
          nav: "Definición y cadena",
          tag: "01 — MARCO",
          title: "SDD invierte la cadena: primero la spec, después el código.",
          lead: "Spec-Driven Development es un marco donde la especificación es la fuente de verdad y el código deriva de ella.",
          body: "En el desarrollo tradicional se escribe código y luego se documenta. SDD propone idea → explore → proposal → specs + design → tasks → apply → verify. Especifica, planifica, implementa y valida; no al revés. La consecuencia es que la documentación deja de ser un subproducto y pasa a ser la referencia contra la que se comprueba la implementación.",
          note: {
            label: "FRASE PARA RECORDAR",
            text: "Especifica → planifica → implementa → valida. No al revés.",
          },
          visual: {
            kind: "cycle",
            items: [
              "Idea",
              "Proposal",
              "Specs y design",
              "Tasks",
              "Apply",
              "Verify",
            ],
          },
          question: "¿Cuál de estas secuencias representa SDD?",
          options: [
            "Código → pruebas → documentación posterior.",
            "Idea → spec y design → tareas → implementación → verificación.",
            "Prompt → código → pedir más cambios.",
          ],
          correct: 1,
          explanation:
            "SDD planifica el comportamiento antes de implementarlo y cierra con verificación.",
        },
        {
          id: "cuatro-pilares",
          nav: "Cuatro pilares",
          tag: "02 — PILARES",
          title: "Especificar, planificar, implementar y validar.",
          lead: "Cada pilar tiene un artefacto y una pregunta propia.",
          body: "Specify define qué (comportamiento observable, sin tecnología). Plan decide cómo se construye (arquitectura y restricciones en el design). Implement ejecuta tareas pequeñas con criterios de aceptación propios. Validate comprueba la implementación contra las specs del primer paso, una por una, con evidencia. Mezclar «qué» y «cómo» en el mismo documento suele hacer que el contrato sea más difícil de verificar y de mantener.",
          note: {
            label: "NO CONFUNDIR",
            text: "La spec describe comportamiento; el design describe la solución técnica.",
          },
          visual: {
            kind: "layers",
            items: [
              ["01", "Specify", "Qué debe hacer el sistema"],
              ["02", "Plan", "Cómo se construirá"],
              ["03", "Implement", "Tareas contra la spec"],
              ["04", "Validate", "Verificación spec por spec"],
            ],
          },
          question:
            "El documento de requisitos afirma «usar Redis para la caché». ¿Qué pilar está invadido?",
          options: [
            "Implement, porque describe una tarea concreta.",
            "Plan, porque prescribe tecnología en la especificación de comportamiento.",
            "Validate, porque falta una prueba.",
          ],
          correct: 1,
          explanation:
            "La elección de Redis es una decisión técnica del design, no un comportamiento observable.",
        },
        {
          id: "niveles-rigor",
          nav: "Tres niveles",
          tag: "03 — ESPECTRO",
          title: "SDD no es binario: hay tres niveles.",
          lead: "Del prototipo desechable al sistema donde solo se edita la spec.",
          body: "Spec-first guía la construcción inicial y luego puede descartarse; encaja en exploración y prototipos. Spec-anchored mantiene spec y código sincronizados mediante verificación automática; si el código se desvía, la compilación falla, útil en sistemas con varios mantenedores. Spec-as-source reserva la edición a humanos en la spec y regenera todo el código: es el nivel más radical y exige máxima disciplina.",
          note: {
            label: "HERRAMIENTAS DEL ECOSISTEMA",
            text: "OpenSpec estructura specs y changes con deltas; GitHub Spec Kit organiza Specify → Plan → Tasks → Implement; BDD + IA lleva los escenarios a pruebas ejecutables.",
          },
          visual: {
            kind: "layers",
            items: [
              ["01", "Spec-first", "Guía inicial; puede descartarse"],
              ["02", "Spec-anchored", "Spec y código sincronizados"],
              ["03", "Spec-as-source", "Solo se edita la spec"],
            ],
          },
          question:
            "Un equipo con cinco mantenedores quiere que cualquier desviación entre spec y código haga fallar la integración. ¿Qué nivel describe eso?",
          options: ["Spec-first.", "Spec-anchored.", "Spec-as-source."],
          correct: 1,
          explanation:
            "Spec-anchored mantiene la sincronización verificada automáticamente entre spec y código.",
        },
        {
          id: "rol-sdd",
          nav: "Nuevo rol y herramientas",
          tag: "04 — CAMBIO DE ROL",
          title: "El desarrollador orquesta; la spec manda.",
          lead: "La fuente de verdad deja de ser el código y pasa a ser la especificación.",
          body: "Antes el desarrollador escribía código, implementaba soluciones, depuraba errores y documentaba después. Con SDD escribe especificaciones, orquesta agentes, valida comportamiento y especifica antes. Los cambios siguen el sentido spec → regenerar código. En el ecosistema actual existen apoyos como OpenSpec, GitHub Spec Kit o BDD con IA, pero la decisión de fondo no depende de la herramienta: sin especificaciones claras se delegan decisiones de diseño a un modelo que no conoce tu contexto completo.",
          note: {
            label: "ADVERTENCIA",
            text: "SDD no es un lujo cuando usas agentes de código: es la forma de dirigir su trabajo.",
          },
          visual: {
            kind: "comparison",
            left: {
              caption: "DESARROLLO TRADICIONAL",
              value: "Código primero",
              sub: "Docs después",
            },
            right: {
              caption: "SDD",
              value: "Spec primero",
              sub: "Código derivado",
            },
          },
          question:
            "En SDD, el código existente contradice la spec tras un cambio de requisito. ¿Qué se actualiza primero?",
          options: [
            "El código, y luego se ajusta la spec si da tiempo.",
            "La spec como fuente de verdad y después la implementación.",
            "Solo la documentación de usuario.",
          ],
          correct: 1,
          explanation:
            "Los cambios en SDD parten de la especificación y se propagan a la implementación.",
        },
      ],
      exam: [
        {
          id: "e2-1",
          question:
            "Un equipo discute si la autenticación debe usar JWT o sesiones. ¿Dónde corresponde decidirlo?",
          options: [
            "En la spec de comportamiento, como requisito SHALL.",
            "En el design, porque es una decisión técnica.",
            "En tasks.md, como una tarea más.",
          ],
          correct: 1,
          explanation:
            "La elección de mecanismo es una decisión técnica que pertenece al design.",
        },
        {
          id: "e2-2",
          question:
            "¿Qué señal indica que un proyecto funciona en nivel spec-as-source?",
          options: [
            "Las personas solo editan la especificación y la implementación se regenera.",
            "La spec se descarta al terminar el primer sprint.",
            "Cada desarrollador mantiene su propio documento no versionado.",
          ],
          correct: 0,
          explanation:
            "En spec-as-source la spec es el único lugar de edición humana y el código se regenera.",
        },
        {
          id: "e2-3",
          question: "¿Cuál es el orden correcto del bucle SDD?",
          options: [
            "Valida → especifica → implementa → planifica.",
            "Especifica → planifica → implementa → valida.",
            "Implementa → valida → planifica → especifica.",
          ],
          correct: 1,
          explanation:
            "SDD especifica antes de planificar, implementa contra el plan y valida al final.",
        },
      ],
    },
    {
      id: "anatomia",
      title: "Anatomía de una especificación",
      description:
        "Requisitos con SHALL, escenarios GIVEN/WHEN/THEN, delta specs y checklist de calidad.",
      steps: [
        {
          id: "estructura-spec",
          nav: "Estructura",
          tag: "01 — DOS NIVELES",
          title: "Toda spec se sostiene en dos niveles.",
          lead: "Requisitos que declaran obligaciones y escenarios que muestran comportamiento concreto.",
          body: "Una spec típica abre con el nombre de la capacidad y un Purpose que explica para qué existe. Debajo, cada Requirement enuncia una obligación observable y cada Scenario la ilustra en una situación concreta. El contrato de comportamiento vive en los requisitos; los escenarios son los ejemplos verificables que impiden interpretaciones distintas entre tú y el agente.",
          note: {
            label: "ESQUEMA MENTAL",
            text: "Purpose → Requirements (SHALL) → Scenarios (GIVEN / WHEN / THEN).",
          },
          visual: {
            kind: "layers",
            items: [
              ["01", "Purpose", "Para qué sirve la capacidad"],
              ["02", "Requirements", "Qué obligaciones existen"],
              ["03", "Scenarios", "Ejemplos verificables"],
            ],
          },
          question:
            "¿Por qué una spec necesita escenarios además de requisitos?",
          options: [
            "Para repetir el requisito con otras palabras.",
            "Para concretar el comportamiento en casos que puedan comprobarse.",
            "Para elegir el lenguaje de implementación.",
          ],
          correct: 1,
          explanation:
            "Los escenarios aterrizan el requisito en situaciones verificables.",
        },
        {
          id: "requisitos-shall",
          nav: "Requisitos y regla de oro",
          tag: "02 — OBLIGACIÓN VERIFICABLE",
          title: "Si no puedes escribir una prueba, es una opinión.",
          lead: "Un requisito usa SHALL y describe comportamiento observable.",
          body: "Buenos requisitos: «El sistema SHALL invalidar sesiones tras 30 minutos de inactividad» o «SHALL devolver HTTP 429 si se superan 100 peticiones por minuto». Malos: «interfaz moderna», «funcionar bien», «que sea rápido», porque son subjetivos. La regla de oro obliga a convertir gustos en conductas medibles: «moderno» puede ser tipografía sans-serif y 16 px mínimos; «rápido», una página principal en menos de 3 segundos en 3G.",
          note: {
            label: "REGLA DE ORO",
            text: "Si no puedes escribir una prueba para verificarlo, no es un requisito: es una opinión.",
          },
          visual: {
            kind: "checklist",
            items: [
              "Usa SHALL",
              "Sin adjetivos subjetivos",
              "Describe comportamiento observable",
              "Se puede comprobar con una prueba",
            ],
          },
          question:
            "¿Cuál de estos convierte una opinión en requisito verificable?",
          options: [
            "El sistema SHALL ser intuitivo y moderno.",
            "El sistema SHALL responder en menos de 200 ms el 95 % de las veces.",
            "La interfaz debe quedar bonita.",
          ],
          correct: 1,
          explanation:
            "Un umbral medible permite comprobar objetivamente si se cumple.",
        },
        {
          id: "given-when-then",
          nav: "GIVEN / WHEN / THEN",
          tag: "03 — ESCENARIOS",
          title: "Un escenario cuenta qué ocurre, paso a paso.",
          lead: "GIVEN fija el contexto, WHEN la acción y THEN el resultado observable.",
          body: "Para preferencia de tema: GIVEN un usuario en configuración, WHEN selecciona tema oscuro, THEN la interfaz cambia y la preferencia se conserva. Un segundo escenario cubre el caso por defecto en una primera visita. Escribe uno por caso distinto, sin ambigüedad, con happy path y edge cases importantes; usa AND cuando haya varios resultados. El agente debe poder leer el escenario sin preguntar.",
          note: {
            label: "PARA RECORDAR",
            text: "Los edge cases son donde suele esconderse la mayoría de los bugs.",
          },
          visual: {
            kind: "cycle",
            items: ["GIVEN: contexto", "WHEN: acción", "THEN: resultado"],
          },
          question:
            "En «GIVEN un carrito con un producto, WHEN se pulsa pagar, THEN se crea el pedido», ¿qué es el WHEN?",
          options: [
            "El estado inicial.",
            "La acción o evento.",
            "El resultado esperado.",
          ],
          correct: 1,
          explanation:
            "WHEN describe lo que ocurre y desencadena el resultado observable.",
        },
        {
          id: "deltas-calidad",
          nav: "Deltas y checklist",
          tag: "04 — CAMBIOS Y CALIDAD",
          title: "Para cambiar un sistema existente, escribe la diferencia.",
          lead: "Una delta spec evita reescribir toda la especificación.",
          body: "Los tres marcadores son ADDED para requisitos nuevos, MODIFIED para requisitos cuyo comportamiento cambia y REMOVED para los que dejan de existir; cada delta incluye escenarios si aportan precisión. Antes de entregar, revisa: SHALL verificable en cada requisito, sin adjetivos subjetivos, GIVEN/WHEN/THEN claros, cobertura del caso normal y al menos un edge case, marcadores explícitos y suficiente claridad para que una persona externa entienda la spec sin preguntar.",
          note: {
            label: "CHECKLIST DE CALIDAD",
            text: "Si alguien ajeno al proyecto necesita preguntar qué significa un requisito, todavía no está listo.",
          },
          visual: {
            kind: "action",
            items: [
              "Cada requisito SHALL es verificable",
              "Sin adjetivos subjetivos",
              "Escenarios con GIVEN/WHEN/THEN",
              "Caso normal y edge case",
              "Deltas con ADDED/MODIFIED/REMOVED",
            ],
          },
          question:
            "Un cambio sustituye la expiración fija de sesión por una configurable. ¿Qué marcador delta corresponde al requisito antiguo?",
          options: ["ADDED.", "MODIFIED en ambos.", "REMOVED."],
          correct: 2,
          explanation:
            "El requisito antiguo deja de existir; el comportamiento nuevo se expresa como requisito modificado o añadido.",
        },
      ],
      exam: [
        {
          id: "e3-1",
          question: "¿Qué requisito cumple la regla de oro?",
          options: [
            "El sistema SHALL cargar rápido.",
            "El sistema SHALL mostrar el saldo con dos decimales y separador de miles.",
            "La app SHALL tener un diseño elegante.",
          ],
          correct: 1,
          explanation:
            "El formato de saldo es observable y comprobable; los otros son subjetivos.",
        },
        {
          id: "e3-2",
          question:
            "Un escenario cubre solo el camino exitoso de la búsqueda. ¿Qué falta según el checklist?",
          options: [
            "Más adjetivos positivos.",
            "Al menos un edge case, como una búsqueda sin resultados o vacía.",
            "Cambiar SHALL por SHOULD.",
          ],
          correct: 1,
          explanation:
            "Los escenarios deben cubrir el caso normal y al menos un caso límite.",
        },
        {
          id: "e3-3",
          question:
            "En una delta, un requisito existente cambia su comportamiento pero sigue existiendo. ¿Qué marcador usas?",
          options: ["MODIFIED.", "REMOVED.", "Solo AND."],
          correct: 0,
          explanation:
            "MODIFIED indica que un requisito existente cambia de comportamiento.",
        },
      ],
    },
    {
      id: "pipeline-sdd",
      title: "El pipeline SDD",
      description:
        "Las siete fases, el contexto limpio por fase y cuándo aplicar cada tramo.",
      steps: [
        {
          id: "siete-fases",
          nav: "Siete fases",
          tag: "01 — VISIÓN GENERAL",
          title: "Siete fases, un artefacto revisable en cada una.",
          lead: "El pipeline va de la idea a la verificación sin saltarse la planificación.",
          body: "Explore analiza el problema y las opciones; Propose define alcance, enfoque y no-objetivos en proposal.md; Specify escribe requisitos y escenarios en specs/<capacidad>/spec.md; Design decide arquitectura y flujo de datos en design.md; Tasks descompone el trabajo en tasks.md; Apply implementa el código; Verify contrasta la implementación contra las specs. Specify es la fase más delicada: si la spec es ambigua, todo lo posterior hereda la ambigüedad.",
          note: {
            label: "CLAVE DEL PIPELINE",
            text: "Solo se escribe código en Apply; todo lo anterior es planificación revisable.",
          },
          visual: {
            kind: "action",
            items: [
              "Explore — comprender el problema",
              "Propose — alcance y no-objetivos",
              "Specify — requisitos y escenarios",
              "Design — decisiones técnicas",
              "Tasks — plan de trabajo",
              "Apply — implementación",
              "Verify — contraste con las specs",
            ],
          },
          question:
            "¿En qué fase aparece por primera vez código de producción?",
          options: [
            "En Design, con el diagrama.",
            "En Apply.",
            "En Tasks, al listar las tareas.",
          ],
          correct: 1,
          explanation:
            "Todo lo anterior a Apply es planificación; la implementación empieza en esa fase.",
        },
        {
          id: "contexto-limpio",
          nav: "Contexto limpio",
          tag: "02 — AISLAMIENTO",
          title: "Cada fase es un agente con contexto limpio.",
          lead: "No es una conversación interminable: cada fase recibe los artefactos que necesita.",
          body: "Explore puede usar contexto del proyecto; Proposer parte del Explore; Specifier del Proposal; Designer de specs y propuesta; Task Planner de specs y design; Implementer arranca sin la conversación previa y lee la spec como contrato; Verifier compara implementación con specs. En el grafo de dependencias, specs y design son paralelas: ambas dependen de la propuesta, no una de la otra. Y tasks no sustituye a la spec: las tareas dicen qué trabajo hacer; la spec, qué comportamiento debe existir.",
          note: {
            label: "ERROR FRECUENTE",
            text: "Una lista de tareas sin requisitos puede quedar ordenada y funcionalmente equivocada.",
          },
          visual: {
            kind: "comparison",
            left: {
              caption: "CONVERSACIÓN LARGA",
              value: "Contexto acumulado",
              sub: "Instrucciones que se mezclan",
            },
            right: {
              caption: "CONTEXTO LIMPIO",
              value: "Artefactos acotados",
              sub: "Una fase, una responsabilidad",
            },
          },
          question: "En el DAG de SDD, ¿de qué depende Design?",
          options: [
            "De Tasks y Apply.",
            "De la propuesta, igual que Specify.",
            "Únicamente de la conversación de Explore.",
          ],
          correct: 1,
          explanation:
            "Specs y design son ramas paralelas que parten de la propuesta.",
        },
        {
          id: "cuando-usar",
          nav: "Cuándo usar cada fase",
          tag: "03 — ADAPTACIÓN",
          title: "No todo cambio necesita las siete fases.",
          lead: "Ajusta el recorrido al riesgo y al tipo de trabajo.",
          body: "Un prototipo rápido puede ir Explore → Propose → Specify → Apply. Una feature nueva justifica todas las fases. Un bug fix complejo encaja con Explore → Specify (delta) → Apply → Verify. Un refactor grande añade diseño y descomposición: Explore → Propose → Specify → Design → Tasks → Apply. Incluso cuando Explore no es obligatorio porque ya sabes qué quieres, suele compensar un Explore breve si queda alguna incertidumbre.",
          note: {
            label: "CRITERIO",
            text: "Saltar una fase solo es aceptable si conoces la decisión que delega y asumes su riesgo.",
          },
          visual: {
            kind: "layers",
            items: [
              ["01", "Prototipo", "Explore → Propose → Specify → Apply"],
              ["02", "Feature nueva", "Las siete fases"],
              [
                "03",
                "Bug complejo",
                "Explore → Specify (delta) → Apply → Verify",
              ],
              [
                "04",
                "Refactor grande",
                "Explore → Propose → Specify → Design → Tasks → Apply",
              ],
            ],
          },
          question:
            "Servicio en producción con un bug complejo cuyo comportamiento correcto no está documentado. ¿Qué recorrido es más razonable?",
          options: [
            "Idea → Apply directo.",
            "Explore → Specify (delta) → Apply → Verify.",
            "Explore → Propose → Specify → Design → Tasks → Apply.",
          ],
          correct: 1,
          explanation:
            "Un bug complejo necesita exploración, una delta que corrija la spec y verificación final.",
        },
      ],
      exam: [
        {
          id: "e4-1",
          question: "¿Qué produce la fase Propose?",
          options: [
            "spec.md con escenarios.",
            "proposal.md con alcance y no-objetivos.",
            "Código que cumple los requisitos.",
          ],
          correct: 1,
          explanation:
            "Propose redacta la propuesta con problema, alcance, enfoque y no-objetivos.",
        },
        {
          id: "e4-2",
          question: "¿Por qué se usa contexto limpio en cada fase?",
          options: [
            "Para que el agente tarde menos en responder.",
            "Para evitar malentendidos heredados y obligarlo a leer los artefactos como contrato.",
            "Porque los agentes no pueden leer varios archivos.",
          ],
          correct: 1,
          explanation:
            "El contexto limpio obliga a que los artefactos sean la única fuente de verdad.",
        },
        {
          id: "e4-3",
          question: "¿Qué diferencia hay entre tasks.md y spec.md?",
          options: [
            "Ninguna: son sinónimos.",
            "Tasks lista el trabajo; la spec define el comportamiento que debe existir.",
            "La spec lista tareas y tasks describe comportamiento.",
          ],
          correct: 1,
          explanation:
            "Las tareas ordenan el trabajo, pero no sustituyen a los requisitos de comportamiento.",
        },
      ],
    },
    {
      id: "primera-spec",
      title: "Tu primera spec",
      description:
        "Ejercicio guiado completo con un sistema de bookmarks, de la propuesta al delta.",
      steps: [
        {
          id: "propuesta-bookmarks",
          nav: "Propuesta y no-objetivos",
          tag: "01 — CASO BOOKMARKS",
          title: "Empieza por el problema, no por la solución.",
          lead: "Un sistema de bookmarks para guardar, organizar y recuperar enlaces.",
          body: "El problema: los bookmarks del navegador no se organizan por tema, no se buscan bien y viven en un solo dispositivo. El scope inicial incluye guardar enlace con título y URL, organizar en carpetas, buscar por título o URL y marcar favoritos. Los no-objetivos también son parte de la propuesta: importar/exportar del navegador, compartir entre usuarios, previews y etiquetas quedan explícitamente para fases posteriores.",
          note: {
            label: "POR QUÉ IMPORTA",
            text: "Los no-objetivos impiden que el agente amplíe el alcance por su cuenta.",
          },
          visual: {
            kind: "comparison",
            left: {
              caption: "SCOPE",
              value: "Guardar, carpetas, buscar, favoritos",
              sub: "Esta fase",
            },
            right: {
              caption: "NO-OBJETIVOS",
              value: "Importar, compartir, previews, tags",
              sub: "Fases posteriores",
            },
          },
          question:
            "El agente propone añadir vistas previas de páginas en la primera entrega. ¿Qué artefacto lo frena?",
          options: [
            "La lista de no-objetivos de la propuesta, que las aplaza a fase 2.",
            "El archivo de estilos.",
            "La fase Verify.",
          ],
          correct: 0,
          explanation:
            "Los no-objetivos explicitan qué queda fuera del alcance actual.",
        },
        {
          id: "requisitos-bookmarks",
          nav: "Requisitos",
          tag: "02 — OBLIGACIONES",
          title: "Seis requisitos verificables para bookmarks.",
          lead: "Cada uno describe una conducta observable con SHALL.",
          body: "Guardado: guardar título, URL y marca de tiempo cuando la URL es válida. Validación: rechazar URLs malformadas con un mensaje de error. Carpetas: crear carpetas con nombre y mover bookmarks entre ellas. Búsqueda: devolver bookmarks cuya coincidencia aparezca en título o URL. Favoritos: alternar favorito y filtrar por favoritos. Límite: exigir un máximo de 1000 bookmarks por usuario y avisar al alcanzarlo.",
          note: {
            label: "REVISIÓN",
            text: "Ningún requisito impone una tecnología concreta: describen lo que el usuario observa.",
          },
          visual: {
            kind: "checklist",
            items: [
              "Guardado con título, URL y timestamp",
              "Rechazo de URL malformada",
              "Carpetas y movimiento",
              "Búsqueda por título o URL",
              "Favoritos y filtro",
              "Límite de 1000 con aviso",
            ],
          },
          question:
            "¿Cuál de estos añadiría un requisito de implementación y no de comportamiento?",
          options: [
            "Guardar la URL normaliza protocolos ausentes.",
            "Persistir los bookmarks en localStorage.setItem().",
            "Mostrar un error si la URL no es válida.",
          ],
          correct: 1,
          explanation:
            "La API concreta de almacenamiento es una decisión técnica, no comportamiento observable.",
        },
        {
          id: "escenarios-bookmarks",
          nav: "Escenarios",
          tag: "03 — CASOS CONCRETOS",
          title: "Convierte cada requisito en ejemplos comprobables.",
          lead: "El caso normal y sus bordes se escriben con GIVEN, WHEN y THEN.",
          body: "Guardado: con URL «https://example.com» y título «Ejemplo» se crea el bookmark; si falta el título, se usa el dominio como nombre por defecto. Validación: «no-es-una-url» muestra «URL no válida» y no guarda; «example.com» sin protocolo añade «https://». Búsqueda: «git» encuentra «GitHub»; «python» sin coincidencias muestra «No se encontraron resultados». También hay escenarios para crear carpeta, mover, marcar favorito y filtrar.",
          note: {
            label: "TÉCNICA",
            text: "Escribe primero el caso feliz y luego pregunta qué podría salir mal.",
          },
          visual: {
            kind: "comparison",
            left: {
              caption: "SIN TÍTULO",
              value: "Usa el dominio",
              sub: "example.com",
            },
            right: {
              caption: "SIN PROTOCOLO",
              value: "Añade https://",
              sub: "example.com → https://example.com",
            },
          },
          question:
            "El usuario guarda una URL válida dejando el título vacío. Según el caso, ¿qué debe ocurrir?",
          options: [
            "Rechazar el guardado.",
            "Guardar usando el dominio como título por defecto.",
            "Pedir de nuevo el título en un bucle.",
          ],
          correct: 1,
          explanation:
            "El escenario «Sin título» fija el dominio como título por defecto.",
        },
        {
          id: "delta-ejercicio",
          nav: "Delta y ejercicio",
          tag: "04 — PRACTICA",
          title: "Ahora amplía la spec con una delta.",
          lead: "Agregar etiquetas a bookmarks es un cambio ADDED: máximo 5 tags por bookmark.",
          body: "La delta de etiquetado añade un requisito SHALL y dos escenarios: agregar «código» y «herramientas» muestra ambos y permite filtrar por cualquiera; un sexto tag muestra «Máximo 5 tags por bookmark». Tu ejercicio: añade edición de título y URL, eliminación con confirmación y orden por fecha o título, cada uno con SHALL y al menos dos escenarios. Guía: empieza por explorar el estado inicial, luego la acción y por último el resultado observable; cubre también el caso límite.",
          note: {
            label: "SOLUCIÓN GUIADA",
            text: "Eliminación podría ser: The system SHALL ask for confirmation before deleting a bookmark; escenarios: cancelar no borra; confirmar lo elimina y refresca la lista.",
          },
          visual: {
            kind: "action",
            items: [
              "Edición de título y URL",
              "Eliminación con confirmación",
              "Orden por fecha o título",
              "Dos escenarios por requisito mínimo",
            ],
          },
          question:
            "Para el requisito de eliminación con confirmación, ¿qué segundo escenario falta si solo tienes «confirmar borra el bookmark»?",
          options: [
            "Un escenario de cancelación que conserva el bookmark.",
            "Repetir el escenario de confirmación con otras palabras.",
            "Un escenario de cambio de tema.",
          ],
          correct: 0,
          explanation:
            "Los escenarios deben cubrir también el borde: cancelar no debe eliminar nada.",
        },
      ],
      exam: [
        {
          id: "e5-1",
          question:
            "¿Qué elemento de la propuesta de bookmarks impide que el agente empiece a importar bookmarks del navegador?",
          options: [
            "El Purpose.",
            "La lista de no-objetivos.",
            "El escenario de URL malformada.",
          ],
          correct: 1,
          explanation:
            "Los no-objetivos aplazan explícitamente la importación a una fase posterior.",
        },
        {
          id: "e5-2",
          question: "¿Qué requisito de bookmarks está mejor escrito?",
          options: [
            "El sistema SHALL usar un backend moderno.",
            "El sistema SHALL devolver bookmarks cuya coincidencia aparezca en título o URL.",
            "El sistema SHALL buscar muy rápido.",
          ],
          correct: 1,
          explanation:
            "Describe un comportamiento observable y verificable sin prescribir tecnología.",
        },
        {
          id: "e5-3",
          question:
            "La delta de etiquetas debe indicar que el requisito nuevo no existía antes. ¿Qué marcador usa?",
          options: ["ADDED.", "MODIFIED.", "REMOVED."],
          correct: 0,
          explanation:
            "ADDED señala requisitos nuevos que se incorporan al sistema.",
        },
      ],
    },
    {
      id: "spec-a-implementacion",
      title: "De spec a implementación",
      description:
        "Cómo el agente lee los artefactos, implementa, se detiene ante ambigüedad y verifica.",
      steps: [
        {
          id: "lectura-artefactos",
          nav: "Contexto limpio y artefactos",
          tag: "01 — ARRANQUE DE IMPLEMENTACIÓN",
          title: "El agente que implementa empieza sin la conversación.",
          lead: "Solo tiene spec, design, tasks y proposal: por eso los artefactos deben bastar por sí solos.",
          body: "El agente de implementación arranca con contexto limpio de forma intencional: no hereda malentendidos previos, lee la spec como contrato y no como sugerencia, ejecuta tareas contra criterios verificables y se detiene ante ambigüedad en lugar de improvisar. El orden de lectura es proposal.md (problema y alcance), specs/ (comportamiento), design.md (decisiones técnicas) y tasks.md (lista de trabajo).",
          note: {
            label: "PRINCIPIO",
            text: "Si un artefacto no se entiende por sí solo en una sesión nueva, está incompleto.",
          },
          visual: {
            kind: "action",
            items: [
              "proposal.md — problema y alcance",
              "specs/ — comportamiento requerido",
              "design.md — decisiones técnicas",
              "tasks.md — trabajo a ejecutar",
            ],
          },
          question:
            "Un agente nuevo pregunta por qué existe una decisión técnica que no aparece en ningún archivo. ¿Qué falta?",
          options: [
            "Más contexto de la conversación anterior.",
            "Reflejar esa decisión en el artefacto correspondiente.",
            "Desactivar la verificación.",
          ],
          correct: 1,
          explanation:
            "Los artefactos son la única memoria fiable para una sesión nueva.",
        },
        {
          id: "flujo-implementacion",
          nav: "Flujo y ambigüedad",
          tag: "02 — CÓMO TRABAJA",
          title: "Una tarea, una lectura de spec, un criterio cumplido.",
          lead: "Implementar es ejecutar tareas aisladas contra la spec y detenerse si algo no encaja.",
          body: "El Implementer lee la tarea concreta, consulta la spec relevante, implementa y marca la tarea como completada para no perder el progreso ni repetir trabajo. Si surge una decisión de diseño que no está en los artefactos, la respuesta correcta es detenerse, explicarlo y actualizar la spec o el design. Ampliar alcance en silencio dentro de una tarea pequeña suele ocultar un requisito ausente.",
          note: {
            label: "SEÑAL DE ALERTA",
            text: "Una tarea pequeña que exige decidir algo no especificado indica que falta un artefacto.",
          },
          visual: {
            kind: "cycle",
            items: [
              "Leer tarea",
              "Consultar spec",
              "Implementar",
              "Marcar completada",
            ],
          },
          question:
            "Durante Apply descubres que el design no cubre cómo manejar una URL duplicada. ¿Qué haces?",
          options: [
            "Improvisar un comportamiento y seguir.",
            "Detenerte, actualizar la spec o el design y luego continuar.",
            "Borrar la tarea de tasks.md.",
          ],
          correct: 1,
          explanation:
            "La ambigüedad se resuelve en los artefactos, no improvisando dentro de una tarea.",
        },
        {
          id: "ejemplo-dashboard",
          nav: "Dashboard con y sin SDD",
          tag: "03 — COMPARACIÓN PRÁCTICA",
          title: "«Hazme un dashboard» frente a especificarlo.",
          lead: "El mismo encargo produce dos niveles de control muy distintos.",
          body: "Sin SDD, el agente genera algo que parece un dashboard y puede no cumplir lo que tenías en mente. Con SDD, Explore analiza qué necesita un dashboard de ciberseguridad, Propose fija alcance (cuatro tarjetas, un gráfico, barra de estado, glassmorphism), Specify define specs concretas como colores de severidad, contadores animados desde cero, gráfico por proveedor, animaciones escalonadas y pulso en la barra de estado; Design fija tema, colores exactos y estructura; Tasks ordena tareas; Apply implementa; Verify comprueba cada spec. Cada línea de código tiene una spec detrás.",
          note: {
            label: "DIFERENCIA",
            text: "Con SDD, si algo falla sabes qué spec se rompió y en qué fase nació.",
          },
          visual: {
            kind: "comparison",
            left: {
              caption: "VIBE CODING",
              value: "Genera algo parecido",
              sub: "Intención sin verificar",
            },
            right: {
              caption: "SDD",
              value: "Specs verificables",
              sub: "Cuatro tarjetas, gráfico, estado",
            },
          },
          question:
            "¿Qué permite la versión SDD del dashboard que la versión de vibe coding no?",
          options: [
            "Garantizar que el diseño guste a todo el mundo.",
            "Rastrear cada fallo hasta el requisito concreto que no se cumple.",
            "Evitar escribir tareas.",
          ],
          correct: 1,
          explanation:
            "Cada comportamiento tiene una spec detrás, así que el fallo se atribuye a un requisito.",
        },
        {
          id: "verificacion-feedback",
          nav: "Verificación y feedback",
          tag: "04 — CERRAR EL CICLO",
          title: "Verificar es contrastar con la spec, no opinar.",
          lead: "Manual, con agente o con BDD: siempre contra requisitos y escenarios.",
          body: "La verificación manual recorre cada requisito y ejecuta GIVEN/WHEN para comprobar el THEN. Con agente se pide que indique cumplimiento con evidencia para cada requisito. BDD es la forma más robusta: convierte los escenarios en tests ejecutables; si el código no los pasa, la spec no se cumple. Si la verificación revela que un requisito estaba mal definido, se actualiza la spec —no el código a escondidas— y se re-implementa y re-verifica. Errores típicos: implementar sin leer la spec completa, saltarse la verificación, actualizar código en vez de spec o no marcar tareas.",
          note: {
            label: "CICLO",
            text: "Spec → Implement → Verify → ¿cumple? Si no, actualizar spec o código, reimplementar y re-verificar.",
          },
          visual: {
            kind: "cycle",
            items: ["Spec", "Implementar", "Verificar", "Corregir o archivar"],
          },
          question:
            "Los tests unitarios pasan, pero un escenario de la spec falla cuando el usuario no introduce título. ¿Qué concluyes?",
          options: [
            "Que la spec sobra porque los tests pasan.",
            "Que la implementación no cumple el contrato y debe corregirse o revisarse la spec.",
            "Que hay que borrar el escenario límite.",
          ],
          correct: 1,
          explanation:
            "La conformidad se mide contra la spec, no solo contra los tests existentes.",
        },
      ],
      exam: [
        {
          id: "e6-1",
          question:
            "¿Cuál es el orden de lectura de artefactos al implementar?",
          options: [
            "tasks.md → design.md → specs → proposal.md.",
            "proposal.md → specs → design.md → tasks.md.",
            "specs → tasks.md → proposal.md → design.md.",
          ],
          correct: 1,
          explanation:
            "Primero contexto, luego comportamiento, después decisiones técnicas y por último el plan.",
        },
        {
          id: "e6-2",
          question:
            "¿Qué hace más robusta la verificación BDD frente a la revisión manual?",
          options: [
            "Convierte los escenarios en tests ejecutables que el código debe aprobar.",
            "Elimina la necesidad de escribir specs.",
            "Permite al agente cambiar requisitos si falla un test.",
          ],
          correct: 0,
          explanation:
            "Los escenarios se vuelven pruebas ejecutables, sin ambigüedad sobre si se cumplen.",
        },
        {
          id: "e6-3",
          question:
            "Durante Verify se descubre que el requisito de límite de 1000 bookmarks estaba mal definido. ¿Qué actualizas?",
          options: [
            "Solo el código para que pase.",
            "La spec como fuente de verdad y después la implementación.",
            "El historial de la conversación.",
          ],
          correct: 1,
          explanation:
            "Si el requisito estaba mal definido, se corrige la spec y se propaga a la implementación.",
        },
      ],
    },
    {
      id: "errores-comunes",
      title: "Errores comunes",
      description:
        "Anti-patrones de especificación, pipeline y colaboración, con checklist final.",
      steps: [
        {
          id: "errores-especificacion",
          nav: "Errores de especificación",
          tag: "01 — QUÉ ESCRIBIR MAL",
          title: "Vago, prescriptivo, sin bordes o sin límites.",
          lead: "Cuatro anti-patrones que hacen que el agente rellene huecos a su manera.",
          body: "Requisitos vagos como «interfaz moderna» no son verificables: conviértelos en características observables. Prescribir implementación («usar localStorage.setItem()») convierte al agente en transcriptor; el comportamiento es «persistir bookmarks entre recargas» y la técnica va en el design. Escenarios que solo cubren el happy path dejan fuera los bugs. Y no definir no-objetivos invita a ampliar alcance: un scope como «login, perfiles, roles y notificaciones» sin exclusiones explícitas deja que el agente decida por ti.",
          note: {
            label: "REGLA",
            text: "Cada adjetivo subjetivo y cada «cómo» son una decisión de diseño que no revisaste.",
          },
          visual: {
            kind: "layers",
            items: [
              ["01", "Vagos", "«Moderno», «rápido»"],
              ["02", "Prescriptivos", "Dicen cómo, no qué"],
              ["03", "Sin bordes", "Solo happy path"],
              ["04", "Sin no-objetivos", "Alcance abierto"],
            ],
          },
          question:
            "Una spec dice «usar JWT en cookies httpOnly» dentro de un requisito funcional. ¿Qué anti-patrón es?",
          options: [
            "Requisito vago.",
            "Prescribir implementación.",
            "No definir no-objetivos.",
          ],
          correct: 1,
          explanation:
            "Indica una solución técnica concreta en lugar del comportamiento observable.",
        },
        {
          id: "errores-pipeline",
          nav: "Errores de pipeline",
          tag: "02 — QUÉ SALTAR",
          title: "Implementar sin verificar y saltar fases.",
          lead: "El código que compila no demuestra que se cumpla el requisito.",
          body: "Implementar sin contrastar con la spec permite código que pasa tests unitarios pero no cumple el comportamiento real. No actualizar la spec cuando la comprensión cambia rompe la fuente de verdad: código y spec dicen cosas distintas y ya no sabes cuál es correcta; corregir la spec es una señal de control, no un fracaso. Tratar tasks.md como especificación confunde trabajo con comportamiento. Y saltar fases de idea a implementación delega cada decisión omitida al agente sin revisión.",
          note: {
            label: "IDEA IMPORTANTE",
            text: "Si el código y la spec divergen sin actualizar la spec, pierdes el contrato.",
          },
          visual: {
            kind: "checklist",
            items: [
              "Verificar contra la spec, no contra la intuición",
              "Actualizar artefactos si cambia la comprensión",
              "No confundir tasks con requisitos",
              "No saltar fases sin asumir la decisión",
            ],
          },
          question:
            "El agente termina las tareas de tasks.md, los tests unitarios pasan, pero el comportamiento pedido no existe. ¿Qué error del pipeline explica mejor esto?",
          options: [
            "Tratar la lista de tareas como si fuera la especificación.",
            "Escribir demasiados escenarios.",
            "Usar contexto limpio en cada fase.",
          ],
          correct: 0,
          explanation:
            "Las tareas ordenan el trabajo, pero sin requisitos claros el resultado puede ser funcionalmente erróneo.",
        },
        {
          id: "errores-colaboracion",
          nav: "Colaboración y checklist",
          tag: "03 — CÓMO TRABAJAR CON AGENTES",
          title: "Los artefactos viven en archivos, no en el chat.",
          lead: "Contexto ensuciado y specs que solo existen en la conversación.",
          body: "En una conversación larga el agente olvida o mezcla instrucciones; por eso SDD separa fases con contexto limpio y artefactos persistentes. Si la spec vive solo en el chat, desaparece al cambiar de sesión: proposal.md, spec.md, design.md y tasks.md son el contrato que cualquier sesión nueva puede retomar. Antes de cada fase, revisa tres bloques: especificación (SHALL verificable, sin adjetivos, happy path y edge cases, no-objetivos), pipeline (artefacto guardado por fase, verificación contra spec, artefactos actualizados, tareas marcadas) y colaboración (archivos fuera del chat, contexto limpio, sin improvisar dentro de una tarea).",
          note: {
            label: "RESUMEN",
            text: "El error más costoso es no escribir spec; el segundo, escribirla y no verificar contra ella.",
          },
          visual: {
            kind: "checklist",
            items: [
              "Artefactos en archivos versionados",
              "Contexto limpio en cada fase",
              "Requisitos SHALL y sin adjetivos",
              "Escenarios con bordes",
              "No-objetivos explícitos",
              "Verificación contra la spec",
            ],
          },
          question:
            "Tras dos horas de chat, el agente empieza a contradecir requisitos acordados al inicio. ¿Qué práctica lo previene?",
          options: [
            "Alargar más la conversación.",
            "Separar fases con contexto limpio y artefactos en archivos.",
            "Confiar en que el modelo recuerde por su nombre.",
          ],
          correct: 1,
          explanation:
            "Los artefactos persistentes y el contexto limpio evitan que el ruido de la conversación deforme el contrato.",
        },
      ],
      exam: [
        {
          id: "e7-1",
          question: "¿Cuál es un error de especificación y no de pipeline?",
          options: [
            "Saltarse Verify.",
            "Escribir escenarios solo para el camino feliz.",
            "Tener una conversación demasiado larga.",
          ],
          correct: 1,
          explanation:
            "La falta de edge cases es un defecto del contenido de la especificación.",
        },
        {
          id: "e7-2",
          question:
            "¿Por qué es peligroso no actualizar la spec cuando cambia la comprensión del problema?",
          options: [
            "Porque el código y la spec se contradicen y se pierde la fuente de verdad.",
            "Porque el archivo pesa más.",
            "Porque impide usar tests.",
          ],
          correct: 0,
          explanation:
            "Sin actualizar la spec, deja de ser un contrato fiable sobre el comportamiento.",
        },
        {
          id: "e7-3",
          question:
            "¿Qué práctica evita que una spec se pierda entre sesiones?",
          options: [
            "Guardarla como artefacto en archivos del proyecto.",
            "Confiar en la memoria del chat.",
            "Explicarla de nuevo cada vez sin guardarla.",
          ],
          correct: 0,
          explanation:
            "Los artefactos versionados persisten y pueden retomarse desde cualquier contexto limpio.",
        },
      ],
    },
  ],
  finalExam: [
    {
      id: "x1",
      question:
        "¿Qué distingue al vibe coding de trabajar con una especificación?",
      options: [
        "El agente no escribe código en SDD.",
        "La especificación fija comportamiento y criterios antes de implementar.",
        "Vibe coding siempre produce errores de sintaxis.",
      ],
      correct: 1,
      explanation:
        "La especificación convierte una intención vaga en un contrato verificable antes del código.",
    },
    {
      id: "x2",
      question:
        "Un sistema sanitario exige que la implementación se genere desde una spec validada y que los humanos solo editen la especificación. ¿Qué nivel de SDD es?",
      options: ["Spec-first.", "Spec-anchored.", "Spec-as-source."],
      correct: 2,
      explanation:
        "Spec-as-source reserva la edición humana a la especificación y regenera el código.",
    },
    {
      id: "x3",
      question: "¿Cuál de estos requisitos es verificable?",
      options: [
        "The system SHALL have a modern interface.",
        "The system SHALL validate email format before accepting registration.",
        "The system SHALL work well under load.",
      ],
      correct: 1,
      explanation:
        "La validación del formato de email es un comportamiento observable y comprobable.",
    },
    {
      id: "x4",
      question:
        "En un escenario GIVEN/WHEN/THEN, el usuario pulsa «Restablecer contraseña» tras introducir un email registrado. ¿Qué parte del escenario es el WHEN?",
      options: [
        "El email registrado.",
        "La pulsación de «Restablecer contraseña».",
        "La recepción del correo de recuperación.",
      ],
      correct: 1,
      explanation:
        "WHEN es la acción o evento que desencadena el resultado observable.",
    },
    {
      id: "x5",
      question:
        "Un cambio añade un requisito de exportación que no existía y elimina la exportación manual antigua. ¿Qué marcadores usa la delta?",
      options: ["ADDED y REMOVED.", "Solo MODIFIED.", "Solo SHOULD."],
      correct: 0,
      explanation:
        "ADDED incorpora el requisito nuevo y REMOVED retira el que deja de existir.",
    },
    {
      id: "x6",
      question: "¿Cuál es el orden correcto de artefactos en el pipeline?",
      options: [
        "tasks.md → proposal.md → spec.md → design.md.",
        "proposal.md → spec.md → design.md → tasks.md.",
        "design.md → tasks.md → proposal.md → spec.md.",
      ],
      correct: 1,
      explanation:
        "La propuesta fija alcance, la spec comportamiento, el design técnica y tasks el trabajo.",
    },
    {
      id: "x7",
      question:
        "¿Por qué el pipeline usa un agente con contexto limpio en cada fase?",
      options: [
        "Para que cada fase lea los artefactos como contrato sin heredar ruido de conversaciones anteriores.",
        "Para que el proyecto tenga menos archivos.",
        "Porque los agentes no pueden mantener diálogo.",
      ],
      correct: 0,
      explanation:
        "El contexto limpio evita malentendidos heredados y obliga a apoyarse en los artefactos.",
    },
    {
      id: "x8",
      question:
        "Durante Apply el agente encuentra un caso que la spec no cubre. ¿Qué debe hacer?",
      options: [
        "Elegir la opción más rápida e implementarla.",
        "Detenerse y actualizar el artefacto que falta antes de continuar.",
        "Ignorar la tarea y pasar a la siguiente.",
      ],
      correct: 1,
      explanation:
        "Las ambigüedades se resuelven actualizando los artefactos, no improvisando en la implementación.",
    },
    {
      id: "x9",
      question: "¿Cómo se verifica una implementación contra la spec?",
      options: [
        "Preguntando al agente si cree que está bien.",
        "Comprobando cada requisito y escenario con evidencia o con tests ejecutables BDD.",
        "Ejecutando solo los tests unitarios.",
      ],
      correct: 1,
      explanation:
        "La verificación sistemática contrasta requisitos y escenarios con evidencia observable.",
    },
    {
      id: "x10",
      question:
        "El equipo escribe una spec detallada y luego nunca la contrasta con la implementación. ¿Qué principio de la última lección incumple?",
      options: [
        "El segundo error más costoso es escribir spec y no verificar contra ella.",
        "Los artefactos deben vivir en el chat.",
        "Tasks.md sustituye a la spec.",
      ],
      correct: 0,
      explanation:
        "Sin verificación contra la spec, el contrato no demuestra que la implementación cumpla lo pedido.",
    },
  ],
};
