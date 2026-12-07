#!/usr/bin/env bash
# Builds the store upload: dist/reel-scrubber-<version>.zip with manifest.json at the zip root.
set -euo pipefail
cd "$(dirname "$0")/.."
version=$(node -p "require('./extension/manifest.json').version" 2>/dev/null || python3 -c "import json;print(json.load(open('extension/manifest.json'))['version'])")
mkdir -p dist
rm -f "dist/reel-scrubber-$version.zip"
(cd extension && zip -qr -X "../dist/reel-scrubber-$version.zip" . -x '.*')
echo "dist/reel-scrubber-$version.zip"
