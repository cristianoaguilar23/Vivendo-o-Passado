#!/usr/bin/env bash
set -euo pipefail
bash scripts/validate-project.sh
mkdir -p android/app/src/main/assets/www
cp -R web/. android/app/src/main/assets/www/
if [[ "${1:-}" == "--prepare-only" ]]; then
  echo "Assets Web preparados em android/app/src/main/assets/www/"
  exit 0
fi
cd android
gradle --no-daemon assembleDebug
echo "APK gerado em: android/app/build/outputs/apk/debug/app-debug.apk"
