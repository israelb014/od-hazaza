#!/bin/bash
# Local signed APK: scripts/apk.sh [version]. The signing key lives outside the repo.
set -e; cd "$(dirname "$0")/.."; V=$(node -p "require('./package.json').version"); [ -n "$1" ] && npm version "$1" --no-git-tag-version >/dev/null
trap 'npm version "$V" --no-git-tag-version --allow-same-version >/dev/null' EXIT
export JAVA_HOME=~/work/_tools/jdk17 ANDROID_HOME=~/work/_tools/android-sdk ANDROID_KEYSTORE_FILE=~/work/keystores/od-hazaza/release.keystore; set -a; . ~/work/keystores/od-hazaza/passwords.env; set +a
npm run build >/dev/null; npx cap sync android >/dev/null; (cd android && ~/work/_tools/heavy.sh ./gradlew -q assembleRelease); ls -la android/app/build/outputs/apk/release/*.apk
