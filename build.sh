#!/usr/bin/env bash
# Build SCORM ZIP : contenu du module a la racine du ZIP (imsmanifest.xml au root).
set -e
ROOT="$(cd "$(dirname "$0")" && pwd)"

SHARED="$ROOT/modules/_shared"
API="$ROOT/scorm-api/SCORM_API.js"
copy_shared() {
  local dir="$1"
  if [ -f "$API" ] && [ -d "$ROOT/modules/$dir" ]; then
    cp "$API" "$ROOT/modules/$dir/SCORM_API.js"
  fi
  case "$dir" in
    module1-retours|module2-pi|module3-ecosysteme|module4-partenariats|module5-action|module6-synthese)
      if [ -d "$SHARED" ] && [ -d "$ROOT/modules/$dir" ]; then
        cp "$SHARED/eval.css" "$SHARED/eval.js" "$SHARED/eval-bank.js" "$SHARED/progress.js" "$SHARED/evaluation.css" "$SHARED/evaluation.js" "$SHARED/evaluation-bank.js" "$ROOT/modules/$dir/"
      fi
      ;;
  esac
}

build_one() {
  local dir="$1"
  local zipname="$2"
  if [ -d "$ROOT/modules/$dir" ]; then
    copy_shared "$dir"
    cd "$ROOT/modules/$dir"
    # zip ajoute au lieu de remplacer : sans suppression prealable, les fichiers
    # supprimes du module resteraient dans le paquet.
    rm -f "$ROOT/$zipname"
    zip -r -q "$ROOT/$zipname" . -x ".DS_Store" "*/.DS_Store" "__MACOSX/*"
    echo "Build OK: $zipname"
  else
    echo "Skip (absent): modules/$dir"
  fi
}

build_one "module-r-avancement" "module-r-avancement.zip"
build_one "module1-retours" "module1-retours.zip"
build_one "module2-pi" "module2-pi.zip"
build_one "module3-ecosysteme" "module3-ecosysteme.zip"
build_one "module4-partenariats" "module4-partenariats.zip"
build_one "module5-action" "module5-action.zip"
build_one "module6-synthese" "module6-synthese.zip"
