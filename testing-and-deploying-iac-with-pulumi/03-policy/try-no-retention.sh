#!/usr/bin/env bash
# Workshop step 4: remove the log retention from the app, run preview with the policy pack, restore the code.
# Run it from anywhere, with the dev stack selected and credentials available, for example:
#   pulumi env run <org>/workshop/aws-oidc -- ./try-no-retention.sh
set -euo pipefail
here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# In the workshop folder the app is 01-app; in your own repository it is app.
app="${APP_DIR:-$here/../app}"
[ -d "$app" ] || app="$here/../01-app"
stack="${PULUMI_STACK_NAME:-dev}"

cd "$app"
cp app.ts app.ts.orig
trap 'mv app.ts.orig app.ts' EXIT

sed -i.bak '/retentionInDays: 7,/d' app.ts
rm -f app.ts.bak
echo "Planted: the log group no longer sets retentionInDays."

if pulumi preview --stack "$stack" --policy-pack "$here"; then
  echo "Unexpected: preview passed without log retention." >&2
  exit 1
fi
echo "Preview failed on the policy violation as expected. app.ts is restored."
