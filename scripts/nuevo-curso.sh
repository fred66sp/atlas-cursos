#!/usr/bin/env bash
# Crea un curso desde plantilla/ o comprueba que el motor no ha derivado.
set -euo pipefail

ROOT=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
PLANTILLA="$ROOT/plantilla"
CURSOS="$ROOT/cursos"

uso() {
  cat <<'EOF'
Uso:
  nuevo-curso.sh NN-Nombre "Título" "Subtítulo"
  nuevo-curso.sh --check

NN-Nombre usa dos cifras, guion y nombre (por ejemplo, 04-Seguridad).
--check compara app.js y styles.css de cada curso con la plantilla.
EOF
}

# Sustituye una clave literal ({{CLAVE}}) por su valor, sin interpretar
# caracteres especiales del valor.
stamp() {
  local file=$1 key=$2 value=$3
  awk -v k="{{$key}}" -v v="$value" '{
    while ((i = index($0, k)) > 0) $0 = substr($0, 1, i - 1) v substr($0, i + length(k));
    print
  }' "$file" >"$file.tmp" && mv "$file.tmp" "$file"
}

check() {
  local dir file drifted=0 total=0
  for dir in "$CURSOS"/*/; do
    total=$((total + 1))
    for file in app.js styles.css; do
      if ! cmp -s "$PLANTILLA/$file" "$dir/$file"; then
        echo "deriva: ${dir#"$ROOT"/}$file"
        drifted=1
      fi
    done
  done
  if [ "$drifted" -ne 0 ]; then
    echo "Motor con deriva. Copia el archivo de plantilla/ al curso o revisa el cambio."
    return 1
  fi
  echo "Motor uniforme en $total cursos."
}

create() {
  local nombre=$1 titulo=$2 subtitulo=$3
  if [[ ! $nombre =~ ^[0-9]{2}-[A-Za-z0-9-]+$ ]]; then
    echo "Nombre no válido: $nombre (formato NN-Nombre)." >&2
    uso >&2
    exit 2
  fi
  local destino="$CURSOS/$nombre"
  if [ -e "$destino" ]; then
    echo "El curso ya existe: $destino" >&2
    exit 1
  fi
  local numero=${nombre%%-*}
  local seccion=${nombre#*-}
  seccion=${seccion^^}
  seccion=${seccion//-/ }
  local id
  id=$(printf '%s' "$nombre" | tr '[:upper:]' '[:lower:]')

  mkdir -p "$destino"
  cp "$PLANTILLA"/* "$destino"/

  stamp "$destino/index.html" NUMERO "$numero"
  stamp "$destino/index.html" TITULO "$titulo"
  stamp "$destino/index.html" SUBTITULO "$subtitulo"
  stamp "$destino/index.html" SECCION "$seccion"
  stamp "$destino/index.html" ORIGEN_ETIQUETA "MATERIAL DE ORIGEN"
  stamp "$destino/index.html" ORIGEN_URL "#"
  stamp "$destino/README.md" TITULO "$titulo"
  stamp "$destino/README.md" ORIGEN "el material de origen"
  stamp "$destino/course.js" ID "$id"

  if command -v biome >/dev/null 2>&1; then
    biome format --write "$destino/index.html" >/dev/null
  fi

  echo "Curso creado en ${destino#"$ROOT"/}."
  echo "Siguiente: escribe el contenido en course.js, ajusta el origen en index.html"
  echo "y el README, y revisa el curso con ./serve-web.sh."
}

case ${1:-} in
  --check) check ;;
  "" | -h | --help) uso ;;
  *)
    if [ $# -ne 3 ]; then
      uso >&2
      exit 2
    fi
    create "$1" "$2" "$3"
    ;;
esac
