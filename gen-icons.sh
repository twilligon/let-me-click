#!/bin/sh
set -euo pipefail

for extension in let-me-right-click let-me-select; do
  for size in 16 24 32 48 128; do
    rsvg-convert -w ${size} -h ${size} ${extension}.svg -o ${extension}/assets/icon${size}.png
  done
done
