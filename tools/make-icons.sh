#!/bin/sh
# Derives the studio favicons and social-share image from the committed logo.
# Needs ImageMagick (`magick`). Run from anywhere; commit the output in static/img/.
#
#     sh tools/make-icons.sh
set -e
cd "$(dirname "$0")/../static/img"
for s in 32 192; do
  magick peikko-labs@2x.webp -filter Lanczos -resize "${s}x${s}" "favicon-$s.png"
done
magick peikko-labs@2x.webp -filter Lanczos -resize 180x180 apple-touch-icon.png
magick -size 1200x630 xc:'#141c14' peikko-labs@2x.webp -gravity center -composite og-studio.png
