#!/usr/bin/env bash
# Title: UAP Research Desk — mix each silent render with its voice take into the final MP4
# Usage: bash mux.sh issues/NNN   (after make.js and voice.js). Writes issues/NNN/final/<name>.mp4
set -euo pipefail
cd "$(dirname "$0")/$1"
mkdir -p final
for j in voice/*.json; do
  k=$(basename "$j" .json)
  name=$(node -e "console.log(require('./$j').name)")
  ffmpeg -y -loglevel error -i "out/${name}_silent.mp4" -i "voice/$k.mp3" \
    -filter_complex "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11,apad[a]" -map 0:v -map "[a]" \
    -c:v copy -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "final/$name.mp4"
  echo "final/$name.mp4"
done
