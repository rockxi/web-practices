#!/bin/sh
set -eu
cd "$(dirname "$0")"

npm --prefix 07-mesto ci
npm --prefix 07-mesto run build
mkdir -p site-dist/05-focus site-dist/06-closing-tag site-dist/07-mesto
cp index.html site.css site-dist/
for project in 05-focus 06-closing-tag; do
  for path in index.html fonts images styles scripts; do
    cp -R "$project/$path" "site-dist/$project/"
  done
done
cp -R 06-closing-tag/svg site-dist/06-closing-tag/
cp -R 07-mesto/dist/. site-dist/07-mesto/
