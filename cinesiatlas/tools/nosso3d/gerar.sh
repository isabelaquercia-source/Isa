#!/bin/sh
# Refaz js/nosso3d/malhas.js do zero. Uso: PY=python3 sh gerar.sh <pasta de trabalho>   (cerca de 1 minuto)
# Precisa de: numpy scipy scikit-image pillow fast-simplification embreex
set -e
cd "$(dirname "$0")"
node 0_prancha.cjs "$1/prancha.json"
"${PY:-python3}" gerar.py "$1/prancha.json" ../../js/nosso3d/malhas.js
