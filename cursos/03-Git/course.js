// Curso 03-Git. La plantilla interpreta esta estructura; no necesita regenerarse por curso.
window.COURSE = {
  id: "git-03",
  version: 1,
  title: "Git para el trabajo diario",
  subtitle: "Del primer commit al desarrollo agéntico",
  source: "#",
  author: "ATLAS · Learning Studio",
  passingScore: 70,
  chapters: [
    {
      id: "git-primeros-commits",
      title: "Git y tus primeros commits",
      description:
        "Qué aporta un sistema de versiones distribuido, cómo configurar Git y cómo llegar al primer commit.",
      steps: [
        {
          id: "vcs-distribuido",
          nav: "VCS distribuido",
          tag: "01 — CONTROL DE VERSIONES",
          title: "Cada copia guarda la historia completa.",
          lead: "Un sistema de control de versiones te devuelve a cualquier estado anterior y te dice quién cambió qué y cuándo.",
          body: "Un VCS registra la evolución de un proyecto para que puedas comparar versiones y recuperar un estado concreto. Git es distribuido: cada clon incluye todo el historial y no depende de un servidor central para trabajar. Lo creó Linus Torvalds en 2005 y hoy es el estándar de facto de la industria.",
          note: {
            label: "POR QUÉ IMPORTA",
            text: "En Git commiteas en local; el remoto es una copia más que sincronizas cuando quieres, no el centro obligatorio.",
          },
          visual: {
            kind: "comparison",
            left: {
              caption: "CENTRALIZADO",
              value: "Un servidor manda",
              sub: "Sin conexión no hay historial",
            },
            right: {
              caption: "DISTRIBUIDO (GIT)",
              value: "Historial en cada copia",
              sub: "Trabajas en local y sincronizas",
            },
          },
          question:
            "Sin conexión a la red, ¿qué puedes hacer en un repositorio Git?",
          options: [
            "Solo consultar el último commit.",
            "Commitear, crear ramas y revisar todo el historial.",
            "Nada: Git necesita el servidor para guardar el historial.",
          ],
          correct: 1,
          explanation:
            "Cada clon tiene el historial completo, así que las operaciones locales no dependen del servidor.",
        },
        {
          id: "instalacion-configuracion",
          nav: "Instalación y configuración",
          tag: "02 — PRIMEROS AJUSTES",
          title: "Configura tu identidad una vez y olvídate.",
          lead: "Git firma cada commit con tu nombre y tu correo, así que necesita saber quién eres.",
          body: "Instala Git desde el instalador oficial en Windows o macOS, o con el gestor de paquetes de tu distribución en Linux, y comprueba la versión con «git --version». Después define tu identidad con «git config --global user.name» y «git config --global user.email», fija la rama inicial con «init.defaultBranch main» y activa el color con «color.ui auto». Puedes revisar todo con «git config --list».",
          code: [
            {
              label: "Comprobar versión y configuración global",
              lines: [
                "git --version",
                "git config --global user.name",
                "git config --global user.email",
                "git config --global init.defaultBranch main",
                "git config --global color.ui auto",
                "git config --list",
              ],
            },
          ],
          note: {
            label: "MASTER O MAIN",
            text: "git init todavía crea master por defecto y avisa de que el nombre cambiará a main en Git 3.0. Configurar init.defaultBranch main evita esperar a esa versión y coincide con GitHub, GitLab y Bitbucket.",
          },
          visual: {
            kind: "action",
            items: [
              "Comprobar la versión con git --version",
              "Definir user.name y user.email",
              "Fijar init.defaultBranch main",
              "Activar color.ui auto",
              "Revisar con git config --list",
            ],
          },
          question:
            "Ejecutas «git init» en un equipo recién instalado sin tocar la configuración. ¿Qué rama inicial obtienes?",
          options: [
            "main, porque es el nombre que impondrá Git 3.0.",
            "Depende del sistema operativo.",
            "master, con un aviso de que el nombre cambiará a main en Git 3.0.",
          ],
          correct: 2,
          explanation:
            "Git aún usa master por defecto, pero avisa del cambio futuro; por eso el curso configura main de forma explícita.",
        },
        {
          id: "primer-commit",
          nav: "Init, add y commit",
          tag: "03 — CICLO BÁSICO",
          title: "Un commit nace de elegir qué entra.",
          lead: "El camino mínimo va de una carpeta vacía a una captura registrada en el historial.",
          body: "Creas la carpeta, ejecutas «git init» y aparece la carpeta oculta .git/ con los datos del repositorio: Git no existe en una carpeta hasta ese momento. Al añadir un README.md, «git status» lo marca como untracked; «git add README.md» lo deja en staging y «git commit -m» registra la captura; «git log --oneline» muestra su identificador y su mensaje. Separar add y commit es lo que te permite decidir exactamente qué entra en cada captura.",
          code: [
            {
              label: "Iniciar el repositorio y registrar el primer commit",
              lines: [
                "git init",
                "git status",
                "git add README.md",
                "git commit",
                "git log --oneline",
              ],
            },
          ],
          note: {
            label: "PRÁCTICA RECOMENDADA",
            text: "Commits pequeños, un cambio lógico por commit y mensajes con prefijo (docs:, feat:, fix:). El historial se vuelve legible para personas y agentes.",
          },
          visual: {
            kind: "cycle",
            items: [
              "git init",
              "Editar archivos",
              "git status",
              "git add",
              "git commit",
              "git log",
            ],
          },
          question:
            "¿Por qué Git pide «git add» antes de «git commit» en lugar de guardar todo automáticamente?",
          options: [
            "Porque el commit solo incluye lo que preparaste en el staging.",
            "Porque sin git add el archivo se borra del disco.",
            "Porque git commit no acepta mensajes sin un add previo.",
          ],
          correct: 0,
          explanation:
            "El staging es la sala de espera del commit: solo entra lo que has añadido allí.",
        },
      ],
      exam: [
        {
          id: "e1-1",
          question:
            "Un compañero clona tu repositorio y se queda sin acceso al servidor remoto durante un viaje. ¿Qué puede seguir haciendo?",
          options: [
            "Solo mirar los archivos, sin historial.",
            "Ver el historial, crear ramas y commitear en local.",
            "Nada hasta recuperar la conexión.",
          ],
          correct: 1,
          explanation:
            "Al ser distribuido, cada clon guarda la historia completa y permite trabajar sin red.",
        },
        {
          id: "e1-2",
          question:
            "Estrenas una máquina y tu primer commit aparece con un nombre y un correo que no son tuyos. ¿Qué faltó configurar?",
          options: [
            "El nombre del repositorio en git init.",
            "El editor por defecto.",
            "user.name y user.email en la configuración global.",
          ],
          correct: 2,
          explanation:
            "Git toma la identidad de la configuración; sin ella, el commit no te representa.",
        },
        {
          id: "e1-3",
          question:
            "Creas README.md y también modificas otro archivo, pero quieres que el próximo commit incluya solo README.md. ¿Qué haces antes de commitear?",
          options: [
            "Nada: git commit incluye todos los cambios del directorio.",
            "git add README.md y comprobar con git status que solo está preparado ese archivo.",
            "git init otra vez en la carpeta.",
          ],
          correct: 1,
          explanation:
            "El staging selecciona qué archivos entran en el commit; status confirma que no se cuela nada más.",
        },
      ],
    },
    {
      id: "ramas-y-fusion",
      title: "Ramas y fusión",
      description:
        "Ramas como punteros, switch frente a checkout, fusión fast-forward o de tres vías y resolución de conflictos.",
      steps: [
        {
          id: "rama-puntero-head",
          nav: "Rama y HEAD",
          tag: "01 — QUÉ ES UNA RAMA",
          title: "Una rama es un puntero, no una copia.",
          lead: "Crear una rama solo escribe una referencia a un commit; no duplica archivos.",
          body: "Cada rama es un puntero móvil a un commit y avanza sola con cada commit nuevo que haces en ella. HEAD señala dónde estás: la rama activa o, si te desplazas, un commit suelto. Como no se copia nada, crear una rama es instantáneo y «git branch» las lista marcando con un asterisco la activa.",
          code: [
            {
              label: "Listar ramas y marcar la activa",
              lines: ["git branch"],
            },
          ],
          note: {
            label: "ESQUEMA MENTAL",
            text: "Rama = etiqueta móvil sobre un commit. HEAD = tu posición actual.",
          },
          visual: {
            kind: "orbit",
            center: "Rama",
            items: [
              "Puntero a un commit",
              "Avanza al commitear",
              "HEAD marca cuál usas",
              "No copia archivos",
            ],
          },
          question:
            "Haces dos commits en «feature/a». ¿Qué le ocurre al puntero de esa rama?",
          options: [
            "Avanza automáticamente hasta el último commit.",
            "Se queda en el primer commit hasta que hagas merge.",
            "Se duplica en una rama nueva.",
          ],
          correct: 0,
          explanation:
            "La rama activa es un puntero que se mueve con cada commit; los commits anteriores quedan enlazados detrás.",
        },
        {
          id: "switch-checkout",
          nav: "Switch frente a checkout",
          tag: "02 — MOVERSE ENTRE RAMAS",
          title: "Switch y restore dividen un comando sobrecargado.",
          lead: "Git 2.23 separó el antiguo checkout en dos órdenes con una responsabilidad cada una.",
          body: "«git switch rama» cambia de rama, «git switch -c rama» la crea y te mueve a ella, y «git branch rama» solo la crea sin moverte. Para archivos está «git restore», que verás en el capítulo de staging. «git checkout» sigue funcionando y no está roto: era un comando sobrecargado que servía para ramas, archivos, mover HEAD y crear ramas con -b, y ahora se prefiere la versión explícita.",
          code: [
            {
              label: "Cambiar, crear y listar ramas",
              lines: [
                "git switch rama",
                "git switch -c rama",
                "git branch rama",
                "git checkout",
                "git restore",
              ],
            },
          ],
          note: {
            label: "MATIZ",
            text: "git checkout no está deprecado; simplemente reparte tareas que hoy tienen comandos más claros.",
          },
          visual: {
            kind: "comparison",
            left: {
              caption: "CHECKOUT",
              value: "git checkout -b rama",
              sub: "Un comando, varios usos",
            },
            right: {
              caption: "SWITCH",
              value: "git switch -c rama",
              sub: "Solo ramas y HEAD",
            },
          },
          question:
            "Tienes cambios sin commitear que se perderían al cambiar de rama. ¿Cómo actúa «git switch»?",
          options: [
            "Los descarta sin avisar y cambia de rama.",
            "Se niega a cambiar salvo que lo fuerces con --force o --merge.",
            "Hace un commit automático en la rama actual.",
          ],
          correct: 1,
          explanation:
            "switch se protege de perder trabajo sin commitear y te obliga a decidir explícitamente.",
        },
        {
          id: "merge-fast-forward",
          nav: "Fast-forward y 3 vías",
          tag: "03 — INTEGRAR RAMAS",
          title: "Merge puede avanzar o crear un commit de fusión.",
          lead: "Integras una rama moviéndote primero a la que recibe y ejecutando «git merge» desde ella.",
          body: "Si la rama que recibe no ha avanzado desde que nació la otra, Git hace fast-forward: mueve el puntero hacia delante sin crear commit y deja el historial lineal. Si ambas ramas avanzaron por separado, Git combina los estados con la estrategia ort y crea un commit de fusión con dos padres. Por ejemplo: «git switch main», «git merge feature/lista» y, para revisar el resultado, «git log --oneline --graph --all».",
          code: [
            {
              label: "Integrar la rama y revisar el grafo",
              lines: [
                "git switch main",
                "git merge feature/lista",
                "git log --oneline --graph --all",
              ],
            },
          ],
          note: {
            label: "CÓMO MIRARLO",
            text: "Si el grafo no muestra un commit con dos ramas unidas, la fusión fue fast-forward.",
          },
          visual: {
            kind: "comparison",
            left: {
              caption: "FAST-FORWARD",
              value: "El puntero avanza",
              sub: "Sin commit de fusión",
            },
            right: {
              caption: "MERGE DE 3 VÍAS",
              value: "Commit de dos padres",
              sub: "Estrategia ort",
            },
          },
          question:
            "main y feature/x avanzaron cada una con commits propios desde que se separaron. ¿Qué produce «git merge feature/x» desde main?",
          options: [
            "Un fast-forward sin commit nuevo.",
            "Un commit de fusión con dos padres.",
            "Un rebase automático de feature/x.",
          ],
          correct: 1,
          explanation:
            "Cuando las dos ramas divergen, Git combina los estados y registra un commit de fusión.",
        },
        {
          id: "conflictos-ramas",
          nav: "Conflictos y ramas cortas",
          tag: "04 — CONFLICTOS Y CRITERIO",
          title: "Un conflicto es una decisión, no un fallo.",
          lead: "Git se detiene cuando dos ramas tocan la misma zona del mismo archivo.",
          body: "Git marca el archivo con «<<<<<<<», «=======» y «>>>>>>>» y «git status» lista los archivos pendientes. Resuelves a mano: editas el archivo, eliges o combinas las versiones, haces «git add» y cierras la fusión con un commit; si prefieres cancelar, «git merge --abort» lo revierte. La práctica recomendada es usar ramas cortas con prefijo por tipo de trabajo (feature/, fix/, docs/, refactor/), un tema por rama e integrar a menudo; y no borrar ramas compartidas sin avisar, porque «git branch -D» descarta trabajo.",
          code: [
            {
              label: "Marcadores que Git deja en el archivo",
              lines: ["<<<<<<<", "=======", ">>>>>>>"],
            },
            {
              label: "Resolver, cerrar o abortar la fusión",
              lines: [
                "git status",
                "git add",
                "git commit",
                "git merge --abort",
              ],
            },
            {
              label: "Borrar una rama descartando su trabajo",
              lines: ["git branch -D"],
            },
          ],
          note: {
            label: "PRÁCTICA RECOMENDADA",
            text: "Ramas cortas, un tema por rama y prefijos de tipo. Cuanto antes integras, menos conflictos acumulas.",
          },
          visual: {
            kind: "checklist",
            items: [
              "Rama corta con prefijo de tipo",
              "Un solo tema por rama",
              "Integrar a menudo en main",
              "Resolver editando y con git add",
              "git merge --abort para cancelar",
            ],
          },
          question:
            "Dos ramas modifican la misma línea de config.js y Git deja marcadores de conflicto. ¿Cuál es el siguiente paso correcto?",
          options: [
            "Ejecutar git commit directamente para aceptar la versión de main.",
            "Borrar config.js y volver a crearlo desde cero.",
            "Editar el archivo, dejar la versión correcta, hacer git add y cerrar la fusión.",
          ],
          correct: 2,
          explanation:
            "El conflicto se resuelve editando el archivo y preparándolo con add; después se completa la fusión.",
        },
      ],
      exam: [
        {
          id: "e2-1",
          question:
            "Estás en main y quieres empezar una corrección en una rama nueva sin crearla primero. ¿Qué comando usas?",
          options: [
            "git branch -c fix/login y cambiar después a mano.",
            "git switch -c fix/login",
            "git merge -c fix/login",
          ],
          correct: 1,
          explanation:
            "switch -c crea la rama y te mueve a ella en un solo paso.",
        },
        {
          id: "e2-2",
          question:
            "Tras «git merge docs/guia» desde main no aparece commit de fusión y main apunta al último commit de docs/guia. ¿Qué ocurrió?",
          options: [
            "Un merge de tres vías con estrategia ort.",
            "Un fast-forward.",
            "Un rebase de main sobre docs/guia.",
          ],
          correct: 1,
          explanation:
            "main no había avanzado desde que nació docs/guia, así que el puntero se movió sin commit de fusión.",
        },
        {
          id: "e2-3",
          question:
            "Quieres cancelar una fusión a medias después de ver conflictos en varios archivos. ¿Qué comando usas?",
          options: [
            "git merge --abort",
            "git switch --abort",
            "git restore --staged . y nada más",
          ],
          correct: 0,
          explanation:
            "merge --abort deshace la fusión en curso y devuelve el árbol al estado previo.",
        },
      ],
    },
    {
      id: "estado-y-staging",
      title: "Estado y staging",
      description:
        "Las tres áreas, la lectura de git status, diff y restore, y cómo mantener secretos fuera del repositorio.",
      steps: [
        {
          id: "tres-areas",
          nav: "Las tres áreas",
          tag: "01 — LAS TRES ÁREAS",
          title: "Tus cambios viajan por tres áreas.",
          lead: "Working tree, staging e historial separan lo que editas de lo que guardas.",
          body: "El working tree es la carpeta donde editas archivos; el staging o índice guarda los cambios preparados para el próximo commit; el historial reúne los commits ya creados, donde apunta HEAD. El flujo normal es editar, ejecutar «git add» y cerrar con «git commit». Esa separación es lo que te deja elegir qué entra exactamente en cada captura.",
          code: [
            {
              label: "Pasar los cambios al staging y al historial",
              lines: ["git add", "git commit"],
            },
          ],
          note: {
            label: "ESQUEMA MENTAL",
            text: "Working tree → staging (git add) → historial (git commit).",
          },
          visual: {
            kind: "layers",
            items: [
              ["01", "Working tree", "Donde editas los archivos"],
              ["02", "Staging (índice)", "git add prepara el próximo commit"],
              ["03", "Historial", "git commit registra la captura"],
            ],
          },
          question:
            "Modificas dos archivos y quieres commitear solo uno. ¿Qué área te permite separarlos?",
          options: [
            "El historial, porque guarda cada archivo por separado.",
            "El working tree, que marca los archivos al guardar.",
            "El staging, donde preparas solo el archivo elegido con git add.",
          ],
          correct: 2,
          explanation:
            "El staging contiene solo lo que añades con add; el resto sigue en el working tree sin entrar en el commit.",
        },
        {
          id: "status-corto",
          nav: "Status corto y rama",
          tag: "02 — LEER EL ESTADO",
          title: "Status te dice dónde estás antes de actuar.",
          lead: "«git status» es el comando que más usarás: responde qué cambió y qué está preparado.",
          body: "La salida larga agrupa los cambios preparados, los modificados sin preparar y los archivos untracked. Con «git status --short --branch» lo ves de un vistazo: la línea «## main...origin/main» indica la rama y su relación con la remota, y los códigos distinguen estados. Por ejemplo, « M» es modificado sin preparar, «A » es añadido al staging y «??» es untracked. La práctica recomendada es revisar el estado corto antes de commitear, fusionar o dar por cerrado un trabajo.",
          code: [
            {
              label: "Consultar estado y relación con la remota",
              lines: ["git status", "git status --short --branch"],
            },
            {
              label: "Salida: rama y códigos de cada archivo",
              lines: ["## main...origin/main", " M notas.txt", "A ", "??"],
            },
          ],
          note: {
            label: "PRÁCTICA RECOMENDADA",
            text: "Revisa git status --short --branch antes de cada commit y de cada fusión: es la forma más rápida de detectar lo que se cuela.",
          },
          visual: {
            kind: "checklist",
            items: [
              " M — modificado sin preparar",
              "A  — añadido al staging",
              "?? — sin rastrear (untracked)",
              "## main...origin/main — estado de la rama",
            ],
          },
          question:
            "En «git status --short» ves « M notas.txt». ¿Qué significa?",
          options: [
            "Está modificado en el working tree y aún no está en staging.",
            "Está preparado para el próximo commit.",
            "No está rastreado por Git.",
          ],
          correct: 0,
          explanation:
            "El espacio en la primera columna y la M en la segunda indican cambio en el working tree sin preparar.",
        },
        {
          id: "diff-restore",
          nav: "Diff y restore",
          tag: "03 — COMPARAR Y DESHACER",
          title: "Diff compara; restore deshace sin atajos.",
          lead: "«git diff» enseña la diferencia entre áreas y «git restore» mueve o descarta cambios.",
          body: "«git diff» compara el working tree con el staging, y «git diff --staged» compara el staging con el último commit. Para sacar un archivo del staging sin tocar su contenido tienes «git restore --staged archivo.txt». En cambio, «git restore archivo.txt» descarta los cambios del working tree y los pierde, así que conviene mirar el diff antes de lanzarlo.",
          code: [
            {
              label: "Comparar working tree, staging e historial",
              lines: ["git diff", "git diff --staged"],
            },
            {
              label: "Sacar del staging o descartar cambios",
              lines: [
                "git restore --staged archivo.txt",
                "git restore archivo.txt",
              ],
            },
          ],
          note: {
            label: "CUIDADO",
            text: "git restore archivo.txt destruye cambios sin commitear sin pedir confirmación; es irreversible desde Git.",
          },
          visual: {
            kind: "comparison",
            left: {
              caption: "SIN PREPARAR",
              value: "git diff",
              sub: "Working tree frente a staging",
            },
            right: {
              caption: "PREPARADO",
              value: "git diff --staged",
              sub: "Staging frente al último commit",
            },
          },
          question:
            "Preparaste un archivo por error con «git add», pero quieres conservar sus cambios y sacarlo del staging. ¿Qué usas?",
          options: [
            "git restore archivo.txt",
            "git diff --staged archivo.txt",
            "git restore --staged archivo.txt",
          ],
          correct: 2,
          explanation:
            "restore --staged retira el archivo del staging y deja intacto su contenido en el working tree.",
        },
        {
          id: "gitignore-secretos",
          nav: "Gitignore y secretos",
          tag: "04 — LO QUE NO ENTRA",
          title: "Lo que nunca debe versionarse va en .gitignore.",
          lead: "Dependencias, compilados, logs y credenciales se excluyen con patrones en la raíz del repositorio.",
          body: "Crea un .gitignore en la raíz con patrones como «node_modules/», «.env», «*.log», «build/» o «*.key». Git deja de mostrarlos como untracked y evita que entren en un commit por descuido. Con agentes de IA es especialmente importante: nunca dejes que commiteen credenciales o secretos.",
          note: {
            label: "REGLA",
            text: "Si un secreto ya entró en un commit, añadirlo a .gitignore no lo borra del historial: rota la credencial y retíralo antes de publicar.",
          },
          visual: {
            kind: "checklist",
            items: [
              ".env — credenciales",
              "node_modules/ — dependencias",
              "build/ — compilados",
              "*.log — registros",
              "*.key — claves privadas",
            ],
          },
          question:
            "Añades «.env» a .gitignore después de haberlo commiteado en un commit anterior que aún no has subido. ¿Qué ocurre?",
          options: [
            "Deja de mostrarse como untracked, pero el commit anterior aún lo contiene.",
            "Git lo expulsa automáticamente del historial en el siguiente commit.",
            "El archivo se borra del working tree.",
          ],
          correct: 0,
          explanation:
            "gitignore solo evita que archivos nuevos entren en el seguimiento; no reescribe commits pasados.",
        },
      ],
      exam: [
        {
          id: "e3-1",
          question:
            "Tienes un archivo modificado en el working tree y otra versión ya preparada en staging. ¿Qué comando te muestra solo lo que aún no está preparado?",
          options: ["git diff --staged", "git diff", "git status --short"],
          correct: 1,
          explanation:
            "git diff compara el working tree con el staging y muestra únicamente los cambios sin preparar.",
        },
        {
          id: "e3-2",
          question:
            "Antes de fusionar una rama quieres ver de un vistazo los archivos preparados, los modificados y la relación de tu rama con la remota. ¿Qué comando usas?",
          options: [
            "git status --short --branch",
            "git log --oneline",
            "git diff --staged",
          ],
          correct: 0,
          explanation:
            "El formato corto con --branch resume cambios y estado de la rama en pocas líneas.",
        },
        {
          id: "e3-3",
          question:
            "Un agente ha creado un archivo .env con claves de API y un script de arranque. ¿Qué haces antes de permitir el commit?",
          options: [
            "Commitear los dos: .env ocupa poco.",
            "Añadir .env a .gitignore y comprobar con git status que no aparece.",
            "Renombrar .env a env.txt y commitearlo.",
          ],
          correct: 1,
          explanation:
            "Los secretos no se versionan; ignorar el archivo y verificar con status evita filtrarlos.",
        },
      ],
    },
    {
      id: "rebase-regla-de-oro",
      title: "Rebase y su regla de oro",
      description:
        "Qué reescribe el rebase, cuándo elegirlo frente a merge y la regla de oro para no romper historia compartida.",
      steps: [
        {
          id: "que-hace-rebase",
          nav: "Qué hace rebase",
          tag: "01 — QUÉ HACE REBASE",
          title: "Rebase reaplica tus commits sobre otra punta.",
          lead: "El resultado es un historial lineal, como si hubieras empezado a trabajar más tarde.",
          body: "Estando en tu rama, ejecutas «git switch feature» y después «git rebase main». Git toma los commits de feature y los vuelve a aplicar sobre la punta de main, ya con los cambios nuevos de main debajo. No aparece commit de fusión y el historial queda en línea recta.",
          code: [
            {
              label: "Situarse en la rama y reaplicar sobre main",
              lines: ["git switch feature", "git rebase main"],
            },
          ],
          note: {
            label: "CONSECUENCIA",
            text: "Los commits reaplicados son commits nuevos: cambian sus SHA aunque el contenido sea el mismo.",
          },
          visual: {
            kind: "action",
            items: [
              "Situarse en la rama: git switch feature",
              "Reaplicar sobre main: git rebase main",
              "Los commits de feature avanzan hasta la punta de main",
              "Historial lineal, sin commit de fusión",
            ],
          },
          question:
            "Después de «git rebase main» estando en feature, ¿qué ha ocurrido con los commits de feature?",
          options: [
            "Se han fusionado con un commit de dos padres.",
            "Se han copiado a main conservando sus SHA.",
            "Se han reaplicado sobre la punta de main con nuevos SHA.",
          ],
          correct: 2,
          explanation:
            "Rebase reescribe los commits de tu rama al aplicarlos sobre otra base, por eso sus identificadores cambian.",
        },
        {
          id: "merge-vs-rebase",
          nav: "Merge o rebase",
          tag: "02 — MERGE FRENTE A REBASE",
          title: "Ambos integran trabajo; cambia el historial que dejan.",
          lead: "Merge conserva los dos caminos; rebase los alinea en una sola línea.",
          body: "Merge mantiene las dos ramas unidas por un commit de fusión y no reescribe commits existentes, así que encaja en ramas compartidas. Rebase deja un historial lineal, pero reescribe los commits de tu rama y cambia sus SHA. La práctica recomendada es reservar rebase para tu trabajo local antes de publicarlo y usar merge (o merge --no-ff) para registrar integraciones en ramas compartidas.",
          note: {
            label: "PRÁCTICA RECOMENDADA",
            text: "Rebase para ordenar tu historial local antes de compartirlo; merge para integrarlo en ramas compartidas.",
          },
          visual: {
            kind: "comparison",
            left: {
              caption: "MERGE",
              value: "Dos caminos + fusión",
              sub: "No reescribe SHA",
            },
            right: {
              caption: "REBASE",
              value: "Una línea recta",
              sub: "Reescribe tus commits",
            },
          },
          question:
            "Vas a integrar una rama compartida por todo el equipo sin reescribir commits que otros ya tienen. ¿Qué eliges?",
          options: [
            "Rebase y push --force para dejar un historial limpio.",
            "Merge, porque conserva el commit de fusión y no reescribe historia compartida.",
            "Rebase interactivo de los últimos diez commits.",
          ],
          correct: 1,
          explanation:
            "En historia compartida conviene no reescribir; merge integra sin tocar los commits ya publicados.",
        },
        {
          id: "regla-de-oro",
          nav: "Regla de oro",
          tag: "03 — REGLA DE ORO",
          title: "Nunca reescribas commits que ya compartiste.",
          lead: "La regla de oro del rebase protege a cualquiera que haya partido de tu historial.",
          body: "Si reescribes commits que ya están en el remoto, los clones de otras personas divergen y sus «pull» acaban en conflictos; para arreglarlo suele hacer falta «git push --force» o «--force-with-lease». La regla de oro es tajante: rebase solo sobre tu historial local, antes de publicarlo. Para integrar cambios remotos sin ensuciar, «git pull --rebase» reaplica tus commits locales sobre la punta remota; con historia divergente y sin «pull.rebase» ni «pull.ff» configurados, «git pull» aborta y te pide elegir entre --rebase, --no-rebase o --ff-only. Y «git rebase -i HEAD~3» te permite reordenar, renombrar, combinar con squash o descartar commits locales mediante pick, reword, squash y drop.",
          code: [
            {
              label: "Integrar el remoto y elegir estrategia",
              lines: [
                "git pull",
                "git pull --rebase",
                "git pull --no-rebase",
                "git pull --ff-only",
              ],
            },
            {
              label: "Reescribir solo commits locales",
              lines: ["git rebase -i HEAD~3"],
            },
            {
              label: "Forzar el remoto con autorización y cautela",
              lines: ["git push --force", "git push --force-with-lease"],
            },
          ],
          note: {
            label: "REGLA DE ORO",
            text: "Rebase solo lo que aún no has compartido: si alguien ya partió de esos commits, reescribirlos rompe su sincronización.",
          },
          visual: {
            kind: "checklist",
            items: [
              "Rebase solo en historial local",
              "git pull --rebase para integrar el remoto",
              "git rebase -i para ordenar commits sin publicar",
              "push --force solo con autorización y máxima cautela",
            ],
          },
          question:
            "Tu rama local ya está publicada y un compañero ha partido de ella. Descubres un commit con un mensaje mal escrito. ¿Qué es correcto según la regla de oro?",
          options: [
            "Dejarlo como está o corregirlo con un commit nuevo: no se reescribe historia compartida.",
            "Hacer rebase interactivo y push --force; el compañero solo vuelve a clonar.",
            "Borrar la rama remota y volver a subirla limpia.",
          ],
          correct: 0,
          explanation:
            "Reescribir commits compartidos obliga a los demás a reconstruir su historia; un commit nuevo evita romperla.",
        },
      ],
      exam: [
        {
          id: "e4-1",
          question:
            "Estás en feature/login y quieres integrar los cambios nuevos de main manteniendo un historial lineal antes de compartir la rama. ¿Qué haces?",
          options: [
            "git merge main y después git rebase main.",
            "git rebase main.",
            "git reset --hard main.",
          ],
          correct: 1,
          explanation:
            "Estando en la rama, rebase main reaplica tus commits locales sobre la punta actualizada de main.",
        },
        {
          id: "e4-2",
          question:
            "Tras publicar tu rama, «git pull» aborta porque la historia local y la remota han divergido y no configuraste pull.rebase ni pull.ff. ¿Qué te está pidiendo Git?",
          options: [
            "Que elijas estrategia: --rebase, --no-rebase o --ff-only.",
            "Que borres la rama remota y la vuelvas a crear.",
            "Que hagas git commit antes de continuar.",
          ],
          correct: 0,
          explanation:
            "Sin estrategia configurada, Git no decide por ti cómo reconciliar historias divergentes.",
        },
        {
          id: "e4-3",
          question:
            "Tienes tres commits locales sin publicar con mensajes «wip» y «arreglo», y quieres dejarlos en uno solo bien redactado antes de subir. ¿Qué usas?",
          options: [
            "git revert de los dos primeros.",
            "git rebase -i HEAD~3 con squash y reword.",
            "git merge --no-ff de una rama nueva.",
          ],
          correct: 1,
          explanation:
            "El rebase interactivo sobre commits no publicados permite combinar y renombrar antes de compartir.",
        },
      ],
    },
    {
      id: "viajar-y-deshacer",
      title: "Viajar y deshacer",
      description:
        "Leer el historial, moverse sin rama, recuperar commits con reflog y deshacer cambios según su alcance.",
      steps: [
        {
          id: "log-show-detached",
          nav: "Historial y detached",
          tag: "01 — INSPECCIÓN",
          title: "Mirar el pasado no obliga a cambiar tu rama.",
          lead: "Puedes leer el historial o inspeccionar un commit antiguo sin alterar el trabajo actual.",
          body: "git log --oneline --graph --all resume los commits y el grafo de ramas, y git show <SHA> enseña qué cambió en uno concreto. Con git switch --detach <SHA> colocas HEAD directamente en un commit para mirar o experimentar sin rama. En ese modo detached, los commits nuevos no cuelgan de ninguna rama y se pierden al volver a una; si vas a quedarte, créala con git switch -c mi-rama.",
          code: [
            {
              label: "Inspeccionar historial y commits",
              lines: ["git log --oneline --graph --all", "git show <SHA>"],
            },
            {
              label: "Inspeccionar un commit o guardar el experimento",
              lines: ["git switch --detach <SHA>", "git switch -c mi-rama"],
            },
          ],
          note: {
            label: "PARA QUEDARSE",
            text: "Desde el modo detached, git switch -c mi-rama convierte el experimento en trabajo guardado.",
          },
          visual: {
            kind: "comparison",
            left: {
              caption: "EN UNA RAMA",
              value: "HEAD apunta a la rama",
              sub: "Los commits quedan alcanzables",
            },
            right: {
              caption: "MODO DETACHED",
              value: "HEAD apunta al commit",
              sub: "Inspecciona o crea una rama",
            },
          },
          question:
            "Estás en modo detached, haces un commit y vuelves a main sin crear rama. ¿Qué ocurre con ese commit?",
          options: [
            "Se borra automáticamente del reflog.",
            "Queda huérfano: ninguna rama lo alcanza y puede acabar perdido.",
            "Se fusiona solo en main.",
          ],
          correct: 1,
          explanation:
            "Sin una rama que lo apunte, el commit nuevo solo queda sostenido por el reflog hasta que caduque.",
        },
        {
          id: "reflog-red-seguridad",
          nav: "Reflog",
          tag: "02 — RED DE SEGURIDAD",
          title: "El reflog recuerda lo que dejó de estar en una rama.",
          lead: "Cada movimiento de HEAD queda anotado en git reflog con el SHA al que apuntaba.",
          body: "Commits, resets, cambios de rama, checkouts y merges dejan rastro en ese diario. Si un reset o un rebase te deja sin commits que creías perdidos, localiza ahí el SHA y recupera ese estado creando una rama o moviendo la tuya. Es una red de seguridad local: no se publica en el remoto ni sustituye a las ramas.",
          code: [
            {
              label: "Revisar el diario local de movimientos de HEAD",
              lines: ["git reflog"],
            },
          ],
          note: {
            label: "CUIDADO",
            text: "Una entrada del reflog no es una rama; para conservar ese estado, apúntalo con una rama.",
          },
          visual: {
            kind: "orbit",
            center: "HEAD",
            items: ["commit", "reset", "switch", "merge"],
          },
          question:
            "Tras un rebase desaparecen dos commits de tu rama. ¿Dónde buscas su SHA para recuperarlos?",
          options: ["En git remote -v.", "En git reflog.", "En .gitignore."],
          correct: 1,
          explanation:
            "El reflog guarda los movimientos locales de HEAD y permite volver a un SHA que ya no alcanza ninguna rama.",
        },
        {
          id: "reset-modos",
          nav: "Reset y sus modos",
          tag: "03 — MOVER HEAD",
          title: "Reset mueve HEAD; el modo decide qué pasa con los cambios.",
          lead: "Soft conserva, mixed desprepara y hard descarta.",
          body: "Con --soft el commit desaparece pero los cambios siguen preparados en staging; con --mixed, el modo por defecto, pasan a estar sin preparar en el working tree; con --hard se descartan tanto staging como working tree. --hard puede destruir trabajo no commiteado sin posibilidad de recuperarlo. No uses reset sobre historia ya publicada: reescribiría commits que otros comparten.",
          code: [
            {
              label: "Elegir qué conserva reset en cada modo",
              lines: [
                "git reset --soft",
                "git reset --mixed",
                "git reset --hard",
              ],
            },
          ],
          note: {
            label: "USO TÍPICO",
            text: "--soft sirve para reagrupar commits y --mixed para deshacer un commit y rehacerlo con más cuidado.",
          },
          visual: {
            kind: "layers",
            items: [
              ["01", "--soft", "Mueve HEAD; conserva staging y working tree"],
              ["02", "--mixed", "Mueve HEAD; desprepara los cambios"],
              ["03", "--hard", "Mueve HEAD y descarta los cambios"],
            ],
          },
          question:
            "Quieres deshacer el último commit pero conservar sus cambios sin preparar. ¿Qué comando usas?",
          options: [
            "git reset --soft HEAD~1",
            "git reset --hard HEAD~1",
            "git reset HEAD~1",
          ],
          correct: 2,
          explanation:
            "Sin --soft ni --hard, reset aplica el modo --mixed: mueve HEAD y deja los cambios en el working tree sin preparar.",
        },
        {
          id: "restore-frente-revert",
          nav: "Restore frente a revert",
          tag: "04 — DESHACER SEGÚN ALCANCE",
          title: "Deshacer un archivo no es deshacer un commit publicado.",
          lead: "Restore trabaja sobre archivos; revert crea un commit inverso para historia compartida.",
          body: "git restore archivo descarta sus cambios del working tree y git restore --staged archivo lo saca del staging sin tocar el contenido; ninguna de las dos mueve HEAD. Para deshacer un commit que ya está publicado, git revert crea un commit nuevo con el cambio inverso y no reescribe historia. git checkout sigue funcionando, pero está sobrecargado; switch y restore separan cambio de rama y restauración de archivos.",
          code: [
            {
              label: "Restaurar archivos sin mover HEAD",
              lines: ["git restore archivo", "git restore --staged archivo"],
            },
            {
              label: "Deshacer un commit publicado sin reescribir historia",
              lines: ["git revert <SHA>"],
            },
          ],
          note: {
            label: "REGLA RÁPIDA",
            text: "Restore para archivos, reset para historia local y revert para historia compartida.",
          },
          visual: {
            kind: "comparison",
            left: {
              caption: "RESTORE",
              value: "Toca un archivo",
              sub: "No mueve HEAD",
            },
            right: {
              caption: "REVERT",
              value: "Crea un commit inverso",
              sub: "Seguro en historia compartida",
            },
          },
          question:
            "Un commit con un fallo ya está en main y lo han descargado otros. ¿Cómo lo deshaces sin reescribir historia?",
          options: [
            "git reset --hard al commit anterior y push --force.",
            "git revert <SHA> para crear el commit inverso.",
            "git restore del archivo afectado.",
          ],
          correct: 1,
          explanation:
            "Revert añade un commit que deshace el anterior, así los demás pueden integrarlo sin reescribir su historial.",
        },
      ],
      exam: [
        {
          id: "e5-1",
          question:
            "Hiciste un commit y quieres cambiarle el mensaje conservando los cambios preparados. ¿Qué camino encaja?",
          options: [
            "git reset --soft HEAD~1 y volver a commitear.",
            "git reset --hard HEAD~1 y rehacer los archivos a mano.",
            "git revert HEAD y editar el mensaje.",
          ],
          correct: 0,
          explanation:
            "--soft mueve HEAD y deja los cambios en staging, listos para un commit con el mensaje corregido.",
        },
        {
          id: "e5-2",
          question:
            "Un compañero borró una rama con commits que nunca llegó a fusionar ni publicar. ¿Cómo se recuperan?",
          options: [
            "Con git reflog para localizar el SHA y crear una rama que apunte a él.",
            "Con git fetch, porque descarga los commits borrados del servidor.",
            "No se puede: al borrar la rama, Git elimina esos commits al instante.",
          ],
          correct: 0,
          explanation:
            "Los commits siguen accesibles por el reflog local mientras no caduquen; una rama nueva los vuelve a hacer alcanzables.",
        },
        {
          id: "e5-3",
          question:
            "Estás en modo detached y vas a hacer un experimento de dos commits. ¿Qué haces para no perderlo?",
          options: [
            "Ejecutar git merge --abort antes de commitear.",
            "Volver a main antes de hacer el primer commit.",
            "Crear una rama con git switch -c desde ese commit.",
          ],
          correct: 2,
          explanation:
            "Al crear una rama en ese punto, los commits nuevos quedan apuntados por ella y sobreviven al cambio de contexto.",
        },
      ],
    },
    {
      id: "remotos-tags-conflictos",
      title: "Remotos, tags y conflictos",
      description:
        "Clonar y publicar, distinguir fetch de pull, marcar versiones y resolver conflictos con un proceso claro.",
      steps: [
        {
          id: "clone-remote-push",
          nav: "Clonar y publicar",
          tag: "01 — REMOTOS",
          title: "Origin es una convención, no una pieza especial de Git.",
          lead: "Clone copia el repositorio con su historial y push -u fija la rama remota de seguimiento.",
          body: "git clone <url> crea una copia local con las referencias remotas ya configuradas, mientras que git remote add origin <url> enlaza un repositorio ya creado y git remote -v muestra las URLs. La primera vez que publicas una rama, git push -u origin main envía los commits y fija el upstream; después basta git push. Git rechaza un push que no sea fast-forward, así que si el remoto avanzó, integra primero sus cambios.",
          code: [
            {
              label: "Crear la copia local o enlazar el remoto",
              lines: [
                "git clone <url>",
                "git remote add origin <url>",
                "git remote -v",
              ],
            },
            {
              label: "Publicar la rama y fijar el upstream",
              lines: ["git push -u origin main", "git push"],
            },
          ],
          note: {
            label: "NOMBRE HABITUAL",
            text: "origin es solo el nombre convencional del remoto principal; puedes usar cualquier otro.",
          },
          visual: {
            kind: "action",
            items: [
              "git clone <url> o git remote add origin <url>",
              "git push -u origin main",
              "git status --short --branch",
              "git push",
            ],
          },
          question:
            "Acabas de crear un repositorio local y quieres conectarlo a uno vacío del remoto. ¿Qué comando usas?",
          options: [
            "git clone <url> dentro de la carpeta .git.",
            "git remote add origin <url>.",
            "git push --force origin main.",
          ],
          correct: 1,
          explanation:
            "remote add asocia el remoto a un repositorio existente; clone se usa para crear la copia local desde cero.",
        },
        {
          id: "fetch-frente-pull",
          nav: "Fetch frente a pull",
          tag: "02 — SINCRONIZAR",
          title: "Fetch descarga; pull además integra.",
          lead: "Elegir entre uno y otro es elegir si tu working tree se toca ahora o después.",
          body: "Fetch actualiza las referencias remotas para que puedas revisar o fusionar más tarde sin modificar el working tree. Pull es fetch seguido de una integración; si la historia ha divergido y no tienes configurados pull.rebase ni pull.ff, Git aborta y te pide elegir entre --rebase, --no-rebase o --ff-only. La práctica recomendada es integrar con pull --rebase, trabajar con commits pequeños y comprobar git status --short --branch antes de publicar.",
          code: [
            {
              label: "Descargar referencias y revisar qué llegó",
              lines: ["git fetch", "git log HEAD..origin/main"],
            },
            {
              label: "Integrar cambios y comprobar la rama",
              lines: [
                "git pull",
                "git pull --rebase",
                "git pull --no-rebase",
                "git pull --ff-only",
                "git status --short --branch",
              ],
            },
          ],
          note: {
            label: "ANTES DE INTEGRAR",
            text: "Si solo quieres ver qué llegó: git fetch y después git log HEAD..origin/main.",
          },
          visual: {
            kind: "comparison",
            left: {
              caption: "FETCH",
              value: "Descarga referencias",
              sub: "Working tree intacto",
            },
            right: {
              caption: "PULL",
              value: "Descarga e integra",
              sub: "Elige estrategia si diverge",
            },
          },
          question:
            "Ejecutas git pull sin configuración de integración y tu rama y la remota han divergido. ¿Qué hace Git?",
          options: [
            "Fusiona siempre en silencio.",
            "Fuerza --ff-only salvo que pases --no-rebase.",
            "Aborta y pide elegir entre --rebase, --no-rebase o --ff-only.",
          ],
          correct: 2,
          explanation:
            "Sin pull.rebase ni pull.ff configurados, Git no adivina la estrategia en historia divergente: detiene la operación y exige decidir.",
        },
        {
          id: "tags-cherry-pick",
          nav: "Tags y cherry-pick",
          tag: "03 — MARCAR Y TRAER",
          title: "Un tag fija una versión; cherry-pick trae un commit suelto.",
          lead: "Dos herramientas distintas para señalar el historial o mover una pieza concreta.",
          body: "Los tags anotados, creados con git tag -a v1.0.0 -m mensaje, guardan autor, fecha y mensaje y son la opción recomendada para releases; los ligeros solo apuntan a un commit. Los tags no se suben con git push normal: se publican con git push origin v1.0.0 o git push origin --tags. Cuando solo necesitas un commit puntual de otra rama, git cherry-pick <SHA> lo aplica como commit nuevo; si ese commit ya estaba publicado, quedaría duplicado.",
          code: [
            {
              label: "Crear un tag anotado",
              lines: ["git tag -a v1.0.0 -m mensaje"],
            },
            {
              label: "Publicar los tags",
              lines: ["git push origin v1.0.0", "git push origin --tags"],
            },
            {
              label: "Traer un commit concreto de otra rama",
              lines: ["git cherry-pick <SHA>"],
            },
          ],
          note: {
            label: "NO CONFUNDIR",
            text: "Cherry-pick trae un commit concreto; merge integra la rama entera.",
          },
          visual: {
            kind: "comparison",
            left: {
              caption: "TAG",
              value: "Marca una versión",
              sub: "Anotado o ligero",
            },
            right: {
              caption: "CHERRY-PICK",
              value: "Trae un commit",
              sub: "Copia sin fusionar la rama",
            },
          },
          question:
            "Necesitas llevar a main solo la corrección urgente de una rama que tiene otros cambios sin terminar. ¿Qué usas?",
          options: [
            "git merge de toda la rama.",
            "git cherry-pick del SHA de la corrección.",
            "git tag de la rama y git push --tags.",
          ],
          correct: 1,
          explanation:
            "Cherry-pick aplica solo ese commit como nuevo sobre la rama activa, sin arrastrar el resto de la rama.",
        },
        {
          id: "resolver-conflictos",
          nav: "Resolver conflictos",
          tag: "04 — CONFLICTOS",
          title: "Un conflicto es una pregunta, no un fallo.",
          lead: "Cuando dos ramas tocan la misma zona del mismo archivo, Git te pide que decidas tú.",
          body: "Git status lista los archivos sin resolver y dentro verás marcadores <<<<<<<, ======= y >>>>>>> con ambas versiones. Abre cada archivo, decide qué se queda —a veces partes de los dos lados—, borra los marcadores y marca el archivo con git add. Después cierra la fusión con git commit; si te bloqueas, git merge --abort o git rebase --abort devuelven el estado previo.",
          code: [
            {
              label: "Marcadores que Git deja en el archivo",
              lines: ["<<<<<<<", "=======", ">>>>>>>"],
            },
            {
              label: "Ver el conflicto, marcarlo resuelto y cerrar",
              lines: [
                "git status",
                "git add <archivo>",
                "git commit",
                "git rebase --continue",
              ],
            },
            {
              label: "Cancelar la operación en curso",
              lines: ["git merge --abort", "git rebase --abort"],
            },
          ],
          note: {
            label: "EN UN REBASE",
            text: "Tras resolver y hacer git add, la operación continúa con git rebase --continue.",
          },
          visual: {
            kind: "action",
            items: [
              "git status para ver los archivos en conflicto",
              "Abrir y elegir el contenido final",
              "Borrar los marcadores",
              "git add <archivo>",
              "git commit o rebase --continue",
            ],
          },
          question:
            "Tras resolver un conflicto de merge, ¿qué paso confirma a Git que el archivo ya está listo?",
          options: [
            "Hacer git commit antes de tocar el staging.",
            "Ejecutar git restore sobre el archivo.",
            "Hacer git add <archivo> y completar la fusión con git commit.",
          ],
          correct: 2,
          explanation:
            "git add marca el conflicto como resuelto; solo entonces el commit de fusión puede cerrarse.",
        },
      ],
      exam: [
        {
          id: "e6-1",
          question:
            "Un push es rechazado porque el remoto tiene commits que tú no tienes. ¿Cuál es el siguiente paso correcto?",
          options: [
            "git push --force para imponer tu historia.",
            "Integrar los cambios del remoto, por ejemplo con git pull --rebase, y volver a publicar.",
            "Borrar la rama remota y empezar de cero.",
          ],
          correct: 1,
          explanation:
            "El rechazo protege los commits ajenos: hay que integrarlos en local antes de publicar de nuevo.",
        },
        {
          id: "e6-2",
          question:
            "Quieres publicar la versión v2.0.0 marcada con un tag anotado. ¿Qué comando falta después de crearlo?",
          options: [
            "git push --tags o git push origin v2.0.0.",
            "git push, que sube ramas y tags a la vez.",
            "git fetch --tags.",
          ],
          correct: 0,
          explanation:
            "Un git push normal no transfiere tags; hay que publicarlos explícitamente por su nombre o con --tags.",
        },
        {
          id: "e6-3",
          question:
            "Durante una fusión te bloqueas con un conflicto y prefieres volver atrás sin conservar el intento. ¿Qué haces?",
          options: [
            "git reset --hard HEAD.",
            "git cherry-pick --abort.",
            "git merge --abort.",
          ],
          correct: 2,
          explanation:
            "merge --abort cancela la fusión en curso y restaura el estado anterior a empezarla.",
        },
      ],
    },
    {
      id: "git-con-agentes",
      title: "Git con agentes",
      description:
        "Flujo de rama corta, commits convencionales, autorización explícita, verificación y la chuleta final con glosario.",
      steps: [
        {
          id: "flujo-rama-corta",
          nav: "Rama corta e integración",
          tag: "01 — FLUJO",
          title: "Una rama por tarea, verificada antes de integrar.",
          lead: "Main estable, cambios pequeños en una rama corta y una integración trazable.",
          body: "Crea una rama con prefijo de tipo (feature/, fix/, docs/, refactor/, chore/) desde main actualizado con git pull --rebase. Haz commits pequeños y, antes de integrar, ejecuta tres comprobaciones: git status --short --branch, git diff main...HEAD y git log --oneline --decorate main..HEAD. Después actualiza main y fusiona con git merge --no-ff para dejar un commit de fusión que documente la integración; no mantengas una rama develop por defecto si el proyecto no la necesita.",
          code: [
            {
              label: "Actualizar main y crear la rama corta",
              lines: [
                "git switch main",
                "git pull --rebase",
                "git switch -c feature/mi-cambio",
              ],
            },
            {
              label: "Comprobar el estado antes de integrar",
              lines: [
                "git status --short --branch",
                "git diff main...HEAD",
                "git log --oneline --decorate main..HEAD",
              ],
            },
            {
              label: "Integrar con un commit de fusión",
              lines: ["git merge --no-ff feature/mi-cambio"],
            },
          ],
          note: {
            label: "PRÁCTICA RECOMENDADA",
            text: "Ramas cortas y fusionadas a menudo reducen conflictos y facilitan la revisión.",
          },
          visual: {
            kind: "action",
            items: [
              "git switch main y git pull --rebase",
              "git switch -c feature/mi-cambio",
              "Commits pequeños y atómicos",
              "Tres comprobaciones de verificación",
              "git merge --no-ff feature/mi-cambio",
            ],
          },
          question:
            "¿Qué comando muestra exactamente los commits que aporta la rama respecto a main?",
          options: [
            "git log --oneline --decorate main..HEAD.",
            "git status --short --branch.",
            "git diff --staged.",
          ],
          correct: 0,
          explanation:
            "El rango main..HEAD selecciona los commits alcanzables desde la rama que no están en main.",
        },
        {
          id: "commits-convencionales",
          nav: "Commits convencionales",
          tag: "02 — MENSAJES",
          title: "El mensaje del commit también es interfaz.",
          lead: "Un formato tipo(ámbito): descripción hace el historial legible para personas y agentes.",
          body: "Conventional Commits fija el formato tipo(ámbito): descripción con tipos como feat, fix, docs, refactor, test y build. Un mensaje como feat(auth): añade validación del token dice qué cambia y dónde sin abrir el diff, y permite filtrar con git log --grep=^fix o generar changelogs. Para un agente que retoma el repositorio, el mensaje es la primera pista de la intención del commit.",
          code: [
            {
              label: "Ejemplo de mensaje convencional",
              lines: ["feat(auth): añade validación del token"],
            },
            {
              label: "Filtrar el historial por tipo de commit",
              lines: ["git log --grep=^fix"],
            },
          ],
          note: {
            label: "RECOMENDACIÓN",
            text: "Un commit atómico con un solo cambio lógico es más fácil de revisar, revertir y documentar.",
          },
          visual: {
            kind: "checklist",
            items: [
              "feat: nueva funcionalidad",
              "fix: corrección de un fallo",
              "docs: documentación",
              "refactor: sin cambiar comportamiento",
              "test: pruebas",
              "build: dependencias o construcción",
            ],
          },
          question:
            "Un commit arregla el envío vacío del formulario de login. ¿Qué mensaje es convencional y claro?",
          options: [
            "login: arreglado.",
            "Actualizo fallos del formulario.",
            "fix(login): corrige el envío del formulario vacío.",
          ],
          correct: 2,
          explanation:
            "Usa el tipo fix, el ámbito login y una descripción concreta de lo que corrige.",
        },
        {
          id: "autorizacion-operaciones",
          nav: "Operaciones con permiso",
          tag: "03 — LÍMITES",
          title: "Lo destructivo no se hace por iniciativa propia.",
          lead: "Un agente pide autorización antes de reescribir historia o borrar trabajo.",
          body: "La práctica recomendada con agentes es que git reset --hard, git clean, el rebase sobre historia publicada, git push --force, git branch -D y el push directo a main requieran autorización explícita del usuario. El agente tampoco hace commit ni push por su cuenta: espera a que se lo pidan. Esas operaciones pueden borrar cambios locales o romper el trabajo de otros, y el permiso se pide antes, no después.",
          code: [
            {
              label: "Operaciones que requieren autorización explícita",
              lines: [
                "git reset --hard",
                "git clean",
                "git rebase sobre historia publicada",
                "git push --force",
                "git branch -D",
                "git push directo a main",
              ],
            },
          ],
          note: {
            label: "DECISIÓN DEL USUARIO",
            text: "Autorizar una operación destructiva no se deduce de que el resultado parezca correcto.",
          },
          visual: {
            kind: "checklist",
            items: [
              "git reset --hard",
              "git clean",
              "git rebase sobre historia publicada",
              "git push --force",
              "git branch -D",
              "git push directo a main",
            ],
          },
          question:
            "Un agente termina una tarea y propone limpiar archivos no rastreados con git clean. ¿Qué corresponde?",
          options: [
            "Ejecutarlo y avisar después.",
            "Pedir autorización explícita antes de ejecutarlo.",
            "Cambiarlo por git reset --hard, que es menos destructivo.",
          ],
          correct: 1,
          explanation:
            "git clean elimina archivos del working tree sin recuperación por reflog; necesita permiso explícito.",
        },
        {
          id: "verificacion-hooks",
          nav: "Verificar y proteger",
          tag: "04 — CONTROLES",
          title: "No se declara terminado sin evidencia.",
          lead: "Tres comandos responden si el trabajo está listo y qué controles lo refuerzan.",
          body: "Las tres comprobaciones previas a integrar responden a tres preguntas: si el árbol está limpio y cómo va respecto a la remota, qué cambiaría al fusionar y qué commits aporta la rama. Para reforzar el proceso, los hooks de cliente (.git/hooks o core.hooksPath) validan mensajes o pruebas antes del commit; la protección de rama en el servidor bloquea pushes directos y force-push a main, y la CI ejecuta las pruebas antes de permitir la integración. Git no impide por sí solo un mensaje deficiente ni un push a main en un repositorio sin reglas: eso lo añaden los hooks y la configuración del servidor.",
          code: [
            {
              label: "Tres comprobaciones antes de integrar",
              lines: [
                "git status --short --branch",
                "git diff main...HEAD",
                "git log --oneline --decorate main..HEAD",
              ],
            },
          ],
          note: {
            label: "CRITERIO",
            text: "Si no puedes responder las tres preguntas con evidencia, el trabajo todavía no está listo.",
          },
          visual: {
            kind: "checklist",
            items: [
              "git status --short --branch",
              "git diff main...HEAD",
              "git log --oneline --decorate main..HEAD",
              "Hooks de validación",
              "Protección de rama y CI",
            ],
          },
          question: "¿Qué pregunta responde git diff main...HEAD?",
          options: [
            "Qué archivos están sin rastrear.",
            "Qué commits aporta la rama respecto a main.",
            "Qué cambiaría en main si se fusionara la rama.",
          ],
          correct: 2,
          explanation:
            "El diff compara el estado de la rama con la base común de main y muestra el cambio real que introduciría la fusión.",
        },
        {
          id: "chuleta-glosario",
          nav: "Chuleta y glosario",
          tag: "05 — REFERENCIA",
          title:
            "La chuleta cierra el curso: comandos y vocabulario en una vista.",
          lead: "Tres bloques de comandos y un glosario para volver cuando haga falta.",
          body: "Configuración e inicio: git init, git status, git add, git commit y git log. Cambios y ramas: git switch, git restore, git merge, git rebase, git reset, git revert y git reflog. Remotos y colaboración: git clone, git remote, git fetch, git pull, git push, git tag y git cherry-pick. Glosario esencial: commit y SHA, rama como puntero, HEAD, staging, working tree, upstream, fast-forward y conflicto.",
          code: [
            {
              label: "Configuración e inicio",
              lines: [
                "git init",
                "git status",
                "git add",
                "git commit",
                "git log",
              ],
            },
            {
              label: "Cambios y ramas",
              lines: [
                "git switch",
                "git restore",
                "git merge",
                "git rebase",
                "git reset",
                "git revert",
                "git reflog",
              ],
            },
            {
              label: "Remotos y colaboración",
              lines: [
                "git clone",
                "git remote",
                "git fetch",
                "git pull",
                "git push",
                "git tag",
                "git cherry-pick",
              ],
            },
          ],
          note: {
            label: "PARA ORIENTARTE",
            text: "Ante la duda, pregunta qué área toca el comando: working tree, staging o historial.",
          },
          visual: {
            kind: "orbit",
            center: "Vocabulario Git",
            items: [
              "commit y SHA",
              "HEAD y rama",
              "staging",
              "working tree",
              "upstream",
              "reflog",
            ],
          },
          question:
            "¿Qué término describe la rama remota de seguimiento que fija git push -u?",
          options: ["Staging.", "Upstream.", "Fast-forward."],
          correct: 1,
          explanation:
            "Upstream es la rama remota asociada a una rama local; con git push -u basta luego git push o git pull.",
        },
      ],
      exam: [
        {
          id: "e7-1",
          question:
            "Un agente quiere borrar una rama local ya integrada con git branch -D porque «sobra». ¿Qué debe hacer?",
          options: [
            "Borrarla sin más: ya está integrada.",
            "Pedir autorización explícita antes de ejecutar git branch -D.",
            "Sustituirlo por git push --force.",
          ],
          correct: 1,
          explanation:
            "El borrado forzado de ramas figura entre las operaciones que requieren autorización explícita en el flujo con agentes.",
        },
        {
          id: "e7-2",
          question:
            "Antes de integrar feature/export, ¿qué evidencia demuestra que el agente ha comprobado su trabajo?",
          options: [
            "git status --short --branch, git diff main...HEAD y git log --oneline --decorate main..HEAD.",
            "El mensaje «he terminado, todo correcto».",
            "Un git tag local en la rama.",
          ],
          correct: 0,
          explanation:
            "Las tres comprobaciones enseñan el estado real, el cambio pendiente y los commits que entrarían en main.",
        },
        {
          id: "e7-3",
          question:
            "Un equipo quiere impedir force-push a main y ejecutar pruebas antes de fusionar. ¿Qué combinación encaja?",
          options: [
            "Hooks de cliente y git clean.",
            "Solo commits convencionales.",
            "Protección de rama en el servidor y CI que ejecute las pruebas.",
          ],
          correct: 2,
          explanation:
            "La protección de rama vive en el servidor y la CI bloquea la integración si fallan las pruebas.",
        },
      ],
    },
  ],
  finalExam: [
    {
      id: "x1",
      question:
        "Acabas de instalar Git y quieres que git init cree la rama main en tus repositorios nuevos. ¿Qué haces?",
      options: [
        "git config --global init.defaultBranch main",
        "Renombrar master a main con git branch -m en cada repositorio antes de crearlo",
        "Nada: git init ya crea main por defecto en todas las versiones actuales",
      ],
      correct: 0,
      explanation:
        "git init sigue creando master por defecto, con aviso de que cambiará a main en Git 3.0; init.defaultBranch fija el nombre que quieres usar.",
    },
    {
      id: "x2",
      question: "¿Qué muestra git diff --staged?",
      options: [
        "Los cambios del working tree que aún no has preparado.",
        "Los cambios preparados en el staging respecto al último commit.",
        "El historial de commits de la rama activa.",
      ],
      correct: 1,
      explanation:
        "git diff sin opciones compara el working tree con el staging; --staged compara el staging con el último commit.",
    },
    {
      id: "x3",
      question:
        "Main no ha avanzado desde que creaste feature/nota, que está un commit por delante. ¿Qué hará git merge feature/nota estando en main?",
      options: [
        "Un merge de tres vías con commit de fusión.",
        "Un fast-forward que solo mueve el puntero de main.",
        "Un conflicto obligatorio.",
      ],
      correct: 1,
      explanation:
        "Si la rama que absorbe no tiene commits nuevos, Git avanza su puntero sin crear commit de fusión.",
    },
    {
      id: "x4",
      question:
        "¿Por qué no se hace rebase de commits ya publicados que otros han descargado?",
      options: [
        "Porque el rebase no está permitido en ramas de trabajo.",
        "Porque borra los commits originales del remoto.",
        "Porque reescribe los SHA de esos commits y desalinea las copias de los demás.",
      ],
      correct: 2,
      explanation:
        "El rebase crea commits nuevos con otros SHA; si ya estaban compartidos, las ramas de los demás divergen y se necesita reescribir historia compartida.",
    },
    {
      id: "x5",
      question:
        "Hiciste git reset --hard por error y perdiste la referencia de un commit local sin publicar. ¿Qué herramienta permite localizar su SHA y recuperarlo?",
      options: ["git reflog", "git restore --staged", "git fetch"],
      correct: 0,
      explanation:
        "El reflog registra los movimientos de HEAD y conserva el SHA al que apuntaba antes del reset.",
    },
    {
      id: "x6",
      question:
        "Quieres deshacer el último commit de tu rama local y que los cambios queden sin preparar en el working tree. ¿Qué comando usas?",
      options: [
        "git reset --soft HEAD~1",
        "git reset --hard HEAD~1",
        "git reset HEAD~1",
      ],
      correct: 2,
      explanation:
        "git reset HEAD~1 equivale a --mixed: mueve HEAD y deja los cambios sin preparar, sin descartarlos.",
    },
    {
      id: "x7",
      question:
        "En una rama con historia divergente ejecutas git pull sin pull.rebase ni pull.ff configurados. ¿Qué ocurre?",
      options: [
        "Hace siempre un merge sin preguntar.",
        "Aborta y te pide elegir entre --rebase, --no-rebase o --ff-only.",
        "Hace siempre fast-forward o falla sin alternativa.",
      ],
      correct: 1,
      explanation:
        "Con historia divergente y sin estrategia configurada, Git 2.53 detiene el pull y exige elegir cómo integrar.",
    },
    {
      id: "x8",
      question:
        "Un commit defectuoso ya está en la rama compartida que otros han descargado. ¿Cómo lo deshaces de forma segura?",
      options: [
        "git revert <SHA> para crear un commit inverso.",
        "git reset --hard al commit anterior y git push --force.",
        "git cherry-pick <SHA> del mismo commit defectuoso.",
      ],
      correct: 0,
      explanation:
        "Revert no reescribe historia: añade un commit nuevo que deshace el cambio y los demás lo integran con normalidad.",
    },
    {
      id: "x9",
      question:
        "Necesitas publicar una release marcada en el remoto y llevar a main una corrección puntual de otra rama sin fusionarla entera. ¿Qué combinación usas?",
      options: [
        "Un tag ligero y git push; después git merge de toda la rama.",
        "git tag -a v1.0.0 -m mensaje y git push origin v1.0.0; después git cherry-pick <SHA>.",
        "git fetch --tags y git reset --hard de la otra rama.",
      ],
      correct: 1,
      explanation:
        "El tag anotado se publica por su nombre y cherry-pick aplica solo el commit de la corrección como commit nuevo.",
    },
    {
      id: "x10",
      question:
        "Un agente termina una tarea en feature/tarifas y dice que está lista. ¿Qué debe hacer antes de integrarla en main?",
      options: [
        "Ejecutar git push --force a main para asegurar que entra.",
        "Hacer git merge --no-ff sin revisar el estado del repositorio.",
        "Mostrar evidencia con git status --short --branch, git diff main...HEAD y git log --oneline --decorate main..HEAD, y pedir autorización para lo destructivo.",
      ],
      correct: 2,
      explanation:
        "Declarar terminado exige verificar el estado real, el diff pendiente y los commits aportados; cualquier operación destructiva necesita permiso explícito.",
    },
  ],
};
