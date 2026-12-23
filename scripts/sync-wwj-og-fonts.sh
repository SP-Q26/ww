#!/usr/bin/env bash
# Idempotent · OFL fonts for WWJ OG hub card (Cormorant + Montserrat)
set -euo pipefail
DIR="$(cd "$(dirname "$0")/fonts/og" && pwd)"
mkdir -p "$DIR"
fetch() {
  local url="$1" out="$2"
  if [[ ! -s "$DIR/$out" ]]; then
    curl -fsSL "$url" -o "$DIR/$out"
  fi
}
fetch "https://cdn.jsdelivr.net/fontsource/fonts/montserrat@5.2.5/latin-600-normal.ttf" \
  "Montserrat-SemiBold.ttf"
fetch "https://cdn.jsdelivr.net/fontsource/fonts/cormorant-garamond@5.2.5/latin-600-normal.ttf" \
  "CormorantGaramond-SemiBold.ttf"
echo "OK wwj og-fonts · $DIR"