#!/usr/bin/env bash
set -o pipefail

node ./dist/scripts/render-liquid.js ./README.md |
    MD_TO_PDF_DEST="${MD_TO_PDF_DEST:-./README.pdf}" md-to-pdf \
        --config-file ./dist/config.js \
        --pdf-options '{ "format": "Letter", "margin": "10mm", "printBackground": true }'
