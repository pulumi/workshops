#!/usr/bin/env bash
# Workshop step 3: plant a regression (memory 3008 MB), show the unit test failing, restore the code.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"

cp app.ts app.ts.orig
trap 'mv app.ts.orig app.ts' EXIT

sed -i.bak 's/config.getNumber("memorySize") ?? 256/config.getNumber("memorySize") ?? 3008/' app.ts
rm -f app.ts.bak

echo "Planted: default memorySize is now 3008."
if npm test; then
  echo "Unexpected: the unit test passed with 3008 MB." >&2
  exit 1
fi
echo "The unit test failed as expected. app.ts is restored."
