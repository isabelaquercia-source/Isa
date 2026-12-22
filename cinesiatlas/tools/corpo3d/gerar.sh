#!/bin/sh
# Refaz js/corpo3d/malhas.js do zero. Uso: PY=python3 sh gerar.sh <clone de github.com/Kevin-Mattheus-Moerman/bodyparts3d> <pasta de trabalho>
# Precisa de: numpy scipy trimesh networkx fast-simplification embreex
set -e
cd "$(dirname "$0")"
"${PY:-python3}" 1_reduzir.py "$1/assets/BodyParts3D_data" "$2" | tail -1
"${PY:-python3}" 2_fibras.py "$2" ../../js/corpo3d/malhas.js
